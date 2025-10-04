"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, User } from "lucide-react";
import type { BlogPost, Instructor } from "@/lib/types";
import { useFirestore } from "@/firebase";
import { useMemoFirebase } from "@/firebase/provider";
import { doc } from "firebase/firestore";
import { useDoc } from "@/firebase/firestore/use-doc";

interface BlogPostCardProps {
  post: BlogPost;
}

export function BlogPostCard({ post }: BlogPostCardProps) {
  const firestore = useFirestore();

  const authorRef = useMemoFirebase(() => {
    if (!firestore || !post.authorId) return null;
    return doc(firestore, 'instructors', post.authorId);
  }, [firestore, post.authorId]);
  const { data: author } = useDoc<Instructor>(authorRef);

  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 border-0 shadow-lg bg-white">
      <CardHeader className="p-0 relative">
        <Link href={`/blog/${post.id}`} className="block">
          {post.image && (
            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-900/20 via-transparent to-transparent" />
            </div>
          )}
        </Link>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <Badge key={tag} className="bg-royal-100 text-royal-700 hover:bg-royal-200 text-xs font-medium">
              {tag}
            </Badge>
          ))}
        </div>
        <Link href={`/blog/${post.id}`} className="block">
          <h3 className="font-headline text-xl font-bold text-royal-900 hover:text-royal-700 transition-colors duration-200 line-clamp-2">
            {post.title}
          </h3>
        </Link>
        <p className="mt-3 flex-grow text-royal-600 leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-6 pt-0 border-t border-royal-100">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-royal-200">
            {author?.photoUrl && <AvatarImage src={author.photoUrl} alt={author.name} />}
            <AvatarFallback className="bg-royal-100 text-royal-700 font-semibold">
              {author ? author.name.charAt(0) : <User className="h-5 w-5" />}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-royal-900">{author?.name || 'VSoft Team'}</p>
            <div className="flex items-center gap-1 text-xs text-royal-500">
              <Calendar className="h-3 w-3" />
              <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <Link 
          href={`/blog/${post.id}`} 
          className="text-sm font-semibold text-royal-600 hover:text-royal-700 hover:underline transition-colors duration-200"
        >
          Read More →
        </Link>
      </CardFooter>
    </Card>
  );
}
