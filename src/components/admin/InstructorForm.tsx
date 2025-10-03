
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
import type { Instructor } from "@/lib/types";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  specialization: z.string().min(2, "Specialization is required."),
  bio: z.string().min(10, "Bio must be at least 10 characters."),
  photoUrl: z.string().url("Please enter a valid URL."),
});

type InstructorFormValues = z.infer<typeof formSchema>;

interface InstructorFormProps {
  instructor: Instructor | null;
  onSubmit: (values: InstructorFormValues) => void;
}

export function InstructorForm({ instructor, onSubmit }: InstructorFormProps) {
  const form = useForm<InstructorFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      specialization: "",
      bio: "",
      photoUrl: "",
    },
  });

  useEffect(() => {
    if (instructor) {
      form.reset({
        name: instructor.name || "",
        specialization: instructor.specialization || "",
        bio: instructor.bio || "",
        photoUrl: instructor.photoUrl || "",
      });
    }
  }, [instructor, form]);

  const handleSubmit = (values: InstructorFormValues) => {
    onSubmit(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Instructor Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="specialization"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Specialization</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Full Stack" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Biography</FormLabel>
              <FormControl>
                <Textarea placeholder="Short instructor biography" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="photoUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Photo URL</FormLabel>
              <FormControl>
                <Input placeholder="https://example.com/photo.jpg" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">
          {instructor ? "Update Instructor" : "Create Instructor"}
        </Button>
      </form>
    </Form>
  );
}
