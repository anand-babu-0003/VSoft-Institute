"use client";
import { useState } from "react";
import { collection, doc } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { useCollection } from "@/firebase/firestore/use-collection";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { BlogPost } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
  updateDocumentNonBlocking,
} from "@/firebase/non-blocking-updates";
import { BlogPostForm } from "@/components/admin/BlogPostForm";
import { useToast } from "@/hooks/use-toast";
import { useMemoFirebase } from "@/firebase/provider";
import { FileText, BookOpen, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function BlogPostsPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "blog_posts");
  }, [firestore]);
  const { data: posts, isLoading } = useCollection<BlogPost>(postsQuery);

  const handleAdd = () => {
    setEditingPost(null);
    setDialogOpen(true);
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this blog post?") && firestore) {
        const postRef = doc(firestore, "blog_posts", id);
        deleteDocumentNonBlocking(postRef);
        toast({ title: "Blog post deleted successfully" });
    }
  };

  const onFormSubmit = (values: any) => {
    const postData = { ...values, publishedAt: new Date(values.publishedAt).toISOString() };

    if (editingPost && firestore) {
      const postRef = doc(firestore, "blog_posts", editingPost.id);
      updateDocumentNonBlocking(postRef, postData);
      toast({ title: "Blog post updated successfully" });
    } else {
      if(postsQuery) {
        addDocumentNonBlocking(postsQuery, postData);
        toast({ title: "Blog post added successfully" });
      }
    }
    setDialogOpen(false);
    setEditingPost(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">Blog Management</h1>
              <p className="text-royal-600 text-lg mt-2">Create and manage your institute's blog content and articles.</p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  onClick={handleAdd}
                  className="bg-royal-600 hover:bg-royal-700 text-white px-6 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  + Add New Post
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                <DialogHeader className="pb-6">
                  <DialogTitle className="text-2xl font-bold text-royal-900">
                    {editingPost ? "Edit Blog Post" : "Add New Blog Post"}
                  </DialogTitle>
                </DialogHeader>
                <BlogPostForm
                  post={editingPost}
                  onSubmit={onFormSubmit}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Total Posts</p>
                <p className="text-3xl font-bold text-royal-900">{posts?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">This Month</p>
                <p className="text-3xl font-bold text-royal-900">
                  {posts?.filter(post => {
                    const postDate = new Date(post.publishedAt);
                    const now = new Date();
                    return postDate.getMonth() === now.getMonth() && postDate.getFullYear() === now.getFullYear();
                  }).length || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Total Tags</p>
                <p className="text-3xl font-bold text-royal-900">
                  {new Set(posts?.flatMap(post => post.tags)).size || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Avg. Length</p>
                <p className="text-3xl font-bold text-royal-900">850w</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Blog Posts Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-royal-100 overflow-hidden">
          <div className="p-6 border-b border-royal-100">
            <h2 className="text-2xl font-bold text-royal-900">All Blog Posts</h2>
            <p className="text-royal-600 mt-1">Manage your blog content and articles</p>
          </div>
          
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
              <p className="text-royal-600 mt-4">Loading posts...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-royal-50">
                    <TableHead className="text-royal-900 font-semibold">Title</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Excerpt</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Tags</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Published</TableHead>
                    <TableHead className="text-royal-900 font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {posts?.map((post, index) => (
                    <TableRow key={post.id} className={index % 2 === 0 ? "bg-white" : "bg-royal-25"}>
                      <TableCell className="font-medium text-royal-900">
                        <p className="font-semibold text-lg line-clamp-1">{post.title}</p>
                      </TableCell>
                      <TableCell className="text-royal-600 max-w-xs">
                        <p className="line-clamp-2 text-sm">{post.excerpt}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1 flex-wrap max-w-xs">
                          {post.tags.slice(0, 3).map(tag => (
                            <Badge key={tag} className="bg-royal-100 text-royal-700 text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {post.tags.length > 3 && (
                            <Badge className="bg-royal-200 text-royal-800 text-xs">
                              +{post.tags.length - 3}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-royal-700">
                        <div>
                          <p className="font-medium">{new Date(post.publishedAt).toLocaleDateString()}</p>
                          <p className="text-xs text-royal-500">
                            {new Date(post.publishedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(post)}
                            className="border-royal-200 text-royal-700 hover:bg-royal-50 hover:border-royal-300"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDelete(post.id)}
                            className="bg-red-600 hover:bg-red-700 text-white"
                          >
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
