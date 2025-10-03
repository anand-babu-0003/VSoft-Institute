import Image from "next/image";
import Link from "next/link";
import { getInstructorById } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "lucide-react";

interface BlogPostCardProps {
  post: {
    id: string;
    title: string;
    excerpt: string;
    imageId: string;
    authorId: string;
    tags: string[];
    publishedAt: string;
  };
}

export function BlogPostCard({ post }: BlogPostCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === post.imageId);
  const author = getInstructorById(post.authorId);
  const authorImage = author
    ? PlaceHolderImages.find((img) => img.id === author.imageId)
    : null;

  return (
    <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <CardHeader className="p-0">
        <Link href={`/blog/${post.id}`} className="block">
          {image && (
            <div className="relative aspect-video w-full">
              <Image
                src={image.imageUrl}
                alt={post.title}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover"
              />
            </div>
          )}
        </Link>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <Link href={`/blog/${post.id}`} className="mt-4 block">
          <h3 className="font-headline text-xl font-semibold text-foreground hover:text-primary">
            {post.title}
          </h3>
        </Link>
        <p className="mt-2 flex-grow text-sm text-muted-foreground">
          {post.excerpt}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-6 pt-0">
        <div className="flex items-center gap-3">
          {author && (
            <Avatar>
              {authorImage && <AvatarImage src={authorImage.imageUrl} alt={author.name} />}
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
          )}
          <div>
            <p className="text-sm font-semibold">{author?.name}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <Link href={`/blog/${post.id}`} className="text-sm font-semibold text-primary hover:underline">
          Read More
        </Link>
      </CardFooter>
    </Card>
  );
}
