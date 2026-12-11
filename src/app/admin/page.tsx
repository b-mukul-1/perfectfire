import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import {
  getSiteSettings,
  listArticles,
  listCategories,
  listCertifications,
  listEnquiries,
  listMedia,
  listProducts,
  listProjects,
  listServices,
} from "@/lib/db";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin CMS",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminDashboardClient
      user={{
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      initialSettings={await getSiteSettings()}
      initialArticles={await listArticles({ includeDrafts: true })}
      initialCategories={await listCategories()}
      initialProducts={await listProducts(true)}
      initialMedia={await listMedia()}
      initialEnquiries={await listEnquiries()}
      initialServices={await listServices(true)}
      initialProjects={await listProjects(true)}
      initialCertifications={await listCertifications(true)}
    />
  );
}
