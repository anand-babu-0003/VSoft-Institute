
"use client"
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { useDoc } from "@/firebase/firestore/use-doc";
import { useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";
import { setDocumentNonBlocking, updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import { SiteSettings } from "@/lib/types";
import { useEffect, useState } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Settings, 
  Globe, 
  Palette, 
  Shield, 
  Bell, 
  Zap, 
  FileText,
  Users,
  BarChart3,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube
} from "lucide-react";

const basicInfoSchema = z.object({
  siteName: z.string().min(1, "Site name is required."),
  tagline: z.string().min(1, "Tagline is required."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  logoUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
  faviconUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
});

const contactSchema = z.object({
  adminEmail: z.string().email("Please enter a valid admin email."),
  publicEmail: z.string().email("Please enter a valid public email."),
  phone: z.string().min(1, "Phone number is required."),
  address: z.string().min(1, "Address is required."),
  city: z.string().min(1, "City is required."),
  state: z.string().min(1, "State is required."),
  zipCode: z.string().min(1, "ZIP code is required."),
  country: z.string().min(1, "Country is required."),
});

const socialSchema = z.object({
  facebookUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
  twitterUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
  linkedinUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
  instagramUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
  youtubeUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
});

const businessSchema = z.object({
  foundedYear: z.number().min(1900, "Founded year must be after 1900."),
  studentCount: z.number().min(0, "Student count cannot be negative."),
  instructorCount: z.number().min(0, "Instructor count cannot be negative."),
  jobPlacementRate: z.number().min(0).max(100, "Job placement rate must be between 0 and 100."),
  averageRating: z.number().min(0).max(5, "Average rating must be between 0 and 5."),
});

const seoSchema = z.object({
  metaTitle: z.string().min(1, "Meta title is required."),
  metaDescription: z.string().min(10, "Meta description must be at least 10 characters."),
  metaKeywords: z.array(z.string()).optional(),
  googleAnalyticsId: z.string().optional(),
  googleTagManagerId: z.string().optional(),
});

const featuresSchema = z.object({
  maintenanceMode: z.boolean(),
  registrationEnabled: z.boolean(),
  blogEnabled: z.boolean(),
  testimonialsEnabled: z.boolean(),
  newsletterEnabled: z.boolean(),
});

const themeSchema = z.object({
  primaryColor: z.string().min(1, "Primary color is required."),
  secondaryColor: z.string().min(1, "Secondary color is required."),
  accentColor: z.string().min(1, "Accent color is required."),
  fontFamily: z.string().min(1, "Font family is required."),
});

const footerSchema = z.object({
  footerDescription: z.string().min(1, "Footer description is required."),
  footerCopyright: z.string().min(1, "Footer copyright is required."),
});

const notificationsSchema = z.object({
  emailNotifications: z.boolean(),
  smsNotifications: z.boolean(),
  pushNotifications: z.boolean(),
});

const securitySchema = z.object({
  twoFactorAuth: z.boolean(),
  sessionTimeout: z.number().min(5, "Session timeout must be at least 5 minutes."),
  maxLoginAttempts: z.number().min(1, "Max login attempts must be at least 1."),
});

const performanceSchema = z.object({
  cacheEnabled: z.boolean(),
  cdnEnabled: z.boolean(),
  imageOptimization: z.boolean(),
});

const legalSchema = z.object({
  privacyPolicyUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
  termsOfServiceUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
  cookiePolicyUrl: z.string().url("Please enter a valid URL.").optional().or(z.literal("")),
});

type BasicInfoFormValues = z.infer<typeof basicInfoSchema>;
type ContactFormValues = z.infer<typeof contactSchema>;
type SocialFormValues = z.infer<typeof socialSchema>;
type BusinessFormValues = z.infer<typeof businessSchema>;
type SEOFormValues = z.infer<typeof seoSchema>;
type FeaturesFormValues = z.infer<typeof featuresSchema>;
type ThemeFormValues = z.infer<typeof themeSchema>;
type FooterFormValues = z.infer<typeof footerSchema>;
type NotificationsFormValues = z.infer<typeof notificationsSchema>;
type SecurityFormValues = z.infer<typeof securitySchema>;
type PerformanceFormValues = z.infer<typeof performanceSchema>;
type LegalFormValues = z.infer<typeof legalSchema>;

export default function SettingsPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("basic");

  const settingsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, "settings", "main");
  }, [firestore]);

  const { data: settings, isLoading } = useDoc<SiteSettings>(settingsRef);

  // Initialize forms with default values
  const basicForm = useForm<BasicInfoFormValues>({
    resolver: zodResolver(basicInfoSchema),
    defaultValues: {
      siteName: "",
      tagline: "",
      description: "",
      logoUrl: "",
      faviconUrl: "",
    }
  });

  const contactForm = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      adminEmail: "",
      publicEmail: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
    }
  });

  const socialForm = useForm<SocialFormValues>({
    resolver: zodResolver(socialSchema),
    defaultValues: {
      facebookUrl: "",
      twitterUrl: "",
      linkedinUrl: "",
      instagramUrl: "",
      youtubeUrl: "",
    }
  });

  const businessForm = useForm<BusinessFormValues>({
    resolver: zodResolver(businessSchema),
    defaultValues: {
      foundedYear: new Date().getFullYear(),
      studentCount: 0,
      instructorCount: 0,
      jobPlacementRate: 0,
      averageRating: 0,
    }
  });

  const seoForm = useForm<SEOFormValues>({
    resolver: zodResolver(seoSchema),
    defaultValues: {
      metaTitle: "",
      metaDescription: "",
      metaKeywords: [],
      googleAnalyticsId: "",
      googleTagManagerId: "",
    }
  });

  const featuresForm = useForm<FeaturesFormValues>({
    resolver: zodResolver(featuresSchema),
    defaultValues: {
      maintenanceMode: false,
      registrationEnabled: true,
      blogEnabled: true,
      testimonialsEnabled: true,
      newsletterEnabled: true,
    }
  });

  const themeForm = useForm<ThemeFormValues>({
    resolver: zodResolver(themeSchema),
    defaultValues: {
      primaryColor: "214 95% 50%",
      secondaryColor: "214 100% 97%",
      accentColor: "214 95% 50%",
      fontFamily: "Inter",
    }
  });

  const footerForm = useForm<FooterFormValues>({
    resolver: zodResolver(footerSchema),
    defaultValues: {
      footerDescription: "",
      footerCopyright: "",
    }
  });

  const notificationsForm = useForm<NotificationsFormValues>({
    resolver: zodResolver(notificationsSchema),
    defaultValues: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
    }
  });

  const securityForm = useForm<SecurityFormValues>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      twoFactorAuth: false,
      sessionTimeout: 30,
      maxLoginAttempts: 5,
    }
  });

  const performanceForm = useForm<PerformanceFormValues>({
    resolver: zodResolver(performanceSchema),
    defaultValues: {
      cacheEnabled: true,
      cdnEnabled: false,
      imageOptimization: true,
    }
  });

  const legalForm = useForm<LegalFormValues>({
    resolver: zodResolver(legalSchema),
    defaultValues: {
      privacyPolicyUrl: "",
      termsOfServiceUrl: "",
      cookiePolicyUrl: "",
    }
  });

  // Update forms when settings load
  useEffect(() => {
    if (settings) {
      basicForm.reset({
        siteName: settings.siteName || "",
        tagline: settings.tagline || "",
        description: settings.description || "",
        logoUrl: settings.logoUrl || "",
        faviconUrl: settings.faviconUrl || "",
      });
      contactForm.reset({
        adminEmail: settings.adminEmail || "",
        publicEmail: settings.publicEmail || "",
        phone: settings.phone || "",
        address: settings.address || "",
        city: settings.city || "",
        state: settings.state || "",
        zipCode: settings.zipCode || "",
        country: settings.country || "",
      });
      socialForm.reset({
        facebookUrl: settings.facebookUrl || "",
        twitterUrl: settings.twitterUrl || "",
        linkedinUrl: settings.linkedinUrl || "",
        instagramUrl: settings.instagramUrl || "",
        youtubeUrl: settings.youtubeUrl || "",
      });
      businessForm.reset({
        foundedYear: settings.foundedYear || new Date().getFullYear(),
        studentCount: settings.studentCount || 0,
        instructorCount: settings.instructorCount || 0,
        jobPlacementRate: settings.jobPlacementRate || 0,
        averageRating: settings.averageRating || 0,
      });
      seoForm.reset({
        metaTitle: settings.metaTitle || "",
        metaDescription: settings.metaDescription || "",
        metaKeywords: settings.metaKeywords || [],
        googleAnalyticsId: settings.googleAnalyticsId || "",
        googleTagManagerId: settings.googleTagManagerId || "",
      });
      featuresForm.reset({
        maintenanceMode: settings.maintenanceMode || false,
        registrationEnabled: settings.registrationEnabled ?? true,
        blogEnabled: settings.blogEnabled ?? true,
        testimonialsEnabled: settings.testimonialsEnabled ?? true,
        newsletterEnabled: settings.newsletterEnabled ?? true,
      });
      themeForm.reset({
        primaryColor: settings.primaryColor || "214 95% 50%",
        secondaryColor: settings.secondaryColor || "214 100% 97%",
        accentColor: settings.accentColor || "214 95% 50%",
        fontFamily: settings.fontFamily || "Inter",
      });
      footerForm.reset({
        footerDescription: settings.footerDescription || "",
        footerCopyright: settings.footerCopyright || "",
      });
      notificationsForm.reset({
        emailNotifications: settings.emailNotifications ?? true,
        smsNotifications: settings.smsNotifications || false,
        pushNotifications: settings.pushNotifications ?? true,
      });
      securityForm.reset({
        twoFactorAuth: settings.twoFactorAuth || false,
        sessionTimeout: settings.sessionTimeout || 30,
        maxLoginAttempts: settings.maxLoginAttempts || 5,
      });
      performanceForm.reset({
        cacheEnabled: settings.cacheEnabled ?? true,
        cdnEnabled: settings.cdnEnabled || false,
        imageOptimization: settings.imageOptimization ?? true,
      });
      legalForm.reset({
        privacyPolicyUrl: settings.privacyPolicyUrl || "",
        termsOfServiceUrl: settings.termsOfServiceUrl || "",
        cookiePolicyUrl: settings.cookiePolicyUrl || "",
      });
    }
  }, [settings, basicForm, contactForm, socialForm, businessForm, seoForm, featuresForm, themeForm, footerForm, notificationsForm, securityForm, performanceForm, legalForm]);

  const handleSave = (formData: any, section: string) => {
    if (settingsRef) {
      updateDocumentNonBlocking(settingsRef, formData);
      toast({ title: `${section} settings updated successfully` });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
        <div className="p-6 md:p-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-5 w-64 mt-2" />
          </div>
          <div className="grid gap-8">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">Site Settings</h1>
              <p className="text-royal-600 text-lg mt-2">Comprehensive website configuration and management.</p>
            </div>
            <Badge variant="outline" className="text-royal-600 border-royal-200">
              <Settings className="h-4 w-4 mr-2" />
              Admin Panel
            </Badge>
          </div>
        </div>

        {/* Settings Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-6 lg:grid-cols-12 bg-white rounded-xl shadow-lg border border-royal-100 p-2">
            <TabsTrigger value="basic" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">Basic</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">Contact</span>
            </TabsTrigger>
            <TabsTrigger value="social" className="flex items-center gap-2">
              <Facebook className="h-4 w-4" />
              <span className="hidden sm:inline">Social</span>
            </TabsTrigger>
            <TabsTrigger value="business" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Business</span>
            </TabsTrigger>
            <TabsTrigger value="seo" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">SEO</span>
            </TabsTrigger>
            <TabsTrigger value="features" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Features</span>
            </TabsTrigger>
            <TabsTrigger value="theme" className="flex items-center gap-2">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Theme</span>
            </TabsTrigger>
            <TabsTrigger value="footer" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Footer</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Security</span>
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              <span className="hidden sm:inline">Performance</span>
            </TabsTrigger>
            <TabsTrigger value="legal" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Legal</span>
            </TabsTrigger>
          </TabsList>

          {/* Basic Information Tab */}
          <TabsContent value="basic">
            <Form {...basicForm}>
              <form onSubmit={basicForm.handleSubmit((data) => handleSave(data, "Basic Information"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <Globe className="h-6 w-6" />
                      Basic Information
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Configure your site's basic information and branding.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={basicForm.control}
                        name="siteName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Site Name</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="VSoft Institute"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={basicForm.control}
                        name="tagline"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Tagline</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="Premier Tech Education"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={basicForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Site Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              className="min-h-24 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="Describe your institute and its mission..."
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={basicForm.control}
                        name="logoUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Logo URL</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="https://example.com/logo.png"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={basicForm.control}
                        name="faviconUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Favicon URL</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="https://example.com/favicon.ico"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={basicForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {basicForm.formState.isSubmitting ? "Saving..." : "Save Basic Information"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Contact Information Tab */}
          <TabsContent value="contact">
            <Form {...contactForm}>
              <form onSubmit={contactForm.handleSubmit((data) => handleSave(data, "Contact Information"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <Mail className="h-6 w-6" />
                      Contact Information
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Manage contact details and location information.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={contactForm.control}
                        name="adminEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Admin Email</FormLabel>
                            <FormControl>
                              <Input 
                                type="email"
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="admin@vsoft.com"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={contactForm.control}
                        name="publicEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Public Email</FormLabel>
                            <FormControl>
                              <Input 
                                type="email"
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="info@vsoft.com"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={contactForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Phone Number</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="+1 (555) 123-4567"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={contactForm.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Street Address</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="123 Tech Street"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <FormField
                        control={contactForm.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">City</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="San Francisco"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={contactForm.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">State</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="CA"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={contactForm.control}
                        name="zipCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">ZIP Code</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="94105"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={contactForm.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Country</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="United States"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      disabled={contactForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {contactForm.formState.isSubmitting ? "Saving..." : "Save Contact Information"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Social Media Tab */}
          <TabsContent value="social">
            <Form {...socialForm}>
              <form onSubmit={socialForm.handleSubmit((data) => handleSave(data, "Social Media"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <Facebook className="h-6 w-6" />
                      Social Media
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Configure your social media profiles and links.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={socialForm.control}
                        name="facebookUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg flex items-center gap-2">
                              <Facebook className="h-5 w-5 text-blue-600" />
                              Facebook
                            </FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="https://facebook.com/yourpage"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={socialForm.control}
                        name="twitterUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg flex items-center gap-2">
                              <Twitter className="h-5 w-5 text-blue-400" />
                              Twitter
                            </FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="https://twitter.com/yourhandle"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={socialForm.control}
                        name="linkedinUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg flex items-center gap-2">
                              <Linkedin className="h-5 w-5 text-blue-700" />
                              LinkedIn
                            </FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="https://linkedin.com/company/yourcompany"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={socialForm.control}
                        name="instagramUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg flex items-center gap-2">
                              <Instagram className="h-5 w-5 text-pink-600" />
                              Instagram
                            </FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="https://instagram.com/yourhandle"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={socialForm.control}
                      name="youtubeUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg flex items-center gap-2">
                            <Youtube className="h-5 w-5 text-red-600" />
                            YouTube
                          </FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="https://youtube.com/c/yourchannel"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      disabled={socialForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {socialForm.formState.isSubmitting ? "Saving..." : "Save Social Media Settings"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Business Information Tab */}
          <TabsContent value="business">
            <Form {...businessForm}>
              <form onSubmit={businessForm.handleSubmit((data) => handleSave(data, "Business Information"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <BarChart3 className="h-6 w-6" />
                      Business Information
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Manage your institute's business metrics and statistics.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <FormField
                      control={businessForm.control}
                      name="foundedYear"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Founded Year</FormLabel>
                          <FormControl>
                            <Input 
                              type="number"
                              {...field} 
                              onChange={(e) => field.onChange(parseInt(e.target.value))}
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="2020"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={businessForm.control}
                        name="studentCount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Total Students</FormLabel>
                            <FormControl>
                              <Input 
                                type="number"
                                {...field} 
                                onChange={(e) => field.onChange(parseInt(e.target.value))}
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="1000"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={businessForm.control}
                        name="instructorCount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Total Instructors</FormLabel>
                            <FormControl>
                              <Input 
                                type="number"
                                {...field} 
                                onChange={(e) => field.onChange(parseInt(e.target.value))}
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="50"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={businessForm.control}
                        name="jobPlacementRate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Job Placement Rate (%)</FormLabel>
                            <FormControl>
                              <Input 
                                type="number"
                                {...field} 
                                onChange={(e) => field.onChange(parseInt(e.target.value))}
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="95"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={businessForm.control}
                        name="averageRating"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Average Rating</FormLabel>
                            <FormControl>
                              <Input 
                                type="number"
                                step="0.1"
                                {...field} 
                                onChange={(e) => field.onChange(parseFloat(e.target.value))}
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="4.8"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={businessForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {businessForm.formState.isSubmitting ? "Saving..." : "Save Business Information"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* SEO Tab */}
          <TabsContent value="seo">
            <Form {...seoForm}>
              <form onSubmit={seoForm.handleSubmit((data) => handleSave(data, "SEO Settings"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <Globe className="h-6 w-6" />
                      SEO & Analytics
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Optimize your site for search engines and track performance.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <FormField
                      control={seoForm.control}
                      name="metaTitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Meta Title</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="VSoft Institute - Premier Tech Education"
                            />
                          </FormControl>
                          <p className="text-royal-500 text-sm">Recommended: 50-60 characters</p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={seoForm.control}
                      name="metaDescription"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Meta Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              className="min-h-24 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="Transform your career with industry-leading courses in Full Stack Development, AI & Machine Learning, Cyber Security, and Cloud Computing."
                            />
                          </FormControl>
                          <p className="text-royal-500 text-sm">Recommended: 150-160 characters</p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={seoForm.control}
                        name="googleAnalyticsId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Google Analytics ID</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="G-XXXXXXXXXX"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={seoForm.control}
                        name="googleTagManagerId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Google Tag Manager ID</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="GTM-XXXXXXX"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={seoForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {seoForm.formState.isSubmitting ? "Saving..." : "Save SEO Settings"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Features Tab */}
          <TabsContent value="features">
            <Form {...featuresForm}>
              <form onSubmit={featuresForm.handleSubmit((data) => handleSave(data, "Features"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <Settings className="h-6 w-6" />
                      Feature Settings
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Enable or disable various website features.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-6">
                      {[
                        { name: "maintenanceMode", label: "Maintenance Mode", description: "Temporarily disable public access to the site" },
                        { name: "registrationEnabled", label: "User Registration", description: "Allow new users to register accounts" },
                        { name: "blogEnabled", label: "Blog System", description: "Enable blog posts and articles" },
                        { name: "testimonialsEnabled", label: "Testimonials", description: "Show student testimonials and reviews" },
                        { name: "newsletterEnabled", label: "Newsletter", description: "Enable newsletter subscription" },
                      ].map((feature) => (
                        <div key={feature.name} className="flex items-center justify-between rounded-xl border-2 border-royal-200 p-6 bg-royal-50">
                          <div className="space-y-1">
                            <Label className="text-royal-900 font-semibold text-lg">
                              {feature.label}
                            </Label>
                            <p className="text-royal-600">{feature.description}</p>
                          </div>
                          <FormField
                            control={featuresForm.control}
                            name={feature.name as keyof FeaturesFormValues}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Switch 
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                    className="data-[state=checked]:bg-royal-600" 
                                  />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={featuresForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {featuresForm.formState.isSubmitting ? "Saving..." : "Save Feature Settings"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Theme Tab */}
          <TabsContent value="theme">
            <Form {...themeForm}>
              <form onSubmit={themeForm.handleSubmit((data) => handleSave(data, "Theme"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <Palette className="h-6 w-6" />
                      Theme & Branding
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Customize colors and typography for your brand.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={themeForm.control}
                        name="primaryColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Primary Color</FormLabel>
                            <FormControl>
                              <div className="flex items-center gap-4">
                                <div 
                                  className="w-16 h-16 rounded-xl border-2 border-royal-200 shadow-lg" 
                                  style={{backgroundColor: `hsl(${field.value})`}}
                                ></div>
                                <Input 
                                  {...field} 
                                  className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                  placeholder="214 95% 50%"
                                />
                              </div>
                            </FormControl>
                            <p className="text-royal-500 text-sm">Set HSL value for primary color (H S% L%)</p>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={themeForm.control}
                        name="secondaryColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Secondary Color</FormLabel>
                            <FormControl>
                              <div className="flex items-center gap-4">
                                <div 
                                  className="w-16 h-16 rounded-xl border-2 border-royal-200 shadow-lg" 
                                  style={{backgroundColor: `hsl(${field.value})`}}
                                ></div>
                                <Input 
                                  {...field} 
                                  className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                  placeholder="214 100% 97%"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={themeForm.control}
                        name="accentColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Accent Color</FormLabel>
                            <FormControl>
                              <div className="flex items-center gap-4">
                                <div 
                                  className="w-16 h-16 rounded-xl border-2 border-royal-200 shadow-lg" 
                                  style={{backgroundColor: `hsl(${field.value})`}}
                                ></div>
                                <Input 
                                  {...field} 
                                  className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                  placeholder="214 95% 50%"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={themeForm.control}
                        name="fontFamily"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Font Family</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="Inter"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={themeForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {themeForm.formState.isSubmitting ? "Saving..." : "Save Theme Settings"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Footer Tab */}
          <TabsContent value="footer">
            <Form {...footerForm}>
              <form onSubmit={footerForm.handleSubmit((data) => handleSave(data, "Footer"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <FileText className="h-6 w-6" />
                      Footer Content
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Customize your website's footer content and copyright information.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <FormField
                      control={footerForm.control}
                      name="footerDescription"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Footer Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              className="min-h-24 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="Your institute's mission and vision statement for the footer..."
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={footerForm.control}
                      name="footerCopyright"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Copyright Text</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="© 2024 VSoft Institute. All rights reserved."
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      disabled={footerForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {footerForm.formState.isSubmitting ? "Saving..." : "Save Footer Settings"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Form {...notificationsForm}>
              <form onSubmit={notificationsForm.handleSubmit((data) => handleSave(data, "Notifications"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <Bell className="h-6 w-6" />
                      Notification Settings
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Configure how users receive notifications and updates.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-6">
                      {[
                        { name: "emailNotifications", label: "Email Notifications", description: "Send notifications via email to users" },
                        { name: "smsNotifications", label: "SMS Notifications", description: "Send notifications via SMS (requires SMS service)" },
                        { name: "pushNotifications", label: "Push Notifications", description: "Send browser push notifications to users" },
                      ].map((notification) => (
                        <div key={notification.name} className="flex items-center justify-between rounded-xl border-2 border-royal-200 p-6 bg-royal-50">
                          <div className="space-y-1">
                            <Label className="text-royal-900 font-semibold text-lg">
                              {notification.label}
                            </Label>
                            <p className="text-royal-600">{notification.description}</p>
                          </div>
                          <FormField
                            control={notificationsForm.control}
                            name={notification.name as keyof NotificationsFormValues}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Switch 
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                    className="data-[state=checked]:bg-royal-600" 
                                  />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={notificationsForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {notificationsForm.formState.isSubmitting ? "Saving..." : "Save Notification Settings"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <Form {...securityForm}>
              <form onSubmit={securityForm.handleSubmit((data) => handleSave(data, "Security"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <Shield className="h-6 w-6" />
                      Security Settings
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Configure security features and access controls.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="flex items-center justify-between rounded-xl border-2 border-royal-200 p-6 bg-royal-50">
                      <div className="space-y-1">
                        <Label className="text-royal-900 font-semibold text-lg">
                          Two-Factor Authentication
                        </Label>
                        <p className="text-royal-600">Require 2FA for admin accounts</p>
                      </div>
                      <FormField
                        control={securityForm.control}
                        name="twoFactorAuth"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Switch 
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="data-[state=checked]:bg-royal-600" 
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={securityForm.control}
                        name="sessionTimeout"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Session Timeout (minutes)</FormLabel>
                            <FormControl>
                              <Input 
                                type="number"
                                {...field} 
                                onChange={(e) => field.onChange(parseInt(e.target.value))}
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="30"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={securityForm.control}
                        name="maxLoginAttempts"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-royal-900 font-semibold text-lg">Max Login Attempts</FormLabel>
                            <FormControl>
                              <Input 
                                type="number"
                                {...field} 
                                onChange={(e) => field.onChange(parseInt(e.target.value))}
                                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                                placeholder="5"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={securityForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {securityForm.formState.isSubmitting ? "Saving..." : "Save Security Settings"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance">
            <Form {...performanceForm}>
              <form onSubmit={performanceForm.handleSubmit((data) => handleSave(data, "Performance"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <Zap className="h-6 w-6" />
                      Performance Settings
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Optimize your website's performance and loading speed.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-6">
                      {[
                        { name: "cacheEnabled", label: "Enable Caching", description: "Cache static content to improve loading speed" },
                        { name: "cdnEnabled", label: "CDN Integration", description: "Use Content Delivery Network for faster global access" },
                        { name: "imageOptimization", label: "Image Optimization", description: "Automatically optimize images for web delivery" },
                      ].map((performance) => (
                        <div key={performance.name} className="flex items-center justify-between rounded-xl border-2 border-royal-200 p-6 bg-royal-50">
                          <div className="space-y-1">
                            <Label className="text-royal-900 font-semibold text-lg">
                              {performance.label}
                            </Label>
                            <p className="text-royal-600">{performance.description}</p>
                          </div>
                          <FormField
                            control={performanceForm.control}
                            name={performance.name as keyof PerformanceFormValues}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Switch 
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                    className="data-[state=checked]:bg-royal-600" 
                                  />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={performanceForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {performanceForm.formState.isSubmitting ? "Saving..." : "Save Performance Settings"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>

          {/* Legal Tab */}
          <TabsContent value="legal">
            <Form {...legalForm}>
              <form onSubmit={legalForm.handleSubmit((data) => handleSave(data, "Legal"))}>
                <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
                  <CardHeader className="p-8 border-b border-royal-100">
                    <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-3">
                      <FileText className="h-6 w-6" />
                      Legal & Compliance
                    </CardTitle>
                    <CardDescription className="text-royal-600 text-lg">
                      Configure legal pages and compliance requirements.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <FormField
                      control={legalForm.control}
                      name="privacyPolicyUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Privacy Policy URL</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="https://yoursite.com/privacy-policy"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={legalForm.control}
                      name="termsOfServiceUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Terms of Service URL</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="https://yoursite.com/terms-of-service"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={legalForm.control}
                      name="cookiePolicyUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-royal-900 font-semibold text-lg">Cookie Policy URL</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                              placeholder="https://yoursite.com/cookie-policy"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      disabled={legalForm.formState.isSubmitting}
                      className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {legalForm.formState.isSubmitting ? "Saving..." : "Save Legal Settings"}
                    </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
