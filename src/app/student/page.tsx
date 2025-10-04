"use client";

import { useAuthContext } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Clock, Award, Calendar, TrendingUp, Users, FileText, Star } from 'lucide-react';
import Link from 'next/link';
import { EnrolledCourses } from '@/components/student/EnrolledCourses';
import { CourseProgress } from '@/components/student/CourseProgress';
import { UpcomingDeadlines } from '@/components/student/UpcomingDeadlines';
import { RecentActivity } from '@/components/student/RecentActivity';
import { useDashboard } from '@/hooks/use-dashboard';
import { useState, useEffect } from 'react';

export default function StudentDashboard() {
  const { user } = useAuthContext();
  const { getStudentStats, loading: serviceLoading } = useDashboard();
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudentData = async () => {
      if (!user || serviceLoading) return;
      
      setLoading(true);
      try {
        const studentStats = await getStudentStats(user.uid);
        if (studentStats) {
          setStats([
            {
              title: "Enrolled Courses",
              value: studentStats.enrolledCourses.toString(),
              icon: BookOpen,
              description: "Active courses",
              color: "bg-blue-500",
              change: "+1 this month"
            },
            {
              title: "Study Hours",
              value: studentStats.totalStudyHours.toString(),
              icon: Clock,
              description: "This month",
              color: "bg-green-500",
              change: "+15% from last month"
            },
            {
              title: "Certificates",
              value: studentStats.certificates.toString(),
              icon: Award,
              description: "Completed courses",
              color: "bg-purple-500",
              change: "+1 this week"
            },
            {
              title: "In Progress",
              value: studentStats.inProgressCourses.toString(),
              icon: FileText,
              description: "Active courses",
              color: "bg-orange-500",
              change: "3 due this week"
            }
          ]);
        }
      } catch (error) {
        console.error('Error fetching student data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, [user, getStudentStats, serviceLoading]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="flex-1 space-y-8 p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">
                Welcome back, {user?.name || 'Student'}!
              </h1>
              <p className="text-royal-600 text-lg mt-2">
                Ready to continue your learning journey? Here's your progress overview.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-royal-500">Last active</p>
                <p className="text-royal-900 font-semibold">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={stat.title} className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0 shadow-lg bg-white">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl ${stat.color} group-hover:scale-110 transition-transform duration-200`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-royal-900">
                      {stat.value}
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
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {stat.change}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Enrolled Courses */}
          <div className="lg:col-span-2 space-y-8">
            <EnrolledCourses />
            <CourseProgress />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            <UpcomingDeadlines />
            <RecentActivity />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100">
          <h3 className="text-2xl font-bold text-royal-900 mb-6">Quick Actions</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button asChild className="h-20 flex flex-col gap-2 bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/student/courses">
                <BookOpen className="h-6 w-6" />
                <span className="font-semibold">Browse Courses</span>
              </Link>
            </Button>
            <Button asChild className="h-20 flex flex-col gap-2 bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/student/assignments">
                <FileText className="h-6 w-6" />
                <span className="font-semibold">Assignments</span>
              </Link>
            </Button>
            <Button asChild className="h-20 flex flex-col gap-2 bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/student/certificates">
                <Award className="h-6 w-6" />
                <span className="font-semibold">Certificates</span>
              </Link>
            </Button>
            <Button asChild className="h-20 flex flex-col gap-2 bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/student/schedule">
                <Calendar className="h-6 w-6" />
                <span className="font-semibold">Schedule</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}