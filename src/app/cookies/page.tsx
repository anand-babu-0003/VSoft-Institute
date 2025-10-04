"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Cookie, Settings, Eye, Shield, BarChart, Target, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function CookiePolicyPage() {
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
                <Cookie className="h-8 w-8 text-royal-200" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-2">
                  Cookie Policy
                </h1>
                <p className="text-xl text-royal-100">
                  How we use cookies and similar technologies on our website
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
                    <Settings className="h-6 w-6 text-royal-600" />
                    What Are Cookies?
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="text-lg leading-relaxed mb-4">
                    Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences, analyzing how you use our site, and personalizing content and advertisements.
                  </p>
                  <p className="text-lg leading-relaxed mb-4">
                    This Cookie Policy explains how VSoft Institute ("we," "our," or "us") uses cookies and similar technologies on our website and in our services.
                  </p>
                  <div className="bg-royal-50 border border-royal-200 rounded-lg p-4">
                    <p className="text-royal-800 font-medium">
                      <Shield className="h-5 w-5 inline mr-2" />
                      By continuing to use our website, you consent to our use of cookies as described in this policy.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Types of Cookies */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Types of Cookies We Use</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <div className="space-y-6">
                    {/* Essential Cookies */}
                    <div>
                      <h3 className="text-xl font-semibold text-royal-900 mb-4 flex items-center gap-2">
                        <Shield className="h-5 w-5 text-green-600" />
                        Essential Cookies
                      </h3>
                      <p className="mb-4">These cookies are necessary for the website to function properly and cannot be disabled.</p>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-green-900 mb-2">Purpose:</h4>
                        <ul className="list-disc pl-6 space-y-1 text-green-800">
                          <li>Maintain your login session</li>
                          <li>Remember your preferences and settings</li>
                          <li>Ensure website security</li>
                          <li>Enable basic website functionality</li>
                        </ul>
                      </div>
                      <p className="text-sm text-royal-600">
                        <strong>Duration:</strong> Session cookies (deleted when you close your browser) and persistent cookies (remain for up to 1 year)
                      </p>
                    </div>

                    {/* Analytics Cookies */}
                    <div>
                      <h3 className="text-xl font-semibold text-royal-900 mb-4 flex items-center gap-2">
                        <BarChart className="h-5 w-5 text-blue-600" />
                        Analytics Cookies
                      </h3>
                      <p className="mb-4">These cookies help us understand how visitors interact with our website.</p>
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-blue-900 mb-2">Purpose:</h4>
                        <ul className="list-disc pl-6 space-y-1 text-blue-800">
                          <li>Track page views and user interactions</li>
                          <li>Analyze website performance and usage patterns</li>
                          <li>Identify popular content and features</li>
                          <li>Improve website functionality and user experience</li>
                        </ul>
                      </div>
                      <p className="text-sm text-royal-600">
                        <strong>Duration:</strong> Up to 2 years
                      </p>
                    </div>

                    {/* Functional Cookies */}
                    <div>
                      <h3 className="text-xl font-semibold text-royal-900 mb-4 flex items-center gap-2">
                        <Settings className="h-5 w-5 text-purple-600" />
                        Functional Cookies
                      </h3>
                      <p className="mb-4">These cookies enable enhanced functionality and personalization.</p>
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-purple-900 mb-2">Purpose:</h4>
                        <ul className="list-disc pl-6 space-y-1 text-purple-800">
                          <li>Remember your language preferences</li>
                          <li>Store your course progress and bookmarks</li>
                          <li>Enable chat and support features</li>
                          <li>Provide personalized content recommendations</li>
                        </ul>
                      </div>
                      <p className="text-sm text-royal-600">
                        <strong>Duration:</strong> Up to 1 year
                      </p>
                    </div>

                    {/* Marketing Cookies */}
                    <div>
                      <h3 className="text-xl font-semibold text-royal-900 mb-4 flex items-center gap-2">
                        <Target className="h-5 w-5 text-orange-600" />
                        Marketing Cookies
                      </h3>
                      <p className="mb-4">These cookies are used to deliver relevant advertisements and track marketing campaigns.</p>
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-orange-900 mb-2">Purpose:</h4>
                        <ul className="list-disc pl-6 space-y-1 text-orange-800">
                          <li>Show relevant advertisements</li>
                          <li>Track the effectiveness of marketing campaigns</li>
                          <li>Prevent showing the same ad repeatedly</li>
                          <li>Measure ad performance and conversions</li>
                        </ul>
                      </div>
                      <p className="text-sm text-royal-600">
                        <strong>Duration:</strong> Up to 1 year
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Third-Party Cookies */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Third-Party Cookies</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">We may use third-party services that set their own cookies on our website:</p>
                  
                  <div className="space-y-4">
                    <div className="border border-royal-200 rounded-lg p-4">
                      <h4 className="font-semibold text-royal-900 mb-2">Google Analytics</h4>
                      <p className="text-royal-600 mb-2">Helps us analyze website traffic and user behavior.</p>
                      <p className="text-sm text-royal-500">Privacy Policy: <a href="https://policies.google.com/privacy" className="text-royal-600 hover:underline">https://policies.google.com/privacy</a></p>
                    </div>

                    <div className="border border-royal-200 rounded-lg p-4">
                      <h4 className="font-semibold text-royal-900 mb-2">Google Ads</h4>
                      <p className="text-royal-600 mb-2">Used for advertising and remarketing purposes.</p>
                      <p className="text-sm text-royal-500">Privacy Policy: <a href="https://policies.google.com/privacy" className="text-royal-600 hover:underline">https://policies.google.com/privacy</a></p>
                    </div>

                    <div className="border border-royal-200 rounded-lg p-4">
                      <h4 className="font-semibold text-royal-900 mb-2">Facebook Pixel</h4>
                      <p className="text-royal-600 mb-2">Tracks conversions and enables targeted advertising.</p>
                      <p className="text-sm text-royal-500">Privacy Policy: <a href="https://www.facebook.com/privacy/explanation" className="text-royal-600 hover:underline">https://www.facebook.com/privacy/explanation</a></p>
                    </div>

                    <div className="border border-royal-200 rounded-lg p-4">
                      <h4 className="font-semibold text-royal-900 mb-2">Stripe</h4>
                      <p className="text-royal-600 mb-2">Payment processing and fraud prevention.</p>
                      <p className="text-sm text-royal-500">Privacy Policy: <a href="https://stripe.com/privacy" className="text-royal-600 hover:underline">https://stripe.com/privacy</a></p>
                    </div>

                    <div className="border border-royal-200 rounded-lg p-4">
                      <h4 className="font-semibold text-royal-900 mb-2">Intercom</h4>
                      <p className="text-royal-600 mb-2">Customer support and chat functionality.</p>
                      <p className="text-sm text-royal-500">Privacy Policy: <a href="https://www.intercom.com/privacy" className="text-royal-600 hover:underline">https://www.intercom.com/privacy</a></p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cookie Management */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                    <Eye className="h-6 w-6 text-royal-600" />
                    Managing Your Cookie Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Browser Settings</h3>
                  <p className="mb-4">You can control cookies through your browser settings. Most browsers allow you to:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>View and delete existing cookies</li>
                    <li>Block all cookies or only third-party cookies</li>
                    <li>Set preferences for specific websites</li>
                    <li>Receive notifications when cookies are set</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Browser-Specific Instructions</h3>
                  <div className="space-y-4">
                    <div className="border border-royal-200 rounded-lg p-4">
                      <h4 className="font-semibold text-royal-900 mb-2">Google Chrome</h4>
                      <p className="text-royal-600">Settings → Privacy and security → Cookies and other site data</p>
                    </div>

                    <div className="border border-royal-200 rounded-lg p-4">
                      <h4 className="font-semibold text-royal-900 mb-2">Mozilla Firefox</h4>
                      <p className="text-royal-600">Options → Privacy & Security → Cookies and Site Data</p>
                    </div>

                    <div className="border border-royal-200 rounded-lg p-4">
                      <h4 className="font-semibold text-royal-900 mb-2">Safari</h4>
                      <p className="text-royal-600">Preferences → Privacy → Manage Website Data</p>
                    </div>

                    <div className="border border-royal-200 rounded-lg p-4">
                      <h4 className="font-semibold text-royal-900 mb-2">Microsoft Edge</h4>
                      <p className="text-royal-600">Settings → Cookies and site permissions → Cookies and site data</p>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Cookie Consent Tool</h3>
                  <p className="mb-4">We provide a cookie consent tool that allows you to:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Accept or reject different categories of cookies</li>
                    <li>Change your preferences at any time</li>
                    <li>View detailed information about each cookie type</li>
                    <li>Withdraw consent for specific cookies</li>
                  </ul>

                  <div className="bg-royal-50 border border-royal-200 rounded-lg p-4">
                    <p className="text-royal-800 font-medium">
                      <Settings className="h-5 w-5 inline mr-2" />
                      You can access our cookie consent tool by clicking the "Cookie Settings" button in the footer of our website.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Impact of Disabling Cookies */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Impact of Disabling Cookies</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">If you choose to disable cookies, please note that:</p>
                  
                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Essential Cookies</h3>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <p className="text-red-800 font-medium mb-2">⚠️ Disabling essential cookies will:</p>
                    <ul className="list-disc pl-6 space-y-1 text-red-700">
                      <li>Prevent you from logging into your account</li>
                      <li>Cause the website to malfunction</li>
                      <li>Reset your preferences on each visit</li>
                      <li>Disable security features</li>
                    </ul>
                  </div>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Optional Cookies</h3>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                    <p className="text-yellow-800 font-medium mb-2">⚠️ Disabling optional cookies may result in:</p>
                    <ul className="list-disc pl-6 space-y-1 text-yellow-700">
                      <li>Less personalized experience</li>
                      <li>Repeated advertisements</li>
                      <li>Loss of course progress tracking</li>
                      <li>Inability to use certain features</li>
                    </ul>
                  </div>

                  <h3 className="text-xl font-semibold text-royal-900 mb-4">Analytics Cookies</h3>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-blue-800 font-medium mb-2">ℹ️ Disabling analytics cookies will:</p>
                    <ul className="list-disc pl-6 space-y-1 text-blue-700">
                      <li>Not affect website functionality</li>
                      <li>Prevent us from improving the user experience</li>
                      <li>Limit our ability to fix technical issues</li>
                      <li>Reduce the effectiveness of our services</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Cookie Retention */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Cookie Retention Periods</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">Different types of cookies are stored for different periods:</p>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-royal-200">
                      <thead>
                        <tr className="bg-royal-50">
                          <th className="border border-royal-200 px-4 py-2 text-left font-semibold text-royal-900">Cookie Type</th>
                          <th className="border border-royal-200 px-4 py-2 text-left font-semibold text-royal-900">Retention Period</th>
                          <th className="border border-royal-200 px-4 py-2 text-left font-semibold text-royal-900">Purpose</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Session Cookies</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Until browser closes</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Login sessions, shopping cart</td>
                        </tr>
                        <tr>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Preference Cookies</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Up to 1 year</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Language, theme settings</td>
                        </tr>
                        <tr>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Analytics Cookies</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Up to 2 years</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Website usage analysis</td>
                        </tr>
                        <tr>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Marketing Cookies</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Up to 1 year</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Advertising, remarketing</td>
                        </tr>
                        <tr>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Security Cookies</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Up to 6 months</td>
                          <td className="border border-royal-200 px-4 py-2 text-royal-700">Fraud prevention, security</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Updates to Policy */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Updates to This Cookie Policy</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">We may update this Cookie Policy from time to time to reflect:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Changes in our use of cookies</li>
                    <li>New cookie technologies or services</li>
                    <li>Legal or regulatory requirements</li>
                    <li>Improvements to our website</li>
                  </ul>
                  
                  <p className="mb-4">When we make significant changes, we will:</p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>Update the "Last Updated" date at the top of this policy</li>
                    <li>Notify you through our website or email</li>
                    <li>Request renewed consent if required by law</li>
                  </ul>
                  
                  <p>We encourage you to review this Cookie Policy periodically to stay informed about our use of cookies.</p>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="shadow-lg border-0 bg-gradient-to-r from-royal-50 to-blue-50">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-royal-900">Contact Us About Cookies</CardTitle>
                </CardHeader>
                <CardContent className="prose max-w-none text-royal-700">
                  <p className="mb-4">If you have any questions about our use of cookies or this Cookie Policy, please contact us:</p>
                  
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
