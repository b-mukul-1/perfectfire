import type { PublishingQcChecklist } from "./types";

export const DEFAULT_QC_PASSED: PublishingQcChecklist = {
  factualAccuracy: true,
  standardsVerified: true,
  grammarChecked: true,
  internalLinksVerified: true,
  altTextVerified: true,
  seoMetadataValidated: true,
  structuredDataReviewed: true,
  humanTechnicalReview: true,
};

export const DEFAULT_QC_EMPTY: PublishingQcChecklist = {
  factualAccuracy: false,
  standardsVerified: false,
  grammarChecked: false,
  internalLinksVerified: false,
  altTextVerified: false,
  seoMetadataValidated: false,
  structuredDataReviewed: false,
  humanTechnicalReview: false,
};

export const INITIAL_SITE_SETTINGS = {
  companyName: "Perfect Fire Engineers",
  tagline: "Protecting What Matters. Engineering Fire Safety.",
  addressLine: "C-70, Mansa Ram Park, Uttam Nagar",
  city: "New Delhi",
  state: "Delhi",
  postalCode: "110059",
  phone: "+91 82877 74577",
  whatsapp: "918287774577",
  email: "perfectfire1@gmail.com",
  businessHours: "",
  serviceAreas: [
    "Uttam Nagar",
    "West Delhi",
    "New Delhi",
    "Delhi NCR",
    "Gurugram",
    "Noida",
    "Faridabad",
    "Pan-India Supply",
  ],
  aboutSummary:
    "Perfect Fire Engineers supplies commercial and industrial fire protection equipment aligned with Indian fire safety standards, helping facility managers, contractors, and procurement teams match appropriate extinguisher classes to real workplace hazards.",
  seoDefaultTitle:
    "Perfect Fire Engineers | Fire Protection Equipment & Safety Solutions",
  seoDefaultDescription:
    "Industrial & commercial fire extinguishers (CO2, ABC Dry Powder, Foam, Water-Mist) with Indian standards guidance and B2B quotes.",
  ogDefaultImage: "/images/hero-fire-protection.jpg",
  googleSiteVerification: "",
  bingSiteVerification: "",
  gaMeasurementId: "",
};

export const INITIAL_CATEGORIES = [
  {
    id: "cat-extinguisher-guide",
    slug: "fire-extinguisher-guide",
    name: "Fire Extinguisher Guide",
    description:
      "Practical selection guides comparing extinguishing agents, cylinder types, capacities, and fire class ratings.",
  },
  {
    id: "cat-safety-awareness",
    slug: "fire-safety-awareness",
    name: "Fire Safety Awareness",
    description:
      "Foundational knowledge on fire classes, hazard identification, and workplace readiness.",
  },
  {
    id: "cat-equipment",
    slug: "fire-protection-equipment",
    name: "Fire Protection Equipment",
    description:
      "Technical overviews of portable extinguishers, stored-pressure vessels, and water-mist systems.",
  },
  {
    id: "cat-industrial",
    slug: "industrial-fire-safety",
    name: "Industrial Fire Safety",
    description:
      "Fire risk controls for warehouses, manufacturing floors, electrical rooms, and storage yards.",
  },
  {
    id: "cat-commercial",
    slug: "commercial-building-safety",
    name: "Commercial Building Safety",
    description:
      "Equipment planning for offices, retail showrooms, multi-storey complexes, and mixed-use premises.",
  },
  {
    id: "cat-inspection",
    slug: "maintenance-and-inspection",
    name: "Maintenance and Inspection",
    description:
      "Routine inspection checklists, pressure gauge verification, and Indian code reference cycles.",
  },
  {
    id: "cat-regulations",
    slug: "fire-safety-regulations",
    name: "Fire Safety Regulations",
    description:
      "Guidance on BIS IS 15683, IS 2190, NBC 2016 Part 4, and Delhi Fire Service compliance frameworks.",
  },
];

