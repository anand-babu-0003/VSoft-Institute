
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { BlogPost } from "@/lib/types";
import { useEffect } from "react";
import { BlogImageUpload } from "@/components/ui/image-upload-variants";

const formSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters."),
  content: z.string().min(20, "Content must be at least 20 characters."),
  image: z.string().url("Please enter a valid image URL."),
  authorId: z.string().min(1, "Author is required."),
  tags: z.string().transform(val => val.split(',').map(s => s.trim())),
  publishedAt: z.string().min(1, "Published date is required"),
});

type BlogPostFormValues = z.infer<typeof formSchema>;

interface BlogPostFormProps {
  post: BlogPost | null;
  onSubmit: (values: BlogPostFormValues) => void;
}

export function BlogPostForm({ post, onSubmit }: BlogPostFormProps) {
  const form = useForm<BlogPostFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      excerpt: "",
      content: "",
      image: "",
      authorId: "instr-1",
      tags: "",
      publishedAt: new Date().toISOString().split('T')[0],
    },
  });

  useEffect(() => {
    if (post) {
      form.reset({
        ...post,
        title: post.title || "",
        excerpt: post.excerpt || "",
        content: post.content || "",
        image: post.image || "",
        authorId: post.authorId || "instr-1",
        tags: post.tags?.join(', ') || '',
        publishedAt: post.publishedAt ? new Date(post.publishedAt).toISOString().split('T')[0] : '',
      });
    }
  }, [post, form]);


  const handleSubmit = (values: BlogPostFormValues) => {
    onSubmit(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Blog Post Title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="excerpt"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Excerpt</FormLabel>
              <FormControl>
                <Textarea placeholder="A short summary of the post" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Content</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="The full content of the blog post"
                  className="min-h-[150px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Blog Post Image</FormLabel>
              <FormControl>
                <BlogImageUpload
                  value={field.value}
                  onChange={field.onChange}
                  onRemove={() => field.onChange('')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="authorId"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Author ID</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., instr-1" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
            control={form.control}
            name="publishedAt"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Published Date</FormLabel>
                <FormControl>
                    <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Tags</FormLabel>
                <FormControl>
                    <Input placeholder="Comma-separated, e.g., React, Node" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        <Button type="submit">
          {post ? "Update Post" : "Create Post"}
        </Button>
      </form>
    </Form>
  );
}
