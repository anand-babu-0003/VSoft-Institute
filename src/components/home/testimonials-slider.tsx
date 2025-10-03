"use client";

import Image from "next/image";
import { Star } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useFirestore } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";
import type { PageContent, Testimonial } from "@/lib/types";
import { Skeleton } from "../ui/skeleton";
import { useDoc } from "@/firebase/firestore/use-doc";

export function TestimonialsSlider() {
  const firestore = useFirestore();

  const homeContentRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, "pages", "home");
  }, [firestore]);
  const { data: content, isLoading: isContentLoading } = useDoc<PageContent>(homeContentRef);

  const testimonialsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "testimonials");
  }, [firestore]);
  const { data: testimonials, isLoading: areTestimonialsLoading } = useCollection<Testimonial>(testimonialsQuery);

  const isLoading = isContentLoading || areTestimonialsLoading;

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {isLoading ? (
            <>
              <Skeleton className="h-10 w-1/2 mx-auto" />
              <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
            </>
          ) : content?.sections?.testimonials ? (
            <>
              <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {content.sections.testimonials.title}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                {content.sections.testimonials.description}
              </p>
            </>
          ) : null}
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {areTestimonialsLoading && [...Array(3)].map((_, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                        <Skeleton className="h-full w-full p-6 flex flex-col items-center justify-center rounded-lg min-h-[300px]" />
                    </div>
                </CarouselItem>
            ))}
            {testimonials?.map((testimonial) => (
              <CarouselItem
                key={testimonial.id}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1">
                  <Card className="h-full flex flex-col">
                    <CardContent className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                      {testimonial.photoUrl && (
                        <Image
                          src={testimonial.photoUrl}
                          alt={testimonial.name}
                          data-ai-hint="student portrait"
                          width={80}
                          height={80}
                          className="rounded-full"
                        />
                      )}
                      <p className="mt-4 text-base italic text-muted-foreground">
                        &ldquo;{testimonial.text}&rdquo;
                      </p>
                      <div className="mt-4">
                        <h4 className="font-semibold text-foreground">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-5 w-5 text-yellow-500 fill-yellow-500"
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
