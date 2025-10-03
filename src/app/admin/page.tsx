"use client";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useMemo } from "react";
import { collection } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { BookOpen, Users, FileText, ImageIcon } from "lucide-react";

export default function AdminDashboard() {
  const firestore = useFirestore();

  const coursesQuery = useMemo(() => firestore ? collection(firestore, "courses") : null, [firestore]);
  const { data: courses, isLoading: isLoadingCourses } = useCollection(coursesQuery);

  const instructorsQuery = useMemo(() => firestore ? collection(firestore, "instructors") : null, [firestore]);
  const { data: instructors, isLoading: isLoadingInstructors } = useCollection(instructorsQuery);

  const blogPostsQuery = useMemo(() => firestore ? collection(firestore, "blog_posts") : null, [firestore]);
  const { data: blogPosts, isLoading: isLoadingBlogPosts } = useCollection(blogPostsQuery);

  const bannersQuery = useMemo(() => firestore ? collection(firestore, "banners") : null, [firestore]);
  const { data: banners, isLoading: isLoadingBanners } = useCollection(bannersQuery);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoadingCourses ? '...' : courses?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              Number of courses available
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Instructors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoadingInstructors ? '...' : instructors?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              Number of instructors registered
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Blog Posts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoadingBlogPosts ? '...' : blogPosts?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              Number of articles published
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Banners</CardTitle>
            <ImageIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoadingBanners ? '...' : banners?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              Number of homepage banners
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
