import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createClient, type Client, type InValue } from "@libsql/client";
import { hashPassword } from "./auth";
import {
  DEFAULT_QC_EMPTY,
  INITIAL_ARTICLES,
  INITIAL_CATEGORIES,
  INITIAL_CERTIFICATIONS,
  INITIAL_CONTENT_PLANS,
  INITIAL_PRODUCTS,
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_SITE_SETTINGS,
} from "./seed-data";
import type {
  AdminUser,
  AnalyticsSummary,
  Article,
  ArticleFaq,
  ArticleReference,
  Category,
  CertificationItem,
  ContentPlanItem,
  ContentPlanStatus,
  EnquiryItem,
  MediaItem,
  Product,
  ProjectItem,
  PublishingQcChecklist,
  SearchIntent,
  ServiceItem,
  SiteSettings,
} from "./types";

// ---------- Connection ----------
// Production (Vercel): set TURSO_DATABASE_URL + TURSO_AUTH_TOKEN.
// Local development: falls back to the SQLite file at data/perfectfire.db.

type SqlArg = unknown;

interface Statement {
  get(...args: SqlArg[]): Promise<Record<string, unknown> | undefined>;
  all(...args: SqlArg[]): Promise<Record<string, unknown>[]>;
  run(...args: SqlArg[]): Promise<{ changes: number }>;
}

interface Db {
  client: Client;
  prepare(sql: string): Statement;
}

function toPlainRow(row: Record<string, unknown>, columns: string[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const col of columns) {
    const value = row[col];
    out[col] = typeof value === "bigint" ? Number(value) : value;
  }
  return out;
}

function createDb(client: Client): Db {
  const exec = (sql: string, args: SqlArg[]) =>
    client.execute({ sql, args: args.map((a) => (a === undefined ? null : a)) as InValue[] });
  return {
    client,
    prepare(sql: string): Statement {
      return {
        async get(...args) {
          const rs = await exec(sql, args);
          const row = rs.rows[0];
          return row ? toPlainRow(row as unknown as Record<string, unknown>, rs.columns) : undefined;
        },
        async all(...args) {
          const rs = await exec(sql, args);
          return rs.rows.map((row) => toPlainRow(row as unknown as Record<string, unknown>, rs.columns));
        },
        async run(...args) {
          const rs = await exec(sql, args);
          return { changes: rs.rowsAffected };
        },
      };
    },
  };
}

const SCHEMA_SQL = `
    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      company_name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      address_line TEXT NOT NULL DEFAULT '',
      city TEXT NOT NULL DEFAULT 'New Delhi',
      state TEXT NOT NULL DEFAULT 'Delhi',
      postal_code TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      whatsapp TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      business_hours TEXT NOT NULL DEFAULT '',
      service_areas TEXT NOT NULL DEFAULT '[]',
      about_summary TEXT NOT NULL DEFAULT '',
      seo_default_title TEXT NOT NULL DEFAULT '',
      seo_default_description TEXT NOT NULL DEFAULT '',
      og_default_image TEXT NOT NULL DEFAULT '',
      google_site_verification TEXT NOT NULL DEFAULT '',
      bing_site_verification TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      product_type TEXT NOT NULL DEFAULT '',
      capacity TEXT NOT NULL DEFAULT '',
      material TEXT NOT NULL DEFAULT '',
      extinguishing_agent TEXT NOT NULL DEFAULT '',
      fire_classes TEXT NOT NULL DEFAULT '[]',
      specs_json TEXT NOT NULL DEFAULT '[]',
      applicable_standards TEXT NOT NULL DEFAULT '[]',
      certifications_note TEXT NOT NULL DEFAULT '',
      usage_info TEXT NOT NULL DEFAULT '',
      primary_image TEXT NOT NULL DEFAULT '',
      gallery_images TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'draft',
      verification_status TEXT NOT NULL DEFAULT 'pending_verification',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content_html TEXT NOT NULL,
      content_json TEXT,
      featured_image TEXT NOT NULL DEFAULT '',
      category_id TEXT,
      category_name TEXT NOT NULL DEFAULT 'Fire Safety Awareness',
      tags TEXT NOT NULL DEFAULT '[]',
      author_name TEXT NOT NULL DEFAULT 'Perfect Fire Engineers Technical Desk',
      author_role TEXT NOT NULL DEFAULT 'Fire Safety Engineering Content',
      seo_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      social_image TEXT NOT NULL DEFAULT '',
      canonical_url TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'draft',
      published_at TEXT,
      reading_time_minutes INTEGER NOT NULL DEFAULT 5,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS media (
      id TEXT PRIMARY KEY,
      filename TEXT NOT NULL,
      url TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL DEFAULT 0,
      alt_text TEXT NOT NULL DEFAULT '',
      folder TEXT NOT NULL DEFAULT 'uploads',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      applicable_standards TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'draft',
      verification_note TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      facility_type TEXT NOT NULL,
      location TEXT NOT NULL,
      description TEXT NOT NULL,
      equipment_supplied TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS certifications (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      issuing_body TEXT NOT NULL,
      standard_code TEXT NOT NULL,
      scope TEXT NOT NULL,
      document_url TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      is_standard_reference INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      location TEXT NOT NULL DEFAULT '',
      product_or_service TEXT NOT NULL DEFAULT '',
      quantity TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      source_page TEXT NOT NULL DEFAULT '/',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS content_plans (
      id TEXT PRIMARY KEY,
      topic TEXT NOT NULL,
      cluster_name TEXT NOT NULL DEFAULT 'Cluster A — Fire Extinguishers',
      primary_keyword TEXT NOT NULL DEFAULT '',
      secondary_keywords TEXT NOT NULL DEFAULT '[]',
      search_intent TEXT NOT NULL DEFAULT 'Informational',
      category_name TEXT NOT NULL DEFAULT 'Fire Safety Awareness',
      status TEXT NOT NULL DEFAULT 'idea',
      assigned_author TEXT NOT NULL DEFAULT '',
      technical_reviewer TEXT NOT NULL DEFAULT '',
      target_publish_date TEXT NOT NULL DEFAULT '',
      seo_title TEXT NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      linked_article_id TEXT,
      linked_product_slug TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS analytics_events (
      id TEXT PRIMARY KEY,
      event_type TEXT NOT NULL,
      path TEXT NOT NULL DEFAULT '/',
      source_slug TEXT NOT NULL DEFAULT '',
      target_slug TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
  `;

const globalForDb = globalThis as unknown as {
  __pfeDbPromise?: Promise<Db>;
};

function getDb(): Promise<Db> {
  if (!globalForDb.__pfeDbPromise) {
    globalForDb.__pfeDbPromise = initDb().catch((err) => {
      globalForDb.__pfeDbPromise = undefined;
      throw err;
    });
  }
  return globalForDb.__pfeDbPromise;
}

function createLibsqlClient(): Client {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  if (url) {
    return createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN?.trim() });
  }
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  return createClient({ url: "file:data/perfectfire.db" });
}

