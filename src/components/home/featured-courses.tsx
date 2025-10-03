"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CourseCard } from "@/components/shared/course-card";
import { Button } from "@/components/ui/button";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useFirestore } from "@/firebase";
import { collection, doc, limit, query } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";
import type { Course, PageContent } from "@/lib/types";
import { Skeleton } from "../ui/skeleton";
import { useDoc } from "@/firebase/firestore/use-doc";

export function FeaturedCourses() {
  const firestore = useFirestore();

  const homeContentRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, "pages", "home");
  }, [firestore]);
  const { data: content, isLoading: isContentLoading } = useDoc<PageContent>(homeContentRef);

  const coursesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "courses"), limit(3));
  }, [firestore]);
  const { data: featured, isLoading: areCoursesLoading } = useCollection<Course>(coursesQuery);

  const isLoading = isContentLoading || areCoursesLoading;

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
            {isLoading ? (
                <>
                    <Skeleton className="h-10 w-1/2 mx-auto" />
                    <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
                </>
            ) : content?.sections?.featuredCourses ? (
                <>
                    <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        {content.sections.featuredCourses.title}
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        {content.sections.featuredCourses.description}
                    </p>
                </>
            ) : null}
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {areCoursesLoading && [...Array(3)].map((_, i) => (
             <div key={i} className="flex flex-col space-y-3">
                <Skeleton className="h-[250px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                 <Skeleton className="h-10 w-full" />
              </div>
          ))}
          {featured?.map((course) => (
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
