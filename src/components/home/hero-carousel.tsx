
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

  const { data: allBanners, isLoading } = useCollection<Banner>(bannersQuery);
  
  // Filter only active banners
  const banners = allBanners?.filter(banner => banner.isActive !== false) || [];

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
              <div className="relative h-[70vh] min-h-[500px] w-full bg-gradient-to-br from-royal-50 to-royal-100">
                <Skeleton className="h-full w-full" />
              </div>
            </CarouselItem>
          )}
          {banners?.map((banner, index) => (
            <CarouselItem key={banner.id}>
              <div className="relative h-[70vh] min-h-[500px] w-full">
                {banner.imageUrl && (
                  <Image
                    src={banner.imageUrl}
                    alt={banner.headline}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                )}
                <div 
                  className="absolute inset-0 bg-gradient-to-br from-royal-900/70 via-royal-800/50 to-royal-900/30"
                  style={{ opacity: (banner.overlayOpacity || 70) / 100 }}
                />
                <div className={`absolute inset-0 flex flex-col justify-center text-white ${
                  banner.textAlignment === 'left' ? 'items-start text-left' :
                  banner.textAlignment === 'right' ? 'items-end text-right' :
                  'items-center text-center'
                }`}>
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                    <div className="max-w-4xl mx-auto">
                      <h1 className="font-headline text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl leading-tight">
                        {banner.headline}
                      </h1>
                      <p className="mt-6 text-xl text-royal-100 md:text-2xl leading-relaxed">
                        {banner.subheading}
                      </p>
                      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                          <Link href={banner.link}>{banner.buttonText || 'Start Learning Today'}</Link>
                        </Button>
                        {banner.secondaryButtonText && banner.secondaryButtonLink && (
                          <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-royal-900 px-8 py-4 text-lg font-semibold transition-all duration-300">
                            <Link href={banner.secondaryButtonLink}>{banner.secondaryButtonText}</Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-6 top-1/2 -translate-y-1/2 text-royal-600 bg-white/90 hover:bg-white border-2 border-royal-200 hover:border-royal-300 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110" />
        <CarouselNext className="absolute right-6 top-1/2 -translate-y-1/2 text-royal-600 bg-white/90 hover:bg-white border-2 border-royal-200 hover:border-royal-300 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110" />
      </Carousel>
    </section>
  );
}
