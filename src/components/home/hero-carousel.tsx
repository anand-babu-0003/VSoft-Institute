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
import { banners } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function HeroCarousel() {
  const getHint = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageHint || 'image';

  return (
    <section className="w-full">
      <Carousel
        className="relative"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {banners.map((banner) => (
            <CarouselItem key={banner.id}>
              <div className="relative h-[60vh] min-h-[400px] w-full">
                <Image
                  src={banner.imageUrl}
                  alt={banner.headline}
                  data-ai-hint={getHint(banner.id)}
                  fill
                  className="object-cover"
                  priority={banner.id === 'banner-1'}
                />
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
