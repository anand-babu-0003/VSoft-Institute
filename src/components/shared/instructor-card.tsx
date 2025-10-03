import Image from "next/image";
import type { Instructor } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface InstructorCardProps {
  instructor: Instructor;
}

export function InstructorCard({ instructor }: InstructorCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === instructor.imageId);

  return (
    <Card className="text-center flex flex-col items-center transition-shadow duration-300 hover:shadow-xl">
      <CardHeader className="p-6">
        {image && (
          <Image
            src={image.imageUrl}
            alt={instructor.name}
            data-ai-hint={image.imageHint}
            width={128}
            height={128}
            className="rounded-full mx-auto"
          />
        )}
        <CardTitle className="mt-4 font-headline text-xl font-semibold">
          {instructor.name}
        </CardTitle>
        <Badge variant="default" className="mx-auto mt-1 bg-accent text-accent-foreground">
            {instructor.specialization}
        </Badge>
      </CardHeader>
      <CardContent className="p-6 pt-0">
        <CardDescription>{instructor.bio}</CardDescription>
      </CardContent>
    </Card>
  );
}
