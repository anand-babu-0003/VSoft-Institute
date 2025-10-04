"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Calendar, 
  User, 
  Clock, 
  Eye,
  Heart,
  Share2,
  BookOpen,
  ArrowLeft,
  Tag,
  MessageCircle,
  ThumbsUp,
  Bookmark,
  Twitter,
  Facebook,
  Linkedin
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCollection } from '@/firebase/firestore/use-collection';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export default function BlogPostPage() {
  const params = useParams();
  const postId = params.id as string;
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const firestore = useFirestore();

  // Fetch blog post from Firestore
  const postQuery = firestore ? doc(firestore, 'blog_posts', postId) : null;
  const { data: post, isLoading } = useCollection(postQuery);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Web Development': 'bg-blue-100 text-blue-800',
      'Data Science': 'bg-green-100 text-green-800',
      'AI & ML': 'bg-purple-100 text-purple-800',
      'Design': 'bg-pink-100 text-pink-800',
      'Career': 'bg-orange-100 text-orange-800',
      'Technology': 'bg-cyan-100 text-cyan-800',
      'Tutorial': 'bg-indigo-100 text-indigo-800',
      'News': 'bg-red-100 text-red-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white">
        <div className="container mx-auto px-4 py-20">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
            <p className="text-royal-600 ml-4">Loading article...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <BookOpen className="h-24 w-24 text-royal-400 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-royal-900 mb-4">Article Not Found</h1>
            <p className="text-lg text-royal-600 mb-8">The article you're looking for doesn't exist or has been removed.</p>
            <Button asChild className="bg-royal-600 hover:bg-royal-700 text-white">
              <Link href="/blog">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white">
      {/* Article Header */}
      <section className="bg-gradient-to-r from-royal-900 to-royal-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Button asChild variant="ghost" className="text-royal-200 hover:text-white hover:bg-royal-700 mb-6">
                <Link href="/blog">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Blog
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <Badge className={getCategoryColor(post.category || 'General')}>
                {post.category || 'General'}
              </Badge>
              {post.isFeatured && (
                <Badge className="bg-royal-600 text-white">Featured</Badge>
              )}
            </div>

            <h1 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            <p className="text-xl text-royal-100 mb-8">
              {post.excerpt || post.content?.substring(0, 200) + '...' || 'Read the full article to learn more.'}
            </p>

            <div className="flex items-center gap-8 text-royal-200">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={post.author?.image} />
                  <AvatarFallback className="bg-royal-600 text-white">
                    {post.author?.name?.charAt(0) || 'A'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{post.author?.name || 'Author'}</div>
                  <div className="text-sm text-royal-300">{post.author?.title || 'Writer'}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime || '5'} min read</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span>{post.views || 0} views</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Image */}
      {post.image && (
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="aspect-video bg-royal-100 rounded-lg overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="prose prose-lg max-w-none text-royal-700">
                      {post.content ? (
                        <div dangerouslySetInnerHTML={{ __html: post.content }} />
                      ) : (
                        <div>
                          <p className="mb-6">
                            {post.excerpt || 'This article provides valuable insights and information on the topic.'}
                          </p>
                          <p className="mb-6">
                            The content covers important aspects and provides practical guidance for readers interested in this subject.
                          </p>
                          <p className="mb-6">
                            We'll continue to update this article with more detailed information and examples to help you better understand the concepts.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                      <div className="mt-8 pt-8 border-t border-royal-200">
                        <h4 className="text-lg font-semibold text-royal-900 mb-4">Tags</h4>
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag: string, index: number) => (
                            <Badge key={index} variant="outline" className="text-sm">
                              <Tag className="h-3 w-3 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="mt-8 pt-8 border-t border-royal-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setIsLiked(!isLiked)}
                            className={isLiked ? 'text-red-600 border-red-600' : ''}
                          >
                            <ThumbsUp className={`h-4 w-4 mr-2 ${isLiked ? 'fill-red-600' : ''}`} />
                            {isLiked ? 'Liked' : 'Like'}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setIsBookmarked(!isBookmarked)}
                            className={isBookmarked ? 'text-royal-600 border-royal-600' : ''}
                          >
                            <Bookmark className={`h-4 w-4 mr-2 ${isBookmarked ? 'fill-royal-600' : ''}`} />
                            {isBookmarked ? 'Saved' : 'Save'}
                          </Button>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Author Section */}
                <Card className="border-0 shadow-lg mt-8">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={post.author?.image} />
                        <AvatarFallback className="bg-royal-100 text-royal-700 text-xl">
                          {post.author?.name?.charAt(0) || 'A'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-royal-900 mb-2">
                          {post.author?.name || 'Article Author'}
                        </h3>
                        <p className="text-royal-600 mb-4">
                          {post.author?.title || 'Expert Writer'}
                        </p>
                        <p className="text-royal-700">
                          {post.author?.bio || 'Experienced writer with a passion for sharing knowledge and insights.'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <Card className="border-0 shadow-lg sticky top-8">
                  <CardHeader>
                    <CardTitle className="text-lg">Share This Article</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button variant="outline" className="w-full justify-start">
                      <Twitter className="h-4 w-4 mr-2" />
                      Twitter
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Facebook className="h-4 w-4 mr-2" />
                      Facebook
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Linkedin className="h-4 w-4 mr-2" />
                      LinkedIn
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Share2 className="h-4 w-4 mr-2" />
                      Copy Link
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg mt-6">
                  <CardHeader>
                    <CardTitle className="text-lg">Article Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-royal-600">Views</span>
                      <span className="font-semibold">{post.views || 0}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-royal-600">Read Time</span>
                      <span className="font-semibold">{post.readTime || '5'} min</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-royal-600">Published</span>
                      <span className="font-semibold">{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}