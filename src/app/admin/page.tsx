"use client";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useMemo } from "react";
import { collection } from "firebase/firestore";
import { useFirestore } from "@/firebase";

export default function AdminDashboard() {
  const firestore = useFirestore();
  const coursesQuery = useMemo(() => {
    if (!firestore) return null;
    return collection(firestore, "courses");
  }, [firestore]);
  const { data: courses, isLoading: isLoadingCourses } = useCollection(coursesQuery);


  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-4 w-4 text-muted-foreground"
            >
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoadingCourses ? '...' : courses?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              Number of courses available
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}