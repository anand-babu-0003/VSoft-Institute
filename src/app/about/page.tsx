"use client";

import { InstructorCard } from "@/components/shared/instructor-card";
import { VSoftLogo } from "@/components/icons/vsoft-logo";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useFirestore } from "@/firebase";
import { collection } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";
import type { Instructor } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function AboutPage() {
  const firestore = useFirestore();
  const instructorsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "instructors");
  }, [firestore]);
  const { data: instructors, isLoading } = useCollection<Instructor>(instructorsQuery);

  return (
    <>
      <div className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <VSoftLogo className="h-12 w-auto mx-auto" />
            <h1 className="mt-8 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              About VSoft Institute
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              VSoft is a premier educational institute dedicated to bridging the
              gap between academia and industry. Our mission is to empower
              students with the practical skills and real-world experience needed
              to succeed in the competitive tech landscape.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              We offer a wide range of courses in high-demand technologies,
              taught by industry experts who are passionate about sharing their
              knowledge. Our project-based curriculum ensures that you not only
              learn the theory but also know how to apply it.
            </p>
          </div>
        </div>
      </div>
      <div className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Meet Our Expert Trainers
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Our instructors are seasoned professionals with years of
              real-world experience.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
             {isLoading && [...Array(4)].map((_, i) => (
                 <div key={i} className="flex flex-col items-center space-y-3">
                    <Skeleton className="h-32 w-32 rounded-full" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                 </div>
            ))}
            {instructors?.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
