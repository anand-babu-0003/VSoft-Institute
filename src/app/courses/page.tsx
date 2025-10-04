"use client";

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Star, 
  Users, 
  Clock, 
  BookOpen, 
  Play,
  ArrowRight,
  Award,
  CheckCircle
} from 'lucide-react';
import Link from 'next/link';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query, orderBy } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export default function CoursesPage() {
  const firestore = useFirestore();

  // Fetch courses from Firestore
  const coursesQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'courses'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: courses, isLoading } = useCollection(coursesQuery);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Full Stack': 'bg-blue-100 text-blue-800',
      'Data Science': 'bg-green-100 text-green-800',
      'Cloud Computing': 'bg-purple-100 text-purple-800',
      'Design': 'bg-pink-100 text-pink-800',
      'AI & ML': 'bg-orange-100 text-orange-800',
      'DevOps': 'bg-cyan-100 text-cyan-800',
      'Mobile Development': 'bg-indigo-100 text-indigo-800',
      'Cybersecurity': 'bg-red-100 text-red-800',
      'Programming': 'bg-teal-100 text-teal-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white">
        <div className="container mx-auto px-4 py-20">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
            <p className="text-royal-600 ml-4">Loading courses...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-royal-900 to-royal-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Explore Our Courses
            </h1>
            <p className="text-xl text-royal-100 mb-8">
              Discover courses taught by industry experts and advance your career
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-royal-200 mb-2">{courses?.length || 0}</div>
                <div className="text-royal-300">Courses Available</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-royal-200 mb-2">
                  {courses?.reduce((sum, course) => sum + (course.enrolledStudents || 0), 0) || 0}
                </div>
                <div className="text-royal-300">Students Enrolled</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-royal-200 mb-2">
                  {courses?.length > 0 
                    ? (courses.reduce((sum, course) => sum + (course.rating || 0), 0) / courses.length).toFixed(1)
                    : '0.0'
                  }
                </div>
                <div className="text-royal-300">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-royal-200 mb-2">24/7</div>
                <div className="text-royal-300">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {courses && courses.length > 0 ? (
            <>
              {/* Featured Courses */}
              <div className="mb-16">
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-royal-900 mb-4">
                    Featured Courses
                  </h2>
                  <p className="text-lg text-royal-600 max-w-2xl mx-auto">
                    Hand-picked courses from our top instructors to help you master new skills
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {courses.slice(0, 6).map((course) => (
                    <Card key={course.id} className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
                      <div className="aspect-video bg-royal-100 relative overflow-hidden">
                        {course.image ? (
                          <img 
                            src={course.image} 
                            alt={course.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <BookOpen className="h-16 w-16 text-royal-400" />
                          </div>
                        )}
                        <div className="absolute top-4 left-4 flex gap-2">
                          {course.isPopular && (
                            <Badge className="bg-royal-600 text-white">Popular</Badge>
                          )}
                          {course.isNew && (
                            <Badge className="bg-green-600 text-white">New</Badge>
                          )}
                        </div>
                        <div className="absolute top-4 right-4">
                          <Badge className={getLevelColor(course.level || 'Beginner')}>
                            {course.level || 'Beginner'}
                          </Badge>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        <div className="mb-4">
                          <Badge className={getCategoryColor(course.category || 'General')} variant="outline">
                            {course.category || 'General'}
                          </Badge>
                        </div>

                        <h3 className="text-xl font-bold text-royal-900 mb-2 line-clamp-2">
                          {course.title}
                        </h3>
                        
                        <p className="text-royal-600 text-sm mb-4 line-clamp-2">
                          {course.description}
                        </p>

                        <div className="flex items-center gap-4 text-sm text-royal-500 mb-4">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>{course.enrolledStudents || 0} students</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{course.duration || 'N/A'}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            <span>{course.rating || 0}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-royal-900">
                              ${course.price || 0}
                            </span>
                            {course.originalPrice && course.originalPrice > course.price && (
                              <span className="text-lg text-royal-500 line-through">
                                ${course.originalPrice}
                              </span>
                            )}
                          </div>
                        </div>

                        <Button asChild className="w-full bg-royal-600 hover:bg-royal-700 text-white">
                          <Link href={`/courses/${course.id}`}>
                            <Play className="h-4 w-4 mr-2" />
                            View Course
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* All Courses */}
              {courses.length > 6 && (
                <div>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-4xl font-bold text-royal-900 mb-4">
                      All Courses
                    </h2>
                    <p className="text-lg text-royal-600 max-w-2xl mx-auto">
                      Browse our complete catalog of courses across all categories
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.slice(6).map((course) => (
                      <Card key={course.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
                        <div className="aspect-video bg-royal-100 relative overflow-hidden">
                          {course.image ? (
                            <img 
                              src={course.image} 
                              alt={course.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <BookOpen className="h-12 w-12 text-royal-400" />
                            </div>
                          )}
                          <div className="absolute top-4 right-4">
                            <Badge className={getLevelColor(course.level || 'Beginner')}>
                              {course.level || 'Beginner'}
                            </Badge>
                          </div>
                        </div>

                        <CardContent className="p-6">
                          <div className="mb-4">
                            <Badge className={getCategoryColor(course.category || 'General')} variant="outline">
                              {course.category || 'General'}
                            </Badge>
                          </div>

                          <h3 className="text-lg font-bold text-royal-900 mb-2 line-clamp-2">
                            {course.title}
                          </h3>
                          
                          <p className="text-royal-600 text-sm mb-4 line-clamp-2">
                            {course.description}
                          </p>

                          <div className="flex items-center gap-4 text-sm text-royal-500 mb-4">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>{course.enrolledStudents || 0}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{course.duration || 'N/A'}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              <span>{course.rating || 0}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-bold text-royal-900">
                                ${course.price || 0}
                              </span>
                              {course.originalPrice && course.originalPrice > course.price && (
                                <span className="text-sm text-royal-500 line-through">
                                  ${course.originalPrice}
                                </span>
                              )}
                            </div>
                          </div>

                          <Button asChild className="w-full bg-royal-600 hover:bg-royal-700 text-white">
                            <Link href={`/courses/${course.id}`}>
                              <Play className="h-4 w-4 mr-2" />
                              View Course
                            </Link>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <BookOpen className="h-24 w-24 text-royal-400 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-royal-900 mb-4">No Courses Available</h2>
              <p className="text-lg text-royal-600 mb-8 max-w-2xl mx-auto">
                We're working on adding amazing courses for you. Check back soon!
              </p>
              <Button asChild className="bg-royal-600 hover:bg-royal-700 text-white">
                <Link href="/">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}