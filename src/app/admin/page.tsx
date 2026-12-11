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
      initialSettings={getSiteSettings()}
      initialArticles={listArticles({ includeDrafts: true })}
      initialCategories={listCategories()}
      initialProducts={listProducts(true)}
      initialMedia={listMedia()}
      initialEnquiries={listEnquiries()}
      initialServices={listServices(true)}
      initialProjects={listProjects(true)}
      initialCertifications={listCertifications(true)}
    />
  );
}
