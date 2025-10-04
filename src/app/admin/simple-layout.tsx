"use client";

import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/sidebar";

export default function SimpleAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <AdminSidebar />
      </Sidebar>
      <SidebarInset>
        <div className="flex h-16 items-center justify-between px-6 border-b border-royal-200 bg-white">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-royal-900">
              Admin Dashboard
            </h1>
          </div>
        </div>
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