export const INITIAL_PRODUCTS = [
  {
    id: "prod-co2-extinguishers",
    slug: "co2-fire-extinguishers",
    name: "CO2 Fire Extinguishers",
    category: "CO2 Fire Extinguishers",
    shortDescription:
      "Clean, residue-free Carbon Dioxide extinguishers engineered for Class B flammable liquids and energized electrical equipment.",
    description:
      "Carbon Dioxide (CO2) fire extinguishers suppress fire by displacing oxygen around the hazard and cooling the fuel surface without leaving conductive or corrosive residue. Under BIS IS 15683:2018 and IS 2190:2024, CO2 units are widely specified for electrical panels, server enclosures, laboratory instruments, and commercial plant rooms. Exact cylinder capacities, valve assemblies, and manufacturer datasheets are confirmed on quotation.",
    productType: "High-Pressure Gas Extinguisher",
    capacity: "Standard IS 15683 capacities (2 kg, 3 kg, 4.5 kg; larger capacities per confirmed OEM spec)",
    material: "Seamless / Mild Steel Cylinder (confirmed per quotation)",
    extinguishingAgent: "Carbon Dioxide (CO2) per IS 15222",
    fireClasses: ["Class B", "Electrical / Class C"],
    specs: [
      { label: "Extinguishing Medium", value: "Carbon Dioxide (CO2)" },
      { label: "Residue After Discharge", value: "None (clean gaseous discharge)" },
      { label: "Discharge Mechanism", value: "High-pressure horn assembly & controllable valve" },
      { label: "Reference Standards", value: "IS 15683:2018 / IS 2190:2024 (model-specific)" },
      { label: "Typical Applications", value: "Electrical rooms, server racks, switchboards, labs" },
    ],
    applicableStandards: ["IS 15683:2018", "IS 2190:2024", "IS 15222"],
    certificationsNote:
      "BIS / ISI and PESO cylinder approval documentation is supplied per verified manufacturer batch on request.",
    usageInfo:
      "Aim the discharge horn at the base of the fire and sweep slowly. Because CO2 displaces oxygen, ensure ventilation after discharge in confined indoor rooms and avoid touching the discharge horn directly due to extreme cooling.",
    primaryImage: "/images/product-co2-extinguisher.jpg",
    galleryImages: ["/images/product-co2-extinguisher.jpg"],
    status: "published",
    verificationStatus: "verified",
    seoTitle: "CO2 Fire Extinguishers | Electrical & Class B Protection",
    seoDescription:
      "Residue-free CO2 fire extinguishers for electrical panels, server rooms, and Class B hazards. Request verified datasheets and bulk B2B quotes from Perfect Fire Engineers.",
    sortOrder: 1,
  },
  {
    id: "prod-dry-powder-extinguishers",
    slug: "dry-powder-fire-extinguishers",
    name: "ABC / Dry Powder Fire Extinguishers",
    category: "Dry Powder Fire Extinguishers",
    shortDescription:
      "Multi-purpose Dry Chemical Powder units covering Class A solids, Class B liquids, and Class C gas/electrical fires.",
    description:
      "Dry Chemical Powder (ABC / BC) fire extinguishers provide rapid flame knockdown across mixed-risk commercial and industrial premises. Using Monoammonium Phosphate (MAP) based powder compliant with IS 4308, ABC units interrupt the chemical chain reaction of fire and form a thermal barrier on Class A embers. Available in stored-pressure or cartridge-operated configurations depending on verified manufacturer stock.",
    productType: "Stored-Pressure / Cartridge Dry Powder",
    capacity: "Standard IS 15683 capacities (1 kg to 12 kg; trolley units per IS 16018)",
    material: "Mild Steel or Stainless Steel Vessel (confirmed per quotation)",
    extinguishingAgent: "Dry Chemical Powder (ABC / BC per IS 4308)",
    fireClasses: ["Class A", "Class B", "Class C"],
    specs: [
      { label: "Extinguishing Medium", value: "Dry Chemical Powder (ABC / BC)" },
      { label: "Hazard Coverage", value: "Solid combustibles, flammable liquids, gases & electrical" },
      { label: "Pressure Monitoring", value: "Integrated dial pressure gauge (stored-pressure types)" },
      { label: "Reference Standards", value: "IS 15683:2018 / IS 4308 / IS 2190:2024" },
      { label: "Typical Applications", value: "Warehouses, corridors, factories, utility rooms" },
    ],
    applicableStandards: ["IS 15683:2018", "IS 4308", "IS 2190:2024"],
    certificationsNote:
      "Powder purity, MAP percentage, and BIS/ISI certificate details are confirmed per manufacturer technical datasheet prior to order confirmation.",
    usageInfo:
      "Pull the safety pin, stand at a safe distance upwind if outdoors, aim at the base of flames, and sweep side to side. Note that dry powder leaves residue requiring cleanup on sensitive electronics.",
    primaryImage: "/images/product-dry-powder-extinguisher.jpg",
    galleryImages: ["/images/product-dry-powder-extinguisher.jpg"],
    status: "published",
    verificationStatus: "verified",
    seoTitle: "ABC & Dry Powder Fire Extinguishers | Multi-Class Protection",
    seoDescription:
      "Multi-purpose ABC and dry chemical powder fire extinguishers for warehouses, offices, and industrial facilities. Request verified OEM specifications and quotation.",
    sortOrder: 2,
  },
  {
    id: "prod-foam-extinguishers",
    slug: "foam-fire-extinguishers",
    name: "Foam Fire Extinguishers",
    category: "Foam Fire Extinguishers",
    shortDescription:
      "Mechanical AFFF foam extinguishers formulated for Class A carbonaceous materials and Class B flammable liquid spills.",
    description:
      "Mechanical Foam (AFFF) fire extinguishers discharge an expanding aqueous film-forming foam blanket that cools hot surfaces while sealing flammable liquid vapors away from oxygen, helping prevent re-ignition. Specified under IS 15683:2018 for fuel storage areas, workshops, garages, and liquid-handling zones. Do not use foam extinguishers on live electrical equipment.",
    productType: "Stored-Pressure Mechanical Foam",
    capacity: "Standard IS 15683 capacities (2 L, 3 L, 4 L, 6 L, 9 L)",
    material: "Corrosion-protected Steel / Stainless Vessel (confirmed per quotation)",
    extinguishingAgent: "Aqueous Film-Forming Foam (IS 4989 compliant concentrate)",
    fireClasses: ["Class A", "Class B"],
    specs: [
      { label: "Extinguishing Medium", value: "Mechanical Foam (AFFF)" },
      { label: "Primary Action", value: "Vapor-sealing blanket & cooling" },
      { label: "Nozzle Type", value: "Foam-aspirating spray nozzle" },
      { label: "Reference Standards", value: "IS 15683:2018 / IS 4989 / IS 2190:2024" },
      { label: "Electrical Safety Warning", value: "Not suitable for energized electrical equipment" },
    ],
    applicableStandards: ["IS 15683:2018", "IS 4989", "IS 2190:2024"],
    certificationsNote:
      "Foam concentrate details and BIS/ISI certification documents are provided against verified product model quotes.",
    usageInfo:
      "For liquid fires in containers or pools, direct the foam stream gently onto an adjacent vertical surface or edge so the foam flows smoothly across the liquid surface without splashing burning fuel.",
    primaryImage: "/images/product-foam-extinguisher.jpg",
    galleryImages: ["/images/product-foam-extinguisher.jpg"],
    status: "published",
    verificationStatus: "verified",
    seoTitle: "Mechanical Foam Fire Extinguishers | Class A & B Protection",
    seoDescription:
      "AFFF mechanical foam fire extinguishers for Class A and Class B flammable liquid risks in workshops and industrial zones. Request product specifications.",
    sortOrder: 3,
  },
  {
    id: "prod-water-mist-equipment",
    slug: "water-mist-fire-suppression",
    name: "Water-Mist Fire Suppression Equipment",
    category: "Water-Mist Equipment",
    shortDescription:
      "High-efficiency atomized water-mist units delivering rapid thermal absorption with minimal water damage.",
    description:
      "Water-Mist fire suppression equipment atomizes water into micro-droplets, maximizing surface area for rapid heat extraction while creating localized steam expansion that starves combustion. Recognized within IS 15683:2018 for clean suppression profiles, water-mist units help reduce collateral water soaking compared to conventional water jets. Model configurations and dielectric test ratings are supplied strictly from verified OEM documentation.",
    productType: "Atomized Water-Mist Suppression",
    capacity: "Portable & mobile capacities (confirmed per OEM specification)",
    material: "Stainless Steel / Composite Cylinder (confirmed per quotation)",
    extinguishingAgent: "De-ionized / Clean Atomized Water Mist",
    fireClasses: ["Class A", "Class B (mist-rated models)", "Class F (model-specific)"],
    specs: [
      { label: "Extinguishing Medium", value: "Ultra-fine atomized water mist" },
      { label: "Key Advantage", value: "Rapid cooling with minimal runoff & cleanup" },
      { label: "Applicator", value: "Specialized high-velocity mist lance / nozzle" },
      { label: "Reference Standards", value: "IS 15683:2018 (Water Mist Type)" },
      { label: "Typical Applications", value: "Clean interiors, archives, hospitality, commercial kitchens (model-rated)" },
    ],
    applicableStandards: ["IS 15683:2018", "IS 2190:2024"],
    certificationsNote:
      "Class ratings (including any electrical dielectric or Class F applicability) vary by OEM model and must be verified on the specific datasheet before deployment.",
    usageInfo:
      "Maintain the manufacturer-recommended standoff distance and direct the mist cone across the seat of the fire so droplets vaporize in the thermal plume.",
    primaryImage: "/images/product-water-mist.jpg",
    galleryImages: ["/images/product-water-mist.jpg"],
    status: "published",
    verificationStatus: "verified",
    seoTitle: "Water-Mist Fire Suppression Equipment | Clean Cooling",
    seoDescription:
      "Explore water-mist fire suppression equipment for low-residue cooling and fire control. Request OEM datasheets and technical sizing guidance.",
    sortOrder: 4,
  },
  {
    id: "prod-draft-6kg-co2",
    slug: "6kg-mild-steel-co2-fire-extinguisher",
    name: "6 kg Mild Steel CO2 Fire Extinguisher (Pending Verification)",
    category: "CO2 Fire Extinguishers",
    shortDescription:
      "Research lead SKU: 6 kg mild steel CO2 extinguisher configuration — awaiting verified OEM datasheet before publication.",
    description:
      "Draft catalogue entry created from public listing lead referencing a 6 kg mild steel CO2 extinguisher. Owner must verify exact cylinder spec (note: standard IS 15683 portable CO2 capacities list 2, 3, 4.5, and 5 kg, whereas 6.5 kg / 9 kg / 22.5 kg may fall under specific trolley/legacy specs), valve standard, and current availability before publishing.",
    productType: "CO2 Extinguisher (Draft SKU Lead)",
    capacity: "6 kg (Unverified Lead)",
    material: "Mild Steel (Unverified Lead)",
    extinguishingAgent: "Carbon Dioxide (CO2)",
    fireClasses: ["Class B", "Electrical"],
    specs: [
      { label: "Verification Status", value: "Pending owner & OEM datasheet confirmation" },
    ],
    applicableStandards: ["IS 15683:2018 (Verify applicability)"],
    certificationsNote: "Verify manufacturer PESO/BIS approval before publishing.",
    usageInfo: "Update with OEM manual instructions prior to publishing.",
    primaryImage: "/images/prod-co2-6kg-draft.jpg",
    galleryImages: ["/images/prod-co2-6kg-draft.jpg"],
    status: "draft",
    verificationStatus: "pending_verification",
    seoTitle: "6 kg Mild Steel CO2 Fire Extinguisher",
    seoDescription: "Draft SKU awaiting owner verification.",
    sortOrder: 10,
  },
  {
    id: "prod-draft-12kg-ss-powder",
    slug: "12kg-stainless-steel-dry-powder-extinguisher",
    name: "12 kg Stainless Steel Dry Powder Extinguisher (Pending Verification)",
    category: "Dry Powder Fire Extinguishers",
    shortDescription:
      "Research lead SKU: 12 kg stainless steel dry powder unit — awaiting verified OEM datasheet before publication.",
    description:
      "Draft catalogue entry created from public listing lead referencing a 12 kg stainless steel dry powder extinguisher. Owner must verify vessel grade, stored-pressure vs. cartridge construction, powder type (ABC/BC), and BIS license details before publishing.",
    productType: "Dry Powder Extinguisher (Draft SKU Lead)",
    capacity: "12 kg (Unverified Lead)",
    material: "Stainless Steel (Unverified Lead)",
    extinguishingAgent: "Dry Chemical Powder",
    fireClasses: ["Class A", "Class B", "Class C"],
    specs: [
      { label: "Verification Status", value: "Pending owner & OEM datasheet confirmation" },
    ],
    applicableStandards: ["IS 15683:2018 (Verify applicability)"],
    certificationsNote: "Verify manufacturer BIS/ISI license before publishing.",
    usageInfo: "Update with OEM manual instructions prior to publishing.",
    primaryImage: "/images/prod-ss-powder-12kg-draft.jpg",
    galleryImages: ["/images/prod-ss-powder-12kg-draft.jpg"],
    status: "draft",
    verificationStatus: "pending_verification",
    seoTitle: "12 kg Stainless Steel Dry Powder Fire Extinguisher",
    seoDescription: "Draft SKU awaiting owner verification.",
    sortOrder: 11,
  },
];

export const INITIAL_SERVICES = [
  {
    id: "srv-equipment-guidance",
    slug: "equipment-selection-and-supply-guidance",
    title: "Fire Safety Equipment Selection & Supply Guidance",
    shortDescription:
      "Structured assistance matching portable extinguisher types, agents, and capacities to your facility's actual fire classes and layout.",
    fullDescription:
      "Choosing the wrong extinguishing agent can fail to control a fire or create secondary hazards—such as using water or foam on energized electrical switchgear, or leaving corrosive dry powder inside sensitive server racks. We assist commercial buyers, facility managers, and contractors in matching CO2, Dry Powder (ABC), Mechanical Foam, and Water-Mist equipment to specific occupancy risks in line with IS 2190:2024 and National Building Code Part 4 references.",
    applicableStandards: ["IS 2190:2024", "IS 15683:2018", "NBC 2016 Part 4"],
    status: "published",
    verificationNote: "Core B2B supply & pre-sales specification guidance.",
    sortOrder: 1,
  },
  {
    id: "srv-draft-refilling",
    slug: "fire-extinguisher-refilling-and-recharging",
    title: "Fire Extinguisher Refilling & Recharging (Pending Confirmation)",
    shortDescription:
      "Draft service template — publish only if Perfect Fire Engineers performs certified refilling and hydrostatic testing.",
    fullDescription:
      "Unconfirmed service kept in Draft. Confirm workshop capabilities, PESO/BIS testing procedures, and service radius in /admin before publishing.",
    applicableStandards: ["IS 2190:2024"],
    status: "draft",
    verificationNote: "Requires owner confirmation before publishing.",
    sortOrder: 2,
  },
  {
    id: "srv-draft-amc",
    slug: "annual-maintenance-contracts-amc",
    title: "Annual Maintenance Contracts & Periodic Inspection (Pending Confirmation)",
    shortDescription:
      "Draft service template — publish only if Perfect Fire Engineers provides ongoing AMC and inspection visits.",
    fullDescription:
      "Unconfirmed service kept in Draft. Confirm AMC SLAs, inspection scope, and Delhi NCR coverage before publishing.",
    applicableStandards: ["IS 2190:2024"],
    status: "draft",
    verificationNote: "Requires owner confirmation before publishing.",
    sortOrder: 3,
  },
];

