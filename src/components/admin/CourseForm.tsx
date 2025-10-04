
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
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
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Trash } from "lucide-react";
import { CourseImageUpload } from "@/components/ui/image-upload-variants";

const syllabusSchema = z.object({
  title: z.string().min(1, "Syllabus title is required"),
  content: z.string().min(1, "Syllabus content is required"),
});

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
  syllabus: z.array(syllabusSchema).optional(),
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

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "syllabus"
  });

  useEffect(() => {
    if (course) {
        form.reset({
            ...course,
            title: course.title || "",
            category: course.category || "",
            description: course.description || "",
            longDescription: course.longDescription || "",
            price: course.price || 0,
            duration: course.duration || "",
            rating: course.rating || 0,
            instructorId: course.instructorId || "instr-1",
            image: course.image || "",
            startDate: course.startDate ? new Date(course.startDate).toISOString().split('T')[0] : '',
            tags: course.tags?.join(', ') || '',
            syllabus: course.syllabus || [],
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
                <FormLabel>Course Image</FormLabel>
                <FormControl>
                    <CourseImageUpload
                        value={field.value}
                        onChange={field.onChange}
                        onRemove={() => field.onChange('')}
                    />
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
        
        <Card>
            <CardHeader>
                <CardTitle>Syllabus</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {fields.map((field, index) => (
                    <div key={field.id} className="grid grid-cols-[1fr_1fr_auto] gap-4 items-end p-4 border rounded-lg">
                        <FormField
                            control={form.control}
                            name={`syllabus.${index}.title`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Module Title</FormLabel>
                                    <FormControl><Input {...field} placeholder="Module Title" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name={`syllabus.${index}.content`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Module Content</FormLabel>
                                    <FormControl><Textarea {...field} placeholder="Module content..." /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <Button type="button" variant="destructive" size="icon" onClick={() => remove(index)}>
                            <Trash className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => append({ title: '', content: '' })}
                >
                    Add Syllabus Module
                </Button>
            </CardContent>
        </Card>

        <Button type="submit">
          {course ? "Update Course" : "Create Course"}
        </Button>
      </form>
    </Form>
  );
}
