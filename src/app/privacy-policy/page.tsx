import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";
import { PublicShell } from "@/components/PublicShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy and enquiry data handling policy for Perfect Fire Engineers.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <PublicShell>
      <section className="bg-[#101C2C] text-white py-12 border-b border-[#25384E]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
          />
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 article-prose">
          <p>
            {settings.companyName} respects the privacy of visitors, facility
            managers, and business buyers submitting equipment enquiries through
            this website.
          </p>
          <h2>Information We Collect</h2>
          <p>
            When you submit a quotation or contact form, we record the details you
            voluntarily provide—such as your name, company name, telephone number,
            email address, location, equipment interest, quantity, and project notes.
          </p>
          <h2>How We Use Enquiry Data</h2>
          <p>
            Submitted details are used solely to review your fire safety equipment
            requirements, prepare technical datasheets or commercial quotations, and
            communicate regarding your enquiry. We do not sell or rent enquiry
            contact information to third-party marketing brokers.
          </p>
          <h2>Security &amp; Cookies</h2>
          <p>
            Essential session cookies are used strictly for authenticated website
            administration. Public browsing does not require user registration.
          </p>
        </div>
      </section>
    </PublicShell>
  );
}
