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
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Manage Blog Posts</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAdd}>Add Post</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[625px]">
            <DialogHeader>
              <DialogTitle>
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
      {isLoading ? (
        <p>Loading posts...</p>
      ) : (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Tags</TableHead>
                <TableHead>Published</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts?.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.title}</TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {post.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                    </div>
                  </TableCell>
                  <TableCell>{new Date(post.publishedAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(post)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(post.id)}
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
  );
}
