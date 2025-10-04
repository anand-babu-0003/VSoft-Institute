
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
import type { Banner } from "@/lib/types";
import { ImageUpload } from "@/components/ui/image-upload";

const formSchema = z.object({
  headline: z.string().min(5, "Headline must be at least 5 characters."),
  subheading: z.string().min(10, "Subheading must be at least 10 characters."),
  imageUrl: z.string().url("Please enter a valid URL."),
  link: z.string().min(1, "Link is required (e.g., /courses)."),
});

type BannerFormValues = z.infer<typeof formSchema>;

interface BannerFormProps {
  banner: Banner | null;
  onSubmit: (values: BannerFormValues) => void;
}

export function BannerForm({ banner, onSubmit }: BannerFormProps) {
  const defaultValues = banner ? {
      headline: banner.headline || "",
      subheading: banner.subheading || "",
      imageUrl: banner.imageUrl || "",
      link: banner.link || "/courses",
  } : {
      headline: "",
      subheading: "",
      imageUrl: "",
      link: "/courses",
  };

  const form = useForm<BannerFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const handleSubmit = (values: BannerFormValues) => {
    onSubmit(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="headline"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Headline</FormLabel>
              <FormControl>
                <Input placeholder="Banner headline text" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="subheading"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Subheading</FormLabel>
              <FormControl>
                <Textarea placeholder="Short text below the headline" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="imageUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Banner Image</FormLabel>
              <FormControl>
                <ImageUpload
                  value={field.value}
                  onChange={field.onChange}
                  onRemove={() => field.onChange('')}
                  maxSize={10}
                  folder="banner-images"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="link"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Link</FormLabel>
              <FormControl>
                <Input placeholder="/courses" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">
          {banner ? "Update Banner" : "Create Banner"}
        </Button>
      </form>
    </Form>
  );
}
