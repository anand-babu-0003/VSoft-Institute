import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getFullBlogDetails } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Calendar, User } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export async function generateStaticParams() {
    const { blogPosts } = await import('@/lib/data');
    return blogPosts.map((post) => ({
        id: post.id,
    }));
}

export default function BlogDetailPage({ params }: { params: { id: string } }) {
  const post = getFullBlogDetails(params.id);

  if (!post) {
    notFound();
  }

  const authorImage = post.author
    ? PlaceHolderImages.find((img) => img.id === post.author?.imageId)
    : null;

  return (
    <article className="py-12 sm:py-16">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="text-center">
            <div className="flex justify-center flex-wrap gap-2">
                {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
            </div>
            <h1 className="mt-6 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                {post.title}
            </h1>
            <div className="mt-6 flex items-center justify-center gap-x-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                        {authorImage && <AvatarImage src={authorImage.imageUrl} alt={post.author?.name} />}
                        <AvatarFallback>
                            {post.author ? post.author.name.charAt(0) : <User className="h-4 w-4" />}
                        </AvatarFallback>
                    </Avatar>
                    <span>{post.author?.name || 'VSoft Team'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <time dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </time>
                </div>
            </div>
        </header>

        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-lg">
            <Image
            src={post.imageUrl || ''}
            alt={post.title}
            data-ai-hint={post.imageHint}
            fill
            className="object-cover"
            priority
            />
        </div>

        <div className="prose prose-lg dark:prose-invert mx-auto mt-8 max-w-none">
          <p>{post.content}</p>
        </div>
      </div>
    </article>
  );
}
