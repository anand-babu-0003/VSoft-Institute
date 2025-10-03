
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
import { getInstructorById } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const formSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  category: z.string().min(2, "Category is required."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  longDescription: z.string().min(20, "Long description must be at least 20 characters."),
  prising: z.coerce.number().min(0, "Price must be a positive number."),
  duration: z.string().min(2, "Duration is required."),
  rating: z.coerce.number().min(0).max(5),
  startDate: z.string().min(1, "Start date is required"),
  instructorId: z.string(),
  imageId: z.string(),
  tags: z.string().transform(val => val.split(',').map(s => s.trim())),
});

type CourseFormValues = z.infer<typeof formSchema>;

interface CourseFormProps {
  course: Course | null;
  onSubmit: (values: CourseFormValues) => void;
}

export function CourseForm({ course, onSubmit }: CourseFormProps) {
  const defaultValues = course ? {
      ...course,
      tags: course.tags.join(', '),
      rating: course.rating || 0,
      instructorId: course.instructorId || '',
      imageId: course.imageId || '',
      startDate: course.startDate ? new Date(course.startDate).toISOString().split('T')[0] : '',
      prising: course.prising || 0,
  } : {
      title: "",
      category: "",
      description: "",
      longDescription: "",
      prising: 0,
      duration: "",
      rating: 0,
      startDate: "",
      instructorId: "instr-1", // Default instructor
      imageId: "course-full-stack", // Default image
      tags: "",
  };

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const handleSubmit = (values: CourseFormValues) => {
    // Re-join data that is not directly on the form
    const instructor = getInstructorById(values.instructorId);
    const image = PlaceHolderImages.find(img => img.id === values.imageId);

    const finalValues = {
        ...values,
        id: course?.id || `course-${Date.now()}`, // Generate new ID if not present
        image: image?.imageUrl || '',
        syllabus: course?.syllabus || [], // Preserve existing syllabus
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
                name="prising"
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
          {course ? "Update Course" : "Create Course"}
        </Button>
      </form>
    </Form>
  );
}
