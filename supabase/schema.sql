-- Perfect Fire Engineers — Supabase / PostgreSQL Schema
-- Run in Supabase SQL Editor when deploying to cloud PostgreSQL + Supabase Storage.

create extension if not exists "pgcrypto";

-- 1. Site Settings (singleton configuration managed via /admin)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  company_name text not null default 'Perfect Fire Engineers',
  tagline text not null default 'Protecting What Matters. Engineering Fire Safety.',
  address_line text not null default '',
  city text not null default 'New Delhi',
  state text not null default 'Delhi',
  postal_code text not null default '',
  phone text not null default '',
  whatsapp text not null default '',
  email text not null default '',
  business_hours text not null default '',
  service_areas jsonb not null default '[]'::jsonb,
  about_summary text not null default '',
  seo_default_title text not null default 'Perfect Fire Engineers | Fire Protection Equipment & Safety Solutions',
  seo_default_description text not null default '',
  og_default_image text not null default '/images/hero-fire-protection.jpg',
  google_site_verification text not null default '',
  bing_site_verification text not null default '',
  ga_measurement_id text not null default '',
  updated_at timestamptz not null default now()
);

-- 2. Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  short_description text not null,
  description text not null,
  product_type text not null default '',
  capacity text not null default '',
  material text not null default '',
  extinguishing_agent text not null default '',
  fire_classes jsonb not null default '[]'::jsonb,
  specs_json jsonb not null default '[]'::jsonb,
  applicable_standards jsonb not null default '[]'::jsonb,
  certifications_note text not null default '',
  usage_info text not null default '',
  primary_image text not null default '',
  gallery_images jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  verification_status text not null default 'pending_verification' check (verification_status in ('verified', 'pending_verification')),
  seo_title text not null default '',
  seo_description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Blog Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null default '',
  created_at timestamptz not null default now()
);

-- 4. Blog Articles (with Topic Clusters, Keywords, FAQs, References & QC Sign-off)
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null,
  content_html text not null,
  content_json jsonb,
  featured_image text not null default '',
  featured_image_alt text not null default '',
  category_id uuid references public.categories(id) on delete set null,
  category_name text not null default 'Fire Safety Awareness',
  cluster_name text not null default 'Cluster A — Fire Extinguishers',
  primary_keyword text not null default '',
  secondary_keywords jsonb not null default '[]'::jsonb,
  search_intent text not null default 'Informational',
  tags jsonb not null default '[]'::jsonb,
  author_name text not null default 'Perfect Fire Engineers Technical Desk',
  author_role text not null default 'Fire Safety Engineering Content',
  reviewer_name text not null default 'Qualified Fire Safety Technical Reviewer',
  reviewer_role text not null default 'Technical Standards Review',
  faqs_json jsonb not null default '[]'::jsonb,
  references_json jsonb not null default '[]'::jsonb,
  qc_checklist_json jsonb not null default '{}'::jsonb,
  seo_title text not null default '',
  meta_description text not null default '',
  social_image text not null default '',
  canonical_url text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  reading_time_minutes integer not null default 5,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. SEO Content Planner (Idea -> Research -> Draft -> Review -> Published)
create table if not exists public.content_plans (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  cluster_name text not null default 'Cluster A — Fire Extinguishers',
  primary_keyword text not null default '',
  secondary_keywords jsonb not null default '[]'::jsonb,
  search_intent text not null default 'Informational',
  category_name text not null default 'Fire Safety Awareness',
  status text not null default 'idea' check (status in ('idea', 'research', 'draft', 'review', 'published')),
  assigned_author text not null default '',
  technical_reviewer text not null default '',
  target_publish_date text not null default '',
  seo_title text not null default '',
  meta_description text not null default '',
  linked_article_id uuid references public.articles(id) on delete set null,
  linked_product_slug text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. On-Site Conversion & Funnel Telemetry
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  path text not null default '/',
  source_slug text not null default '',
  target_slug text not null default '',
  created_at timestamptz not null default now()
);

-- 7. Media Library
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  url text not null,
  mime_type text not null,
  size_bytes integer not null default 0,
  alt_text text not null default '',
  folder text not null default 'uploads',
  created_at timestamptz not null default now()
);

-- 8. Services (only confirmed services published)
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_description text not null,
  full_description text not null,
  applicable_standards jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  verification_note text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Projects / Gallery
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  facility_type text not null,
  location text not null,
  description text not null,
  equipment_supplied text not null default '',
  image_url text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. Certifications & Standards
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuing_body text not null,
  standard_code text not null,
  scope text not null,
  document_url text not null default '',
  image_url text not null default '',
  is_standard_reference boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 11. Quote / Contact Enquiries
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text not null default '',
  phone text not null,
  email text not null,
  location text not null default '',
  product_or_service text not null default '',
  quantity text not null default '',
  message text not null,
  source_page text not null default '/',
  status text not null default 'new' check (status in ('new', 'reviewed', 'quoted', 'archived')),
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.site_settings enable row level security;
alter table public.products enable row level security;
alter table public.categories enable row level security;
alter table public.articles enable row level security;
alter table public.content_plans enable row level security;
alter table public.analytics_events enable row level security;
alter table public.media enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.certifications enable row level security;
alter table public.enquiries enable row level security;

-- Public Read Policies (only published rows exposed to anon)
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read published products" on public.products for select using (status = 'published');
create policy "Public read categories" on public.categories for select using (true);
create policy "Public read published articles" on public.articles for select using (status = 'published');
create policy "Public read media" on public.media for select using (true);
create policy "Public read published services" on public.services for select using (status = 'published');
create policy "Public read published projects" on public.projects for select using (status = 'published');
create policy "Public read published certifications" on public.certifications for select using (status = 'published');

-- Public can submit enquiries and track funnel events
create policy "Public insert enquiries" on public.enquiries for insert with check (true);
create policy "Public insert analytics" on public.analytics_events for insert with check (true);

-- Authenticated admin policies
create policy "Authenticated full access site_settings" on public.site_settings for all using (auth.role() = 'authenticated');
create policy "Authenticated full access products" on public.products for all using (auth.role() = 'authenticated');
create policy "Authenticated full access categories" on public.categories for all using (auth.role() = 'authenticated');
create policy "Authenticated full access articles" on public.articles for all using (auth.role() = 'authenticated');
create policy "Authenticated full access content_plans" on public.content_plans for all using (auth.role() = 'authenticated');
create policy "Authenticated full access analytics_events" on public.analytics_events for all using (auth.role() = 'authenticated');
create policy "Authenticated full access media" on public.media for all using (auth.role() = 'authenticated');
create policy "Authenticated full access services" on public.services for all using (auth.role() = 'authenticated');
create policy "Authenticated full access projects" on public.projects for all using (auth.role() = 'authenticated');
create policy "Authenticated full access certifications" on public.certifications for all using (auth.role() = 'authenticated');
create policy "Authenticated manage enquiries" on public.enquiries for all using (auth.role() = 'authenticated');

-- Storage Bucket for CMS Media
insert into storage.buckets (id, name, public)
values ('perfect-fire-media', 'perfect-fire-media', true)
on conflict (id) do nothing;

create policy "Public read media bucket"
  on storage.objects for select
  using (bucket_id = 'perfect-fire-media');

create policy "Authenticated upload media bucket"
  on storage.objects for insert
  with check (bucket_id = 'perfect-fire-media' and auth.role() = 'authenticated');

create policy "Authenticated delete media bucket"
  on storage.objects for delete
  using (bucket_id = 'perfect-fire-media' and auth.role() = 'authenticated');
