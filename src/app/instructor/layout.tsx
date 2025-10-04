"use client";

import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { InstructorGuard } from "@/components/auth/RoleGuard";
import { UserProfile } from "@/components/auth/user-profile";
import { BookOpen, Users, Calendar, Settings, GraduationCap, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const instructorNavItems = [
  { href: "/instructor", label: "Dashboard", icon: BookOpen },
  { href: "/instructor/courses", label: "My Courses", icon: BookOpen },
  { href: "/instructor/students", label: "Students", icon: Users },
  { href: "/instructor/schedule", label: "Schedule", icon: Calendar },
  { href: "/instructor/profile", label: "Profile", icon: User },
  { href: "/instructor/settings", label: "Settings", icon: Settings },
];

function InstructorSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-600">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="font-headline text-lg font-bold text-royal-900">Instructor Panel</h2>
            <p className="text-xs text-royal-600">Teaching Dashboard</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {instructorNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
              pathname === item.href
                ? "bg-royal-600 text-white shadow-lg"
                : "text-royal-700 hover:bg-royal-100 hover:text-royal-900"
            }`}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <InstructorGuard>
      <SidebarProvider>
        <Sidebar className="bg-royal-50 border-r border-royal-200">
          <InstructorSidebar />
        </Sidebar>
        <SidebarInset>
          <div className="flex h-16 items-center justify-between px-6 border-b border-royal-200 bg-white">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-royal-900">Instructor Dashboard</h1>
            </div>
            <UserProfile />
          </div>
          <main>{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </InstructorGuard>
  );
}