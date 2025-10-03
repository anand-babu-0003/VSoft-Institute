import Image from "next/image";
import Link from "next/link";
import { Star, Clock, Calendar } from "lucide-react";
import type { Course } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === course.imageId);

  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader className="p-0">
        <Link href={`/courses/${course.id}`} className="block">
          <div className="relative aspect-[3/2] w-full">
            {image && (
              <Image
                src={image.imageUrl}
                alt={course.title}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover"
              />
            )}
            <Badge className="absolute right-3 top-3" variant="secondary">{course.category}</Badge>
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-4">
        <Link href={`/courses/${course.id}`} className="block">
          <h3 className="font-headline text-lg font-semibold text-foreground hover:text-primary">
            {course.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-muted-foreground flex-grow">
          {course.description}
        </p>
        <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
            <span>{course.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
           <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{new Date(course.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full" variant="outline">
          <Link href={`/courses/${course.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
