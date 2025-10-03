import Link from "next/link";
import { FeaturedCourses } from '@/components/home/featured-courses';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { ServicesSection } from '@/components/home/services-section';
import { TestimonialsSlider } from '@/components/home/testimonials-slider';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroCarousel />
       <section id="dashboards" className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
                <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    Explore Dashboards
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Access the different user role views for this application.
                </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-1 lg:grid-cols-3">
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <CardTitle>Admin Dashboard</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="mb-4">Manage courses, instructors, and site settings.</CardDescription>
                        <Button asChild>
                            <Link href="/admin">Go to Admin <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <CardTitle>Instructor Dashboard</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="mb-4">View assigned courses and manage student progress.</CardDescription>
                        <Button asChild>
                            <Link href="/instructor">Go to Instructor <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </CardContent>
                </Card>
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <CardTitle>Student Dashboard</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="mb-4">Access your enrolled courses and learning materials.</CardDescription>
                        <Button asChild>
                            <Link href="/student">Go to Student <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>
      <FeaturedCourses />
      <ServicesSection />
      <TestimonialsSlider />
    </div>
  );
}
