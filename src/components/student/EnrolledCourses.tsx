"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Clock, Users, Star, Play, ExternalLink } from 'lucide-react';
import Link from 'next/link';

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
  thumbnail: string;
  category: string;
}

export function EnrolledCourses() {
  // Mock data - in real app, this would come from Firestore
  const enrolledCourses: EnrolledCourse[] = [
    {
      id: '1',
      title: 'Full Stack Web Development',
      instructor: 'Dr. Sarah Johnson',
      progress: 75,
      duration: '12 weeks',
      students: 1247,
      rating: 4.8,
      nextLesson: 'React Hooks and State Management',
      status: 'active',
      thumbnail: '/api/placeholder/300/200',
      category: 'Full Stack'
    },
    {
      id: '2',
      title: 'Python for Data Science',
      instructor: 'Prof. Michael Chen',
      progress: 45,
      duration: '10 weeks',
      students: 892,
      rating: 4.9,
      nextLesson: 'Pandas Data Manipulation',
      status: 'active',
      thumbnail: '/api/placeholder/300/200',
      category: 'Data Science'
    },
    {
      id: '3',
      title: 'AWS Cloud Architecture',
      instructor: 'Alex Rodriguez',
      progress: 100,
      duration: '8 weeks',
      students: 654,
      rating: 4.7,
      nextLesson: 'Course Completed',
      status: 'completed',
      thumbnail: '/api/placeholder/300/200',
      category: 'Cloud Computing'
    },
    {
      id: '4',
      title: 'UI/UX Design Fundamentals',
      instructor: 'Emma Wilson',
      progress: 20,
      duration: '6 weeks',
      students: 1103,
      rating: 4.6,
      nextLesson: 'Design Systems and Components',
      status: 'active',
      thumbnail: '/api/placeholder/300/200',
      category: 'Design'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return '🟢';
      case 'completed': return '✅';
      case 'paused': return '⏸️';
      default: return '⚪';
    }
  };

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-royal-600" />
              My Courses
            </CardTitle>
            <CardDescription className="text-royal-600">
              Continue your learning journey
            </CardDescription>
          </div>
          <Button asChild variant="outline" className="border-royal-200 text-royal-700 hover:bg-royal-50">
            <Link href="/student/courses">
              View All
              <ExternalLink className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {enrolledCourses.map((course) => (
          <div key={course.id} className="group hover:shadow-lg transition-all duration-200 p-4 rounded-xl border border-royal-100 hover:border-royal-200">
            <div className="flex gap-4">
              {/* Course Thumbnail */}
              <div className="flex-shrink-0">
                <div className="w-24 h-16 bg-gradient-to-br from-royal-100 to-royal-200 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-royal-600" />
                </div>
              </div>

              {/* Course Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-royal-900 group-hover:text-royal-700 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-royal-600 mt-1">by {course.instructor}</p>
                    
                    {/* Course Meta */}
                    <div className="flex items-center gap-4 mt-2 text-sm text-royal-500">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {course.students.toLocaleString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        {course.rating}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm text-royal-600 mb-1">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>

                    {/* Next Lesson */}
                    <div className="mt-3">
                      <p className="text-sm text-royal-600">
                        <strong>Next:</strong> {course.nextLesson}
                      </p>
                    </div>
                  </div>

                  {/* Status and Actions */}
                  <div className="flex flex-col items-end gap-2 ml-4">
                    <Badge className={`${getStatusColor(course.status)} border-0`}>
                      {getStatusIcon(course.status)} {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
                    </Badge>
                    
                    <div className="flex gap-2">
                      <Button asChild size="sm" className="bg-royal-600 hover:bg-royal-700 text-white">
                        <Link href={`/student/courses/${course.id}`}>
                          <Play className="h-4 w-4 mr-1" />
                          Continue
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Empty State */}
        {enrolledCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-royal-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-royal-900 mb-2">No courses enrolled</h3>
            <p className="text-royal-600 mb-4">Start your learning journey by enrolling in a course</p>
            <Button asChild className="bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/courses">Browse Courses</Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
