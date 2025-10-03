"use client";

import { InstructorCard } from "@/components/shared/instructor-card";
import { VSoftLogo } from "@/components/icons/vsoft-logo";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useFirestore } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";
import type { Instructor, PageContent } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useDoc } from "@/firebase/firestore/use-doc";

export default function AboutPage() {
  const firestore = useFirestore();

  const aboutContentRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, "pages", "about");
  }, [firestore]);
  const { data: content, isLoading: isContentLoading } = useDoc<PageContent>(aboutContentRef);

  const instructorsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "instructors");
  }, [firestore]);
  const { data: instructors, isLoading: areInstructorsLoading } = useCollection<Instructor>(instructorsQuery);
  const isLoading = isContentLoading || areInstructorsLoading;

  return (
    <>
      <div className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <VSoftLogo className="h-12 w-auto mx-auto" />
            {isLoading ? (
                <>
                    <Skeleton className="h-12 w-3/4 mx-auto mt-8" />
                    <Skeleton className="h-6 w-full mt-6" />
                    <Skeleton className="h-6 w-5/6 mx-auto mt-4" />
                </>
            ) : content ? (
                <>
                    <h1 className="mt-8 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                       {content.title}
                    </h1>
                    <div className="mt-6 text-lg text-muted-foreground space-y-4" dangerouslySetInnerHTML={{ __html: content.content.replace(/\n/g, '<br />') }} />
                </>
            ) : (
                <p className="mt-6 text-lg text-muted-foreground">About content not found.</p>
            )}
          </div>
        </div>
      </div>
      <div className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {isLoading ? (
                <>
                    <Skeleton className="h-10 w-1/2 mx-auto" />
                    <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
                </>
            ) : content?.sections?.instructors ? (
                <>
                    <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        {content.sections.instructors.title}
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                       {content.sections.instructors.description}
                    </p>
                </>
            ) : null}
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
             {areInstructorsLoading && [...Array(4)].map((_, i) => (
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
