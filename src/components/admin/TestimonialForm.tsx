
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
import type { Testimonial } from "@/lib/types";
import { useEffect } from "react";
import { TestimonialImageUpload } from "@/components/ui/image-upload-variants";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  role: z.string().min(2, "Role is required."),
  text: z.string().min(10, "Testimonial text must be at least 10 characters."),
  photoUrl: z.string().url("Please enter a valid URL."),
  rating: z.coerce.number().min(1).max(5, "Rating must be between 1 and 5."),
});

type TestimonialFormValues = z.infer<typeof formSchema>;

interface TestimonialFormProps {
  testimonial: Testimonial | null;
  onSubmit: (values: TestimonialFormValues) => void;
}

export function TestimonialForm({ testimonial, onSubmit }: TestimonialFormProps) {
  const form = useForm<TestimonialFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      role: "",
      text: "",
      photoUrl: "",
      rating: 5,
    },
  });

  useEffect(() => {
    if (testimonial) {
      form.reset({
        name: testimonial.name || "",
        role: testimonial.role || "",
        text: testimonial.text || "",
        photoUrl: testimonial.photoUrl || "",
        rating: testimonial.rating || 5,
      });
    }
  }, [testimonial, form]);

  const handleSubmit = (values: TestimonialFormValues) => {
    onSubmit(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                    <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Role</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Student" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <FormField
          control={form.control}
          name="text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Testimonial Text</FormLabel>
              <FormControl>
                <Textarea placeholder="The course was amazing..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="photoUrl"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Profile Photo</FormLabel>
                <FormControl>
                    <TestimonialImageUpload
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
            name="rating"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Rating</FormLabel>
                <FormControl>
                    <Input type="number" min="1" max="5" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <Button type="submit">
          {testimonial ? "Update Testimonial" : "Create Testimonial"}
        </Button>
      </form>
    </Form>
  );
}
