"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Mail, 
  Phone, 
  User, 
  MessageSquare, 
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useEnquiryActions } from '@/hooks/use-enquiries';
import { EnquiryFormData, EnquiryCategory } from '@/lib/types/enquiry';

const enquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().optional(),
  category: z.enum(['General', 'Support', 'Sales', 'Technical', 'Billing', 'Course', 'Admission']),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  source: z.enum(['website', 'phone', 'email', 'social', 'referral']).default('website'),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  onSuccess?: (enquiryId: string) => void;
  className?: string;
  showSource?: boolean;
}

const categories: { value: EnquiryCategory; label: string; description: string }[] = [
  { value: 'General', label: 'General Inquiry', description: 'General questions or information' },
  { value: 'Support', label: 'Technical Support', description: 'Help with technical issues' },
  { value: 'Sales', label: 'Sales & Pricing', description: 'Questions about courses and pricing' },
  { value: 'Technical', label: 'Technical Issues', description: 'Website or platform problems' },
  { value: 'Billing', label: 'Billing & Payments', description: 'Payment and billing questions' },
  { value: 'Course', label: 'Course Information', description: 'Specific course details' },
  { value: 'Admission', label: 'Admission Process', description: 'Application and enrollment' },
];

export function EnquiryForm({ onSuccess, className, showSource = false }: EnquiryFormProps) {
  const { createEnquiry, loading } = useEnquiryActions();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      category: 'General',
      source: 'website',
    },
  });

  const selectedCategory = watch('category');

  const onSubmit = async (data: EnquiryFormValues) => {
    try {
      const enquiryId = await createEnquiry(data);
      if (enquiryId) {
        setIsSubmitted(true);
        reset();
        onSuccess?.(enquiryId);
        
        // Reset success state after 3 seconds
        setTimeout(() => {
          setIsSubmitted(false);
        }, 3000);
      }
    } catch (error) {
      console.error('Error submitting enquiry:', error);
    }
  };

  if (isSubmitted) {
    return (
      <Card className={className}>
        <CardContent className="p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-royal-900 mb-2">Thank You!</h3>
          <p className="text-royal-600 mb-4">
            Your enquiry has been submitted successfully. We'll get back to you within 24 hours.
          </p>
          <Button 
            onClick={() => setIsSubmitted(false)}
            variant="outline"
            className="border-royal-200 text-royal-700 hover:bg-royal-50"
          >
            Submit Another Enquiry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
          <MessageSquare className="h-6 w-6" />
          Contact Us
        </CardTitle>
        <CardDescription className="text-royal-600">
          Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name and Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-royal-900 font-medium">
                Full Name *
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-royal-400" />
                <Input
                  id="name"
                  {...register('name')}
                  className="pl-10 border-royal-200 focus:border-royal-500 focus:ring-royal-500"
                  placeholder="Enter your full name"
                />
              </div>
              {errors.name && (
                <p className="text-red-600 text-sm flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-royal-900 font-medium">
                Email Address *
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-royal-400" />
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  className="pl-10 border-royal-200 focus:border-royal-500 focus:ring-royal-500"
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && (
                <p className="text-red-600 text-sm flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          {/* Phone and Subject Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-royal-900 font-medium">
                Phone Number
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-royal-400" />
                <Input
                  id="phone"
                  type="tel"
                  {...register('phone')}
                  className="pl-10 border-royal-200 focus:border-royal-500 focus:ring-royal-500"
                  placeholder="Enter your phone number"
                />
              </div>
              {errors.phone && (
                <p className="text-red-600 text-sm flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject" className="text-royal-900 font-medium">
                Subject
              </Label>
              <Input
                id="subject"
                {...register('subject')}
                className="border-royal-200 focus:border-royal-500 focus:ring-royal-500"
                placeholder="Brief subject of your enquiry"
              />
              {errors.subject && (
                <p className="text-red-600 text-sm flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.subject.message}
                </p>
              )}
            </div>
          </div>

          {/* Category Selection */}
          <div className="space-y-2">
            <Label htmlFor="category" className="text-royal-900 font-medium">
              Category *
            </Label>
            <Select
              value={selectedCategory}
              onValueChange={(value) => setValue('category', value as EnquiryCategory)}
            >
              <SelectTrigger className="border-royal-200 focus:border-royal-500 focus:ring-royal-500">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    <div>
                      <div className="font-medium">{category.label}</div>
                      <div className="text-sm text-royal-600">{category.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-red-600 text-sm flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.category.message}
              </p>
            )}
          </div>

          {/* Source Selection (if enabled) */}
          {showSource && (
            <div className="space-y-2">
              <Label htmlFor="source" className="text-royal-900 font-medium">
                How did you hear about us?
              </Label>
              <Select
                onValueChange={(value) => setValue('source', value as any)}
                defaultValue="website"
              >
                <SelectTrigger className="border-royal-200 focus:border-royal-500 focus:ring-royal-500">
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="social">Social Media</SelectItem>
                  <SelectItem value="referral">Referral</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="phone">Phone</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-royal-900 font-medium">
              Message *
            </Label>
            <Textarea
              id="message"
              {...register('message')}
              className="border-royal-200 focus:border-royal-500 focus:ring-royal-500 min-h-[120px]"
              placeholder="Please provide details about your enquiry..."
            />
            {errors.message && (
              <p className="text-red-600 text-sm flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.message.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting || loading}
            className="w-full bg-royal-600 hover:bg-royal-700 text-white py-3 text-lg font-semibold"
          >
            {isSubmitting || loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Submitting...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                Send Message
              </div>
            )}
          </Button>

          <p className="text-sm text-royal-500 text-center">
            We typically respond within 24 hours during business days.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
