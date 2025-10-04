"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Star, 
  Users, 
  Clock, 
  BookOpen, 
  Play, 
  Download, 
  Share2, 
  Heart,
  CheckCircle,
  ArrowRight,
  Award,
  Globe,
  Calendar,
  MessageCircle,
  ThumbsUp
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCollection } from '@/firebase/firestore/use-collection';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const firestore = useFirestore();

  // Fetch course from Firestore
  const courseQuery = firestore ? doc(firestore, 'courses', courseId) : null;
  const { data: course, isLoading } = useCollection(courseQuery);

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
            <p className="text-royal-600 ml-4">Loading course...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <BookOpen className="h-24 w-24 text-royal-400 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-royal-900 mb-4">Course Not Found</h1>
            <p className="text-lg text-royal-600 mb-8">The course you're looking for doesn't exist or has been removed.</p>
            <Button asChild className="bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/courses">
                <ArrowRight className="h-4 w-4 mr-2" />
                Browse All Courses
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white">
      {/* Course Header */}
      <section className="bg-gradient-to-r from-royal-900 to-royal-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-4">
                  <Badge className={getCategoryColor(course.category || 'General')}>
                    {course.category || 'General'}
                  </Badge>
                  <Badge className={getLevelColor(course.level || 'Beginner')}>
                    {course.level || 'Beginner'}
                  </Badge>
                  {course.isPopular && (
                    <Badge className="bg-royal-600 text-white">Popular</Badge>
                  )}
                </div>
                
                <h1 className="text-3xl lg:text-5xl font-bold mb-6">
                  {course.title}
                </h1>
                
                <p className="text-xl text-royal-100 mb-8">
                  {course.description}
                </p>

                <div className="flex items-center gap-8 text-royal-200 mb-8">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <span className="text-lg font-semibold">{course.rating || 0}</span>
                    <span className="text-sm">({course.reviews || 0} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    <span>{course.enrolledStudents || 0} students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    <span>{course.duration || 'N/A'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Button 
                    size="lg" 
                    className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-3"
                    onClick={() => setIsEnrolled(!isEnrolled)}
                  >
                    <Play className="h-5 w-5 mr-2" />
                    {isEnrolled ? 'Continue Learning' : 'Enroll Now'}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-white text-white hover:bg-white hover:text-royal-900 px-8 py-3"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                  >
                    <Heart className={`h-5 w-5 mr-2 ${isWishlisted ? 'fill-red-500' : ''}`} />
                    {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="aspect-video bg-royal-100 rounded-lg overflow-hidden">
                  {course.image ? (
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen className="h-16 w-16 text-royal-400" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                    <TabsTrigger value="instructor">Instructor</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-8">
                    <Card className="border-0 shadow-lg">
                      <CardContent className="p-8">
                        <h3 className="text-2xl font-bold text-royal-900 mb-6">About This Course</h3>
                        <div className="prose prose-lg max-w-none text-royal-700">
                          <p className="mb-6">
                            {course.longDescription || course.description || 'This course provides comprehensive training in the subject matter with hands-on projects and real-world applications.'}
                          </p>
                          
                          <h4 className="text-xl font-semibold text-royal-900 mb-4">What You'll Learn</h4>
                          <ul className="space-y-2 mb-8">
                            {course.syllabus?.map((item: any, index: number) => (
                              <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>{item.title || item}</span>
                              </li>
                            )) || [
                              'Master the fundamentals',
                              'Build real-world projects',
                              'Get hands-on experience',
                              'Receive a certificate of completion'
                            ].map((item, index) => (
                              <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <h4 className="text-xl font-semibold text-royal-900 mb-4">Course Features</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                              'Lifetime access',
                              'Certificate of completion',
                              '24/7 support',
                              'Mobile and desktop access'
                            ].map((feature, index) => (
                              <div key={index} className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-green-600" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="curriculum" className="mt-8">
                    <Card className="border-0 shadow-lg">
                      <CardContent className="p-8">
                        <h3 className="text-2xl font-bold text-royal-900 mb-6">Course Curriculum</h3>
                        <div className="space-y-4">
                          {course.syllabus?.map((item: any, index: number) => (
                            <div key={index} className="border border-royal-200 rounded-lg p-4">
                              <h4 className="font-semibold text-royal-900 mb-2">{item.title || `Module ${index + 1}`}</h4>
                              <p className="text-royal-600 text-sm">{item.content || 'Course content will be available here.'}</p>
                            </div>
                          )) || (
                            <div className="text-center py-8">
                              <BookOpen className="h-12 w-12 text-royal-400 mx-auto mb-4" />
                              <p className="text-royal-600">Curriculum details will be available soon.</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="instructor" className="mt-8">
                    <Card className="border-0 shadow-lg">
                      <CardContent className="p-8">
                        <div className="flex items-start gap-6">
                          <div className="w-20 h-20 bg-royal-100 rounded-full flex items-center justify-center">
                            {course.instructorImage ? (
                              <img 
                                src={course.instructorImage} 
                                alt={course.instructorName || 'Instructor'}
                                className="w-full h-full rounded-full object-cover"
                              />
                            ) : (
                              <User className="h-8 w-8 text-royal-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-royal-900 mb-2">
                              {course.instructorName || 'Course Instructor'}
                            </h3>
                            <p className="text-royal-600 mb-4">
                              {course.instructorTitle || 'Expert in the field'}
                            </p>
                            <div className="flex items-center gap-6 text-sm text-royal-500 mb-4">
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                <span>4.9 Instructor Rating</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                <span>15,420 Students</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <BookOpen className="h-4 w-4" />
                                <span>12 Courses</span>
                              </div>
                            </div>
                            <p className="text-royal-700">
                              {course.instructorBio || 'Experienced instructor with years of industry experience and a passion for teaching.'}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="reviews" className="mt-8">
                    <Card className="border-0 shadow-lg">
                      <CardContent className="p-8">
                        <h3 className="text-2xl font-bold text-royal-900 mb-6">Student Reviews</h3>
                        <div className="text-center py-8">
                          <Star className="h-12 w-12 text-yellow-500 fill-yellow-500 mx-auto mb-4" />
                          <p className="text-royal-600">Reviews will be available soon.</p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <Card className="border-0 shadow-lg sticky top-8">
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <div className="text-3xl font-bold text-royal-900 mb-2">
                        ${course.price || 0}
                      </div>
                      {course.originalPrice && course.originalPrice > course.price && (
                        <div className="text-lg text-royal-500 line-through mb-2">
                          ${course.originalPrice}
                        </div>
                      )}
                      <div className="text-sm text-royal-600">One-time payment</div>
                    </div>

                    <Button 
                      className="w-full bg-royal-600 hover:bg-royal-700 text-white mb-4"
                      size="lg"
                      onClick={() => setIsEnrolled(!isEnrolled)}
                    >
                      <Play className="h-5 w-5 mr-2" />
                      {isEnrolled ? 'Continue Learning' : 'Enroll Now'}
                    </Button>

                    <div className="space-y-4 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-royal-600">Duration</span>
                        <span className="font-medium">{course.duration || 'N/A'}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-royal-600">Level</span>
                        <span className="font-medium">{course.level || 'Beginner'}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-royal-600">Students</span>
                        <span className="font-medium">{course.enrolledStudents || 0}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-royal-600">Rating</span>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-medium">{course.rating || 0}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-royal-200">
                      <h4 className="font-semibold text-royal-900 mb-4">What's Included</h4>
                      <div className="space-y-2">
                        {[
                          'Lifetime access',
                          'Certificate of completion',
                          '24/7 support',
                          'Mobile and desktop access'
                        ].map((item, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-royal-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}