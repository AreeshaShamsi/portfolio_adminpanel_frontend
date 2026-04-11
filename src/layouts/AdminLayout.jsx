import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";

const pageMeta = {
  "/admin": {
    title: "Dashboard",
    description: "Track homepage content, profile sections, and contact operations."
  },
  "/admin/blogs": {
    title: "Blog Library",
    description: "Review, edit, and maintain every published article."
  },
  "/admin/create": {
    title: "Create Blog",
    description: "Draft and publish a new article with SEO controls."
  },
  "/admin/hero": {
    title: "Hero Section",
    description: "Manage homepage headline, CTA, and hero image."
  },
  "/admin/skills": {
    title: "Skills",
    description: "Create and maintain sortable skills with dynamic points."
  },
  "/admin/about": {
    title: "About Section",
    description: "Update company profile content, stats, and current focus."
  },
  "/admin/contacts": {
    title: "Contacts",
    description: "Manage inbound contacts and clean up records."
  }
};

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const current = location.pathname.startsWith("/admin/edit/")
    ? {
        title: "Edit Blog",
        description: "Refine article content and update SEO metadata."
      }
    : pageMeta[location.pathname] || pageMeta["/admin"];

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#dbeafe_0%,transparent_24%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="md:pl-72">
        <Topbar
          onMenu={() => setSidebarOpen(true)}
          title={current.title}
          description={current.description}
        />
        <main className="px-4 py-6 md:px-8 md:py-8 lg:px-10 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