async function initDb(): Promise<Db> {
  const client = createLibsqlClient();
  const db = createDb(client);
  await client.execute("PRAGMA foreign_keys = ON;");
  await client.executeMultiple(SCHEMA_SQL);

  await ensureColumn(db, "site_settings", "ga_measurement_id", "TEXT NOT NULL DEFAULT ''");
  await ensureColumn(db, "articles", "featured_image_alt", "TEXT NOT NULL DEFAULT ''");
  await ensureColumn(db, "articles", "cluster_name", "TEXT NOT NULL DEFAULT ''");
  await ensureColumn(db, "articles", "primary_keyword", "TEXT NOT NULL DEFAULT ''");
  await ensureColumn(db, "articles", "secondary_keywords", "TEXT NOT NULL DEFAULT '[]'");
  await ensureColumn(db, "articles", "search_intent", "TEXT NOT NULL DEFAULT 'Informational'");
  await ensureColumn(db, "articles", "reviewer_name", "TEXT NOT NULL DEFAULT ''");
  await ensureColumn(db, "articles", "reviewer_role", "TEXT NOT NULL DEFAULT ''");
  await ensureColumn(db, "articles", "faqs_json", "TEXT NOT NULL DEFAULT '[]'");
  await ensureColumn(db, "articles", "references_json", "TEXT NOT NULL DEFAULT '[]'");
  await ensureColumn(db, "articles", "qc_checklist_json", "TEXT NOT NULL DEFAULT '{}'");

  await seedIfEmpty(db);
  return db;
}

