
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

export default function InstructorDashboard() {
  const { firestore } = useFirebase();
  const { user } = useUser();
  
  // A real implementation would map a user to an instructor profile
  // For now, we find which instructor profile in the static data has a name that matches the user's name
  // This is a temporary solution for demonstration.
  const { instructors, courses } = require('@/lib/data');
  const instructorProfile = instructors.find((i: any) => i.name === user?.displayName);
  
  const assignedCourses = useMemo(() => {
    if (!instructorProfile) return [];
    return courses.filter((c: Course) => c.instructorId === instructorProfile.id);
  }, [instructorProfile, courses]);


  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">My Assigned Courses</h2>
      </div>
       {instructorProfile ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {assignedCourses.length > 0 ? (
            assignedCourses.map((course: Course) => (
              <CourseCard key={course.id} course={course} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <h3 className="text-lg font-semibold">You are not assigned to any courses yet.</h3>
              <p className="text-muted-foreground">
                Contact an admin to get assigned to courses.
              </p>
            </div>
          )}
        </div>
      ) : (
         <div className="col-span-full text-center py-12">
            <h3 className="text-lg font-semibold">Instructor profile not found.</h3>
            <p className="text-muted-foreground">
                Make sure your display name matches an instructor profile.
            </p>
         </div>
      )}
    </div>
  );
}
