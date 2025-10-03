
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getFullCourseDetails } from '@/lib/data';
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
} from 'lucide-react';

export async function generateStaticParams() {
    const { courses } = await import('@/lib/data');
    return courses.map((course) => ({
        id: course.id,
    }));
}

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const courseDetails = getFullCourseDetails(params.id);

  if (!courseDetails) {
    notFound();
  }
  
  const { title, longDescription, imageUrl, imageHint, category, rating, duration, startDate, tags, syllabus, instructor, prising } = courseDetails;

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
                    <BookOpen className="h-6 w-6 text-accent" />
                    Syllabus
                </h2>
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
            </div>
            <div className="mt-12 flex items-center gap-2">
                <Tag className="h-5 w-5 text-accent"/>
                <h3 className="text-lg font-semibold">Tags:</h3>
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </div>
            </div>

          </div>

          <div className="lg:col-span-1">
             <div className="sticky top-24 space-y-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg">
                    <Image
                    src={imageUrl || ''}
                    alt={title}
                    data-ai-hint={imageHint}
                    fill
                    className="object-cover"
                    />
                </div>
                 <div className="rounded-lg border bg-card p-6 text-card-foreground">
                    <h3 className="font-headline text-xl font-semibold">Instructor</h3>
                    {instructor && instructor.name ? (
                        <div className="mt-4 flex items-center gap-4">
                        {instructor.imageUrl && (
                            <Image
                            src={instructor.imageUrl}
                            alt={instructor.name}
                            data-ai-hint={instructor.imageHint}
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
                        <p className="mt-4 text-muted-foreground">Instructor details not available.</p>
                    )}
                </div>
                <div className="rounded-lg border bg-card p-6 text-card-foreground">
                    <div className="flex items-center justify-between">
                        <h3 className="font-headline text-xl font-semibold">Course Fee</h3>
                        <p className="text-2xl font-bold text-primary">${prising}</p>
                    </div>
                </div>
                <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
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
