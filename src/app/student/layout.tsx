"use client";

import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { StudentSidebar } from "@/components/student/StudentSidebar";
import { useAuthContext } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { UserProfile } from "@/components/auth/user-profile";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'student')) {
      router.push('/auth');
    }
  }, [user, loading, router]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600 mx-auto"></div>
          <p className="text-royal-600 mt-4">Loading student dashboard...</p>
        </div>
      </div>
    );
  }

  // If no user or wrong role, redirect to auth (handled by useEffect)
  if (!user || user.role !== 'student') {
    return null;
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <StudentSidebar />
      </Sidebar>
      <SidebarInset>
        <div className="flex h-16 items-center justify-between px-6 border-b border-royal-200 bg-white">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-royal-900">
              Student Dashboard
            </h1>
          </div>
          <UserProfile />
        </div>
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}