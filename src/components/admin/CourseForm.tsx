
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
import type { Course } from "@/lib/types";
import { useEffect } from "react";

const formSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  category: z.string().min(2, "Category is required."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  longDescription: z.string().min(20, "Long description must be at least 20 characters."),
  price: z.coerce.number().min(0, "Price must be a positive number."),
  duration: z.string().min(2, "Duration is required."),
  rating: z.coerce.number().min(0).max(5),
  startDate: z.string().min(1, "Start date is required"),
  instructorId: z.string(),
  image: z.string().url("Please provide a valid image URL"),
  tags: z.string().transform(val => val.split(',').map(s => s.trim()).filter(s => s.length > 0)),
});

type CourseFormValues = z.infer<typeof formSchema>;

interface CourseFormProps {
  course: Course | null;
  onSubmit: (values: CourseFormValues) => void;
}

export function CourseForm({ course, onSubmit }: CourseFormProps) {
  const defaultValues = {
      title: "",
      category: "",
      description: "",
      longDescription: "",
      price: 0,
      duration: "",
      rating: 0,
      startDate: new Date().toISOString().split('T')[0],
      instructorId: "instr-1", 
      image: "",
      tags: "",
      syllabus: [],
  };

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        ...defaultValues,
        tags: Array.isArray(defaultValues.tags) ? defaultValues.tags.join(', ') : '',
    }
  });

  useEffect(() => {
    if (course) {
        form.reset({
            ...course,
            startDate: course.startDate ? new Date(course.startDate).toISOString().split('T')[0] : '',
            tags: course.tags.join(', '),
        });
    } else {
        form.reset({
            ...defaultValues,
            tags: '',
            startDate: new Date().toISOString().split('T')[0]
        });
    }
  }, [course, form]);

  const handleSubmit = (values: CourseFormValues) => {
    const finalValues = {
        ...values,
        syllabus: course?.syllabus || [],
    };
    onSubmit(finalValues as any);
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
                <Input placeholder="Course Title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Full Stack" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Short Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Short course description" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="longDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Long Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Detailed course description"
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                        <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Duration</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., 12 Weeks" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
         <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="rating"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Rating</FormLabel>
                <FormControl>
                    <Input type="number" step="0.1" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="startDate"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Start Date</FormLabel>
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
            name="image"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Image URL</FormLabel>
                <FormControl>
                    <Input placeholder="https://example.com/image.png" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Tags (comma-separated)</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., React, Node, TypeScript" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        <Button type="submit">
          {course ? "Update Course" : "Create Course"}
        </Button>
      </form>
    </Form>
  );
}
