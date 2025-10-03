"use client"

import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import { BookOpen, LayoutDashboard, Users, FileText, Star, Image as ImageIcon, MessageSquare, PieChart, Settings, FileSliders } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function AdminSidebar() {
  const pathname = usePathname()
  return (
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === "/admin"}
          >
            <Link href="/admin">
              <LayoutDashboard />
              Dashboard
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
         <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/pages")}
          >
            <Link href="/admin/pages">
              <FileSliders />
              Pages
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/courses")}
          >
            <Link href="/admin/courses">
              <BookOpen />
              Courses
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/instructors")}
          >
            <Link href="/admin/instructors">
              <Users />
              Instructors
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
         <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/blog-posts")}
          >
            <Link href="/admin/blog-posts">
              <FileText />
              Blog Posts
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
         <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/testimonials")}
          >
            <Link href="/admin/testimonials">
              <Star />
              Testimonials
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
         <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/banners")}
          >
            <Link href="/admin/banners">
              <ImageIcon />
              Banners
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/enquiries")}
          >
            <Link href="/admin/enquiries">
              <MessageSquare />
              Enquiries
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
         <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/analytics")}
          >
            <Link href="/admin/analytics">
              <PieChart />
              Analytics
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
         <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith("/admin/settings")}
          >
            <Link href="/admin/settings">
              <Settings />
              Settings
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
  )
}
