"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  ArrowRight, 
  Play, 
  Star, 
  Users, 
  Award, 
  BookOpen, 
  CheckCircle, 
  TrendingUp,
  Globe,
  Shield,
  Zap,
  Target,
  Quote,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useMemo } from 'react';

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [email, setEmail] = useState('');
  const firestore = useFirestore();

  // Fetch data from Firestore
  const coursesQuery = useMemo(() => firestore ? collection(firestore, "courses") : null, [firestore]);
  const { data: courses } = useCollection(coursesQuery);

  const testimonialsQuery = useMemo(() => firestore ? collection(firestore, "testimonials") : null, [firestore]);
  const { data: testimonials } = useCollection(testimonialsQuery);

  const statsQuery = useMemo(() => firestore ? collection(firestore, "settings") : null, [firestore]);
  const { data: settings } = useCollection(statsQuery);

  // Mock data for demonstration
  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Comprehensive Courses",
      description: "Learn from industry experts with our extensive course library covering all major technologies."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Expert Instructors",
      description: "Learn from professionals with years of industry experience and proven track records."
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Industry Certificates",
      description: "Earn recognized certificates that boost your career prospects and validate your skills."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Community",
      description: "Join thousands of learners worldwide and build your professional network."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Lifetime Access",
      description: "Get lifetime access to all course materials and future updates at no extra cost."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Hands-on Projects",
      description: "Apply your knowledge with real-world projects and build an impressive portfolio."
    }
  ];

  const stats = [
    { number: "10,000+", label: "Students Enrolled", icon: <Users className="h-6 w-6" /> },
    { number: "500+", label: "Courses Available", icon: <BookOpen className="h-6 w-6" /> },
    { number: "50+", label: "Expert Instructors", icon: <Award className="h-6 w-6" /> },
    { number: "95%", label: "Job Placement Rate", icon: <TrendingUp className="h-6 w-6" /> }
  ];

  const mockTestimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer at Google",
      content: "VSoft Institute transformed my career. The courses are comprehensive and the instructors are amazing. I landed my dream job at Google!",
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    {
      name: "Michael Chen",
      role: "Full Stack Developer",
      content: "The hands-on approach and real-world projects helped me build a strong portfolio. Highly recommended for anyone serious about tech.",
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    {
      name: "Emily Rodriguez",
      role: "Data Scientist at Microsoft",
      content: "The data science track was incredible. The instructors provided excellent mentorship and the projects were industry-relevant.",
      rating: 5,
      image: "/api/placeholder/60/60"
    }
  ];

  const categories = [
    { name: "Full Stack Development", count: 45, color: "bg-blue-500" },
    { name: "Data Science", count: 32, color: "bg-green-500" },
    { name: "Cloud Computing", count: 28, color: "bg-purple-500" },
    { name: "Cyber Security", count: 25, color: "bg-red-500" },
    { name: "AI & Machine Learning", count: 38, color: "bg-orange-500" },
    { name: "DevOps", count: 22, color: "bg-cyan-500" }
  ];

  const popularCourses = courses?.slice(0, 6) || [
    {
      id: '1',
      title: 'Complete Web Development Bootcamp',
      instructor: 'Dr. Sarah Johnson',
      rating: 4.9,
      students: 1247,
      price: 199,
      duration: '12 weeks',
      image: '/api/placeholder/300/200',
      category: 'Full Stack'
    },
    {
      id: '2',
      title: 'Python for Data Science',
      instructor: 'Prof. Michael Chen',
      rating: 4.8,
      students: 892,
      price: 149,
      duration: '10 weeks',
      image: '/api/placeholder/300/200',
      category: 'Data Science'
    },
    {
      id: '3',
      title: 'AWS Cloud Architecture',
      instructor: 'Alex Rodriguez',
      rating: 4.7,
      students: 654,
      price: 179,
      duration: '8 weeks',
      image: '/api/placeholder/300/200',
      category: 'Cloud Computing'
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % mockTestimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-royal-900 via-royal-800 to-royal-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-royal-600/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-royal-600/20 text-royal-200 border-royal-400/30">
              🚀 New: AI & Machine Learning Track
            </Badge>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Master the Skills of
              <span className="block bg-gradient-to-r from-royal-300 to-blue-300 bg-clip-text text-transparent">
                Tomorrow
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-royal-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Join thousands of students learning cutting-edge technologies with industry experts. 
              Build real projects, earn certificates, and advance your career.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-white text-royal-900 hover:bg-royal-50 text-lg px-8 py-4 h-auto">
                Start Learning Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-royal-300 text-royal-200 hover:bg-royal-800 text-lg px-8 py-4 h-auto">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 text-royal-200">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Free Trial Available</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Industry Certificates</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Lifetime Access</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-royal-100 rounded-full text-royal-600">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-royal-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-royal-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-royal-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-royal-900 mb-6">
              Why Choose VSoft Institute?
            </h2>
            <p className="text-xl text-royal-600 max-w-3xl mx-auto">
              We provide world-class education with industry-leading instructors and cutting-edge curriculum
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="text-royal-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-royal-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-royal-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-royal-900 mb-6">
              Popular Courses
            </h2>
            <p className="text-xl text-royal-600 max-w-3xl mx-auto">
              Start your learning journey with our most popular and highly-rated courses
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularCourses.map((course, index) => (
              <Card key={course.id || index} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden">
                <div className="relative h-48 bg-gradient-to-br from-royal-100 to-royal-200">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BookOpen className="h-16 w-16 text-royal-600" />
                  </div>
                  <Badge className="absolute top-4 left-4 bg-royal-600 text-white">
                    {course.category}
                  </Badge>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-royal-900 mb-2 group-hover:text-royal-700 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-royal-600 mb-4">by {course.instructor}</p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm text-royal-500">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-royal-900">
                      ${course.price}
                    </div>
                    <Button className="bg-royal-600 hover:bg-royal-700 text-white">
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/courses">
                View All Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-b from-royal-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-royal-900 mb-6">
              Explore by Category
            </h2>
            <p className="text-xl text-royal-600 max-w-3xl mx-auto">
              Find the perfect learning path for your career goals
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center text-white font-bold text-lg`}>
                      {category.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-royal-900 mb-1">
                        {category.name}
                      </h3>
                      <p className="text-royal-600">
                        {category.count} courses available
                      </p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-royal-400 group-hover:text-royal-600 transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-royal-900 mb-6">
              What Our Students Say
            </h2>
            <p className="text-xl text-royal-600 max-w-3xl mx-auto">
              Join thousands of successful graduates who transformed their careers with us
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-2xl">
              <CardContent className="p-12 text-center">
                <Quote className="h-12 w-12 text-royal-200 mx-auto mb-6" />
                <p className="text-2xl text-royal-700 mb-8 leading-relaxed">
                  "{mockTestimonials[currentTestimonial].content}"
                </p>
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-royal-100 rounded-full flex items-center justify-center">
                    <span className="text-royal-600 font-bold text-lg">
                      {mockTestimonials[currentTestimonial].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-royal-900">
                      {mockTestimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-royal-600">
                      {mockTestimonials[currentTestimonial].role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-center mt-8 gap-2">
              {mockTestimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-royal-600' : 'bg-royal-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-royal-900 to-royal-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Stay Updated with Latest Courses
            </h2>
            <p className="text-xl text-royal-100 mb-8">
              Get notified about new courses, special offers, and industry insights
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-royal-200 focus:bg-white/20"
              />
              <Button className="bg-white text-royal-900 hover:bg-royal-50 px-8">
                Subscribe
              </Button>
            </div>
            
            <p className="text-royal-200 text-sm mt-4">
              No spam, unsubscribe at any time
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-royal-900 mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-royal-600 mb-8">
              Join thousands of students who are already building their future with us
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-royal-600 hover:bg-royal-700 text-white text-lg px-8 py-4 h-auto">
                <Link href="/auth">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-royal-600 text-royal-600 hover:bg-royal-50 text-lg px-8 py-4 h-auto">
                <Link href="/courses">
                  Browse Courses
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}