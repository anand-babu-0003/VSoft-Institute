"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, Eye, Lock, Database, User, Mail, Phone, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  const lastUpdated = "January 15, 2024";

  return (
    <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-royal-900 to-royal-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <Button asChild variant="ghost" className="text-royal-200 hover:text-white hover:bg-royal-800">
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
            </div>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-royal-600/20 rounded-lg">
                <Shield className="h-8 w-8 text-royal-200" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-2">
                  Privacy Policy
                </h1>
                <p className="text-xl text-royal-100">
                  How we collect, use, and protect your personal information
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-royal-200">
              <Calendar className="h-5 w-5" />
              <span>Last updated: {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {/* Introduction */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <Eye className="h-6 w-6 text-royal-600" />
                    Introduction
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="text-lg leading-relaxed mb-4">
                    At VSoft Institute ("we," "our," or "us"), we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us.
                  </p>
                  <p className="text-lg leading-relaxed">
                    By using our website or services, you consent to the data practices described in this Privacy Policy. If you do not agree with the terms of this Privacy Policy, please do not use our website or services.
                  </p>
                </CardContent>
              </Card>

              {/* Information We Collect */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <Database className="h-6 w-6 text-royal-600" />
                    Information We Collect
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Personal Information</h3>
                  <p className="mb-4">We may collect the following types of personal information:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li><strong>Contact Information:</strong> Name, email address, phone number, and mailing address</li>
                    <li><strong>Account Information:</strong> Username, password, and profile information</li>
                    <li><strong>Educational Information:</strong> Course enrollments, progress, and completion records</li>
                    <li><strong>Payment Information:</strong> Billing address, payment method details (processed securely through third-party providers)</li>
                    <li><strong>Communication Records:</strong> Messages, feedback, and support requests</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Automatically Collected Information</h3>
                  <p className="mb-4">We automatically collect certain information when you visit our website:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li><strong>Usage Data:</strong> Pages visited, time spent, and interactions with our website</li>
                    <li><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers</li>
                    <li><strong>Cookies and Tracking:</strong> Information collected through cookies and similar technologies</li>
                    <li><strong>Location Data:</strong> General geographic location based on IP address</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Third-Party Information</h3>
                  <p>We may receive information about you from third parties, such as:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Social media platforms when you connect your accounts</li>
                    <li>Payment processors for transaction verification</li>
                    <li>Analytics providers for website usage insights</li>
                    <li>Educational partners for course content delivery</li>
                  </ul>
                </CardContent>
              </Card>

              {/* How We Use Information */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <User className="h-6 w-6 text-royal-600" />
                    How We Use Your Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">We use your personal information for the following purposes:</p>
                  
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Service Delivery</h3>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Provide and maintain our educational services</li>
                    <li>Process course enrollments and payments</li>
                    <li>Track learning progress and issue certificates</li>
                    <li>Provide customer support and technical assistance</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Communication</h3>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Send important updates about your courses</li>
                    <li>Respond to your inquiries and support requests</li>
                    <li>Send newsletters and promotional materials (with your consent)</li>
                    <li>Notify you about changes to our services or policies</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Improvement and Analytics</h3>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Analyze website usage and user behavior</li>
                    <li>Improve our website functionality and user experience</li>
                    <li>Develop new features and services</li>
                    <li>Conduct research and analytics</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Legal and Security</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Comply with legal obligations and regulations</li>
                    <li>Protect against fraud and unauthorized access</li>
                    <li>Enforce our terms of service and policies</li>
                    <li>Protect our rights and the rights of our users</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Information Sharing */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <Lock className="h-6 w-6 text-royal-600" />
                    Information Sharing and Disclosure
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:</p>
                  
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Service Providers</h3>
                  <p className="mb-4">We may share your information with trusted third-party service providers who assist us in operating our website and providing our services:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Payment processors for secure payment processing</li>
                    <li>Email service providers for communication</li>
                    <li>Cloud hosting providers for data storage</li>
                    <li>Analytics providers for website insights</li>
                    <li>Customer support platforms for assistance</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Legal Requirements</h3>
                  <p className="mb-4">We may disclose your information if required by law or in response to:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Court orders or legal processes</li>
                    <li>Government requests or investigations</li>
                    <li>Protection of our rights and property</li>
                    <li>Prevention of fraud or illegal activities</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Business Transfers</h3>
                  <p>In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new entity, subject to the same privacy protections.</p>
                </CardContent>
              </Card>

              {/* Data Security */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <Shield className="h-6 w-6 text-royal-600" />
                    Data Security
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">We implement appropriate technical and organizational measures to protect your personal information:</p>
                  
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li><strong>Encryption:</strong> Data is encrypted in transit and at rest using industry-standard encryption protocols</li>
                    <li><strong>Access Controls:</strong> Strict access controls limit who can access your personal information</li>
                    <li><strong>Regular Audits:</strong> We conduct regular security audits and assessments</li>
                    <li><strong>Secure Infrastructure:</strong> Our systems are hosted on secure, monitored infrastructure</li>
                    <li><strong>Employee Training:</strong> Our staff are trained on data protection and privacy best practices</li>
                    <li><strong>Incident Response:</strong> We have procedures in place to respond to security incidents</li>
                  </ul>

                  <p className="text-royal-600 font-medium">
                    While we strive to protect your personal information, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security, but we continuously work to improve our security measures.
                  </p>
                </CardContent>
              </Card>

              {/* Your Rights */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Your Privacy Rights</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">Depending on your location, you may have the following rights regarding your personal information:</p>
                  
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li><strong>Access:</strong> Request access to your personal information we hold</li>
                    <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                    <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                    <li><strong>Portability:</strong> Request a copy of your data in a portable format</li>
                    <li><strong>Restriction:</strong> Request restriction of processing of your information</li>
                    <li><strong>Objection:</strong> Object to processing of your information for certain purposes</li>
                    <li><strong>Withdrawal of Consent:</strong> Withdraw consent for data processing where applicable</li>
                  </ul>

                  <p className="mb-4">To exercise these rights, please contact us using the information provided in the "Contact Us" section below.</p>
                </CardContent>
              </Card>

              {/* Cookies */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Cookies and Tracking Technologies</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">We use cookies and similar tracking technologies to enhance your experience on our website:</p>
                  
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Types of Cookies</h3>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li><strong>Essential Cookies:</strong> Necessary for website functionality and security</li>
                    <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website</li>
                    <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                    <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
                  </ul>

                  <p className="mb-4">You can control cookies through your browser settings, but disabling certain cookies may affect website functionality.</p>
                </CardContent>
              </Card>

              {/* Children's Privacy */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Children's Privacy</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">Our services are not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.</p>
                  <p>If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.</p>
                </CardContent>
              </Card>

              {/* International Transfers */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">International Data Transfers</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards to protect your information.</p>
                </CardContent>
              </Card>

              {/* Changes to Policy */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Changes to This Privacy Policy</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any material changes by:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Posting the updated policy on our website</li>
                    <li>Sending you an email notification</li>
                    <li>Displaying a notice on our website</li>
                  </ul>
                  <p>We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.</p>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="shadow-lg border-0 bg-gradient-to-r from-royal-50 to-blue-50">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <Mail className="h-6 w-6 text-royal-600" />
                    Contact Us
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-royal-900 mb-2">Email</h3>
                      <p className="text-royal-600">privacy@vsoftinstitute.com</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-royal-900 mb-2">Phone</h3>
                      <p className="text-royal-600">+1 (555) 123-4567</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-royal-900 mb-2">Address</h3>
                      <p className="text-royal-600">
                        VSoft Institute<br />
                        123 Tech Street<br />
                        San Francisco, CA 94105
                      </p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-royal-900 mb-2">Data Protection Officer</h3>
                      <p className="text-royal-600">dpo@vsoftinstitute.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
