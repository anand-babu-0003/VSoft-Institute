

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
  prising: number;
  duration: string;
  rating: number;
  startDate: string;
  instructorId: string;
  image: string;
  imageId: string;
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
  imageId: string;
  specialization: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  authorId: string;
  image: string;
  imageId: string;
  tags: string[];
  publishedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  photoUrl: string;
  imageId: string;
  rating: number;
}


export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  enrolledCourses?: string[];
}