export const INITIAL_CERTIFICATIONS = [
  {
    id: "cert-is15683",
    title: "IS 15683:2018 — Portable Fire Extinguishers",
    issuingBody: "Bureau of Indian Standards (BIS)",
    standardCode: "IS 15683:2018",
    scope:
      "Governs construction, performance ratings, pressure testing, discharge duration, throw range, and mandatory ISI-mark compliance for portable water, foam, powder, CO2, clean agent, and water-mist extinguishers in India.",
    documentUrl: "",
    imageUrl: "",
    isStandardReference: true,
    status: "published",
  },
  {
    id: "cert-is2190",
    title: "IS 2190:2024 — Selection, Installation & Maintenance",
    issuingBody: "Bureau of Indian Standards (BIS)",
    standardCode: "IS 2190:2024",
    scope:
      "Indian Code of Practice defining hazard-based extinguisher selection, mounting heights (1.0 m–1.5 m top height), maximum travel distances, monthly visual checks, and periodic hydrostatic test schedules.",
    documentUrl: "",
    imageUrl: "",
    isStandardReference: true,
    status: "published",
  },
  {
    id: "cert-nbc2016",
    title: "National Building Code of India 2016 — Part 4",
    issuingBody: "Bureau of Indian Standards (BIS)",
    standardCode: "NBC 2016 Part 4",
    scope:
      "Sets occupancy classifications (Residential, Business, Mercantile, Industrial, Storage), egress standards, passive compartmentation, and active first-aid firefighting provisioning across Indian buildings.",
    documentUrl: "",
    imageUrl: "",
    isStandardReference: true,
    status: "published",
  },
  {
    id: "cert-dfs",
    title: "Delhi Fire Service Act 2007 & Rules 2010",
    issuingBody: "Delhi Fire Service (Govt. of NCT of Delhi)",
    standardCode: "DFS Rules 2010 / UBBL",
    scope:
      "Statutory framework integrated with Unified Building Bye-Laws for Delhi governing architectural scrutiny, Fire Safety Guidelines, and Fire Safety Certificate (FSC) inspections.",
    documentUrl: "",
    imageUrl: "",
    isStandardReference: true,
    status: "published",
  },
  {
    id: "cert-draft-oem",
    title: "Company BIS / OEM Authorization Certificate (Upload Required)",
    issuingBody: "Manufacturer / Certifying Body",
    standardCode: "Pending Upload",
    scope:
      "Upload verified manufacturer dealership letters, BIS license copies, or ISO certificates in Media Library and link here before publishing.",
    documentUrl: "",
    imageUrl: "",
    isStandardReference: false,
    status: "draft",
  },
];

export const INITIAL_PROJECTS = [
  {
    id: "proj-draft-commercial",
    slug: "verified-commercial-office-supply-template",
    title: "Commercial Office Fire Equipment Supply (Draft Template)",
    facilityType: "Commercial Office",
    location: "New Delhi (Pending Verification)",
    description:
      "Draft project record. Replace with genuine verified installation photograph, real facility details, and client approval before publishing.",
    equipmentSupplied: "CO2 & ABC Dry Powder Extinguishers",
    imageUrl: "",
    status: "draft",
  },
  {
    id: "proj-draft-warehouse",
    slug: "verified-warehouse-supply-template",
    title: "Industrial Warehouse Equipment Supply (Draft Template)",
    facilityType: "Warehouse / Logistics",
    location: "Delhi NCR (Pending Verification)",
    description:
      "Draft project record. Replace with genuine verified installation photograph, real facility details, and client approval before publishing.",
    equipmentSupplied: "Dry Powder & Foam Extinguishers",
    imageUrl: "",
    status: "draft",
  },
];

