"use client";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BookOpen, Users, FileText, ImageIcon, Star, MessageSquare, Settings } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/contexts/AuthContext";
import { useDashboard } from "@/hooks/use-dashboard";
import { useState, useEffect } from "react";

export default function AdminDashboard() {
  const { user } = useAuthContext();
  const { getDashboardStats, loading: serviceLoading } = useDashboard();
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (serviceLoading) return;
      
      setLoading(true);
      try {
        const dashboardStats = await getDashboardStats();
        if (dashboardStats) {
          setStats([
            { 
              title: "Total Courses", 
              value: dashboardStats.courses, 
              icon: BookOpen, 
              loading: false, 
              description: "Number of courses available",
              color: "bg-blue-500"
            },
            { 
              title: "Instructors", 
              value: dashboardStats.instructorUsers, 
              icon: Users, 
              loading: false, 
              description: "Teaching staff members",
              color: "bg-green-500"
            },
            { 
              title: "Students", 
              value: dashboardStats.students, 
              icon: Users, 
              loading: false, 
              description: "Enrolled students",
              color: "bg-purple-500"
            },
            { 
              title: "Blog Posts", 
              value: dashboardStats.blogPosts, 
              icon: FileText, 
              loading: false, 
              description: "Published articles",
              color: "bg-yellow-500"
            },
            { 
              title: "Testimonials", 
              value: dashboardStats.testimonials, 
              icon: Star, 
              loading: false, 
              description: "Student feedback",
              color: "bg-orange-500"
            },
            { 
              title: "Enquiries", 
              value: dashboardStats.enquiries, 
              icon: MessageSquare, 
              loading: false, 
              description: "Student inquiries",
              color: "bg-pink-500"
            }
          ]);
        }
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [getDashboardStats, serviceLoading]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="flex-1 space-y-8 p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">
                {user?.role === 'admin' ? 'Admin Dashboard' : 'Instructor Dashboard'}
              </h1>
              <p className="text-royal-600 text-lg mt-2">
                Welcome back, {user?.name}! Here's an overview of your institute's performance.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-royal-500">Last updated</p>
                <p className="text-royal-900 font-semibold">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <Card key={stat.title} className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0 shadow-lg bg-white">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl ${stat.color} group-hover:scale-110 transition-transform duration-200`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-royal-900">
                      {stat.loading ? (
                        <div className="animate-pulse bg-royal-200 h-8 w-16 rounded"></div>
                      ) : (
                        stat.value
                      )}
                    </div>
                    <p className="text-sm text-royal-500 font-medium">{stat.title}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-royal-600 text-sm leading-relaxed">
                  {stat.description}
                </p>
                <div className="mt-4 flex items-center text-xs text-royal-500">
                  <div className="w-2 h-2 bg-royal-400 rounded-full mr-2"></div>
                  Live data
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100">
          <h3 className="text-2xl font-bold text-royal-900 mb-6">Quick Actions</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button asChild className="h-20 flex flex-col gap-2 bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/admin/courses">
                <BookOpen className="h-6 w-6" />
                <span className="font-semibold">Manage Courses</span>
              </Link>
            </Button>
            <Button asChild className="h-20 flex flex-col gap-2 bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/admin/instructors">
                <Users className="h-6 w-6" />
                <span className="font-semibold">Manage Instructors</span>
              </Link>
            </Button>
            <Button asChild className="h-20 flex flex-col gap-2 bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/admin/blog-posts">
                <FileText className="h-6 w-6" />
                <span className="font-semibold">Manage Blog</span>
              </Link>
            </Button>
            {user?.role === 'admin' && (
              <Button asChild className="h-20 flex flex-col gap-2 bg-royal-600 hover:bg-royal-700 text-white">
                <Link href="/admin/settings">
                  <Settings className="h-6 w-6" />
                  <span className="font-semibold">Site Settings</span>
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
