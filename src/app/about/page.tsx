"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  Users, 
  Award, 
  Globe, 
  BookOpen, 
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Star,
  GraduationCap,
  Lightbulb,
  Heart,
  Shield,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutPage() {
  const stats = [
    { number: "50,000+", label: "Students Worldwide", icon: <Users className="h-8 w-8" /> },
    { number: "500+", label: "Expert Instructors", icon: <GraduationCap className="h-8 w-8" /> },
    { number: "1,000+", label: "Courses Available", icon: <BookOpen className="h-8 w-8" /> },
    { number: "95%", label: "Job Placement Rate", icon: <TrendingUp className="h-8 w-8" /> }
  ];

  const values = [
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Innovation",
      description: "We stay at the forefront of technology, constantly updating our curriculum to reflect the latest industry trends and best practices."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Student Success",
      description: "Your success is our priority. We provide personalized support, mentorship, and career guidance to help you achieve your goals."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Quality Education",
      description: "We maintain the highest standards in education, with courses designed by industry experts and validated by real-world applications."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Community",
      description: "Join a diverse, international community of learners, instructors, and professionals from around the world."
    }
  ];

  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Founder & CEO",
      image: "/api/placeholder/200/200",
      bio: "Former Google engineer with 15+ years in tech education. PhD in Computer Science from Stanford.",
      expertise: ["Web Development", "AI/ML", "Leadership"]
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "/api/placeholder/200/200",
      bio: "Ex-Microsoft architect specializing in cloud computing and distributed systems.",
      expertise: ["Cloud Computing", "DevOps", "System Design"]
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Education",
      image: "/api/placeholder/200/200",
      bio: "Educational psychologist with expertise in online learning and curriculum development.",
      expertise: ["Curriculum Design", "Learning Psychology", "Assessment"]
    },
    {
      name: "David Kim",
      role: "Lead Data Scientist",
      image: "/api/placeholder/200/200",
      bio: "Former Netflix data scientist with expertise in machine learning and big data analytics.",
      expertise: ["Data Science", "Machine Learning", "Statistics"]
    }
  ];

  const achievements = [
    {
      year: "2020",
      title: "Founded VSoft Institute",
      description: "Started with a vision to democratize tech education and make it accessible to everyone."
    },
    {
      year: "2021",
      title: "10,000 Students Milestone",
      description: "Reached our first major milestone with students from over 50 countries."
    },
    {
      year: "2022",
      title: "Industry Partnership Program",
      description: "Launched partnerships with top tech companies for job placement and internships."
    },
    {
      year: "2023",
      title: "AI-Powered Learning Platform",
      description: "Introduced personalized learning paths powered by artificial intelligence."
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Expanded to serve students in 100+ countries with localized content and support."
    }
  ];

  const testimonials = [
    {
      name: "Alex Thompson",
      role: "Software Engineer at Amazon",
      content: "VSoft Institute transformed my career. The comprehensive curriculum and expert instructors helped me land my dream job at Amazon. The hands-on projects were exactly what I needed to build a strong portfolio.",
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    {
      name: "Maria Garcia",
      role: "Data Scientist at Netflix",
      content: "The data science track at VSoft Institute is outstanding. The instructors are industry experts who bring real-world experience to every lesson. I'm now working as a data scientist at Netflix!",
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    {
      name: "James Wilson",
      role: "Full Stack Developer at Spotify",
      content: "The web development bootcamp was incredible. The curriculum is well-structured, the projects are challenging, and the community support is amazing. I went from complete beginner to landing a job at Spotify in just 6 months.",
      rating: 5,
      image: "/api/placeholder/60/60"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-royal-900 via-royal-800 to-royal-900 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              About
              <span className="block bg-gradient-to-r from-royal-300 to-blue-300 bg-clip-text text-transparent">
                VSoft Institute
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-royal-100 mb-8 leading-relaxed">
              Empowering the next generation of tech professionals through world-class education, 
              expert mentorship, and hands-on learning experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-royal-900 hover:bg-royal-50 text-lg px-8 py-4 h-auto">
                <Link href="/courses">
                  Explore Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-royal-300 text-royal-200 hover:bg-royal-800 text-lg px-8 py-4 h-auto">
                <Link href="/contact">
                  Get in Touch
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-royal-900 mb-6">Our Mission</h2>
                <p className="text-lg text-royal-600 mb-6 leading-relaxed">
                  To democratize technology education and make it accessible to everyone, regardless of their 
                  background or location. We believe that quality education should be available to all, and 
                  we're committed to providing world-class learning experiences that prepare students for 
                  successful careers in technology.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-royal-700">Making tech education accessible to everyone</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-royal-700">Bridging the gap between education and industry</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-royal-700">Empowering students to build successful careers</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-royal-100 to-royal-200 rounded-2xl p-8 h-96 flex items-center justify-center">
                  <Target className="h-32 w-32 text-royal-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-royal-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-white rounded-full shadow-lg text-royal-600">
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

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-royal-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-royal-600 max-w-3xl mx-auto">
              These core values guide everything we do and shape the learning experience we provide
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg text-center">
                <CardContent className="p-8">
                  <div className="text-royal-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-royal-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-royal-600 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-royal-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-royal-900 mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-royal-600 max-w-3xl mx-auto">
              Industry experts and passionate educators dedicated to your success
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-24 h-24 bg-royal-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-royal-700 font-bold text-xl">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-royal-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-royal-600 mb-4">
                    {member.role}
                  </p>
                  <p className="text-sm text-royal-500 mb-4 leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {member.expertise.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-royal-900 mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-royal-600 max-w-3xl mx-auto">
              From a small startup to a global education platform
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-royal-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {achievement.year}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-royal-900 mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-royal-600 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-royal-900 to-royal-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-royal-100 max-w-3xl mx-auto">
              Hear from our graduates who have transformed their careers
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/10 border-white/20 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-royal-200 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-royal-100 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </CardContent>
              </Card>
            ))}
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
                <Link href="/courses">
                  Browse Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-royal-600 text-royal-600 hover:bg-royal-50 text-lg px-8 py-4 h-auto">
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}