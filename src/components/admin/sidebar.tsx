"use client"

import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import { BookOpen, LayoutDashboard, Users, FileText, Star, Image as ImageIcon, MessageSquare, PieChart, Settings, FileSliders, Shield, GraduationCap, UserCog, Target, MapPin, Monitor, Info } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuthContext } from "@/contexts/AuthContext"

export function AdminSidebar() {
  const pathname = usePathname()
  const { user } = useAuthContext()
  return (
    <SidebarContent className="bg-royal-50 border-r border-royal-200">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-600">
            {user?.role === 'admin' ? (
              <Shield className="h-6 w-6 text-white" />
            ) : (
              <GraduationCap className="h-6 w-6 text-white" />
            )}
          </div>
          <div>
            <h2 className="font-headline text-lg font-bold text-royal-900">
              {user?.role === 'admin' ? 'Admin Panel' : 'Instructor Panel'}
            </h2>
            <p className="text-xs text-royal-600">
              {user?.role === 'admin' ? 'Management Dashboard' : 'Teaching Dashboard'}
            </p>
          </div>
        </div>
      </div>
      <SidebarMenu className="px-4 space-y-2">
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === "/admin/dashboard"}
            className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
          >
            <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3">
              <LayoutDashboard className="h-5 w-5" />
              <span className="font-medium">Dashboard</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        
        {/* Admin-only: Pages Management */}
        {user?.role === 'admin' && (
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/admin/pages")}
              className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
            >
              <Link href="/admin/pages" className="flex items-center gap-3 px-4 py-3">
                <FileSliders className="h-5 w-5" />
                <span className="font-medium">Pages</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
        
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/courses")}
            className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
          >
            <Link href="/admin/courses" className="flex items-center gap-3 px-4 py-3">
              <BookOpen className="h-5 w-5" />
              <span className="font-medium">Courses</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/instructors")}
            className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
          >
            <Link href="/admin/instructors" className="flex items-center gap-3 px-4 py-3">
              <Users className="h-5 w-5" />
              <span className="font-medium">Instructors</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        
            {/* Admin-only: User Management */}
            {user?.role === 'admin' && (
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith("/admin/users")}
                  className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
                >
                  <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3">
                    <UserCog className="h-5 w-5" />
                    <span className="font-medium">User Management</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* Admin-only: Instructor Management */}
            {user?.role === 'admin' && (
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith("/admin/instructors/management")}
                  className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
                >
                  <Link href="/admin/instructors/management" className="flex items-center gap-3 px-4 py-3">
                    <Users className="h-5 w-5" />
                    <span className="font-medium">Instructor Management</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}

            {/* Admin-only: About Page Management */}
            {user?.role === 'admin' && (
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith("/admin/about")}
                  className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
                >
                  <Link href="/admin/about" className="flex items-center gap-3 px-4 py-3">
                    <Info className="h-5 w-5" />
                    <span className="font-medium">About Page</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
        
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/blog-posts")}
            className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
          >
            <Link href="/admin/blog-posts" className="flex items-center gap-3 px-4 py-3">
              <FileText className="h-5 w-5" />
              <span className="font-medium">Blog Posts</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        
        {/* Admin-only: Testimonials */}
        {user?.role === 'admin' && (
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/admin/testimonials")}
              className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
            >
              <Link href="/admin/testimonials" className="flex items-center gap-3 px-4 py-3">
                <Star className="h-5 w-5" />
                <span className="font-medium">Testimonials</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
        
        {/* Admin-only: Hero Section Management */}
        {user?.role === 'admin' && (
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/admin/hero")}
              className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
            >
              <Link href="/admin/hero" className="flex items-center gap-3 px-4 py-3">
                <Monitor className="h-5 w-5" />
                <span className="font-medium">Hero Section</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
        
        {/* Admin-only: Enquiries */}
        {user?.role === 'admin' && (
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/admin/enquiries")}
              className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
            >
              <Link href="/admin/enquiries" className="flex items-center gap-3 px-4 py-3">
                <MessageSquare className="h-5 w-5" />
                <span className="font-medium">Enquiries</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
        
        {/* Both Admin and Instructor: Analytics */}
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/analytics")}
            className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
          >
            <Link href="/admin/analytics" className="flex items-center gap-3 px-4 py-3">
              <PieChart className="h-5 w-5" />
              <span className="font-medium">Analytics</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        
        {/* Admin-only: Settings */}
        {user?.role === 'admin' && (
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/admin/settings")}
              className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200"
            >
              <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3">
                <Settings className="h-5 w-5" />
                <span className="font-medium">Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
      </SidebarMenu>
    </SidebarContent>
  )
}
