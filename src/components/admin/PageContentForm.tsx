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
import type { PageContent } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";

const sectionSchema = z.object({
  key: z.string(),
  title: z.string().min(1, "Section title is required."),
  description: z.string().min(1, "Section description is required."),
});

const formSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  content: z.string(),
  sections: z.array(sectionSchema).optional(),
});

type PageContentFormValues = z.infer<typeof formSchema>;

interface PageContentFormProps {
  page: PageContent | null;
  onSubmit: (values: any) => void;
}

export function PageContentForm({ page, onSubmit }: PageContentFormProps) {
  const defaultValues = page ? {
      title: page.title,
      content: page.content,
      sections: page.sections ? Object.entries(page.sections).map(([key, value]) => ({ key, ...value })) : [],
  } : {
      title: "",
      content: "",
      sections: [],
  };

  const form = useForm<PageContentFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const { fields } = useFieldArray({
    control: form.control,
    name: "sections",
  });

  const handleSubmit = (values: PageContentFormValues) => {
    const sectionsObject = values.sections?.reduce((acc, sec) => {
        acc[sec.key] = { title: sec.title, description: sec.description };
        return acc;
    }, {} as { [key: string]: { title: string; description: string; }});

    const finalValues = {
        ...values,
        sections: sectionsObject,
    };
    onSubmit(finalValues);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Main Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Page Title / Headline</FormLabel>
                    <FormControl>
                        <Input {...field} />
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
                    <FormLabel>Main Content / Description</FormLabel>
                    <FormControl>
                        <Textarea className="min-h-[150px]" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </CardContent>
        </Card>
        
        {fields.length > 0 && (
            <Card>
                <CardHeader>
                    <CardTitle>Page Sections</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {fields.map((field, index) => (
                        <div key={field.id} className="space-y-4 rounded-md border p-4">
                             <h4 className="font-medium capitalize">{field.key.replace(/([A-Z])/g, ' $1')}</h4>
                             <FormField
                                control={form.control}
                                name={`sections.${index}.title`}
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Section Title</FormLabel>
                                    <FormControl>
                                    <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name={`sections.${index}.description`}
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Section Description</FormLabel>
                                    <FormControl>
                                    <Textarea {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </div>
                    ))}
                </CardContent>
            </Card>
        )}

        <Button type="submit" disabled={form.formState.isSubmitting}>
          {page ? "Update Content" : "Create Content"}
        </Button>
      </form>
    </Form>
  );
}
