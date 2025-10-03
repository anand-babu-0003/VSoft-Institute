
"use client";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useUser } from "@/firebase/provider";
import { useMemo } from "react";
import { collection, query, where } from "firebase/firestore";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useFirebase } from "@/firebase";
import { Course } from "@/lib/types";
import { CourseCard } from "@/components/shared/course-card";
import { getCourseById } from "@/lib/data";

export default function StudentDashboard() {
  const { firestore } = useFirebase();
  const { user } = useUser();
  
  const userDocQuery = useMemo(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, "users"), where("uid", "==", user.uid));
  }, [firestore, user]);

  const { data: userData, isLoading: isLoadingUser } = useCollection<{enrolledCourses: string[]}>(userDocQuery);

  const enrolledCourses = useMemo(() => {
    if (!userData || !userData[0] || !userData[0].enrolledCourses) return [];
    return userData[0].enrolledCourses.map(id => getCourseById(id)).filter(Boolean) as Course[];
  }, [userData]);


  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">My Courses</h2>
      </div>
      {isLoadingUser ? (
        <p>Loading your courses...</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {enrolledCourses.length > 0 ? (
            enrolledCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <h3 className="text-lg font-semibold">You are not enrolled in any courses yet.</h3>
              <p className="text-muted-foreground">
                Explore our courses and start your learning journey!
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
