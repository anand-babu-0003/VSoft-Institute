import { FeaturedCourses } from '@/components/home/featured-courses';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { ServicesSection } from '@/components/home/services-section';
import { TestimonialsSlider } from '@/components/home/testimonials-slider';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroCarousel />
      <FeaturedCourses />
      <ServicesSection />
      <TestimonialsSlider />
    </div>
  );
}
