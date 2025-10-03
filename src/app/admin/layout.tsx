
import { Sidebar, SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/sidebar";

export default function AdminLayout({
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
        <header className="flex items-center justify-start p-4 border-b md:hidden">
            <SidebarTrigger />
            <h1 className="text-xl font-bold ml-4">Admin Panel</h1>
        </header>
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
