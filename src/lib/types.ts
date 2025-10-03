
export interface Banner {
  id: string;
  imageUrl: string;
  headline: string;
  subheading: string;
  link: string;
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

export interface Enquiry {
    id: string;
    name: string;
    email: string;
    phone?: string;
    courseId: string;
    message: string;
    createdAt: string;
}

export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  enrolledCourses?: string[];
}

export interface SiteSettings {
    id: string;
    siteName: string;
    adminEmail: string;
    address: string;
    phone: string;
    email: string;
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