async function ensureColumn(db: Db, table: string, column: string, definition: string) {
  const cols = (await db.prepare(`PRAGMA table_info(${table})`).all()) as { name: string }[];
  if (!cols.some((c) => c.name === column)) {
    await db.client.execute(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

async function seedIfEmpty(db: Db): Promise<void> {
  const now = new Date().toISOString();

  // Site settings
  const settingsCount = await db
    .prepare("SELECT COUNT(*) as c FROM site_settings")
    .get() as { c: number };
  if (settingsCount.c === 0) {
    await db.prepare(
      `INSERT INTO site_settings (
        id, company_name, tagline, address_line, city, state, postal_code,
        phone, whatsapp, email, business_hours, service_areas, about_summary,
        seo_default_title, seo_default_description, og_default_image,
        google_site_verification, bing_site_verification, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      1,
      INITIAL_SITE_SETTINGS.companyName,
      INITIAL_SITE_SETTINGS.tagline,
      INITIAL_SITE_SETTINGS.addressLine,
      INITIAL_SITE_SETTINGS.city,
      INITIAL_SITE_SETTINGS.state,
      INITIAL_SITE_SETTINGS.postalCode,
      INITIAL_SITE_SETTINGS.phone,
      INITIAL_SITE_SETTINGS.whatsapp,
      INITIAL_SITE_SETTINGS.email,
      INITIAL_SITE_SETTINGS.businessHours,
      JSON.stringify(INITIAL_SITE_SETTINGS.serviceAreas),
      INITIAL_SITE_SETTINGS.aboutSummary,
      INITIAL_SITE_SETTINGS.seoDefaultTitle,
      INITIAL_SITE_SETTINGS.seoDefaultDescription,
      INITIAL_SITE_SETTINGS.ogDefaultImage,
      INITIAL_SITE_SETTINGS.googleSiteVerification,
      INITIAL_SITE_SETTINGS.bingSiteVerification,
      now
    );
  }

  // Admin user
  const adminCount = await db
    .prepare("SELECT COUNT(*) as c FROM admin_users")
    .get() as { c: number };
  if (adminCount.c === 0) {
    const email = (process.env.ADMIN_EMAIL || "admin@perfectfireengineers.local").toLowerCase();
    let pass = process.env.ADMIN_PASSWORD?.trim();
    if (!pass) {
      pass = crypto.randomBytes(12).toString("base64url");
      try {
        fs.writeFileSync(
          path.join(process.cwd(), "data", ".bootstrap-admin.txt"),
          `Initial Admin Email: ${email}\nInitial Bootstrap Password: ${pass}\nChange immediately via /admin -> Website Settings.\n`,
          { mode: 0o600 }
        );
        console.warn(`[PFE Bootstrap] Generated initial admin password in data/.bootstrap-admin.txt`);
      } catch {
        // Read-only filesystems (e.g. Vercel): set ADMIN_EMAIL / ADMIN_PASSWORD instead.
        console.warn("[PFE Bootstrap] Could not save generated admin password. Set ADMIN_EMAIL and ADMIN_PASSWORD.");
      }
    }
    await db.prepare(
      `INSERT INTO admin_users (id, email, name, password_hash, role, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      "admin-primary",
      email,
      "Business Administrator",
      hashPassword(pass),
      "admin",
      now
    );
  }

  // Categories
  const catCount = await db.prepare("SELECT COUNT(*) as c FROM categories").get() as {
    c: number;
  };
  if (catCount.c === 0) {
    const insertCat = db.prepare(
      `INSERT INTO categories (id, slug, name, description, created_at) VALUES (?, ?, ?, ?, ?)`
    );
    for (const c of INITIAL_CATEGORIES) {
      await insertCat.run(c.id, c.slug, c.name, c.description, now);
    }
  }

  // Products
  const prodCount = await db.prepare("SELECT COUNT(*) as c FROM products").get() as {
    c: number;
  };
  if (prodCount.c === 0) {
    const insertProd = db.prepare(
      `INSERT INTO products (
        id, slug, name, category, short_description, description, product_type,
        capacity, material, extinguishing_agent, fire_classes, specs_json,
        applicable_standards, certifications_note, usage_info, primary_image,
        gallery_images, status, verification_status, seo_title, seo_description,
        sort_order, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const p of INITIAL_PRODUCTS) {
      await insertProd.run(
        p.id,
        p.slug,
        p.name,
        p.category,
        p.shortDescription,
        p.description,
        p.productType,
        p.capacity,
        p.material,
        p.extinguishingAgent,
        JSON.stringify(p.fireClasses),
        JSON.stringify(p.specs),
        JSON.stringify(p.applicableStandards),
        p.certificationsNote,
        p.usageInfo,
        p.primaryImage,
        JSON.stringify(p.galleryImages),
        p.status,
        p.verificationStatus,
        p.seoTitle,
        p.seoDescription,
        p.sortOrder,
        now,
        now
      );
    }
  }

  // Services
  const srvCount = await db.prepare("SELECT COUNT(*) as c FROM services").get() as {
    c: number;
  };
  if (srvCount.c === 0) {
    const insertSrv = db.prepare(
      `INSERT INTO services (
        id, slug, title, short_description, full_description, applicable_standards,
        status, verification_note, sort_order, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const s of INITIAL_SERVICES) {
      await insertSrv.run(
        s.id,
        s.slug,
        s.title,
        s.shortDescription,
        s.fullDescription,
        JSON.stringify(s.applicableStandards),
        s.status,
        s.verificationNote,
        s.sortOrder,
        now,
        now
      );
    }
  }

  // Certifications & standards
  const certCount = await db
    .prepare("SELECT COUNT(*) as c FROM certifications")
    .get() as { c: number };
  if (certCount.c === 0) {
    const insertCert = db.prepare(
      `INSERT INTO certifications (
        id, title, issuing_body, standard_code, scope, document_url, image_url,
        is_standard_reference, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const cert of INITIAL_CERTIFICATIONS) {
      await insertCert.run(
        cert.id,
        cert.title,
        cert.issuingBody,
        cert.standardCode,
        cert.scope,
        cert.documentUrl,
        cert.imageUrl,
        cert.isStandardReference ? 1 : 0,
        cert.status,
        now,
        now
      );
    }
  }

  // Projects (draft templates)
  const projCount = await db.prepare("SELECT COUNT(*) as c FROM projects").get() as {
    c: number;
  };
  if (projCount.c === 0) {
    const insertProj = db.prepare(
      `INSERT INTO projects (
        id, slug, title, facility_type, location, description, equipment_supplied,
        image_url, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const pr of INITIAL_PROJECTS) {
      await insertProj.run(
        pr.id,
        pr.slug,
        pr.title,
        pr.facilityType,
        pr.location,
        pr.description,
        pr.equipmentSupplied,
        pr.imageUrl,
        pr.status,
        now,
        now
      );
    }
  }

  // Articles (seed if empty, or enrich existing initial articles with SEO cluster data)
  const artCount = await db.prepare("SELECT COUNT(*) as c FROM articles").get() as {
    c: number;
  };
  if (artCount.c === 0) {
    const insertArt = db.prepare(
      `INSERT INTO articles (
        id, slug, title, excerpt, content_html, content_json, featured_image,
        featured_image_alt, category_id, category_name, cluster_name,
        primary_keyword, secondary_keywords, search_intent, tags,
        author_name, author_role, reviewer_name, reviewer_role,
        faqs_json, references_json, qc_checklist_json,
        seo_title, meta_description, social_image, canonical_url,
        status, published_at, reading_time_minutes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const a of INITIAL_ARTICLES) {
      const seoTitle = "seoTitle" in a ? a.seoTitle : a.title;
      const metaDescription = "metaDescription" in a ? a.metaDescription : a.excerpt;
      await insertArt.run(
        a.id,
        a.slug,
        a.title,
        a.excerpt,
        a.contentHtml.trim(),
        null,
        a.featuredImage,
        a.featuredImageAlt,
        a.categoryId,
        a.categoryName,
        a.clusterName,
        a.primaryKeyword,
        JSON.stringify(a.secondaryKeywords),
        a.searchIntent,
        JSON.stringify(a.tags),
        a.authorName,
        a.authorRole,
        a.reviewerName,
        a.reviewerRole,
        JSON.stringify(a.faqs),
        JSON.stringify(a.references),
        JSON.stringify(a.qcChecklist),
        seoTitle,
        metaDescription,
        a.featuredImage,
        "",
        a.status,
        a.publishedAt,
        a.readingTimeMinutes,
        now,
        now
      );
    }
  } else {
    // Upgrade existing seeded articles if cluster_name wasn't populated yet
    const updateSeeded = db.prepare(
      `UPDATE articles SET
        content_html = ?, featured_image_alt = ?, cluster_name = ?,
        primary_keyword = ?, secondary_keywords = ?, search_intent = ?,
        reviewer_name = ?, reviewer_role = ?, faqs_json = ?,
        references_json = ?, qc_checklist_json = ?
       WHERE id = ? AND (cluster_name IS NULL OR cluster_name = '')`
    );
    for (const a of INITIAL_ARTICLES) {
      await updateSeeded.run(
        a.contentHtml.trim(),
        a.featuredImageAlt,
        a.clusterName,
        a.primaryKeyword,
        JSON.stringify(a.secondaryKeywords),
        a.searchIntent,
        a.reviewerName,
        a.reviewerRole,
        JSON.stringify(a.faqs),
        JSON.stringify(a.references),
        JSON.stringify(a.qcChecklist),
        a.id
      );
    }
  }

  // Content Plans (SEO Content Planner)
  const planCount = await db.prepare("SELECT COUNT(*) as c FROM content_plans").get() as {
    c: number;
  };
  if (planCount.c === 0) {
    const insertPlan = db.prepare(
      `INSERT INTO content_plans (
        id, topic, cluster_name, primary_keyword, secondary_keywords,
        search_intent, category_name, status, assigned_author, technical_reviewer,
        target_publish_date, seo_title, meta_description, linked_article_id,
        linked_product_slug, notes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const cp of INITIAL_CONTENT_PLANS) {
      await insertPlan.run(
        cp.id,
        cp.topic,
        cp.clusterName,
        cp.primaryKeyword,
        JSON.stringify(cp.secondaryKeywords),
        cp.searchIntent,
        cp.categoryName,
        cp.status,
        cp.assignedAuthor,
        cp.technicalReviewer,
        cp.targetPublishDate,
        cp.seoTitle,
        cp.metaDescription,
        cp.linkedArticleId,
        cp.linkedProductSlug,
        cp.notes,
        now,
        now
      );
    }
  }

  // Media library initial seed (built-in visual assets)
  const mediaCount = await db.prepare("SELECT COUNT(*) as c FROM media").get() as {
    c: number;
  };
  if (mediaCount.c === 0) {
    const builtinImages = [
      { file: "hero-fire-protection.jpg", alt: "Industrial fire protection pipework and brass sprinkler manifold" },
      { file: "product-co2-extinguisher.jpg", alt: "CO2 fire extinguisher with brass valve and black discharge horn" },
      { file: "product-dry-powder-extinguisher.jpg", alt: "Stainless steel and red dry powder fire extinguisher with pressure gauge" },
      { file: "product-foam-extinguisher.jpg", alt: "Mechanical foam fire extinguisher with aspirating spray nozzle" },
      { file: "product-water-mist.jpg", alt: "Stainless steel portable water-mist fire suppression cylinder" },
      { file: "prod-co2-6kg-draft.jpg", alt: "Draft specification plate for 6 kg mild steel CO2 extinguisher" },
      { file: "prod-ss-powder-12kg-draft.jpg", alt: "Draft specification plate for 12 kg stainless steel dry powder extinguisher" },
      { file: "about-engineering.jpg", alt: "Fire safety engineers inspecting plant room pressure manifold" },
      { file: "app-commercial-office.jpg", alt: "Modern commercial office lobby with ceiling fire sprinklers" },
      { file: "app-commercial-building.jpg", alt: "Multi-storey commercial tower atrium with recessed fire hose reel" },
      { file: "app-showroom-retail.jpg", alt: "Retail showroom fire protection layout schematic" },
      { file: "app-warehouse-industrial.jpg", alt: "High-bay industrial warehouse with overhead sprinkler piping" },
      { file: "app-industrial-plant.jpg", alt: "Industrial manufacturing floor hazard zoning schematic" },
      { file: "app-residential-complex.jpg", alt: "Residential tower and basement parking safety schematic" },
      { file: "blog-fire-classes.jpg", alt: "Fire engineering technical blueprints and brass pressure gauge" },
      { file: "blog-co2-vs-abc.jpg", alt: "CO2 extinguisher mounted in server and electrical switchgear room" },
      { file: "blog-office-safety-photo.jpg", alt: "Office floor plate extinguisher zoning schematic" },
      { file: "blog-nbc-commercial-photo.jpg", alt: "Commercial building NBC Part 4 compliance schematic" },
      { file: "blog-capacity-trolley-photo.jpg", alt: "Portable and wheeled extinguisher capacity comparison schematic" },
      { file: "blog-warehouse-mistakes-photo.jpg", alt: "Warehouse rack aisle and charging bay safety schematic" },
      { file: "blog-inspection.jpg", alt: "Close-up inspection of extinguisher pressure gauge in green zone" },
      { file: "blog-fire-classes-guide-photo.jpg", alt: "Indian Standard Fire Classes A B C D F agent selection matrix" },
    ];
    const insertMedia = db.prepare(
      `INSERT INTO media (id, filename, url, mime_type, size_bytes, alt_text, folder, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const item of builtinImages) {
      const fullPath = path.join(process.cwd(), "public", "images", item.file);
      const sizeBytes = fs.existsSync(fullPath) ? fs.statSync(fullPath).size : 0;
      await insertMedia.run(
        `media-${item.file}`,
        item.file,
        `/images/${item.file}`,
        "image/jpeg",
        sizeBytes,
        item.alt,
        "stock",
        now
      );
    }
  }

  // Upgrade previously seeded overly long SEO descriptions & duplicated brand suffixes
  await db.prepare(
    `UPDATE site_settings
     SET seo_default_description = ?
     WHERE seo_default_description LIKE 'Fire extinguisher equipment supply and technical guidance for offices, warehouses, commercial buildings, and industrial facilities across India.%'`
  ).run(INITIAL_SITE_SETTINGS.seoDefaultDescription);

  await db.prepare(
    `UPDATE products
     SET seo_title = REPLACE(seo_title, ' — Perfect Fire Engineers', '')
     WHERE seo_title LIKE '% — Perfect Fire Engineers'`
  ).run();
}

function parseJson<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// ---------- SITE SETTINGS ----------
export async function getSiteSettings(): Promise<SiteSettings> {
  const db = await getDb();
  const row = await db.prepare("SELECT * FROM site_settings WHERE id = 1").get() as Record<string, unknown>;
  return {
    id: 1,
    companyName: String(row.company_name || "Perfect Fire Engineers"),
    tagline: String(row.tagline || ""),
    addressLine: String(row.address_line || ""),
    city: String(row.city || "New Delhi"),
    state: String(row.state || "Delhi"),
    postalCode: String(row.postal_code || ""),
    phone: String(row.phone || ""),
    whatsapp: String(row.whatsapp || ""),
    email: String(row.email || ""),
    businessHours: String(row.business_hours || ""),
    serviceAreas: parseJson<string[]>(String(row.service_areas || "[]"), []),
    aboutSummary: String(row.about_summary || ""),
    seoDefaultTitle: String(row.seo_default_title || ""),
    seoDefaultDescription: String(row.seo_default_description || ""),
    ogDefaultImage: String(row.og_default_image || "/images/hero-fire-protection.jpg"),
    googleSiteVerification: String(row.google_site_verification || ""),
    bingSiteVerification: String(row.bing_site_verification || ""),
    gaMeasurementId: String(row.ga_measurement_id || ""),
    updatedAt: String(row.updated_at || ""),
  };
}

export async function updateSiteSettings(input: Partial<SiteSettings>): Promise<SiteSettings> {
  const db = await getDb();
  const current = await getSiteSettings();
  const next = { ...current, ...input, updatedAt: new Date().toISOString() };
  await db.prepare(
    `UPDATE site_settings SET
      company_name = ?, tagline = ?, address_line = ?, city = ?, state = ?,
      postal_code = ?, phone = ?, whatsapp = ?, email = ?, business_hours = ?,
      service_areas = ?, about_summary = ?, seo_default_title = ?,
      seo_default_description = ?, og_default_image = ?,
      google_site_verification = ?, bing_site_verification = ?,
      ga_measurement_id = ?, updated_at = ?
     WHERE id = 1`
  ).run(
    next.companyName,
    next.tagline,
    next.addressLine,
    next.city,
    next.state,
    next.postalCode,
    next.phone,
    next.whatsapp,
    next.email,
    next.businessHours,
    JSON.stringify(next.serviceAreas),
    next.aboutSummary,
    next.seoDefaultTitle,
    next.seoDefaultDescription,
    next.ogDefaultImage,
    next.googleSiteVerification,
    next.bingSiteVerification,
    next.gaMeasurementId,
    next.updatedAt
  );
  return await getSiteSettings();
}

// ---------- PRODUCTS ----------
function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    category: String(row.category),
    shortDescription: String(row.short_description),
    description: String(row.description),
    productType: String(row.product_type || ""),
    capacity: String(row.capacity || ""),
    material: String(row.material || ""),
    extinguishingAgent: String(row.extinguishing_agent || ""),
    fireClasses: parseJson<string[]>(String(row.fire_classes || "[]"), []),
    specs: parseJson(String(row.specs_json || "[]"), []),
    applicableStandards: parseJson<string[]>(String(row.applicable_standards || "[]"), []),
    certificationsNote: String(row.certifications_note || ""),
    usageInfo: String(row.usage_info || ""),
    primaryImage: String(row.primary_image || ""),
    galleryImages: parseJson<string[]>(String(row.gallery_images || "[]"), []),
    status: row.status === "published" ? "published" : "draft",
    verificationStatus:
      row.verification_status === "verified" ? "verified" : "pending_verification",
    seoTitle: String(row.seo_title || ""),
    seoDescription: String(row.seo_description || ""),
    sortOrder: Number(row.sort_order || 0),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function listProducts(includeDrafts = false): Promise<Product[]> {
  const db = await getDb();
  const rows = (
    includeDrafts
      ? await db.prepare("SELECT * FROM products ORDER BY sort_order ASC, created_at DESC").all()
      : await db
          .prepare(
            "SELECT * FROM products WHERE status = 'published' ORDER BY sort_order ASC, created_at DESC"
          )
          .all()
  ) as Record<string, unknown>[];
  return rows.map(mapProduct);
}

export async function getProductBySlug(slug: string, includeDrafts = false): Promise<Product | null> {
  const db = await getDb();
  const row = (
    includeDrafts
      ? await db.prepare("SELECT * FROM products WHERE slug = ?").get(slug)
      : await db.prepare("SELECT * FROM products WHERE slug = ? AND status = 'published'").get(slug)
  ) as Record<string, unknown> | undefined;
  return row ? mapProduct(row) : null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const db = await getDb();
  const row = await db.prepare("SELECT * FROM products WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  return row ? mapProduct(row) : null;
}

export async function upsertProduct(
  input: Omit<Product, "id" | "createdAt" | "updatedAt"> & { id?: string }
): Promise<Product> {
  const db = await getDb();
  const now = new Date().toISOString();
  const existing = input.id ? await getProductById(input.id) : null;
  const id = existing ? existing.id : input.id || `prod-${crypto.randomUUID().slice(0, 8)}`;

  if (existing) {
    await db.prepare(
      `UPDATE products SET
        slug = ?, name = ?, category = ?, short_description = ?, description = ?,
        product_type = ?, capacity = ?, material = ?, extinguishing_agent = ?,
        fire_classes = ?, specs_json = ?, applicable_standards = ?,
        certifications_note = ?, usage_info = ?, primary_image = ?,
        gallery_images = ?, status = ?, verification_status = ?,
        seo_title = ?, seo_description = ?, sort_order = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      input.slug,
      input.name,
      input.category,
      input.shortDescription,
      input.description,
      input.productType,
      input.capacity,
      input.material,
      input.extinguishingAgent,
      JSON.stringify(input.fireClasses),
      JSON.stringify(input.specs),
      JSON.stringify(input.applicableStandards),
      input.certificationsNote,
      input.usageInfo,
      input.primaryImage,
      JSON.stringify(input.galleryImages),
      input.status,
      input.verificationStatus,
      input.seoTitle,
      input.seoDescription,
      input.sortOrder,
      now,
      id
    );
  } else {
    await db.prepare(
      `INSERT INTO products (
        id, slug, name, category, short_description, description, product_type,
        capacity, material, extinguishing_agent, fire_classes, specs_json,
        applicable_standards, certifications_note, usage_info, primary_image,
        gallery_images, status, verification_status, seo_title, seo_description,
        sort_order, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      input.slug,
      input.name,
      input.category,
      input.shortDescription,
      input.description,
      input.productType,
      input.capacity,
      input.material,
      input.extinguishingAgent,
      JSON.stringify(input.fireClasses),
      JSON.stringify(input.specs),
      JSON.stringify(input.applicableStandards),
      input.certificationsNote,
      input.usageInfo,
      input.primaryImage,
      JSON.stringify(input.galleryImages),
      input.status,
      input.verificationStatus,
      input.seoTitle,
      input.seoDescription,
      input.sortOrder,
      now,
      now
    );
  }
  return (await getProductById(id))!;
}

export async function deleteProduct(id: string): Promise<void> {
  const db = await getDb();
  await db.prepare("DELETE FROM products WHERE id = ?").run(id);
}

// ---------- CATEGORIES ----------
export async function listCategories(): Promise<Category[]> {
  const db = await getDb();
  const rows = await db
    .prepare("SELECT * FROM categories ORDER BY name ASC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    name: String(r.name),
    description: String(r.description || ""),
    createdAt: String(r.created_at),
  }));
}

export async function createCategory(input: { name: string; slug: string; description?: string }): Promise<Category> {
  const db = await getDb();
  const id = `cat-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  await db.prepare(
    "INSERT INTO categories (id, slug, name, description, created_at) VALUES (?, ?, ?, ?, ?)"
  ).run(id, input.slug, input.name, input.description || "", now);
  return {
    id,
    slug: input.slug,
    name: input.name,
    description: input.description || "",
    createdAt: now,
  };
}

export async function deleteCategory(id: string): Promise<void> {
  const db = await getDb();
  await db.prepare("DELETE FROM categories WHERE id = ?").run(id);
}

// ---------- ARTICLES ----------
function mapArticle(row: Record<string, unknown>): Article {
  const qc = parseJson<Partial<PublishingQcChecklist>>(
    String(row.qc_checklist_json || "{}"),
    {}
  );
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt),
    contentHtml: String(row.content_html),
    contentJson: row.content_json ? String(row.content_json) : null,
    featuredImage: String(row.featured_image || ""),
    featuredImageAlt: String(row.featured_image_alt || ""),
    categoryId: row.category_id ? String(row.category_id) : null,
    categoryName: String(row.category_name || "Fire Safety Awareness"),
    clusterName: String(row.cluster_name || "Cluster A — Fire Extinguishers"),
    primaryKeyword: String(row.primary_keyword || ""),
    secondaryKeywords: parseJson<string[]>(String(row.secondary_keywords || "[]"), []),
    searchIntent: (String(row.search_intent || "Informational") as SearchIntent) || "Informational",
    tags: parseJson<string[]>(String(row.tags || "[]"), []),
    authorName: String(row.author_name || "Perfect Fire Engineers Editorial Desk"),
    authorRole: String(row.author_role || ""),
    reviewerName: String(row.reviewer_name || "Technical Fire Safety Reviewer"),
    reviewerRole: String(row.reviewer_role || "Standards & Product Verification"),
    faqs: parseJson<ArticleFaq[]>(String(row.faqs_json || "[]"), []),
    references: parseJson<ArticleReference[]>(String(row.references_json || "[]"), []),
    qcChecklist: { ...DEFAULT_QC_EMPTY, ...qc },
    seoTitle: String(row.seo_title || ""),
    metaDescription: String(row.meta_description || ""),
    socialImage: String(row.social_image || ""),
    canonicalUrl: String(row.canonical_url || ""),
    status: row.status === "published" ? "published" : "draft",
    publishedAt: row.published_at ? String(row.published_at) : null,
    readingTimeMinutes: Number(row.reading_time_minutes || 5),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function listArticles(options?: {
  includeDrafts?: boolean;
  categorySlug?: string;
  limit?: number;
}): Promise<Article[]> {
  const db = await getDb();
  const includeDrafts = options?.includeDrafts ?? false;
  let sql = `SELECT a.* FROM articles a`;
  const params: (string | number)[] = [];
  const conditions: string[] = [];

  if (!includeDrafts) {
    conditions.push("a.status = 'published'");
  }
  if (options?.categorySlug) {
    sql += " LEFT JOIN categories c ON a.category_id = c.id";
    conditions.push("(c.slug = ? OR lower(replace(a.category_name, ' ', '-')) = ?)");
    params.push(options.categorySlug, options.categorySlug.toLowerCase());
  }
  if (conditions.length > 0) {
    sql += " WHERE " + conditions.join(" AND ");
  }
  sql += " ORDER BY COALESCE(a.published_at, a.updated_at) DESC, a.created_at DESC";
  if (options?.limit) {
    sql += " LIMIT ?";
    params.push(options.limit);
  }

  const rows = await db.prepare(sql).all(...params) as Record<string, unknown>[];
  return rows.map(mapArticle);
}

export async function getArticleBySlug(slug: string, includeDrafts = false): Promise<Article | null> {
  const db = await getDb();
  const row = (
    includeDrafts
      ? await db.prepare("SELECT * FROM articles WHERE slug = ?").get(slug)
      : await db.prepare("SELECT * FROM articles WHERE slug = ? AND status = 'published'").get(slug)
  ) as Record<string, unknown> | undefined;
  return row ? mapArticle(row) : null;
}

export async function getArticleById(id: string): Promise<Article | null> {
  const db = await getDb();
  const row = await db.prepare("SELECT * FROM articles WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  return row ? mapArticle(row) : null;
}

export function estimateReadingTime(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ").trim();
  const words = text ? text.split(/\s+/).length : 0;
  return Math.max(1, Math.round(words / 200));
}

export async function upsertArticle(
  input: Omit<Article, "id" | "createdAt" | "updatedAt" | "readingTimeMinutes"> & {
    id?: string;
    readingTimeMinutes?: number;
  }
): Promise<Article> {
  const db = await getDb();
  const now = new Date().toISOString();
  const existing = input.id ? await getArticleById(input.id) : null;
  const id = existing ? existing.id : input.id || `art-${crypto.randomUUID().slice(0, 8)}`;

  const publishedAt =
    input.status === "published"
      ? input.publishedAt || existing?.publishedAt || now
      : input.publishedAt || null;

  const readingTime = input.readingTimeMinutes || estimateReadingTime(input.contentHtml);

  // Resolve categoryName from categoryId if provided
  let categoryName = input.categoryName || "Fire Safety Awareness";
  if (input.categoryId) {
    const catRow = await db
      .prepare("SELECT name FROM categories WHERE id = ?")
      .get(input.categoryId) as { name: string } | undefined;
    if (catRow) categoryName = catRow.name;
  }

  if (existing) {
    await db.prepare(
      `UPDATE articles SET
        slug = ?, title = ?, excerpt = ?, content_html = ?, content_json = ?,
        featured_image = ?, featured_image_alt = ?, category_id = ?, category_name = ?,
        cluster_name = ?, primary_keyword = ?, secondary_keywords = ?, search_intent = ?,
        tags = ?, author_name = ?, author_role = ?, reviewer_name = ?, reviewer_role = ?,
        faqs_json = ?, references_json = ?, qc_checklist_json = ?,
        seo_title = ?, meta_description = ?, social_image = ?, canonical_url = ?,
        status = ?, published_at = ?, reading_time_minutes = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      input.slug,
      input.title,
      input.excerpt,
      input.contentHtml,
      input.contentJson ?? null,
      input.featuredImage,
      input.featuredImageAlt || "",
      input.categoryId ?? null,
      categoryName,
      input.clusterName || "Cluster A — Fire Extinguishers",
      input.primaryKeyword || "",
      JSON.stringify(input.secondaryKeywords || []),
      input.searchIntent || "Informational",
      JSON.stringify(input.tags),
      input.authorName,
      input.authorRole,
      input.reviewerName || "Technical Fire Safety Reviewer",
      input.reviewerRole || "Standards & Product Verification",
      JSON.stringify(input.faqs || []),
      JSON.stringify(input.references || []),
      JSON.stringify(input.qcChecklist || DEFAULT_QC_EMPTY),
      input.seoTitle,
      input.metaDescription,
      input.socialImage || input.featuredImage,
      input.canonicalUrl,
      input.status,
      publishedAt,
      readingTime,
      now,
      id
    );
  } else {
    await db.prepare(
      `INSERT INTO articles (
        id, slug, title, excerpt, content_html, content_json, featured_image,
        featured_image_alt, category_id, category_name, cluster_name,
        primary_keyword, secondary_keywords, search_intent, tags,
        author_name, author_role, reviewer_name, reviewer_role,
        faqs_json, references_json, qc_checklist_json,
        seo_title, meta_description, social_image, canonical_url,
        status, published_at, reading_time_minutes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      input.slug,
      input.title,
      input.excerpt,
      input.contentHtml,
      input.contentJson ?? null,
      input.featuredImage,
      input.featuredImageAlt || "",
      input.categoryId ?? null,
      categoryName,
      input.clusterName || "Cluster A — Fire Extinguishers",
      input.primaryKeyword || "",
      JSON.stringify(input.secondaryKeywords || []),
      input.searchIntent || "Informational",
      JSON.stringify(input.tags),
      input.authorName,
      input.authorRole,
      input.reviewerName || "Technical Fire Safety Reviewer",
      input.reviewerRole || "Standards & Product Verification",
      JSON.stringify(input.faqs || []),
      JSON.stringify(input.references || []),
      JSON.stringify(input.qcChecklist || DEFAULT_QC_EMPTY),
      input.seoTitle,
      input.metaDescription,
      input.socialImage || input.featuredImage,
      input.canonicalUrl,
      input.status,
      publishedAt,
      readingTime,
      now,
      now
    );
  }
  return (await getArticleById(id))!;
}

export async function deleteArticle(id: string): Promise<void> {
  const db = await getDb();
  await db.prepare("DELETE FROM articles WHERE id = ?").run(id);
}

// ---------- MEDIA ----------
export async function listMedia(): Promise<MediaItem[]> {
  const db = await getDb();
  const rows = await db
    .prepare("SELECT * FROM media ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    filename: String(r.filename),
    url: String(r.url),
    mimeType: String(r.mime_type),
    sizeBytes: Number(r.size_bytes || 0),
    altText: String(r.alt_text || ""),
    folder: String(r.folder || "uploads"),
    createdAt: String(r.created_at),
  }));
}

export async function addMediaRecord(input: Omit<MediaItem, "id" | "createdAt">): Promise<MediaItem> {
  const db = await getDb();
  const id = `media-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  await db.prepare(
    `INSERT INTO media (id, filename, url, mime_type, size_bytes, alt_text, folder, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    input.filename,
    input.url,
    input.mimeType,
    input.sizeBytes,
    input.altText,
    input.folder,
    now
  );
  return { id, ...input, createdAt: now };
}

export async function getMediaById(id: string): Promise<MediaItem | null> {
  const db = await getDb();
  const r = await db.prepare("SELECT * FROM media WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!r) return null;
  return {
    id: String(r.id),
    filename: String(r.filename),
    url: String(r.url),
    mimeType: String(r.mime_type),
    sizeBytes: Number(r.size_bytes || 0),
    altText: String(r.alt_text || ""),
    folder: String(r.folder || "uploads"),
    createdAt: String(r.created_at),
  };
}

export async function deleteMediaRecord(id: string): Promise<void> {
  const db = await getDb();
  await db.prepare("DELETE FROM media WHERE id = ?").run(id);
}

// ---------- SERVICES ----------
export async function listServices(includeDrafts = false): Promise<ServiceItem[]> {
  const db = await getDb();
  const rows = (
    includeDrafts
      ? await db.prepare("SELECT * FROM services ORDER BY sort_order ASC, created_at DESC").all()
      : await db
          .prepare(
            "SELECT * FROM services WHERE status = 'published' ORDER BY sort_order ASC, created_at DESC"
          )
          .all()
  ) as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    shortDescription: String(r.short_description),
    fullDescription: String(r.full_description),
    applicableStandards: parseJson<string[]>(String(r.applicable_standards || "[]"), []),
    status: r.status === "published" ? "published" : "draft",
    verificationNote: String(r.verification_note || ""),
    sortOrder: Number(r.sort_order || 0),
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  }));
}

export async function upsertService(
  input: Omit<ServiceItem, "id" | "createdAt" | "updatedAt"> & { id?: string }
): Promise<ServiceItem> {
  const db = await getDb();
  const now = new Date().toISOString();
  const id = input.id || `srv-${crypto.randomUUID().slice(0, 8)}`;
  const existing = await db.prepare("SELECT id FROM services WHERE id = ?").get(id);
  if (existing) {
    await db.prepare(
      `UPDATE services SET
        slug = ?, title = ?, short_description = ?, full_description = ?,
        applicable_standards = ?, status = ?, verification_note = ?,
        sort_order = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      input.slug,
      input.title,
      input.shortDescription,
      input.fullDescription,
      JSON.stringify(input.applicableStandards),
      input.status,
      input.verificationNote,
      input.sortOrder,
      now,
      id
    );
  } else {
    await db.prepare(
      `INSERT INTO services (
        id, slug, title, short_description, full_description, applicable_standards,
        status, verification_note, sort_order, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      input.slug,
      input.title,
      input.shortDescription,
      input.fullDescription,
      JSON.stringify(input.applicableStandards),
      input.status,
      input.verificationNote,
      input.sortOrder,
      now,
      now
    );
  }
  const row = await db.prepare("SELECT * FROM services WHERE id = ?").get(id) as Record<string, unknown>;
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    shortDescription: String(row.short_description),
    fullDescription: String(row.full_description),
    applicableStandards: parseJson<string[]>(String(row.applicable_standards || "[]"), []),
    status: row.status === "published" ? "published" : "draft",
    verificationNote: String(row.verification_note || ""),
    sortOrder: Number(row.sort_order || 0),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

// ---------- PROJECTS ----------
export async function listProjects(includeDrafts = false): Promise<ProjectItem[]> {
  const db = await getDb();
  const rows = (
    includeDrafts
      ? await db.prepare("SELECT * FROM projects ORDER BY created_at DESC").all()
      : await db
          .prepare("SELECT * FROM projects WHERE status = 'published' ORDER BY created_at DESC")
          .all()
  ) as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    facilityType: String(r.facility_type),
    location: String(r.location),
    description: String(r.description),
    equipmentSupplied: String(r.equipment_supplied || ""),
    imageUrl: String(r.image_url || ""),
    status: r.status === "published" ? "published" : "draft",
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  }));
}

export async function upsertProject(
  input: Omit<ProjectItem, "id" | "createdAt" | "updatedAt"> & { id?: string }
): Promise<ProjectItem> {
  const db = await getDb();
  const now = new Date().toISOString();
  const id = input.id || `proj-${crypto.randomUUID().slice(0, 8)}`;
  const existing = await db.prepare("SELECT id FROM projects WHERE id = ?").get(id);
  if (existing) {
    await db.prepare(
      `UPDATE projects SET
        slug = ?, title = ?, facility_type = ?, location = ?, description = ?,
        equipment_supplied = ?, image_url = ?, status = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      input.slug,
      input.title,
      input.facilityType,
      input.location,
      input.description,
      input.equipmentSupplied,
      input.imageUrl,
      input.status,
      now,
      id
    );
  } else {
    await db.prepare(
      `INSERT INTO projects (
        id, slug, title, facility_type, location, description, equipment_supplied,
        image_url, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      input.slug,
      input.title,
      input.facilityType,
      input.location,
      input.description,
      input.equipmentSupplied,
      input.imageUrl,
      input.status,
      now,
      now
    );
  }
  const row = await db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Record<string, unknown>;
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    facilityType: String(row.facility_type),
    location: String(row.location),
    description: String(row.description),
    equipmentSupplied: String(row.equipment_supplied || ""),
    imageUrl: String(row.image_url || ""),
    status: row.status === "published" ? "published" : "draft",
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

// ---------- CERTIFICATIONS ----------
export async function listCertifications(includeDrafts = false): Promise<CertificationItem[]> {
  const db = await getDb();
  const rows = (
    includeDrafts
      ? await db.prepare("SELECT * FROM certifications ORDER BY is_standard_reference DESC, created_at DESC").all()
      : await db
          .prepare(
            "SELECT * FROM certifications WHERE status = 'published' ORDER BY is_standard_reference DESC, created_at DESC"
          )
          .all()
  ) as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    title: String(r.title),
    issuingBody: String(r.issuing_body),
    standardCode: String(r.standard_code),
    scope: String(r.scope),
    documentUrl: String(r.document_url || ""),
    imageUrl: String(r.image_url || ""),
    isStandardReference: Boolean(r.is_standard_reference),
    status: r.status === "published" ? "published" : "draft",
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  }));
}

export async function upsertCertification(
  input: Omit<CertificationItem, "id" | "createdAt" | "updatedAt"> & { id?: string }
): Promise<CertificationItem> {
  const db = await getDb();
  const now = new Date().toISOString();
  const id = input.id || `cert-${crypto.randomUUID().slice(0, 8)}`;
  const existing = await db.prepare("SELECT id FROM certifications WHERE id = ?").get(id);
  if (existing) {
    await db.prepare(
      `UPDATE certifications SET
        title = ?, issuing_body = ?, standard_code = ?, scope = ?,
        document_url = ?, image_url = ?, is_standard_reference = ?,
        status = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      input.title,
      input.issuingBody,
      input.standardCode,
      input.scope,
      input.documentUrl,
      input.imageUrl,
      input.isStandardReference ? 1 : 0,
      input.status,
      now,
      id
    );
  } else {
    await db.prepare(
      `INSERT INTO certifications (
        id, title, issuing_body, standard_code, scope, document_url, image_url,
        is_standard_reference, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      input.title,
      input.issuingBody,
      input.standardCode,
      input.scope,
      input.documentUrl,
      input.imageUrl,
      input.isStandardReference ? 1 : 0,
      input.status,
      now,
      now
    );
  }
  const row = await db.prepare("SELECT * FROM certifications WHERE id = ?").get(id) as Record<string, unknown>;
  return {
    id: String(row.id),
    title: String(row.title),
    issuingBody: String(row.issuing_body),
    standardCode: String(row.standard_code),
    scope: String(row.scope),
    documentUrl: String(row.document_url || ""),
    imageUrl: String(row.image_url || ""),
    isStandardReference: Boolean(row.is_standard_reference),
    status: row.status === "published" ? "published" : "draft",
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

// ---------- ENQUIRIES ----------
/** Enquiries from this phone number since the given time (spam guard). */
export async function countRecentEnquiriesByPhone(phone: string, sinceIso: string): Promise<number> {
  const db = await getDb();
  const row = (await db
    .prepare("SELECT COUNT(*) as c FROM enquiries WHERE phone = ? AND created_at >= ?")
    .get(phone, sinceIso)) as { c: number } | undefined;
  return Number(row?.c ?? 0);
}

export async function createEnquiry(
  input: Omit<EnquiryItem, "id" | "status" | "createdAt">
): Promise<EnquiryItem> {
  const db = await getDb();
  const id = `enq-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  await db.prepare(
    `INSERT INTO enquiries (
      id, name, company, phone, email, location, product_or_service,
      quantity, message, source_page, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)`
  ).run(
    id,
    input.name,
    input.company,
    input.phone,
    input.email,
    input.location,
    input.productOrService,
    input.quantity,
    input.message,
    input.sourcePage,
    now
  );
  await recordAnalyticsEvent({
    eventType: "quote_submitted",
    path: input.sourcePage || "/contact",
    sourceSlug: input.sourcePage || "/contact",
    targetSlug: input.productOrService || "general",
  });
  return { id, ...input, status: "new", createdAt: now };
}

export async function listEnquiries(): Promise<EnquiryItem[]> {
  const db = await getDb();
  const rows = await db
    .prepare("SELECT * FROM enquiries ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    company: String(r.company || ""),
    phone: String(r.phone),
    email: String(r.email),
    location: String(r.location || ""),
    productOrService: String(r.product_or_service || ""),
    quantity: String(r.quantity || ""),
    message: String(r.message),
    sourcePage: String(r.source_page || "/"),
    status: (r.status as EnquiryItem["status"]) || "new",
    createdAt: String(r.created_at),
  }));
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryItem["status"]
): Promise<void> {
  const db = await getDb();
  await db.prepare("UPDATE enquiries SET status = ? WHERE id = ?").run(status, id);
}

// ---------- ADMIN USERS ----------
export async function findAdminByEmail(
  email: string
): Promise<(AdminUser & { passwordHash: string }) | null> {
  const db = await getDb();
  const row = await db
    .prepare("SELECT * FROM admin_users WHERE lower(email) = lower(?)")
    .get(email.trim()) as Record<string, unknown> | undefined;
  if (!row) return null;
  return {
    id: String(row.id),
    email: String(row.email),
    name: String(row.name),
    passwordHash: String(row.password_hash),
    role: row.role === "editor" ? "editor" : "admin",
    createdAt: String(row.created_at),
  };
}

export async function updateAdminPassword(userId: string, newPassword: string): Promise<void> {
  const db = await getDb();
  await db.prepare("UPDATE admin_users SET password_hash = ? WHERE id = ?").run(
    hashPassword(newPassword),
    userId
  );
}

// ---------- CONTENT PLANNER ----------
function mapContentPlan(row: Record<string, unknown>): ContentPlanItem {
  return {
    id: String(row.id),
    topic: String(row.topic),
    clusterName: String(row.cluster_name || "Cluster A — Fire Extinguishers"),
    primaryKeyword: String(row.primary_keyword || ""),
    secondaryKeywords: parseJson<string[]>(String(row.secondary_keywords || "[]"), []),
    searchIntent: (String(row.search_intent || "Informational") as SearchIntent) || "Informational",
    categoryName: String(row.category_name || "Fire Safety Awareness"),
    status: (String(row.status || "idea") as ContentPlanStatus) || "idea",
    assignedAuthor: String(row.assigned_author || ""),
    technicalReviewer: String(row.technical_reviewer || ""),
    targetPublishDate: String(row.target_publish_date || ""),
    seoTitle: String(row.seo_title || ""),
    metaDescription: String(row.meta_description || ""),
    linkedArticleId: row.linked_article_id ? String(row.linked_article_id) : null,
    linkedProductSlug: String(row.linked_product_slug || ""),
    notes: String(row.notes || ""),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function listContentPlans(): Promise<ContentPlanItem[]> {
  const db = await getDb();
  const rows = await db
    .prepare("SELECT * FROM content_plans ORDER BY cluster_name ASC, target_publish_date ASC, created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapContentPlan);
}

export async function upsertContentPlan(
  input: Omit<ContentPlanItem, "id" | "createdAt" | "updatedAt"> & { id?: string }
): Promise<ContentPlanItem> {
  const db = await getDb();
  const now = new Date().toISOString();
  const existing = input.id
    ? (await db.prepare("SELECT id FROM content_plans WHERE id = ?").get(input.id) as { id: string } | undefined)
    : undefined;
  const id = existing ? existing.id : input.id || `plan-${crypto.randomUUID().slice(0, 8)}`;

  if (existing) {
    await db.prepare(
      `UPDATE content_plans SET
        topic = ?, cluster_name = ?, primary_keyword = ?, secondary_keywords = ?,
        search_intent = ?, category_name = ?, status = ?, assigned_author = ?,
        technical_reviewer = ?, target_publish_date = ?, seo_title = ?,
        meta_description = ?, linked_article_id = ?, linked_product_slug = ?,
        notes = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      input.topic,
      input.clusterName,
      input.primaryKeyword,
      JSON.stringify(input.secondaryKeywords),
      input.searchIntent,
      input.categoryName,
      input.status,
      input.assignedAuthor,
      input.technicalReviewer,
      input.targetPublishDate,
      input.seoTitle,
      input.metaDescription,
      input.linkedArticleId ?? null,
      input.linkedProductSlug,
      input.notes,
      now,
      id
    );
  } else {
    await db.prepare(
      `INSERT INTO content_plans (
        id, topic, cluster_name, primary_keyword, secondary_keywords,
        search_intent, category_name, status, assigned_author, technical_reviewer,
        target_publish_date, seo_title, meta_description, linked_article_id,
        linked_product_slug, notes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      input.topic,
      input.clusterName,
      input.primaryKeyword,
      JSON.stringify(input.secondaryKeywords),
      input.searchIntent,
      input.categoryName,
      input.status,
      input.assignedAuthor,
      input.technicalReviewer,
      input.targetPublishDate,
      input.seoTitle,
      input.metaDescription,
      input.linkedArticleId ?? null,
      input.linkedProductSlug,
      input.notes,
      now,
      now
    );
  }

  const row = await db.prepare("SELECT * FROM content_plans WHERE id = ?").get(id) as Record<string, unknown>;
  return mapContentPlan(row);
}

export async function deleteContentPlan(id: string): Promise<void> {
  const db = await getDb();
  await db.prepare("DELETE FROM content_plans WHERE id = ?").run(id);
}

// ---------- ANALYTICS TELEMETRY ----------
export async function recordAnalyticsEvent(input: {
  eventType: string;
  path?: string;
  sourceSlug?: string;
  targetSlug?: string;
}): Promise<void> {
  const db = await getDb();
  const id = `evt-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  await db.prepare(
    `INSERT INTO analytics_events (id, event_type, path, source_slug, target_slug, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    input.eventType,
    input.path || "/",
    input.sourceSlug || "",
    input.targetSlug || "",
    now
  );
}

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  const db = await getDb();
  const countByType = async (type: string) =>
    Number(
      (
        await db
          .prepare("SELECT COUNT(*) as c FROM analytics_events WHERE event_type = ?")
          .get(type) as { c: number }
      ).c
    );

  const topPages = await db
    .prepare(
      `SELECT path, COUNT(*) as c FROM analytics_events
       WHERE event_type IN ('blog_view', 'product_view')
       GROUP BY path ORDER BY c DESC LIMIT 8`
    )
    .all() as { path: string; c: number }[];

  const topPaths = await db
    .prepare(
      `SELECT source_slug, target_slug, COUNT(*) as c FROM analytics_events
       WHERE event_type = 'blog_to_product_click'
       GROUP BY source_slug, target_slug ORDER BY c DESC LIMIT 8`
    )
    .all() as { source_slug: string; target_slug: string; c: number }[];

  const recentRows = await db
    .prepare("SELECT * FROM analytics_events ORDER BY created_at DESC LIMIT 15")
    .all() as Record<string, unknown>[];

  return {
    blogViews: await countByType("blog_view"),
    blogToProductClicks: await countByType("blog_to_product_click"),
    blogToQuoteClicks: await countByType("blog_to_quote_click"),
    productViews: await countByType("product_view"),
    quoteSubmissions: Number(
      (await db.prepare("SELECT COUNT(*) as c FROM enquiries").get() as { c: number }).c
    ),
    topLandingPages: topPages.map((r) => ({ path: r.path, count: Number(r.c) })),
    topBlogToProductPaths: topPaths.map((r) => ({
      sourceSlug: r.source_slug,
      targetSlug: r.target_slug,
      count: Number(r.c),
    })),
    recentEvents: recentRows.map((r) => ({
      id: String(r.id),
      eventType: String(r.event_type),
      path: String(r.path),
      sourceSlug: String(r.source_slug || ""),
      targetSlug: String(r.target_slug || ""),
      createdAt: String(r.created_at),
    })),
  };
}
