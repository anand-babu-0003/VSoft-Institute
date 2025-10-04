"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle,
  Headphones,
  FileText,
  CheckCircle
} from 'lucide-react';
import { EnquiryForm } from '@/components/enquiry/EnquiryForm';

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email Us",
      details: ["info@vsoftinstitute.com", "support@vsoftinstitute.com"],
      description: "Send us an email and we'll respond within 24 hours"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
      description: "Speak directly with our support team"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Visit Us",
      details: ["123 Education Street", "Learning City, LC 12345"],
      description: "Come visit our campus and facilities"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Office Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM"],
      description: "We're here to help during business hours"
    }
  ];

  const supportCategories = [
    { value: "General", label: "General Inquiry" },
    { value: "Support", label: "Technical Support" },
    { value: "Sales", label: "Sales & Pricing" },
    { value: "Technical", label: "Technical Issues" },
    { value: "Billing", label: "Billing & Payments" },
    { value: "Course", label: "Course Information" },
    { value: "Admission", label: "Admission Process" }
  ];

  const faqs = [
    {
      question: "How do I enroll in a course?",
      answer: "You can enroll in any course by clicking the 'Enroll Now' button on the course page. You'll be redirected to our secure payment system where you can complete your purchase."
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee for all courses. If you're not satisfied with your purchase, you can request a full refund within 30 days."
    },
    {
      question: "Can I access courses on mobile devices?",
      answer: "Absolutely! All our courses are optimized for mobile, tablet, and desktop devices. You can learn anywhere, anytime."
    },
    {
      question: "Do you provide certificates?",
      answer: "Yes, upon successful completion of a course, you'll receive a certificate that you can add to your LinkedIn profile and resume."
    },
    {
      question: "How long do I have access to course materials?",
      answer: "You have lifetime access to all course materials, including future updates and new content added to the course."
    },
    {
      question: "Is there a community or forum for students?",
      answer: "Yes, we have an active community forum where students can ask questions, share projects, and connect with instructors and fellow learners."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-royal-900 via-royal-800 to-royal-900 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-royal-100 mb-8">
              We're here to help you succeed. Reach out to us with any questions or concerns.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-royal-800 px-4 py-2 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2 bg-royal-800 px-4 py-2 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Quick Response</span>
              </div>
              <div className="flex items-center gap-2 bg-royal-800 px-4 py-2 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Expert Help</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-royal-900 mb-4">
                Contact Information
              </h2>
              <p className="text-lg text-royal-600 max-w-2xl mx-auto">
                Multiple ways to reach us. Choose the method that works best for you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => (
                <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300 border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-royal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <div className="text-royal-600">
                        {info.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-royal-900 mb-4">{info.title}</h3>
                    <div className="space-y-2 mb-4">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-royal-700 font-medium">
                          {detail}
                        </p>
                      ))}
                    </div>
                    <p className="text-royal-500 text-sm">
                      {info.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gradient-to-b from-royal-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <EnquiryForm 
                className="shadow-2xl border-0"
                showSource={true}
              />

              {/* Additional Information */}
              <div className="space-y-8">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                      <Headphones className="h-6 w-6" />
                      Why Contact Us?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-royal-900">Course Guidance</h4>
                        <p className="text-royal-600 text-sm">Get personalized recommendations for courses that match your goals.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-royal-900">Technical Support</h4>
                        <p className="text-royal-600 text-sm">Resolve any technical issues with our platform or course materials.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-royal-900">Billing Questions</h4>
                        <p className="text-royal-600 text-sm">Get help with payments, refunds, and billing inquiries.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-royal-900">General Information</h4>
                        <p className="text-royal-600 text-sm">Learn more about our institute, programs, and policies.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                      <MessageCircle className="h-6 w-6" />
                      Response Time
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-royal-700">Email Support</span>
                        <Badge className="bg-green-100 text-green-800">Within 24 hours</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-royal-700">Phone Support</span>
                        <Badge className="bg-blue-100 text-blue-800">Immediate</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-royal-700">Live Chat</span>
                        <Badge className="bg-purple-100 text-purple-800">Within 5 minutes</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-royal-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-royal-600">
                Find quick answers to common questions
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-royal-900 mb-3 flex items-start gap-3">
                      <FileText className="h-5 w-5 text-royal-600 mt-1 flex-shrink-0" />
                      {faq.question}
                    </h3>
                    <p className="text-royal-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}