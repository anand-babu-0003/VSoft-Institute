"use client";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useMemo } from "react";
import { collection } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { BookOpen, Users, FileText, ImageIcon, Star, MessageSquare } from "lucide-react";

export default function AdminDashboard() {
  const firestore = useFirestore();

  const coursesQuery = useMemo(() => firestore ? collection(firestore, "courses") : null, [firestore]);
  const { data: courses, isLoading: isLoadingCourses } = useCollection(coursesQuery);

  const instructorsQuery = useMemo(() => firestore ? collection(firestore, "instructors") : null, [firestore]);
  const { data: instructors, isLoading: isLoadingInstructors } = useCollection(instructorsQuery);

  const blogPostsQuery = useMemo(() => firestore ? collection(firestore, "blog_posts") : null, [firestore]);
  const { data: blogPosts, isLoading: isLoadingBlogPosts } = useCollection(blogPostsQuery);

  const testimonialsQuery = useMemo(() => firestore ? collection(firestore, "testimonials") : null, [firestore]);
  const { data: testimonials, isLoading: isLoadingTestimonials } = useCollection(testimonialsQuery);

  const bannersQuery = useMemo(() => firestore ? collection(firestore, "banners") : null, [firestore]);
  const { data: banners, isLoading: isLoadingBanners } = useCollection(bannersQuery);
  
  const enquiriesQuery = useMemo(() => firestore ? collection(firestore, "enquiries") : null, [firestore]);
  const { data: enquiries, isLoading: isLoadingEnquiries } = useCollection(enquiriesQuery);

  const stats = [
    { title: "Total Courses", value: courses?.length, icon: BookOpen, loading: isLoadingCourses, description: "Number of courses available" },
    { title: "Total Instructors", value: instructors?.length, icon: Users, loading: isLoadingInstructors, description: "Number of instructors registered" },
    { title: "Total Blog Posts", value: blogPosts?.length, icon: FileText, loading: isLoadingBlogPosts, description: "Number of articles published" },
    { title: "Total Banners", value: banners?.length, icon: ImageIcon, loading: isLoadingBanners, description: "Number of homepage banners" },
    { title: "Total Testimonials", value: testimonials?.length, icon: Star, loading: isLoadingTestimonials, description: "Number of student testimonials" },
    { title: "Total Enquiries", value: enquiries?.length, icon: MessageSquare, loading: isLoadingEnquiries, description: "Number of user enquiries" },
  ]

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map(stat => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.loading ? '...' : stat.value || 0}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
