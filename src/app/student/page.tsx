
"use client";
import { CourseCard } from "@/components/shared/course-card";
import { getCourseById } from "@/lib/data";
import { Course } from "@/lib/types";
import { useMemo } from "react";

export default function StudentDashboard() {
  // For demonstration, we'll enroll the student in a few courses by default.
  const enrolledCourseIds = ["course-1", "course-3"];

  const enrolledCourses = useMemo(() => {
    return enrolledCourseIds.map(id => getCourseById(id)).filter(Boolean) as Course[];
  }, []);


  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">My Courses</h2>
      </div>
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
    </div>
  );
}
