import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { courses } from "@/lib/data";
import { CourseCard } from "@/components/shared/course-card";
import { Button } from "@/components/ui/button";

export function FeaturedCourses() {
  const featured = courses.slice(0, 3);

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Featured Courses
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hand-picked courses to kickstart your career in tech.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/courses">
              View All Courses <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
