"use client";

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  User, 
  Eye,
  ArrowRight,
  Tag,
  TrendingUp,
  Clock,
  BookOpen,
  Heart,
  MessageCircle
} from 'lucide-react';
import Link from 'next/link';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query, orderBy } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export default function BlogPage() {
  const firestore = useFirestore();

  // Fetch blog posts from Firestore
  const blogPostsQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'blog_posts'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: blogPosts, isLoading } = useCollection(blogPostsQuery);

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
            <p className="text-royal-600 ml-4">Loading blog posts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-royal-900 to-royal-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Our Blog
            </h1>
            <p className="text-xl text-royal-100 mb-8">
              Stay updated with the latest insights, tutorials, and industry trends
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-royal-200 mb-2">{blogPosts?.length || 0}</div>
                <div className="text-royal-300">Articles Published</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-royal-200 mb-2">
                  {blogPosts?.reduce((sum, post) => sum + (post.views || 0), 0) || 0}
                </div>
                <div className="text-royal-300">Total Views</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-royal-200 mb-2">
                  {blogPosts?.length > 0 
                    ? Math.round(blogPosts.reduce((sum, post) => sum + (post.views || 0), 0) / blogPosts.length)
                    : 0
                  }
                </div>
                <div className="text-royal-300">Avg. Views</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-royal-200 mb-2">Weekly</div>
                <div className="text-royal-300">New Content</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {blogPosts && blogPosts.length > 0 ? (
            <>
              {/* Featured Posts */}
              <div className="mb-16">
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-royal-900 mb-4">
                    Latest Articles
                  </h2>
                  <p className="text-lg text-royal-600 max-w-2xl mx-auto">
                    Discover our most recent insights and tutorials
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {blogPosts.slice(0, 6).map((post) => (
                    <Card key={post.id} className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
                      <div className="aspect-video bg-royal-100 relative overflow-hidden">
                        {post.image ? (
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <BookOpen className="h-16 w-16 text-royal-400" />
                          </div>
                        )}
                        <div className="absolute top-4 left-4">
                          <Badge className={getCategoryColor(post.category || 'General')}>
                            {post.category || 'General'}
                          </Badge>
                        </div>
                        {post.isFeatured && (
                          <div className="absolute top-4 right-4">
                            <Badge className="bg-royal-600 text-white">Featured</Badge>
                          </div>
                        )}
                      </div>

                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-royal-900 mb-2 line-clamp-2 group-hover:text-royal-700 transition-colors">
                          {post.title}
                        </h3>
                        
                        <p className="text-royal-600 text-sm mb-4 line-clamp-3">
                          {post.excerpt || post.content?.substring(0, 150) + '...' || 'Read more about this topic...'}
                        </p>

                        <div className="flex items-center gap-4 text-sm text-royal-500 mb-4">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            <span>{post.author?.name || 'Author'}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{post.views || 0}</span>
                          </div>
                        </div>

                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.slice(0, 3).map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}

                        <Button asChild className="w-full bg-royal-600 hover:bg-royal-700 text-white">
                          <Link href={`/blog/${post.id}`}>
                            Read More
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* All Posts */}
              {blogPosts.length > 6 && (
                <div>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-4xl font-bold text-royal-900 mb-4">
                      All Articles
                    </h2>
                    <p className="text-lg text-royal-600 max-w-2xl mx-auto">
                      Browse our complete collection of articles and tutorials
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.slice(6).map((post) => (
                      <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
                        <div className="aspect-video bg-royal-100 relative overflow-hidden">
                          {post.image ? (
                            <img 
                              src={post.image} 
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <BookOpen className="h-12 w-12 text-royal-400" />
                            </div>
                          )}
                          <div className="absolute top-4 left-4">
                            <Badge className={getCategoryColor(post.category || 'General')}>
                              {post.category || 'General'}
                            </Badge>
                          </div>
                        </div>

                        <CardContent className="p-6">
                          <h3 className="text-lg font-bold text-royal-900 mb-2 line-clamp-2 group-hover:text-royal-700 transition-colors">
                            {post.title}
                          </h3>
                          
                          <p className="text-royal-600 text-sm mb-4 line-clamp-2">
                            {post.excerpt || post.content?.substring(0, 100) + '...' || 'Read more...'}
                          </p>

                          <div className="flex items-center gap-4 text-sm text-royal-500 mb-4">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{post.author?.name || 'Author'}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              <span>{post.views || 0}</span>
                            </div>
                          </div>

                          <Button asChild className="w-full bg-royal-600 hover:bg-royal-700 text-white">
                            <Link href={`/blog/${post.id}`}>
                              Read More
                            </Link>
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <BookOpen className="h-24 w-24 text-royal-400 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-royal-900 mb-4">No Articles Available</h2>
              <p className="text-lg text-royal-600 mb-8 max-w-2xl mx-auto">
                We're working on creating amazing content for you. Check back soon!
              </p>
              <Button asChild className="bg-royal-600 hover:bg-royal-700 text-white">
                <Link href="/">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}