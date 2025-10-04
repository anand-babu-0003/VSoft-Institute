"use client";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, Calendar } from "lucide-react";
import type { Course } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "../ui/button";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl border-0 shadow-lg bg-white">
      <CardHeader className="p-0 relative">
        <Link href={`/courses/${course.id}`} className="block">
          <div className="relative aspect-[3/2] w-full overflow-hidden">
            {course.image && (
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-royal-900/60 via-transparent to-transparent" />
            <Badge className="absolute right-3 top-3 bg-royal-600 text-white hover:bg-royal-700 shadow-lg">
              {course.category}
            </Badge>
            <div className="absolute bottom-3 left-3 right-3">
              <div className="flex items-center gap-2 text-white">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-semibold">{course.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm font-medium">{course.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-6">
        <Link href={`/courses/${course.id}`} className="block">
          <h3 className="font-headline text-xl font-bold text-royal-900 hover:text-royal-700 transition-colors duration-200 line-clamp-2">
            {course.title}
          </h3>
        </Link>
        <p className="mt-3 text-royal-600 flex-grow line-clamp-3 leading-relaxed">
          {course.description}
        </p>
        <div className="mt-4 flex items-center justify-between text-sm text-royal-500">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span className="font-medium">Starts {new Date(course.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
          <div className="text-lg font-bold text-royal-700">
            ${course.price}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full bg-royal-600 hover:bg-royal-700 text-white font-semibold py-3 shadow-lg hover:shadow-xl transition-all duration-200">
          <Link href={`/courses/${course.id}`}>View Course Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
