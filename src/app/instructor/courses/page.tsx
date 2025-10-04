"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Plus, Edit, Eye, Users, Star, Clock } from 'lucide-react';
import Link from 'next/link';
import { useDashboard } from '@/hooks/use-dashboard';
import { useAuthContext } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';

export default function InstructorCoursesPage() {
  const { user } = useAuthContext();
  const { getInstructorCourses, loading: serviceLoading } = useDashboard();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      if (!user || serviceLoading) return;
      
      setLoading(true);
      try {
        const coursesData = await getInstructorCourses(user.uid);
        setCourses(coursesData);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [user, getInstructorCourses, serviceLoading]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-royal-900">My Courses</h1>
            <p className="text-royal-600 mt-2">Manage and track your course offerings</p>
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
          <p className="text-royal-600 mt-2">Manage and track your course offerings</p>
        </div>
        <Button className="bg-royal-600 hover:bg-royal-700">
          <Plus className="h-4 w-4 mr-2" />
          Create New Course
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Total Courses</p>
                <p className="text-2xl font-bold text-royal-900">{courses.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-royal-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Published</p>
                <p className="text-2xl font-bold text-royal-900">
                  {courses.filter(c => c.isPublished).length}
                </p>
              </div>
              <Eye className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Total Students</p>
                <p className="text-2xl font-bold text-royal-900">
                  {courses.reduce((sum, c) => sum + (c.enrolledStudents || 0), 0)}
                </p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Avg. Rating</p>
                <p className="text-2xl font-bold text-royal-900">
                  {courses.length > 0 
                    ? (courses.reduce((sum, c) => sum + (c.rating || 0), 0) / courses.length).toFixed(1)
                    : '0.0'
                  }
                </p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <BookOpen className="h-16 w-16 text-royal-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-royal-900 mb-2">No courses yet</h3>
            <p className="text-royal-600 mb-6">Start by creating your first course to begin teaching.</p>
            <Button className="bg-royal-600 hover:bg-royal-700">
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Course
            </Button>
          </div>
        ) : (
          courses.map((course) => (
            <Card key={course.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <div className="aspect-video bg-royal-100 rounded-t-lg flex items-center justify-center">
                  {course.image ? (
                    <img 
                      src={course.image} 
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
                    <Badge className={getStatusColor(course.isPublished ? 'active' : 'draft')}>
                      {course.isPublished ? 'Published' : 'Draft'}
                    </Badge>
                  </div>
                  
                  <p className="text-royal-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-royal-500">Students</span>
                      <span className="font-medium text-royal-900">{course.enrolledStudents || 0}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-royal-500">Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium text-royal-900">{course.rating || 0}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-royal-500">Duration</span>
                      <span className="font-medium text-royal-900">{course.duration || 'N/A'}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="h-4 w-4 mr-1" />
                      View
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