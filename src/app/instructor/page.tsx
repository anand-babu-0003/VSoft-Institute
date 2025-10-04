"use client";

import { useAuthContext } from "@/contexts/AuthContext";
import { InstructorGuard } from "@/components/auth/RoleGuard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Users, 
  Calendar, 
  Star, 
  Plus, 
  Edit, 
  Clock,
  GraduationCap,
  User
} from "lucide-react";
import Link from "next/link";
import { useDashboard } from "@/hooks/use-dashboard";
import { useState, useEffect } from "react";

export default function InstructorDashboard() {
  const { user } = useAuthContext();
  const { getInstructorStats, getInstructorCourses, loading: serviceLoading } = useDashboard();
  const [stats, setStats] = useState<any[]>([]);
  const [recentCourses, setRecentCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInstructorData = async () => {
      if (!user || serviceLoading) return;
      
      setLoading(true);
      try {
        const [instructorStats, courses] = await Promise.all([
          getInstructorStats(user.uid),
          getInstructorCourses(user.uid)
        ]);

        if (instructorStats) {
          setStats([
            { 
              title: "My Courses", 
              value: instructorStats.totalCourses.toString(), 
              icon: BookOpen, 
              description: "Active courses", 
              color: "bg-blue-500" 
            },
            { 
              title: "Total Students", 
              value: instructorStats.totalStudents.toString(), 
              icon: Users, 
              description: "Enrolled students", 
              color: "bg-green-500" 
            },
            { 
              title: "Published", 
              value: instructorStats.publishedCourses.toString(), 
              icon: Calendar, 
              description: "Published courses", 
              color: "bg-purple-500" 
            },
            { 
              title: "Avg Rating", 
              value: instructorStats.averageRating.toString(), 
              icon: Star, 
              description: "Student feedback", 
              color: "bg-yellow-500" 
            },
          ]);
        }

        if (courses) {
          setRecentCourses(courses.slice(0, 3).map(course => ({
            id: course.id,
            title: course.title,
            students: course.enrolledStudents || 0,
            rating: course.rating || 0,
            status: course.isPublished ? "active" : "draft",
            nextClass: course.startDate || "TBD"
          })));
        }
      } catch (error) {
        console.error('Error fetching instructor data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstructorData();
  }, [user, getInstructorStats, getInstructorCourses, serviceLoading]);

  const upcomingClasses = [
    { course: "Full Stack Web Development", time: "10:00 AM", date: "Jan 15, 2024", students: 25 },
    { course: "React Advanced Patterns", time: "2:00 PM", date: "Jan 16, 2024", students: 18 },
    { course: "Node.js Backend", time: "11:00 AM", date: "Jan 20, 2024", students: 22 }
  ];

  return (
    <InstructorGuard>
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
        <div className="p-6 md:p-8">
          {/* Header Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-royal-900 font-headline">
                  Welcome back, {user?.name}!
                </h1>
                <p className="text-royal-600 text-lg mt-2">
                  Manage your courses and track your teaching progress.
                </p>
              </div>
              <div className="flex gap-4">
                <Button asChild className="bg-royal-600 hover:bg-royal-700 text-white">
                  <Link href="/instructor/courses/new">
                    <Plus className="h-5 w-5 mr-2" />
                    New Course
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-royal-200 text-royal-700 hover:bg-royal-50">
                  <Link href="/instructor/profile">
                    <User className="h-5 w-5 mr-2" />
                    Profile
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* My Courses */}
            <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl font-bold text-royal-900">My Courses</CardTitle>
                  <Button asChild variant="outline" size="sm" className="border-royal-200 text-royal-700 hover:bg-royal-50">
                    <Link href="/instructor/courses">View All</Link>
                  </Button>
                </div>
                <CardDescription className="text-royal-600">
                  Manage and track your course offerings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentCourses.map((course) => (
                  <div key={course.id} className="flex items-center justify-between p-4 rounded-xl bg-royal-50 hover:bg-royal-100 transition-colors duration-200">
                    <div className="flex-1">
                      <h4 className="font-semibold text-royal-900">{course.title}</h4>
                      <div className="flex items-center gap-4 mt-2 text-sm text-royal-600">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {course.students} students
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          {course.rating}
                        </span>
                        <Badge 
                          variant={course.status === 'active' ? 'default' : 'secondary'}
                          className={course.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}
                        >
                          {course.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="border-royal-200 text-royal-700 hover:bg-royal-50">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Classes */}
            <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl font-bold text-royal-900">Upcoming Classes</CardTitle>
                <CardDescription className="text-royal-600">
                  Your scheduled teaching sessions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingClasses.map((classItem, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-royal-50 hover:bg-royal-100 transition-colors duration-200">
                    <div className="flex-1">
                      <h4 className="font-semibold text-royal-900">{classItem.course}</h4>
                      <div className="flex items-center gap-4 mt-2 text-sm text-royal-600">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {classItem.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {classItem.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {classItem.students} students
                        </span>
                      </div>
                    </div>
                    <Button size="sm" className="bg-royal-600 hover:bg-royal-700 text-white">
                      Join
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="mt-8 bg-white rounded-2xl shadow-xl border border-royal-100">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-bold text-royal-900">Quick Actions</CardTitle>
              <CardDescription className="text-royal-600">
                Common tasks and shortcuts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button asChild className="h-20 flex flex-col gap-2 bg-royal-600 hover:bg-royal-700 text-white">
                  <Link href="/instructor/courses/new">
                    <Plus className="h-6 w-6" />
                    <span className="font-semibold">Create Course</span>
                  </Link>
                </Button>
                <Button asChild className="h-20 flex flex-col gap-2 bg-green-600 hover:bg-green-700 text-white">
                  <Link href="/instructor/students">
                    <Users className="h-6 w-6" />
                    <span className="font-semibold">Manage Students</span>
                  </Link>
                </Button>
                <Button asChild className="h-20 flex flex-col gap-2 bg-purple-600 hover:bg-purple-700 text-white">
                  <Link href="/instructor/profile">
                    <User className="h-6 w-6" />
                    <span className="font-semibold">My Profile</span>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </InstructorGuard>
  );
}