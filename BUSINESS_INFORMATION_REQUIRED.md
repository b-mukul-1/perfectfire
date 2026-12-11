# Business Information Required Before Final Launch — Perfect Fire Engineers

This checklist documents every unverified research lead, missing operational detail, and required business-owner confirmation before removing draft holds and publishing full company claims on the live website.

> **Editorial Integrity Rule Applied During Build:**  
> No unverified phone numbers, email addresses, ratings, years in business, legal registration records, client lists, project photos, or manufacturer certifications were published on the live site. Items marked as unverified leads remain in **Draft** status inside `/admin` or are held pending verification below.

---

## 1. Legal & Corporate Identity
- [ ] **Legal Entity Name & Structure:** Confirm exact registered legal name (e.g., proprietorship, partnership, LLP, or private limited entity). *(Note: Public corporate databases list an entity with CIN `U74999DL2017PTC313059` as struck off — confirm whether this is unrelated or historical, and supply current active entity details.)*
- [ ] **GSTIN / Trade Licenses:** Confirm GST number (optional for display, useful for B2B trust) and relevant trade registrations.
- [ ] **Actual Founding Year / Years in Operation:** Third-party Justdial lead mentions "15 years in business" — verify exact establishment year before publishing any tenure claim.

## 2. Contact Details & Physical Premises
- [x] **Street Address Verified:** C-70, Mansa Ram Park, Uttam Nagar, New Delhi, Delhi – 110059 (confirmed by the owner on December 11, 2026).
- [x] **Official Telephone / WhatsApp:** +91 82877 74577.
- [x] **Official Email:** perfectfire1@gmail.com.
- [ ] **Business Operating Hours:** Confirm working days and hours for enquiry responses and dispatch.
- [x] **Service & Supply Areas:** Uttam Nagar, West Delhi, New Delhi, Delhi NCR, Gurugram, Noida, Faridabad, and pan-India B2B supply.

## 3. Confirmed Product Catalogue & Technical Datasheets
Public catalogue leads mention the categories below. Before publishing model-level specs, supply OEM datasheets or verified product sheets for each SKU:
- [ ] **CO2 Fire Extinguishers** (e.g. 2 kg, 3 kg, 4.5 kg, 6 kg / mild steel / seamless cylinder options — confirm capacities, cylinder construction, valve specs, discharge time, throw range, and IS 15683 / PESO details). *(A 6 kg MS CO2 lead is saved as a Draft SKU in `/admin` -> Products.)*
- [ ] **ABC / Dry Powder Fire Extinguishers** (e.g. 1 kg, 2 kg, 4 kg, 6 kg, 9 kg, 12 kg — confirm mild steel vs. stainless steel cylinders, stored-pressure vs. cartridge-operated, Monoammonium Phosphate % rating). *(A 12 kg SS Dry Powder lead is saved as a Draft SKU in `/admin` -> Products.)*
- [ ] **Mechanical Foam Fire Extinguishers** (e.g. 6 L, 9 L, 50 L trolley — confirm AFFF concentration, vessel material, and fire rating).
- [ ] **Water-Mist Fire Suppression Equipment** (confirm portable vs. trolley capacities, operating pressure, and nozzle specs).
- [ ] **Additional Equipment Lines:** Confirm whether you also supply Clean Agent extinguishers, Fire Hydrant valves/hoses, Sprinkler heads, Fire Alarm panels, or Fire Blankets.
- [ ] **Genuine Product Photography:** Replace studio editorial renders with manufacturer-approved or in-house photographed equipment images.

## 4. Confirmed Services
Confirmed by the owner on December 11, 2026: the business handles complete fire protection work, including full installation. Published on `/services` (content in `src/lib/solutions.ts`):
- [x] Fire hydrant systems, sprinkler systems, fire pumps and pump rooms
- [x] Fire alarm and detection; signage and emergency lighting
- [x] Gas suppression, kitchen fire suppression, fire extinguishers (supply, refilling, testing)
- [x] Fire audit and NOC support, AMC and maintenance, training and mock drills
- [ ] Remove any service above that is not offered, and confirm service areas for installation work.

## 5. Certifications, Approvals & OEM Authorizations
- [ ] **BIS / ISI Mark License Numbers** (or authorized dealer letters from BIS-certified OEM manufacturers under IS 15683:2018 / IS 2190:2024).
- [ ] **PESO / CCOE Cylinder Approvals** (for high-pressure CO2 cylinders).
- [ ] **ISO 9001 / Quality Certifications** (only if held by the operating business).
- [ ] **Authorized Dealership / OEM Partner Logos & Certificates** (upload scanned certificates in `/admin -> Media Library` and publish under Certifications).

## 6. Real Projects, Clients & Case Studies
- [ ] **Completed Installation / Supply Photographs:** Genuine photographs from completed client sites (never use generated imagery as proof of completed projects).
- [ ] **Client Permission & Project Details:** Client/facility name (or anonymized sector description), facility type, location, scope of supply, and completion date.
- [ ] **Verified Testimonials:** Written customer feedback with permission to publish (third-party 3.5-star Justdial rating lead is intentionally excluded).

## 7. Domain, Hosting, Search & Analytics Setup
- [ ] **Primary Domain Name** (e.g., `perfectfireengineers.com` or `.in`) configured in `NEXT_PUBLIC_SITE_URL`.
- [ ] **Supabase Production Credentials** (if deploying with cloud Postgres/Auth/Storage via `supabase/schema.sql`).
- [ ] **Google Business Profile** verification at the confirmed Delhi address.
- [ ] **Google Search Console & Bing Webmaster Tools** verification codes (configurable directly inside `/admin -> SEO Settings`).
- [ ] **Admin Credentials Rotation:** Change default seeded admin password immediately after first login and set `ADMIN_SESSION_SECRET` in environment variables.
