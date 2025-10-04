"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText, Scale, AlertTriangle, Users, CreditCard, Shield, Gavel } from 'lucide-react';
import Link from 'next/link';

export default function TermsOfServicePage() {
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
                <FileText className="h-8 w-8 text-royal-200" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-2">
                  Terms of Service
                </h1>
                <p className="text-xl text-royal-100">
                  The terms and conditions governing your use of our services
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-royal-200">
              <Scale className="h-5 w-5" />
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
                    <Gavel className="h-6 w-6 text-royal-600" />
                    Agreement to Terms
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="text-lg leading-relaxed mb-4">
                    Welcome to VSoft Institute. These Terms of Service ("Terms") govern your use of our website, online courses, and related services (collectively, the "Services") provided by VSoft Institute ("we," "our," or "us").
                  </p>
                  <p className="text-lg leading-relaxed mb-4">
                    By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our Services.
                  </p>
                  <div className="bg-royal-50 border border-royal-200 rounded-lg p-4">
                    <p className="text-royal-800 font-medium">
                      <AlertTriangle className="h-5 w-5 inline mr-2" />
                      Important: Please read these Terms carefully before using our Services. These Terms contain important information about your rights and obligations.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Acceptance of Terms */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Acceptance of Terms</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">By using our Services, you acknowledge that you:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Have read and understood these Terms</li>
                    <li>Agree to be bound by these Terms</li>
                    <li>Are at least 18 years old or have parental consent</li>
                    <li>Have the legal capacity to enter into this agreement</li>
                    <li>Will comply with all applicable laws and regulations</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Description of Services */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <Users className="h-6 w-6 text-royal-600" />
                    Description of Services
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">VSoft Institute provides educational services including:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Online courses and training programs</li>
                    <li>Educational content and materials</li>
                    <li>Certification programs</li>
                    <li>Student support and assistance</li>
                    <li>Community forums and discussion boards</li>
                    <li>Progress tracking and analytics</li>
                  </ul>
                  
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Course Access</h3>
                  <p className="mb-4">Upon enrollment, you will receive:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Access to course materials for the duration specified</li>
                    <li>Lifetime access to certain courses (as specified)</li>
                    <li>Downloadable resources and materials</li>
                    <li>Certificate of completion upon successful course completion</li>
                  </ul>
                </CardContent>
              </Card>

              {/* User Accounts */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">User Accounts</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Account Creation</h3>
                  <p className="mb-4">To access certain Services, you may need to create an account. When creating an account, you agree to:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Provide accurate, current, and complete information</li>
                    <li>Maintain and update your information as necessary</li>
                    <li>Keep your account credentials secure and confidential</li>
                    <li>Notify us immediately of any unauthorized use</li>
                    <li>Be responsible for all activities under your account</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Account Security</h3>
                  <p className="mb-4">You are responsible for:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Maintaining the confidentiality of your password</li>
                    <li>All activities that occur under your account</li>
                    <li>Notifying us immediately of any security breaches</li>
                    <li>Using strong, unique passwords</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Payment Terms */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <CreditCard className="h-6 w-6 text-royal-600" />
                    Payment Terms
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Fees and Payment</h3>
                  <p className="mb-4">Course fees are clearly displayed before enrollment. By enrolling in a paid course, you agree to:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Pay all applicable fees in advance</li>
                    <li>Provide accurate payment information</li>
                    <li>Authorize us to charge your payment method</li>
                    <li>Pay any applicable taxes</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Refund Policy</h3>
                  <p className="mb-4">We offer a 30-day money-back guarantee for most courses, subject to the following conditions:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Refund requests must be made within 30 days of enrollment</li>
                    <li>Course completion must be less than 20%</li>
                    <li>No refunds for completed courses or certificates</li>
                    <li>Refunds will be processed within 5-10 business days</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Price Changes</h3>
                  <p>We reserve the right to change course prices at any time. Price changes will not affect existing enrollments.</p>
                </CardContent>
              </Card>

              {/* User Conduct */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">User Conduct</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">When using our Services, you agree not to:</p>
                  
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Prohibited Activities</h3>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Violate any applicable laws or regulations</li>
                    <li>Infringe on intellectual property rights</li>
                    <li>Share account credentials with others</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                    <li>Use our Services for any illegal or unauthorized purpose</li>
                    <li>Interfere with or disrupt our Services</li>
                    <li>Upload malicious code or viruses</li>
                    <li>Harass, abuse, or harm other users</li>
                    <li>Post inappropriate, offensive, or harmful content</li>
                    <li>Spam or send unsolicited communications</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Academic Integrity</h3>
                  <p className="mb-4">You agree to maintain academic integrity by:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Completing assignments and assessments honestly</li>
                    <li>Not sharing answers or solutions with other students</li>
                    <li>Not using unauthorized assistance during assessments</li>
                    <li>Respecting intellectual property rights</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Intellectual Property */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Intellectual Property Rights</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Our Content</h3>
                  <p className="mb-4">All content on our platform, including but not limited to:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Course materials, videos, and lectures</li>
                    <li>Text, graphics, images, and software</li>
                    <li>Trademarks, logos, and brand elements</li>
                    <li>Website design and layout</li>
                  </ul>
                  <p className="mb-4">is owned by VSoft Institute or our licensors and is protected by copyright, trademark, and other intellectual property laws.</p>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">License to Use</h3>
                  <p className="mb-4">We grant you a limited, non-exclusive, non-transferable license to:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Access and view course materials for personal use</li>
                    <li>Download materials as permitted</li>
                    <li>Use our Services in accordance with these Terms</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Your Content</h3>
                  <p className="mb-4">You retain ownership of content you submit to our platform, but grant us a license to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Use, display, and distribute your content in connection with our Services</li>
                    <li>Modify or adapt your content as necessary</li>
                    <li>Remove content that violates these Terms</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Privacy and Data */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <Shield className="h-6 w-6 text-royal-600" />
                    Privacy and Data Protection
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference.</p>
                  
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Data Collection</h3>
                  <p className="mb-4">We may collect and process:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Personal information you provide</li>
                    <li>Usage data and analytics</li>
                    <li>Communication records</li>
                    <li>Payment information (processed securely)</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Data Security</h3>
                  <p>We implement appropriate security measures to protect your personal information, but cannot guarantee absolute security.</p>
                </CardContent>
              </Card>

              {/* Disclaimers */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Disclaimers and Limitations</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Service Availability</h3>
                  <p className="mb-4">We strive to provide continuous service availability, but we do not guarantee that our Services will be:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Available at all times</li>
                    <li>Free from errors or interruptions</li>
                    <li>Compatible with all devices or browsers</li>
                    <li>Secure from unauthorized access</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Educational Outcomes</h3>
                  <p className="mb-4">While we strive to provide quality education, we cannot guarantee:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Specific learning outcomes or results</li>
                    <li>Job placement or career advancement</li>
                    <li>Certification acceptance by third parties</li>
                    <li>Compatibility with specific career requirements</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Limitation of Liability</h3>
                  <p className="mb-4">To the maximum extent permitted by law, VSoft Institute shall not be liable for:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Indirect, incidental, or consequential damages</li>
                    <li>Loss of profits, data, or business opportunities</li>
                    <li>Damages exceeding the amount paid for the Services</li>
                    <li>Third-party actions or content</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Termination */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Termination</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Termination by You</h3>
                  <p className="mb-4">You may terminate your account at any time by:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Contacting our support team</li>
                    <li>Using the account deletion feature in your profile</li>
                    <li>Discontinuing use of our Services</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Termination by Us</h3>
                  <p className="mb-4">We may terminate or suspend your account if you:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Violate these Terms</li>
                    <li>Engage in fraudulent or illegal activities</li>
                    <li>Fail to pay required fees</li>
                    <li>Misuse our Services</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Effect of Termination</h3>
                  <p>Upon termination, your access to our Services will cease, but certain provisions of these Terms will survive termination.</p>
                </CardContent>
              </Card>

              {/* Governing Law */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Governing Law and Disputes</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Governing Law</h3>
                  <p className="mb-4">These Terms are governed by the laws of the State of California, United States, without regard to conflict of law principles.</p>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Dispute Resolution</h3>
                  <p className="mb-4">Any disputes arising from these Terms or your use of our Services will be resolved through:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Good faith negotiations first</li>
                    <li>Binding arbitration if negotiations fail</li>
                    <li>Individual claims only (no class actions)</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Jurisdiction</h3>
                  <p>Any legal proceedings will be conducted in the courts of San Francisco County, California.</p>
                </CardContent>
              </Card>

              {/* Changes to Terms */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Changes to Terms</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">We may update these Terms from time to time. When we do, we will:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Post the updated Terms on our website</li>
                    <li>Notify you via email or through our Services</li>
                    <li>Update the "Last Updated" date at the top of these Terms</li>
                  </ul>
                  <p className="mb-4">Your continued use of our Services after changes become effective constitutes acceptance of the new Terms.</p>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="shadow-lg border-0 bg-gradient-to-r from-royal-50 to-blue-50">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">If you have any questions about these Terms, please contact us:</p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-royal-900 mb-2">Email</h3>
                      <p className="text-royal-600">legal@vsoftinstitute.com</p>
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
                      <h3 className="text-lg font-semibold text-royal-900 mb-2">Support</h3>
                      <p className="text-royal-600">support@vsoftinstitute.com</p>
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
