"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Clock, Users, Star, Play, ExternalLink, Filter, Search } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { useDashboard } from '@/hooks/use-dashboard';
import { useAuthContext } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';

interface EnrolledCourse {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  duration: string;
  students: number;
  rating: number;
  nextLesson: string;
  status: 'active' | 'completed' | 'paused';
  thumbnail?: string;
  category: string;
  description: string;
  startDate: string;
  endDate: string;
}

export default function StudentCoursesPage() {
  const { user } = useAuthContext();
  const { getStudentEnrollments, getCourses } = useDashboard();
  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      if (!user) return;
      
      setLoading(true);
      try {
        const [enrollments, allCourses] = await Promise.all([
          getStudentEnrollments(user.uid),
          getCourses()
        ]);

        // Get enrolled courses based on enrollments
        const enrolledCourseIds = enrollments.map(e => e.courseId);
        const enrolledCoursesData = allCourses.filter(course => 
          enrolledCourseIds.includes(course.id)
        );

        // Transform to enrolled course format
        const transformedCourses: EnrolledCourse[] = enrolledCoursesData.map(course => {
          const enrollment = enrollments.find(e => e.courseId === course.id);
          return {
            id: course.id,
            title: course.title,
            instructor: course.instructorName || 'Instructor',
            progress: enrollment?.progress || 0,
            duration: course.duration || 'N/A',
            students: course.enrolledStudents || 0,
            rating: course.rating || 0,
            nextLesson: 'Next lesson available',
            status: enrollment?.status === 'completed' ? 'completed' : 'active',
            thumbnail: course.image,
            category: course.category || 'General',
            description: course.description || '',
            startDate: course.startDate || '',
            endDate: course.endDate || ''
          };
        });

        setEnrolledCourses(transformedCourses);
      } catch (error) {
        console.error('Error fetching enrolled courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrolledCourses();
  }, [user, getStudentEnrollments, getCourses]);

  const filteredCourses = enrolledCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-royal-900">My Courses</h1>
            <p className="text-royal-600 mt-2">Continue your learning journey</p>
          </div>
        </div>
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
          <p className="text-royal-600 ml-4">Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-royal-900">My Courses</h1>
          <p className="text-royal-600 mt-2">Continue your learning journey</p>
        </div>
        <Button asChild className="bg-royal-600 hover:bg-royal-700">
          <Link href="/courses">
            <BookOpen className="h-4 w-4 mr-2" />
            Browse All Courses
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Enrolled</p>
                <p className="text-2xl font-bold text-royal-900">{enrolledCourses.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-royal-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Completed</p>
                <p className="text-2xl font-bold text-royal-900">
                  {enrolledCourses.filter(c => c.status === 'completed').length}
                </p>
              </div>
              <Star className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">In Progress</p>
                <p className="text-2xl font-bold text-royal-900">
                  {enrolledCourses.filter(c => c.status === 'active').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Avg. Progress</p>
                <p className="text-2xl font-bold text-royal-900">
                  {enrolledCourses.length > 0 
                    ? Math.round(enrolledCourses.reduce((sum, c) => sum + c.progress, 0) / enrolledCourses.length)
                    : 0
                  }%
                </p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-royal-400" />
              <Input
                placeholder="Search your courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <BookOpen className="h-16 w-16 text-royal-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-royal-900 mb-2">
              {searchTerm ? 'No courses found' : 'No enrolled courses yet'}
            </h3>
            <p className="text-royal-600 mb-6">
              {searchTerm 
                ? 'Try adjusting your search terms.'
                : 'Start your learning journey by enrolling in courses.'
              }
            </p>
            <Button asChild className="bg-royal-600 hover:bg-royal-700">
              <Link href="/courses">
                <BookOpen className="h-4 w-4 mr-2" />
                Browse Courses
              </Link>
            </Button>
          </div>
        ) : (
          filteredCourses.map((course) => (
            <Card key={course.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <div className="aspect-video bg-royal-100 rounded-t-lg flex items-center justify-center">
                  {course.thumbnail ? (
                    <img 
                      src={course.thumbnail} 
                      alt={course.title}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                  ) : (
                    <BookOpen className="h-12 w-12 text-royal-400" />
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-royal-900 line-clamp-2">{course.title}</h3>
                    <Badge className={getStatusColor(course.status)}>
                      {course.status}
                    </Badge>
                  </div>
                  
                  <p className="text-royal-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-royal-500">Instructor</span>
                      <span className="font-medium text-royal-900">{course.instructor}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-royal-500">Progress</span>
                      <div className="flex items-center gap-2">
                        <Progress value={course.progress} className="w-16 h-2" />
                        <span className="font-medium text-royal-900">{course.progress}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-royal-500">Duration</span>
                      <span className="font-medium text-royal-900">{course.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-royal-500">Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium text-royal-900">{course.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-royal-600 hover:bg-royal-700">
                      <Play className="h-4 w-4 mr-1" />
                      Continue
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}