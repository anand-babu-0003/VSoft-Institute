"use client";

import Image from 'next/image';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useMemoFirebase } from '@/firebase/provider';
import type { BlogPost, Instructor } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Calendar, User } from 'lucide-react';
import Loading from './loading';

export default function BlogDetailPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();

  const postRef = useMemoFirebase(() => {
    if (!firestore || !params.id) return null;
    return doc(firestore, "blog_posts", params.id);
  }, [firestore, params.id]);
  const { data: post, isLoading: isPostLoading } = useDoc<BlogPost>(postRef);

  const authorRef = useMemoFirebase(() => {
    if (!firestore || !post?.authorId) return null;
    return doc(firestore, 'instructors', post.authorId);
  }, [firestore, post?.authorId]);
  const { data: author, isLoading: isAuthorLoading } = useDoc<Instructor>(authorRef);

  if (isPostLoading || isAuthorLoading) {
    return <Loading />;
  }

  if (!post) {
    return <div className="py-24 text-center">Post not found</div>;
  }

  const { title, tags, publishedAt, content, image: imageUrl } = post;

  return (
    <article className="py-12 sm:py-16">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="text-center">
            <div className="flex justify-center flex-wrap gap-2">
                {tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
            </div>
            <h1 className="mt-6 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                {title}
            </h1>
            <div className="mt-6 flex items-center justify-center gap-x-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                        {author?.photoUrl && <AvatarImage src={author.photoUrl} alt={author?.name} />}
                        <AvatarFallback>
                            {author ? author.name.charAt(0) : <User className="h-4 w-4" />}
                        </AvatarFallback>
                    </Avatar>
                    <span>{author?.name || 'VSoft Team'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <time dateTime={publishedAt}>
                        {new Date(publishedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </time>
                </div>
            </div>
        </header>

        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-lg">
            {imageUrl && <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover"
              priority
            />}
        </div>

        <div className="prose prose-lg dark:prose-invert mx-auto mt-8 max-w-none prose-p:text-muted-foreground prose-headings:text-foreground">
          <p>{content}</p>
        </div>
      </div>
    </article>
  );
}
