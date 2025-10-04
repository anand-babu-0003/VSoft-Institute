"use client";

import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  Award, 
  Calendar, 
  MessageCircle, 
  Bell, 
  Settings, 
  User,
  GraduationCap,
  Clock,
  TrendingUp,
  HelpCircle,
  Home,
  LogOut,
  ChevronRight,
  Star,
  Target,
  BarChart3
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthContext } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function StudentSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthContext();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const mainMenuItems = [
    {
      title: "Dashboard",
      href: "/student",
      icon: LayoutDashboard,
      description: "Overview and stats",
      badge: null
    },
    {
      title: "My Courses",
      href: "/student/courses",
      icon: BookOpen,
      description: "Enrolled courses",
      badge: "4"
    },
    {
      title: "Assignments",
      href: "/student/assignments",
      icon: FileText,
      description: "Tasks and deadlines",
      badge: "8"
    },
    {
      title: "Progress",
      href: "/student/progress",
      icon: TrendingUp,
      description: "Learning analytics",
      badge: null
    }
  ];

  const learningMenuItems = [
    {
      title: "Certificates",
      href: "/student/certificates",
      icon: Award,
      description: "Achievements",
      badge: "2"
    },
    {
      title: "Schedule",
      href: "/student/schedule",
      icon: Calendar,
      description: "Class schedule",
      badge: null
    },
    {
      title: "Discussions",
      href: "/student/discussions",
      icon: MessageCircle,
      description: "Course forums",
      badge: "3"
    },
    {
      title: "Notifications",
      href: "/student/notifications",
      icon: Bell,
      description: "Updates and alerts",
      badge: "5"
    }
  ];

  const accountMenuItems = [
    {
      title: "Profile",
      href: "/student/profile",
      icon: User,
      description: "Account settings",
      badge: null
    },
    {
      title: "Settings",
      href: "/student/settings",
      icon: Settings,
      description: "Preferences",
      badge: null
    },
    {
      title: "Help & Support",
      href: "/student/help",
      icon: HelpCircle,
      description: "Get assistance",
      badge: null
    }
  ];

  const quickStats = [
    { label: "Active Courses", value: "4", icon: BookOpen, color: "text-blue-600" },
    { label: "Study Hours", value: "127h", icon: Clock, color: "text-green-600" },
    { label: "Certificates", value: "2", icon: Award, color: "text-purple-600" },
    { label: "Assignments", value: "8", icon: FileText, color: "text-orange-600" }
  ];

  return (
    <SidebarContent className="bg-gradient-to-b from-royal-50 to-white border-r border-royal-200">
      {/* Header Section */}
      <div className="p-6 border-b border-royal-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-royal-600 to-royal-700 shadow-lg">
            <GraduationCap className="h-7 w-7 text-white" />
          </div>
          <div>
            <h2 className="font-headline text-xl font-bold text-royal-900">
              Student Portal
            </h2>
            <p className="text-sm text-royal-600">
              Learning Dashboard
            </p>
          </div>
        </div>

        {/* User Profile Card */}
        <div className="bg-white rounded-xl p-4 border border-royal-100 shadow-sm">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user?.profileImage} />
              <AvatarFallback className="bg-royal-100 text-royal-700 font-semibold">
                {user?.name?.split(' ').map(n => n[0]).join('') || 'S'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-royal-900 text-sm truncate">
                {user?.name || 'Student'}
              </p>
              <p className="text-xs text-royal-600 truncate">
                {user?.email || 'student@example.com'}
              </p>
              <Badge className="bg-royal-100 text-royal-800 text-xs mt-1">
                Student
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 py-2 text-xs font-semibold text-royal-500 uppercase tracking-wider">
            Main Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-2 space-y-1">
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200 group h-12"
                  >
                    <Link href={item.href} className="flex items-center gap-3 px-4">
                      <item.icon className="h-5 w-5 group-data-[active=true]:text-white flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <span className="font-medium block truncate">{item.title}</span>
                        <span className="text-xs opacity-70 group-data-[active=true]:text-white/80 truncate">
                          {item.description}
                        </span>
                      </div>
                      {item.badge && (
                        <Badge className="bg-royal-100 text-royal-800 group-data-[active=true]:bg-white group-data-[active=true]:text-royal-600 text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="my-4" />

        {/* Learning Section */}
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 py-2 text-xs font-semibold text-royal-500 uppercase tracking-wider">
            Learning
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-2 space-y-1">
              {learningMenuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200 group h-12"
                  >
                    <Link href={item.href} className="flex items-center gap-3 px-4">
                      <item.icon className="h-5 w-5 group-data-[active=true]:text-white flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <span className="font-medium block truncate">{item.title}</span>
                        <span className="text-xs opacity-70 group-data-[active=true]:text-white/80 truncate">
                          {item.description}
                        </span>
                      </div>
                      {item.badge && (
                        <Badge className="bg-royal-100 text-royal-800 group-data-[active=true]:bg-white group-data-[active=true]:text-royal-600 text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="my-4" />

        {/* Quick Stats */}
        <div className="px-4 mb-4">
          <div className="bg-white rounded-xl p-4 border border-royal-100 shadow-sm">
            <h3 className="font-semibold text-royal-900 text-sm mb-3 flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Quick Stats
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {quickStats.map((stat, index) => (
                <div key={index} className="text-center p-2 bg-royal-50 rounded-lg">
                  <stat.icon className={`h-4 w-4 ${stat.color} mx-auto mb-1`} />
                  <p className="text-xs font-semibold text-royal-900">{stat.value}</p>
                  <p className="text-xs text-royal-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-royal-200 p-4 space-y-4">
        {/* Account Menu */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="px-2 space-y-1">
              {accountMenuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    className="rounded-xl hover:bg-royal-100 data-[active=true]:bg-royal-600 data-[active=true]:text-white transition-all duration-200 group h-10"
                  >
                    <Link href={item.href} className="flex items-center gap-3 px-3">
                      <item.icon className="h-4 w-4 group-data-[active=true]:text-white flex-shrink-0" />
                      <span className="font-medium text-sm truncate">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Home Link */}
        <div className="px-2">
          <Button asChild variant="outline" className="w-full justify-start border-royal-200 text-royal-700 hover:bg-royal-50 h-10">
            <Link href="/">
              <Home className="h-4 w-4 mr-3" />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Logout Button */}
        <div className="px-2">
          <Button 
            onClick={handleLogout}
            variant="outline" 
            className="w-full justify-start border-red-200 text-red-700 hover:bg-red-50 h-10"
          >
            <LogOut className="h-4 w-4 mr-3" />
            Sign Out
          </Button>
        </div>
      </div>
    </SidebarContent>
  );
}
