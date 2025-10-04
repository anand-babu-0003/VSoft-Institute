
export interface Banner {
  id: string;
  imageUrl: string;
  headline: string;
  subheading: string;
  link: string;
  buttonText?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  order?: number;
  isActive?: boolean;
  overlayOpacity?: number;
  textAlignment?: 'left' | 'center' | 'right';
  createdAt?: string;
  updatedAt?: string;
}

export type CourseCategory = 'Full Stack' | 'Cyber Security' | 'AI & ML' | 'Cloud Computing' | 'Data Science' | 'DevOps';

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  description: string;
  longDescription: string;
  price: number;
  duration: string;
  rating: number;
  startDate: string;
  instructorId: string;
  image: string;
  tags: string[];
  syllabus: {
    title: string;
    content: string;
  }[];
}

export interface Instructor {
  id: string;
  name: string;
  bio: string;
  photoUrl: string;
  specialization: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  authorId: string;
  image: string;
  tags: string[];
  publishedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  photoUrl: string;
  rating: number;
}

export interface Mission {
  id: string;
  title: string;
  content: string;
  image?: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface JourneyMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
  image?: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Re-export enquiry types from the dedicated file
export * from './types/enquiry';

export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  enrolledCourses?: string[];
  profileImage?: string;
  phone?: string;
  bio?: string;
  specialization?: string; // For instructors
  experience?: string; // For instructors
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export interface UserRoleDocument {
  id: string;
  userId: string;
  role: UserRole;
  assignedBy: string; // Admin who assigned the role
  assignedAt: string;
  isActive: boolean;
}

export interface SiteSettings {
    id: string;
    // Basic Information
    siteName: string;
    tagline: string;
    description: string;
    logoUrl?: string;
    faviconUrl?: string;
    
    // Contact Information
    adminEmail: string;
    publicEmail: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    
    // Social Media
    facebookUrl?: string;
    twitterUrl?: string;
    linkedinUrl?: string;
    instagramUrl?: string;
    youtubeUrl?: string;
    
    // Business Information
    foundedYear: number;
    studentCount: number;
    instructorCount: number;
    jobPlacementRate: number;
    averageRating: number;
    
    // SEO & Meta
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string[];
    googleAnalyticsId?: string;
    googleTagManagerId?: string;
    
    // Features & Settings
    maintenanceMode: boolean;
    registrationEnabled: boolean;
    blogEnabled: boolean;
    testimonialsEnabled: boolean;
    newsletterEnabled: boolean;
    
    // Theme & Branding
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    fontFamily: string;
    
    // Footer Content
    footerDescription: string;
    footerCopyright: string;
    
    // Notifications
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
    
    // Security
    twoFactorAuth: boolean;
    sessionTimeout: number; // in minutes
    maxLoginAttempts: number;
    
    // Performance
    cacheEnabled: boolean;
    cdnEnabled: boolean;
    imageOptimization: boolean;
    
    // Legal
    privacyPolicyUrl?: string;
    termsOfServiceUrl?: string;
    cookiePolicyUrl?: string;
    
    // Timestamps
    createdAt: string;
    updatedAt: string;
}

export interface PageContent {
    id: string;
    pageId: string;
    title: string;
    content: string;
    sections?: {
        [key: string]: {
            title: string;
            description: string;
        }
    };
}
