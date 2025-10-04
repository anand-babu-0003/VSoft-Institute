
"use client";

import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/sidebar";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { UserProfile } from "@/components/auth/user-profile";
import { useAuthContext } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, Suspense } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || !['admin', 'instructor'].includes(user.role))) {
      router.push('/admin/login');
    }
  }, [user, loading, router]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600 mx-auto"></div>
          <p className="text-royal-600 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  // If no user or wrong role, redirect to login (handled by useEffect)
  if (!user || !['admin', 'instructor'].includes(user.role)) {
    return null;
  }

  return (
    <ErrorBoundary>
      <SidebarProvider>
        <Sidebar>
          <AdminSidebar />
        </Sidebar>
        <SidebarInset>
          <div className="flex h-16 items-center justify-between px-6 border-b border-royal-200 bg-white">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-royal-900">
                {user.role === 'admin' ? 'Admin Dashboard' : 'Instructor Dashboard'}
              </h1>
            </div>
            <UserProfile />
          </div>
          <main>
            <Suspense fallback={<div className="flex items-center justify-center h-full">Loading...</div>}>
              {children}
            </Suspense>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </ErrorBoundary>
  );
}