export const INITIAL_ARTICLES = [
  {
    id: "art-1-types-of-extinguishers",
    slug: "types-of-fire-extinguishers-and-their-uses",
    title: "Types of Fire Extinguishers and Their Uses Under Indian Standards",
    excerpt:
      "A clear engineering breakdown of CO2, ABC Dry Powder, Mechanical Foam, Water, Clean Agent, and Water-Mist fire extinguishers under BIS IS 15683:2018.",
    featuredImage: "/images/blog-fire-classes.jpg",
    featuredImageAlt: "Fire engineering blueprints, brass pressure gauge, and extinguisher valve assembly",
    categoryId: "cat-extinguisher-guide",
    categoryName: "Fire Extinguisher Guide",
    clusterName: "Cluster A — Fire Extinguishers",
    primaryKeyword: "types of fire extinguishers and their uses",
    secondaryKeywords: ["portable fire extinguisher types India", "IS 15683 fire extinguisher classification", "which fire extinguisher to use"],
    searchIntent: "Informational" as const,
    tags: ["IS 15683", "CO2", "Dry Powder", "Foam", "Water Mist"],
    authorName: "Perfect Fire Engineers Editorial Desk",
    authorRole: "Fire Safety Technical Research",
    reviewerName: "Technical Fire Safety Reviewer",
    reviewerRole: "Standards & Product Verification",
    status: "published" as const,
    publishedAt: "2026-12-10T09:00:00.000Z",
    readingTimeMinutes: 6,
    qcChecklist: DEFAULT_QC_PASSED,
    faqs: [
      {
        question: "Which fire extinguisher type is most versatile for general commercial spaces?",
        answer: "ABC Dry Powder extinguishers cover Class A solids, Class B liquids, and Class C gas/electrical fires, making them common along general corridors—paired with CO2 units beside sensitive electronics.",
      },
      {
        question: "Can Mechanical Foam or Water extinguishers be used on live electrical equipment?",
        answer: "No. Standard water and AFFF foam streams are electrically conductive and create electrocution hazards on energized panels. Use CO2 or Clean Agent units instead.",
      },
    ],
    references: [
      { title: "IS 15683:2018 — Portable Fire Extinguishers (Performance & Construction)", source: "Bureau of Indian Standards (BIS)" },
      { title: "IS 2190:2024 — Selection, Installation and Maintenance of First-Aid Fire Extinguishers", source: "Bureau of Indian Standards (BIS)" },
    ],
    contentHtml: `
      <blockquote><strong>Direct Answer:</strong> Under BIS <strong>IS 15683:2018</strong>, portable fire extinguishers in India are divided by extinguishing medium—primarily <strong>CO2</strong> (electrical and Class B liquids), <strong>ABC Dry Powder</strong> (multi-class A, B, C), <strong>Mechanical Foam</strong> (Class A solids and Class B liquid pools), <strong>Water / Water-Mist</strong>, and <strong>Clean Agents</strong>. Choosing the right unit requires matching the agent to the actual fuel hazard rather than relying on one cylinder type everywhere.</blockquote>
      <h2>Why One Extinguisher Cannot Cover Every Hazard</h2>
      <p>Different fuels burn through different chemical and physical mechanisms. Water cools solid embers effectively, but conducts electricity and spreads burning oils. Dry chemical powder interrupts flame reactions quickly across multiple classes, yet leaves fine particulate residue inside sensitive electrical enclosures. For foundational fuel classification, see our guide on <a href="/blog/understanding-different-fire-classes">Understanding Different Fire Classes (A, B, C, D &amp; F)</a>.</p>
      <h2>1. Carbon Dioxide (CO2) Fire Extinguishers</h2>
      <p><a href="/products/co2-fire-extinguishers">CO2 fire extinguishers</a> discharge pressurized carbon dioxide gas through a flared horn, displacing oxygen in the immediate flame zone while cooling the surface. Because CO2 evaporates completely with zero residue, it is the preferred choice for <strong>electrical distribution panels, UPS rooms, server racks, and Class B flammable liquids</strong>.</p>
      <h3>Practical Example: Server &amp; Switchgear Rooms</h3>
      <p>In an office or factory MCC room, a powder discharge can ruin circuit boards and relays even after a minor fault is extinguished. Deploying a 2 kg or 4.5 kg CO2 unit outside the switchgear door controls the arc without contaminating equipment.</p>
      <h2>2. ABC &amp; Dry Chemical Powder Extinguishers</h2>
      <p><a href="/products/dry-powder-fire-extinguishers">ABC / Dry Powder fire extinguishers</a> typically use Monoammonium Phosphate powder compliant with IS 4308, offering broad protection across <strong>Class A (solids), Class B (flammable liquids), and Class C (gases/electrical)</strong> hazards. For a deeper side-by-side comparison, read <a href="/blog/co2-vs-abc-dry-powder-fire-extinguishers">CO2 vs ABC Dry Powder Fire Extinguishers</a>.</p>
      <h2>3. Mechanical Foam (AFFF) Fire Extinguishers</h2>
      <p><a href="/products/foam-fire-extinguishers">Foam fire extinguishers</a> combine water with an Aqueous Film-Forming Foam concentrate (IS 4989). The expanding foam blanket seals flammable vapors on Class B liquid spills while cooling Class A materials. <strong>Never use foam extinguishers on live electrical equipment.</strong></p>
      <h2>4. Water-Mist Fire Suppression Equipment</h2>
      <p>Added in the 2018 revision of IS 15683, <a href="/products/water-mist-fire-suppression">Water-Mist fire suppression equipment</a> atomizes clean water into micro-droplets. High droplet surface area absorbs thermal energy rapidly while minimizing water runoff and collateral soaking.</p>
      <h2>Summary &amp; Equipment Selection Support</h2>
      <p>Most Indian offices, warehouses, and factories pair <strong>CO2 units beside electrical risers</strong> with <strong>ABC Dry Powder, Foam, or Water-Mist units</strong> along general travel paths per IS 2190:2024. If you need help mapping equipment to your floor plan, explore our <a href="/services">Equipment Selection &amp; Supply Guidance</a> or <a href="/contact#quote-form">request a specification-matched quotation</a>.</p>
    `,
  },
  {
    id: "art-2-co2-vs-abc",
    slug: "co2-vs-abc-dry-powder-fire-extinguishers",
    title: "CO2 vs ABC Dry Powder Fire Extinguishers: Which Should You Specify?",
    excerpt:
      "Compare knockdown speed, residue impact, electrical safety, and outdoor performance between CO2 and ABC dry powder extinguishers.",
    featuredImage: "/images/blog-co2-vs-abc.jpg",
    featuredImageAlt: "Red CO2 fire extinguisher with black discharge horn positioned in a server and electrical switchgear room",
    categoryId: "cat-extinguisher-guide",
    categoryName: "Fire Extinguisher Guide",
    clusterName: "Cluster A — Fire Extinguishers",
    primaryKeyword: "CO2 vs ABC dry powder fire extinguisher",
    secondaryKeywords: ["CO2 fire extinguisher for electrical panel", "ABC powder residue on electronics", "difference between CO2 and ABC extinguisher"],
    searchIntent: "Commercial" as const,
    tags: ["CO2 Extinguisher", "ABC Dry Powder", "Electrical Safety"],
    authorName: "Perfect Fire Engineers Editorial Desk",
    authorRole: "Fire Safety Technical Research",
    reviewerName: "Technical Fire Safety Reviewer",
    reviewerRole: "Standards & Product Verification",
    status: "published" as const,
    publishedAt: "2026-12-09T09:00:00.000Z",
    readingTimeMinutes: 6,
    qcChecklist: DEFAULT_QC_PASSED,
    faqs: [
      {
        question: "Why should ABC Dry Powder be avoided inside server rooms?",
        answer: "Monoammonium phosphate powder is mildly acidic and draws airborne moisture, corroding delicate circuit boards and clogging cooling fans even after the fire is out. CO2 leaves zero residue.",
      },
      {
        question: "Is CO2 effective on cardboard, wood, or paper fires?",
        answer: "No. CO2 dissipates rapidly into the air and provides limited deep-seated ember cooling, so Class A solids can re-ignite. ABC Dry Powder or Water-Mist is preferred for Class A materials.",
      },
    ],
    references: [
      { title: "IS 15683:2018 — Portable Fire Extinguishers", source: "Bureau of Indian Standards (BIS)" },
      { title: "IS 15222 — Carbon Dioxide as Extinguishing Medium", source: "Bureau of Indian Standards (BIS)" },
      { title: "IS 4308 — Dry Chemical Powders for Fire Fighting", source: "Bureau of Indian Standards (BIS)" },
    ],
    contentHtml: `
      <blockquote><strong>Direct Answer:</strong> Specify <a href="/products/co2-fire-extinguishers">CO2 fire extinguishers</a> for energized electrical panels, server racks, and clean indoor equipment because they leave zero residue. Specify <a href="/products/dry-powder-fire-extinguishers">ABC Dry Powder extinguishers</a> for mixed Class A/B/C zones, warehouses, corridors, and outdoor bays where rapid flame knockdown and Class A ember sealing are critical.</blockquote>
      <h2>Cleanliness and Equipment Recovery After Discharge</h2>
      <p><strong>CO2 extinguishers</strong> discharge liquefied carbon dioxide gas that evaporates completely into the surrounding air. If an electrical short ignites inside a CNC drive cabinet, server rack, or main distribution board, CO2 suppresses combustion without coating relays or motherboards in particulate dust.</p>
      <p>By contrast, <strong>ABC Dry Powder</strong> leaves a fine phosphate crust across every open surface. While non-conductive, that dust requires careful vacuuming and component servicing before precision hardware can be powered back on.</p>
      <h2>Class A Solid Fire Performance &amp; Re-Ignition Risk</h2>
      <h3>Why ABC Excels on Packaging &amp; Timber</h3>
      <p>Where cardboard cartons, wooden pallets, upholstery, or paper archives form the primary fuel load, <strong>ABC Dry Powder outperforms CO2</strong>. Monoammonium phosphate melts onto burning solids to form an insulating crust that starves glowing embers. CO2 gas disperses rapidly after the valve closes, allowing smoldering embers to re-ignite.</p>
      <h2>Indoor vs. Outdoor Reliability</h2>
      <p>In open loading docks, fuel yards, or breezy factory perimeters, gaseous CO2 can blow away from the seat of a fire before displacing sufficient oxygen. Dry powder streams carry higher particle momentum and stay effective outdoors.</p>
      <h2>Practical Specification Checklist</h2>
      <ul>
        <li><strong>Place CO2 units</strong> beside electrical switchboards, server rooms, UPS banks, and laboratories.</li>
        <li><strong>Place ABC Dry Powder units</strong> in corridors, warehouse aisles, general factory bays, and loading docks.</li>
        <li>Review cylinder sizing in our guide on <a href="/blog/understanding-fire-extinguisher-capacity">Understanding Fire Extinguisher Capacity</a> or <a href="/contact#quote-form">request a quotation</a> for mixed CO2 and ABC packs.</li>
      </ul>
    `,
  },
  {
    id: "art-7-inspection-checklist",
    slug: "fire-extinguisher-inspection-what-should-be-checked",
    title: "Fire Extinguisher Inspection: What Should Be Checked Monthly & Periodically?",
    excerpt:
      "A practical inspection checklist aligned with BIS IS 2190:2024 covering pressure gauges, tamper seals, hoses, weights, and hydrostatic test records.",
    featuredImage: "/images/blog-inspection.jpg",
    featuredImageAlt: "Close-up of technician checking fire extinguisher pressure gauge needle in the green zone and intact tamper seal",
    categoryId: "cat-inspection",
    categoryName: "Maintenance and Inspection",
    clusterName: "Cluster A — Fire Extinguishers",
    primaryKeyword: "fire extinguisher inspection checklist India",
    secondaryKeywords: ["IS 2190 monthly inspection", "CO2 cylinder weight verification", "hydrostatic pressure testing fire extinguisher"],
    searchIntent: "Informational" as const,
    tags: ["IS 2190", "Inspection Checklist", "Maintenance"],
    authorName: "Perfect Fire Engineers Editorial Desk",
    authorRole: "Fire Safety Technical Research",
    reviewerName: "Technical Fire Safety Reviewer",
    reviewerRole: "Standards & Product Verification",
    status: "published" as const,
    publishedAt: "2026-12-08T09:00:00.000Z",
    readingTimeMinutes: 6,
    qcChecklist: DEFAULT_QC_PASSED,
    faqs: [
      {
        question: "How do you inspect a CO2 extinguisher if it has no pressure gauge?",
        answer: "CO2 cylinders do not use dial pressure gauges. Instead, IS 2190 relies on checking physical condition, seal integrity, and periodic weighing against the cylinder's stamped tare/gross weight to detect gas loss.",
      },
      {
        question: "What does it mean if a stored-pressure gauge needle is outside the green zone?",
        answer: "If the needle drops into the red under-pressurized zone (or enters over-pressurized red), the unit must be removed from service for qualified inspection, recharging, or replacement.",
      },
    ],
    references: [
      { title: "IS 2190:2024 — Selection, Installation and Maintenance of First-Aid Fire Extinguishers", source: "Bureau of Indian Standards (BIS)" },
      { title: "NBC 2016 Part 4 — Fire and Life Safety Maintenance Logs", source: "Bureau of Indian Standards (BIS)" },
    ],
    contentHtml: `
      <blockquote><strong>Direct Answer:</strong> Under BIS <strong>IS 2190:2024</strong>, portable fire extinguishers require <strong>monthly visual inspections</strong> (confirming location, clear access, green-zone pressure gauge, intact tamper seal, and undamaged hose/horn) alongside scheduled periodic maintenance, cylinder weighing for CO2 units, and hydrostatic pressure testing.</blockquote>
      <h2>Monthly Visual Inspection Checklist (Facility Safety Officer)</h2>
      <ol>
        <li><strong>Location &amp; Unobstructed Access:</strong> Verify every unit hangs in its designated bracket with at least 100 mm floor clearance and zero cartons or furniture blocking it.</li>
        <li><strong>Pressure Gauge Reading:</strong> On stored-pressure <a href="/products/dry-powder-fire-extinguishers">ABC Dry Powder</a>, <a href="/products/foam-fire-extinguishers">Foam</a>, and <a href="/products/water-mist-fire-suppression">Water-Mist</a> cylinders, confirm the needle sits squarely in the green zone.</li>
        <li><strong>Safety Pin &amp; Tamper Seal:</strong> Confirm the locking pin and breakaway tamper tag are intact.</li>
        <li><strong>Shell &amp; Valve Condition:</strong> Inspect for dents, base rust, chemical corrosion, or powder caking around the neck ring.</li>
        <li><strong>Hose &amp; Discharge Horn:</strong> Check rubber hoses and CO2 horns for cracks, dry-rot, or blockages.</li>
        <li><strong>Outward-Facing Operating Label:</strong> Verify instructions and inspection sign-off tags are legible.</li>
      </ol>
      <h2>Why CO2 Extinguishers Rely on Weight Checks</h2>
      <p>High-pressure <a href="/products/co2-fire-extinguishers">CO2 fire extinguishers</a> store liquefied gas without a dial gauge. Periodic servicing weighs the cylinder and compares it against the stamped tare weight to catch slow valve seepage early.</p>
      <h2>Replacing Aged or Discharged Units</h2>
      <p>Any extinguisher that has been even partially discharged—or fails visual or periodic pressure checks—must be taken out of service immediately. For guidance on replacement equipment or standards documentation, visit our <a href="/certifications">Standards &amp; Approvals</a> page or <a href="/contact#quote-form">contact our supply desk</a>.</p>
    `,
  },
  {
    id: "art-3-office-extinguisher",
    slug: "how-to-choose-fire-extinguisher-for-office",
    title: "How to Choose the Correct Fire Extinguisher for an Office",
    excerpt:
      "Step-by-step hazard mapping for modern Indian offices: workstations, electrical closets, server rooms, and pantry zones.",
    featuredImage: "/images/blog-office-safety-photo.jpg",
    featuredImageAlt: "Modern open-plan office workstations and exit route corridor requiring zoned fire protection",
    categoryId: "cat-commercial",
    categoryName: "Commercial Building Safety",
    clusterName: "Cluster B — Commercial Fire Safety",
    primaryKeyword: "how to choose fire extinguisher for office",
    secondaryKeywords: ["office fire extinguisher placement India", "server room fire extinguisher", "IS 2190 mounting height office"],
    searchIntent: "Commercial" as const,
    tags: ["Office Fire Safety", "IS 2190", "Commercial"],
    authorName: "Perfect Fire Engineers Editorial Desk",
    authorRole: "Fire Safety Technical Research",
    reviewerName: "Technical Fire Safety Reviewer",
    reviewerRole: "Standards & Product Verification",
    status: "published" as const,
    publishedAt: "2026-12-07T09:00:00.000Z",
    readingTimeMinutes: 6,
    qcChecklist: DEFAULT_QC_PASSED,
    faqs: [
      {
        question: "What capacity ABC extinguisher works best in an office corridor?",
        answer: "4 kg or 6 kg ABC Dry Powder units are widely chosen because average office staff can lift and operate them comfortably while providing meaningful discharge duration.",
      },
      {
        question: "Where should server room CO2 extinguishers be mounted?",
        answer: "Mount CO2 units just outside the server or electrical room door along the approach path, so smoke or heat inside the room does not block access to the cylinder.",
      },
    ],
    references: [
      { title: "IS 2190:2024 — Group D Business Occupancy Selection & Mounting", source: "Bureau of Indian Standards (BIS)" },
      { title: "NBC 2016 Part 4 — Fire and Life Safety", source: "Bureau of Indian Standards (BIS)" },
    ],
    contentHtml: `
      <blockquote><strong>Direct Answer:</strong> A compliant Indian office floor typically pairs <a href="/products/dry-powder-fire-extinguishers">4 kg or 6 kg ABC Dry Powder</a> (or <a href="/products/water-mist-fire-suppression">Water-Mist</a>) units along general workstation corridors with residue-free <a href="/products/co2-fire-extinguishers">CO2 fire extinguishers</a> positioned outside server rooms, UPS closets, and electrical distribution boards.</blockquote>
      <h2>Step 1: Map Your Three Office Hazard Zones</h2>
      <h3>Zone 1: Workstations, Reception &amp; File Archives</h3>
      <p>Desks, upholstered seating, acoustic partitions, and paper records represent Class A solid combustibles mixed with desktop power strips. Positioning <strong>4 kg or 6 kg ABC Dry Powder</strong> or clean water-mist extinguishers along main exit corridors ensures rapid first-aid access.</p>
      <h3>Zone 2: Server Rooms, Network Racks &amp; Electrical DBs</h3>
      <p>Dedicated server closets, UPS battery racks, and main distribution boards require a non-conductive, zero-residue agent. Place <strong>CO2 extinguishers (2 kg, 3 kg, or 4.5 kg)</strong> immediately outside the room door—never trapped inside where heat or smoke could prevent retrieval.</p>
      <h3>Zone 3: Office Pantry &amp; Cafeteria</h3>
      <p>Dry pantries with microwaves and kettles are covered by nearby CO2 or ABC units, while commercial kitchens using deep-fat fryers require dedicated Class F wet chemical suppression.</p>
      <h2>Step 2: Follow IS 2190 Mounting Height &amp; Visibility Rules</h2>
      <p>Under <strong>IS 2190:2024</strong>, extinguishers weighing up to 15 kg should be mounted with their top around <strong>1.5 meters from the floor</strong> (and heavier units around 1.0 meter), with clear signage and zero obstruction from printers or furniture. Explore our <a href="/blog/fire-safety-requirements-commercial-buildings-india">Commercial Building Fire Safety Requirements</a> guide or <a href="/contact#quote-form">request an office equipment quote</a>.</p>
    `,
  },
  {
    id: "art-6-warehouse-mistakes",
    slug: "common-fire-safety-mistakes-in-warehouses",
    title: "Common Fire Safety Mistakes in Warehouses and How to Prevent Them",
    excerpt:
      "Seven recurring operational gaps in Indian warehouses—from blocked extinguisher alcoves and wrong agent choices to high-rack fuel loads.",
    featuredImage: "/images/blog-warehouse-mistakes-photo.jpg",
    featuredImageAlt: "High-bay logistics warehouse interior with towering pallet racks, cardboard cartons, and operating forklifts",
    categoryId: "cat-industrial",
    categoryName: "Industrial Fire Safety",
    clusterName: "Cluster B — Commercial Fire Safety",
    primaryKeyword: "warehouse fire safety mistakes India",
    secondaryKeywords: ["fire safety equipment for warehouses", "forklift charging bay fire protection", "warehouse extinguisher placement IS 2190"],
    searchIntent: "Commercial" as const,
    tags: ["Warehouse Safety", "Industrial Fire", "Compliance"],
    authorName: "Perfect Fire Engineers Editorial Desk",
    authorRole: "Fire Safety Technical Research",
    reviewerName: "Technical Fire Safety Reviewer",
    reviewerRole: "Standards & Product Verification",
    status: "published" as const,
    publishedAt: "2026-12-05T09:00:00.000Z",
    readingTimeMinutes: 6,
    qcChecklist: DEFAULT_QC_PASSED,
    faqs: [
      {
        question: "Why are 2 kg extinguishers insufficient for high-bay warehouses?",
        answer: "High-piled cardboard, stretch film, and timber pallets spread flame rapidly. Warehouses generally require 6 kg / 9 kg portable cylinders or wheeled IS 16018 trolley units paired with fixed suppression.",
      },
      {
        question: "Which extinguisher belongs near a forklift battery charging station?",
        answer: "Position non-conductive CO2 units alongside sized ABC Dry Powder protection at a clear standoff beside charging bays, and keep flammable packaging away from chargers.",
      },
    ],
    references: [
      { title: "IS 2190:2024 — Selection & Travel Distance in Storage Occupancies", source: "Bureau of Indian Standards (BIS)" },
      { title: "IS 16018 — Wheeled Fire Extinguishers", source: "Bureau of Indian Standards (BIS)" },
      { title: "NBC 2016 Part 4 — Group H Storage Building Provisions", source: "Bureau of Indian Standards (BIS)" },
    ],
    contentHtml: `
      <blockquote><strong>Direct Answer:</strong> The most frequent warehouse fire safety failures in India are <strong>pallets stacked in front of extinguisher stations</strong>, <strong>under-sized 2 kg cylinders</strong> in high-rack aisles, <strong>unprotected forklift charging bays</strong>, and <strong>missing aisle signage</strong>. Preventing them requires strict 1-meter floor exclusion zones and properly sized <a href="/products/dry-powder-fire-extinguishers">ABC Dry Powder</a>, <a href="/products/co2-fire-extinguishers">CO2</a>, and <a href="/products/foam-fire-extinguishers">Foam</a> coverage.</blockquote>
      <h2>1. Stacking Pallets in Front of Extinguisher Stations</h2>
      <p>Seasonal inventory surges frequently block wall-mounted cylinders and hydrant cabinets. Paint a bright 1-meter floor exclusion box below every fire point and audit aisles weekly using our <a href="/blog/fire-extinguisher-inspection-what-should-be-checked">Inspection Checklist</a>.</p>
      <h2>2. Ignoring Forklift &amp; Battery Charging Bays</h2>
      <p>Material-handling equipment and battery charging banks combine high electrical current with nearby packaging materials. Keep charging bays clear of cartons and site non-conductive <a href="/products/co2-fire-extinguishers">CO2 extinguishers</a> at a safe standoff distance.</p>
      <h2>3. Under-Sizing for High-Piled Storage</h2>
      <p>Small 2 kg cabin extinguishers cannot arrest a racking fire. Warehouses typically deploy <strong>6 kg or 9 kg portable ABC units</strong>—or high-capacity <strong>wheeled trolley units under IS 16018</strong>—complemented by fixed sprinkler and hydrant infrastructure where mandated by NBC Part 4.</p>
      <h2>4. Unsecured Cylinders &amp; Missing Aisle Signage</h2>
      <p>Cylinders resting loose on concrete floors are easily struck by pallet jacks. Mount every unit securely on wall brackets or stands with high-visibility column markers visible down long racking corridors.</p>
      <h2>5. Misapplying Foam Near Electrical Panels</h2>
      <p>While <a href="/products/foam-fire-extinguishers">Mechanical Foam</a> is ideal for drummed lubricants and solvents, ensure staff never direct foam toward energized warehouse distribution boards. <a href="/contact#quote-form">Request a warehouse equipment quote</a> tailored to your rack layout.</p>
    `,
  },
  {
    id: "art-8-fire-classes-explained",
    slug: "understanding-different-fire-classes",
    title: "Understanding Different Fire Classes (A, B, C, D & F) Before Buying Equipment",
    excerpt:
      "A clear technical reference to Indian fire classifications—solid fuels, flammable liquids, gases, electrical risks, combustible metals, and cooking oils.",
    featuredImage: "/images/blog-fire-classes-guide-photo.jpg",
    featuredImageAlt: "Live fire safety training showing controlled flame suppression with a portable extinguisher",
    categoryId: "cat-safety-awareness",
    categoryName: "Fire Safety Awareness",
    clusterName: "Cluster D — India-Specific Fire Safety",
    primaryKeyword: "fire classes A B C D F India",
    secondaryKeywords: ["classification of fires IS 15683", "electrical fire class India", "fire class rating guide"],
    searchIntent: "Informational" as const,
    tags: ["Fire Classes", "IS 15683", "IS 2190"],
    authorName: "Perfect Fire Engineers Editorial Desk",
    authorRole: "Fire Safety Technical Research",
    reviewerName: "Technical Fire Safety Reviewer",
    reviewerRole: "Standards & Product Verification",
    status: "published" as const,
    publishedAt: "2026-12-04T09:00:00.000Z",
    readingTimeMinutes: 5,
    qcChecklist: DEFAULT_QC_PASSED,
    faqs: [
      {
        question: "Why do Indian fire standards treat electrical fires carefully across classes?",
        answer: "Electricity is an ignition source rather than a fuel, so IS 15683 and IS 2190 emphasize non-conductive agents such as CO2 or Clean Agents for energized equipment.",
      },
    ],
    references: [
      { title: "IS 15683:2018 — Fire Classifications & Test Fires", source: "Bureau of Indian Standards (BIS)" },
      { title: "IS 2190:2024 — Hazard Classification Guide", source: "Bureau of Indian Standards (BIS)" },
    ],
    contentHtml: `
      <blockquote><strong>Direct Answer:</strong> Indian fire safety standards (<strong>IS 15683:2018</strong> and <strong>IS 2190:2024</strong>) categorize fires into five primary fuel classes: <strong>Class A</strong> (solid combustibles), <strong>Class B</strong> (flammable liquids), <strong>Class C</strong> (flammable gases, evaluated alongside live electrical risks), <strong>Class D</strong> (combustible metals), and <strong>Class F</strong> (cooking oils).</blockquote>
      <h2>Class A — Ordinary Solid Combustibles</h2>
      <p>Includes wood, paper, cardboard, textiles, rubber, and plastics. Use <a href="/products/dry-powder-fire-extinguishers">ABC Dry Powder</a>, <a href="/products/foam-fire-extinguishers">Foam</a>, or <a href="/products/water-mist-fire-suppression">Water-Mist</a> units to cool deep-seated embers.</p>
      <h2>Class B — Flammable Liquids &amp; Liquefiable Solids</h2>
      <p>Includes petrol, diesel, kerosene, industrial solvents, paints, and greases. Effective agents smother vapors or break the flame chain: <a href="/products/foam-fire-extinguishers">Mechanical Foam (AFFF)</a>, <a href="/products/co2-fire-extinguishers">CO2</a>, or <a href="/products/dry-powder-fire-extinguishers">Dry Powder</a>.</p>
      <h2>Class C — Flammable Gases &amp; Energized Electrical Risks</h2>
      <p>Covers pressurized gases (LPG, CNG, acetylene) and energized electrical apparatus. Gas-jet fires require isolating the gas valve plus dry powder knockdown, whereas live electrical panels require non-conductive <a href="/products/co2-fire-extinguishers">CO2</a> or clean agents.</p>
      <h2>Class D — Combustible Metals</h2>
      <p>Includes magnesium, titanium, sodium, and finely divided aluminium swarf. Water, foam, or standard ABC powder can react violently with burning metals—only specialized Class D dry powder may be used.</p>
      <h2>Class F — Cooking Oils &amp; Commercial Kitchens</h2>
      <p>High-temperature vegetable oils and animal fats burn above normal liquid flash points and require wet chemical saponification agents. Review our <a href="/products">complete equipment catalogue</a> or <a href="/contact#quote-form">consult our team</a> before specifying.</p>
    `,
  },
  {
    id: "art-5-extinguisher-capacity",
    slug: "understanding-fire-extinguisher-capacity",
    title: "Understanding Fire Extinguisher Capacity: 2 kg, 4 kg, 6 kg, 9 L & Trolley Units",
    excerpt:
      "How cylinder capacity affects discharge duration, throw range, mounting height, and operator handling under IS 15683 and IS 16018.",
    featuredImage: "/images/blog-capacity-trolley-photo.jpg",
    featuredImageAlt: "Row of stainless steel portable fire extinguishers with pressure gauges and safety pins",
    categoryId: "cat-equipment",
    categoryName: "Fire Protection Equipment",
    clusterName: "Cluster A — Fire Extinguishers",
    primaryKeyword: "fire extinguisher capacity 2kg 4kg 6kg 9l India",
    secondaryKeywords: ["IS 15683 portable extinguisher capacities", "IS 16018 wheeled trolley extinguisher", "gross weight of CO2 extinguisher"],
    searchIntent: "Commercial" as const,
    tags: ["Extinguisher Capacity", "IS 15683", "IS 16018"],
    authorName: "Perfect Fire Engineers Editorial Desk",
    authorRole: "Fire Safety Technical Research",
    reviewerName: "Technical Fire Safety Reviewer",
    reviewerRole: "Standards & Product Verification",
    status: "published" as const,
    publishedAt: "2026-12-03T09:00:00.000Z",
    readingTimeMinutes: 5,
    qcChecklist: DEFAULT_QC_PASSED,
    faqs: [
      {
        question: "Why is a 4.5 kg CO2 extinguisher much heavier than a 4 kg ABC extinguisher?",
        answer: "CO2 is stored at high pressure inside thick-walled seamless steel shells, so total gross weight often exceeds 14–16 kg compared to roughly 6.5–7.5 kg for a stored-pressure 4 kg ABC cylinder.",
      },
    ],
    references: [
      { title: "IS 15683:2018 — Standard Portable Capacities", source: "Bureau of Indian Standards (BIS)" },
      { title: "IS 16018 — Wheeled Fire Extinguishers", source: "Bureau of Indian Standards (BIS)" },
    ],
    contentHtml: `
      <blockquote><strong>Direct Answer:</strong> BIS <strong>IS 15683:2018</strong> standardizes portable extinguishers into <strong>1–12 kg</strong> for powder, <strong>2–5 kg</strong> for portable CO2, and <strong>2–9 litres</strong> for water, foam, and water-mist—balancing extinguishing duration against gross carried weight. Larger industrial hazards step up to wheeled trolley extinguishers under <strong>IS 16018</strong>.</blockquote>
      <h2>Standardized Portable Capacities Under IS 15683</h2>
      <ul>
        <li><strong><a href="/products/dry-powder-fire-extinguishers">Powder Extinguishers (ABC/BC/D)</a>:</strong> 1 kg, 2 kg, 4 kg, 6 kg, 9 kg, and 12 kg.</li>
        <li><strong><a href="/products/co2-fire-extinguishers">Carbon Dioxide (CO2)</a>:</strong> Standardized portable sizes include 2 kg, 3 kg, 4.5 kg, and 5 kg.</li>
        <li><strong><a href="/products/foam-fire-extinguishers">Foam</a> &amp; <a href="/products/water-mist-fire-suppression">Water-Mist</a>:</strong> 2 L, 3 L, 4 L, 6 L, and 9 L liquid capacities.</li>
      </ul>
      <h2>Agent Weight vs. Total Gross Weight</h2>
      <p>For offices and retail showrooms, staff ergonomics matter. A 4 kg ABC extinguisher weighs roughly 6.5–7.5 kg total, whereas a 4.5 kg seamless CO2 cylinder with heavy-duty brass valve can exceed 14–16 kg gross weight. Mount heavier units lower (around 1.0 m top height per IS 2190) so personnel can lift them safely.</p>
      <h2>When to Step Up to Wheeled Trolley Units (IS 16018)</h2>
      <p>High-hazard industrial bays, transformer yards, and chemical loading zones utilize wheeled trolley units (25 kg, 50 kg, or 75 kg+) governed by <strong>IS 16018</strong>. Need help sizing capacities for your premises? <a href="/contact#quote-form">Request capacity recommendations and verified datasheets</a>.</p>
    `,
  },
  {
    id: "art-4-commercial-building-requirements",
    slug: "fire-safety-requirements-commercial-buildings-india",
    title: "Fire Safety Requirements for Commercial Buildings Under NBC 2016 & Delhi Norms",
    excerpt:
      "Key provisions of National Building Code Part 4 and Delhi Fire Service guidelines covering occupancy groups, egress, and first-aid firefighting equipment.",
    featuredImage: "/images/blog-nbc-commercial-photo.jpg",
    featuredImageAlt: "Commercial building egress staircase with illuminated EXIT signage and manual fire alarm call point",
    categoryId: "cat-regulations",
    categoryName: "Fire Safety Regulations",
    clusterName: "Cluster D — India-Specific Fire Safety",
    primaryKeyword: "commercial building fire safety requirements India",
    secondaryKeywords: ["NBC 2016 Part 4 fire and life safety", "Delhi Fire Service rules 2010 FSC", "fire safety NOC requirements commercial building"],
    searchIntent: "Informational" as const,
    tags: ["NBC 2016", "Delhi Fire Service", "Commercial Compliance"],
    authorName: "Perfect Fire Engineers Editorial Desk",
    authorRole: "Fire Safety Technical Research",
    reviewerName: "Technical Fire Safety Reviewer",
    reviewerRole: "Standards & Product Verification",
    status: "published" as const,
    publishedAt: "2026-11-30T09:00:00.000Z",
    readingTimeMinutes: 7,
    qcChecklist: DEFAULT_QC_PASSED,
    faqs: [
      {
        question: "What height threshold triggers stricter high-rise fire norms in NBC 2016 Part 4?",
        answer: "Buildings reaching 15 meters or more in height generally attract enhanced active and passive life-safety measures including wet risers, sprinklers, fire pumps, and independent staircases.",
      },
    ],
    references: [
      { title: "National Building Code of India 2016 — Part 4 (Fire and Life Safety)", source: "Bureau of Indian Standards (BIS)" },
      { title: "Delhi Fire Service Act, 2007 & Rules, 2010 (UBBL Integration)", source: "Delhi Fire Service, Govt. of NCT of Delhi" },
      { title: "IS 2190:2024 — First-Aid Fire Extinguisher Code of Practice", source: "Bureau of Indian Standards (BIS)" },
    ],
    contentHtml: `
      <blockquote><strong>Direct Answer:</strong> Commercial buildings in India must align with <strong>NBC 2016 Part 4</strong> and applicable state fire acts—such as the <strong>Delhi Fire Service Act, 2007 and Rules, 2010</strong>—covering occupancy classification, unobstructed means of egress, passive compartmentation, and BIS-compliant first-aid extinguishers under <strong>IS 15683</strong> and <strong>IS 2190</strong>.</blockquote>
      <h2>1. Occupancy Classification Drives Protection Scale</h2>
      <p>NBC Part 4 categorizes premises by use, including Group D (Business offices) and Group E (Mercantile shops and showrooms). Building height (especially thresholds of 15 meters and above), floor plate area, and basement levels dictate whether portable extinguishers suffice or must pair with wet risers, automatic sprinklers, fire detection panels, and dedicated fire pumps.</p>
      <h2>2. Means of Egress &amp; Travel Distances</h2>
      <p>Compliant buildings maintain clear exit corridors, fire-rated doors, illuminated exit signage, and staircase pressurization in taller structures. Portable extinguishers are mounted along normal paths of travel near exits.</p>
      <h2>3. First-Aid Firefighting Equipment Provisioning</h2>
      <p>Every commercial floor requires portable extinguishers built to <strong>IS 15683:2018</strong> and positioned per <strong>IS 2190:2024</strong>. Facilities commonly combine <a href="/products/co2-fire-extinguishers">CO2 units</a> near electrical risers with <a href="/products/dry-powder-fire-extinguishers">ABC Dry Powder</a> or <a href="/products/water-mist-fire-suppression">Water-Mist</a> stations across lobbies.</p>
      <h2>4. Plan Scrutiny &amp; Fire Safety Certificate (FSC)</h2>
      <p>In Delhi, applicable buildings undergo architectural scrutiny by the Delhi Fire Service Fire Prevention Wing and operational inspection before issuance of an FSC. See our <a href="/certifications">Certifications &amp; Standards</a> overview or <a href="/contact#quote-form">request equipment documentation for your project</a>.</p>
    `,
  },
];

