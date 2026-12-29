import { authorized } from "@/lib/admin";
import { redirect } from "next/navigation";
import AdminGuard from "@/components/AdminGuard";
import AdminSidebar from "@/components/AdminSidebar";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  if (!authorized()) redirect("/");
  return (
    <AdminGuard>
      <div className="min-h-screen bg-carbon lg:flex">
        <AdminSidebar />
        <div className="flex-1">{children}</div>
      </div>
    </AdminGuard>
  );
}
