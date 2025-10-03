
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { useCollection } from "@/firebase/firestore/use-collection";
import { useFirestore } from "@/firebase";
import { collection } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";
import type { Banner } from "@/lib/types";
import { Skeleton } from "../ui/skeleton";

export function HeroCarousel() {
  const firestore = useFirestore();

  const bannersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "banners");
  }, [firestore]);

  const { data: banners, isLoading } = useCollection<Banner>(bannersQuery);

  return (
    <section className="w-full">
      <Carousel
        className="relative"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {isLoading && (
            <CarouselItem>
              <Skeleton className="h-[60vh] min-h-[400px] w-full" />
            </CarouselItem>
          )}
          {banners?.map((banner, index) => (
            <CarouselItem key={banner.id}>
              <div className="relative h-[60vh] min-h-[400px] w-full">
                {banner.imageUrl && (
                  <Image
                    src={banner.imageUrl}
                    alt={banner.headline}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                  <div className="container mx-auto px-4">
                    <h1 className="font-headline text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
                      {banner.headline}
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-neutral-200 md:text-xl">
                      {banner.subheading}
                    </p>
                    <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
                      <Link href={banner.link}>Learn More</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/30 hover:bg-black/50 border-none" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/30 hover:bg-black/50 border-none" />
      </Carousel>
    </section>
  );
}