export const INITIAL_CONTENT_PLANS = [
  // CLUSTER A — FIRE EXTINGUISHERS
  {
    id: "plan-a1",
    topic: "Types of Fire Extinguishers and Their Uses",
    clusterName: "Cluster A — Fire Extinguishers",
    primaryKeyword: "types of fire extinguishers and their uses",
    secondaryKeywords: ["portable fire extinguisher types India", "IS 15683 extinguisher guide"],
    searchIntent: "Informational" as const,
    categoryName: "Fire Extinguisher Guide",
    status: "published" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-10",
    seoTitle: "Types of Fire Extinguishers and Their Uses Under Indian Standards",
    metaDescription: "Engineering breakdown of CO2, ABC Dry Powder, Foam, and Water-Mist fire extinguishers under BIS IS 15683:2018.",
    linkedArticleId: "art-1-types-of-extinguishers",
    linkedProductSlug: "co2-fire-extinguishers",
    notes: "Pillar article for Cluster A linking to all 4 core product pages.",
  },
  {
    id: "plan-a2",
    topic: "CO2 vs ABC Dry Powder Fire Extinguishers",
    clusterName: "Cluster A — Fire Extinguishers",
    primaryKeyword: "CO2 vs ABC dry powder fire extinguisher",
    secondaryKeywords: ["CO2 extinguisher for server room", "dry powder electronics residue"],
    searchIntent: "Commercial" as const,
    categoryName: "Fire Extinguisher Guide",
    status: "published" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-09",
    seoTitle: "CO2 vs ABC Dry Powder Fire Extinguishers: Which Should You Specify?",
    metaDescription: "Compare knockdown speed, residue impact, and electrical safety between CO2 and ABC dry powder extinguishers.",
    linkedArticleId: "art-2-co2-vs-abc",
    linkedProductSlug: "dry-powder-fire-extinguishers",
    notes: "High commercial buyer comparison page.",
  },
  {
    id: "plan-a3",
    topic: "How to Choose a Fire Extinguisher for Your Premises",
    clusterName: "Cluster A — Fire Extinguishers",
    primaryKeyword: "how to choose a fire extinguisher India",
    secondaryKeywords: ["fire extinguisher selection guide IS 2190", "foam vs water mist extinguisher"],
    searchIntent: "Commercial" as const,
    categoryName: "Fire Extinguisher Guide",
    status: "review" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-18",
    seoTitle: "How to Choose a Fire Extinguisher by Risk, Agent & Standard (IS 2190)",
    metaDescription: "Step-by-step selection framework covering fuel class, electrical exposure, indoor residue, and mounting ergonomics.",
    linkedArticleId: null,
    linkedProductSlug: "foam-fire-extinguishers",
    notes: "Ready for final technical reviewer sign-off.",
  },
  {
    id: "plan-a4",
    topic: "Fire Extinguisher Capacity Explained (2 kg to Wheeled Units)",
    clusterName: "Cluster A — Fire Extinguishers",
    primaryKeyword: "fire extinguisher capacity 2kg 4kg 6kg 9l India",
    secondaryKeywords: ["IS 15683 portable capacities", "IS 16018 trolley extinguisher"],
    searchIntent: "Commercial" as const,
    categoryName: "Fire Protection Equipment",
    status: "published" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-03",
    seoTitle: "Understanding Fire Extinguisher Capacity: 2 kg, 4 kg, 6 kg, 9 L & Trolley Units",
    metaDescription: "How cylinder capacity affects discharge duration, gross weight, and compliance under IS 15683 and IS 16018.",
    linkedArticleId: "art-5-extinguisher-capacity",
    linkedProductSlug: "dry-powder-fire-extinguishers",
    notes: "Supports buyers comparing sizes before requesting bulk quotes.",
  },
  {
    id: "plan-a5",
    topic: "Fire Extinguisher Inspection and Maintenance",
    clusterName: "Cluster A — Fire Extinguishers",
    primaryKeyword: "fire extinguisher inspection checklist India",
    secondaryKeywords: ["IS 2190 monthly inspection", "CO2 cylinder weight check"],
    searchIntent: "Informational" as const,
    categoryName: "Maintenance and Inspection",
    status: "published" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-08",
    seoTitle: "Fire Extinguisher Inspection: What Should Be Checked Monthly & Periodically?",
    metaDescription: "Monthly visual checklist and periodic servicing rules aligned with BIS IS 2190:2024.",
    linkedArticleId: "art-7-inspection-checklist",
    linkedProductSlug: "co2-fire-extinguishers",
    notes: "Do not claim refilling/AMC service unless confirmed by owner.",
  },

  // CLUSTER B — COMMERCIAL FIRE SAFETY
  {
    id: "plan-b1",
    topic: "Fire Safety for Commercial Buildings",
    clusterName: "Cluster B — Commercial Fire Safety",
    primaryKeyword: "fire safety for commercial buildings India",
    secondaryKeywords: ["commercial complex fire protection equipment", "Group D E occupancy fire safety"],
    searchIntent: "Commercial" as const,
    categoryName: "Commercial Building Safety",
    status: "published" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-11-30",
    seoTitle: "Fire Safety Requirements for Commercial Buildings Under NBC 2016 & Delhi Norms",
    metaDescription: "Key NBC Part 4 and Delhi Fire Service provisions for commercial premises.",
    linkedArticleId: "art-4-commercial-building-requirements",
    linkedProductSlug: "co2-fire-extinguishers",
    notes: "Links Cluster B & Cluster D commercial frameworks.",
  },
  {
    id: "plan-b2",
    topic: "Fire Safety Equipment for Offices",
    clusterName: "Cluster B — Commercial Fire Safety",
    primaryKeyword: "fire safety equipment for offices India",
    secondaryKeywords: ["office fire extinguisher selection", "server room CO2 extinguisher"],
    searchIntent: "Commercial" as const,
    categoryName: "Commercial Building Safety",
    status: "published" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-07",
    seoTitle: "How to Choose the Correct Fire Extinguisher for an Office",
    metaDescription: "Hazard mapping for Indian offices across workstations, server rooms, and pantries.",
    linkedArticleId: "art-3-office-extinguisher",
    linkedProductSlug: "water-mist-fire-suppression",
    notes: "Strong B2B lead driver for office facility buyers.",
  },
  {
    id: "plan-b3",
    topic: "Fire Safety Planning for Warehouses",
    clusterName: "Cluster B — Commercial Fire Safety",
    primaryKeyword: "fire safety planning for warehouses India",
    secondaryKeywords: ["warehouse extinguisher spacing IS 2190", "high-bay storage fire risk"],
    searchIntent: "Commercial" as const,
    categoryName: "Industrial Fire Safety",
    status: "draft" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-22",
    seoTitle: "Fire Safety Planning for Warehouses: Zoning, Spacing & Equipment Mix",
    metaDescription: "Plan warehouse fire protection zones across racking aisles, loading docks, and charging bays.",
    linkedArticleId: null,
    linkedProductSlug: "dry-powder-fire-extinguishers",
    notes: "Draft outline mapping aisle travel distances under IS 2190.",
  },
  {
    id: "plan-b4",
    topic: "Common Fire Safety Mistakes in Commercial & Storage Facilities",
    clusterName: "Cluster B — Commercial Fire Safety",
    primaryKeyword: "common fire safety mistakes in warehouses",
    secondaryKeywords: ["blocked fire extinguisher penalties", "wrong extinguisher electrical hazard"],
    searchIntent: "Informational" as const,
    categoryName: "Industrial Fire Safety",
    status: "published" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-05",
    seoTitle: "Common Fire Safety Mistakes in Warehouses and How to Prevent Them",
    metaDescription: "Operational gaps in Indian warehouses and practical prevention steps.",
    linkedArticleId: "art-6-warehouse-mistakes",
    linkedProductSlug: "dry-powder-fire-extinguishers",
    notes: "Published and linked to Dry Powder & CO2 pages.",
  },
  {
    id: "plan-b5",
    topic: "Fire Safety Checklist for Businesses",
    clusterName: "Cluster B — Commercial Fire Safety",
    primaryKeyword: "fire safety checklist for businesses India",
    secondaryKeywords: ["workplace fire readiness checklist", "monthly fire safety audit list"],
    searchIntent: "Informational" as const,
    categoryName: "Commercial Building Safety",
    status: "research" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-28",
    seoTitle: "Practical Fire Safety Checklist for Commercial Businesses in India",
    metaDescription: "Monthly egress, extinguisher readiness, electrical closet, and documentation checklist.",
    linkedArticleId: null,
    linkedProductSlug: "co2-fire-extinguishers",
    notes: "Verify against IS 2190:2024 and Factories/Shops & Establishments provisions.",
  },

  // CLUSTER C — INDUSTRIAL FIRE SAFETY
  {
    id: "plan-c1",
    topic: "Fire Safety in Industrial Facilities",
    clusterName: "Cluster C — Industrial Fire Safety",
    primaryKeyword: "fire safety in industrial facilities India",
    secondaryKeywords: ["industrial fire protection equipment", "NBC Part 4 Group G industrial"],
    searchIntent: "Commercial" as const,
    categoryName: "Industrial Fire Safety",
    status: "draft" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2027-01-04",
    seoTitle: "Industrial Fire Safety in India: Hazard Zoning & Equipment Standards",
    metaDescription: "Overview of industrial fire risk zones, IS 2190 spacing, and agent selection for plants.",
    linkedArticleId: null,
    linkedProductSlug: "foam-fire-extinguishers",
    notes: "Link to Foam, Dry Powder, and CO2 product pages.",
  },
  {
    id: "plan-c2",
    topic: "Fire Safety Equipment for Factories",
    clusterName: "Cluster C — Industrial Fire Safety",
    primaryKeyword: "fire safety equipment for factories India",
    secondaryKeywords: ["factory fire extinguisher requirements", "MCC panel CO2 extinguisher"],
    searchIntent: "Transactional" as const,
    categoryName: "Industrial Fire Safety",
    status: "research" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2027-01-10",
    seoTitle: "Essential Fire Safety Equipment for Factories & Workshops",
    metaDescription: "Matching portable extinguishers and wheeled suppression units to factory production floors.",
    linkedArticleId: null,
    linkedProductSlug: "dry-powder-fire-extinguishers",
    notes: "Check Factories Act 1948 Section 38 references before drafting.",
  },
  {
    id: "plan-c3",
    topic: "Fire Safety Considerations for Warehouses & Cold Storages",
    clusterName: "Cluster C — Industrial Fire Safety",
    primaryKeyword: "fire safety considerations for industrial warehouses",
    secondaryKeywords: ["Group H storage fire protection India", "cold storage fire extinguisher"],
    searchIntent: "Informational" as const,
    categoryName: "Industrial Fire Safety",
    status: "idea" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2027-01-16",
    seoTitle: "Fire Safety Considerations for Industrial Warehouses & Storage Blocks",
    metaDescription: "Evaluate fuel load, battery charging, and cold-temperature extinguisher ratings.",
    linkedArticleId: null,
    linkedProductSlug: "dry-powder-fire-extinguishers",
    notes: "Verify operating temperature specs in IS 15683 for cold storage.",
  },
  {
    id: "plan-c4",
    topic: "Understanding Different Fire Protection Systems",
    clusterName: "Cluster C — Industrial Fire Safety",
    primaryKeyword: "types of fire protection systems India",
    secondaryKeywords: ["portable vs fixed fire protection", "water mist vs foam suppression"],
    searchIntent: "Informational" as const,
    categoryName: "Fire Protection Equipment",
    status: "research" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2027-01-22",
    seoTitle: "Understanding Different Fire Protection Systems: First-Aid to Fixed Suppression",
    metaDescription: "How portable extinguishers, water-mist equipment, wet risers, and detection systems work together.",
    linkedArticleId: null,
    linkedProductSlug: "water-mist-fire-suppression",
    notes: "Keep focus strictly aligned with confirmed supply scope.",
  },

  // CLUSTER D — INDIA-SPECIFIC FIRE SAFETY
  {
    id: "plan-d1",
    topic: "Understanding Applicable Fire Safety Standards in India (IS 15683, IS 2190 & NBC)",
    clusterName: "Cluster D — India-Specific Fire Safety",
    primaryKeyword: "Indian fire safety standards IS 15683 IS 2190",
    secondaryKeywords: ["BIS standard for fire extinguisher", "NBC 2016 Part 4 summary"],
    searchIntent: "Informational" as const,
    categoryName: "Fire Safety Regulations",
    status: "published" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2026-12-04",
    seoTitle: "Understanding Different Fire Classes (A, B, C, D & F) Before Buying Equipment",
    metaDescription: "Clear guide to Indian fire classifications under BIS IS 15683 and IS 2190.",
    linkedArticleId: "art-8-fire-classes-explained",
    linkedProductSlug: "co2-fire-extinguishers",
    notes: "Core regulatory anchor in Cluster D.",
  },
  {
    id: "plan-d2",
    topic: "Fire Safety Documentation and Compliance Logs for Facilities",
    clusterName: "Cluster D — India-Specific Fire Safety",
    primaryKeyword: "fire safety documentation compliance India",
    secondaryKeywords: ["fire equipment logbook IS 2190", "BIS ISI certificate verification extinguisher"],
    searchIntent: "Informational" as const,
    categoryName: "Fire Safety Regulations",
    status: "research" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2027-01-28",
    seoTitle: "Fire Safety Documentation & Equipment Compliance Records in India",
    metaDescription: "What inspection logs, OEM test certificates, and BIS markings facility managers should maintain.",
    linkedArticleId: null,
    linkedProductSlug: "co2-fire-extinguishers",
    notes: "High value for procurement & compliance audits.",
  },
  {
    id: "plan-d3",
    topic: "Fire Safety Considerations for Different Building Types (Offices, Retail & Residential)",
    clusterName: "Cluster D — India-Specific Fire Safety",
    primaryKeyword: "fire safety requirements by building type India",
    secondaryKeywords: ["mercantile vs residential fire safety NBC", "Delhi NCR fire safety equipment supplier"],
    searchIntent: "Local" as const,
    categoryName: "Fire Safety Regulations",
    status: "idea" as const,
    assignedAuthor: "Perfect Fire Engineers Editorial Desk",
    technicalReviewer: "Technical Fire Safety Reviewer",
    targetPublishDate: "2027-02-05",
    seoTitle: "Fire Safety Considerations Across Offices, Showrooms & Residential Buildings",
    metaDescription: "Compare NBC occupancy groups and portable extinguisher mixes across building types.",
    linkedArticleId: null,
    linkedProductSlug: "water-mist-fire-suppression",
    notes: "Add Delhi / West Delhi / NCR local references ONLY after owner confirms service coverage.",
  },
];
