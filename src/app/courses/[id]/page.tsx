
"use client";

import Image from 'next/image';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useMemoFirebase } from '@/firebase/provider';
import type { Course, Instructor } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Clock,
  Calendar,
  Star,
  Share2,
  BookOpen,
  Tag,
  DollarSign,
  User,
} from 'lucide-react';
import Loading from './loading';

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();

  const courseRef = useMemoFirebase(() => {
    if (!firestore || !params.id) return null;
    return doc(firestore, "courses", params.id);
  }, [firestore, params.id]);

  const { data: course, isLoading: isCourseLoading } = useDoc<Course>(courseRef);

  const instructorRef = useMemoFirebase(() => {
    if (!firestore || !course?.instructorId) return null;
    return doc(firestore, 'instructors', course.instructorId);
  }, [firestore, course?.instructorId]);

  const { data: instructor, isLoading: isInstructorLoading } = useDoc<Instructor>(instructorRef);

  if (isCourseLoading || isInstructorLoading) {
    return <Loading />;
  }

  if (!course) {
    return <div className="text-center py-24">Course not found</div>;
  }
  
  const { title, longDescription, image: imageUrl, category, rating, duration, startDate, tags, syllabus, prising } = course;

  return (
    <div className="bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              <Badge variant="default">{category}</Badge>
              <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {title}
              </h1>
              <p className="text-lg text-muted-foreground">{longDescription}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold">{rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Starts: {new Date(startDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
                <h2 className="font-headline text-2xl font-semibold text-foreground flex items-center gap-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                    Syllabus
                </h2>
                {syllabus && syllabus.length > 0 ? (
                  <Accordion type="single" collapsible className="w-full mt-4">
                      {syllabus.map((item, index) => (
                          <AccordionItem value={`item-${index}`} key={index}>
                              <AccordionTrigger className="text-left hover:no-underline font-semibold">
                                  {item.title}
                              </AccordionTrigger>
                              <AccordionContent>
                                  {item.content}
                              </AccordionContent>
                          </AccordionItem>
                      ))}
                  </Accordion>
                ) : (
                  <p className="mt-4 text-muted-foreground">Syllabus is not yet available for this course.</p>
                )}
            </div>
            {tags && tags.length > 0 && (
              <div className="mt-12 flex items-center gap-2">
                  <Tag className="h-5 w-5 text-primary"/>
                  <h3 className="text-lg font-semibold">Tags:</h3>
                  <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                          <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                  </div>
              </div>
            )}

          </div>

          <div className="lg:col-span-1">
             <div className="sticky top-24 space-y-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg">
                    {imageUrl && <Image
                      src={imageUrl}
                      alt={title}
                      fill
                      className="object-cover"
                    />}
                </div>
                 <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
                    <h3 className="font-headline text-xl font-semibold">Instructor</h3>
                    {instructor && instructor.name ? (
                        <div className="mt-4 flex items-center gap-4">
                        {instructor.photoUrl && (
                            <Image
                            src={instructor.photoUrl}
                            alt={instructor.name}
                            width={64}
                            height={64}
                            className="rounded-full"
                            />
                        )}
                        <div>
                            <p className="font-semibold">{instructor.name}</p>
                            <p className="text-sm text-muted-foreground">{instructor.specialization}</p>
                        </div>
                        </div>
                    ) : (
                        <div className="mt-4 flex items-center gap-4 text-muted-foreground">
                          <User className="h-8 w-8" />
                          <p>Instructor details not available.</p>
                        </div>
                    )}
                </div>
                <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
                    <div className="flex items-center justify-between">
                        <h3 className="font-headline text-xl font-semibold flex items-center gap-2"><DollarSign className="h-5 w-5" /> Course Fee</h3>
                        <p className="text-2xl font-bold text-primary">${prising}</p>
                    </div>
                </div>
                <Button size="lg" className="w-full">
                    Enroll Now
                </Button>
                 <Button variant="outline" className="w-full">
                  <Share2 className="mr-2 h-4 w-4" /> Share Course
                </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
