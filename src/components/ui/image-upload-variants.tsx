"use client";

import { ImageUpload } from './image-upload';
import { Card, CardContent } from './card';
import { Badge } from './badge';
import { Button } from './button';
import { X, Edit, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

// Course Image Upload - Square aspect ratio
export function CourseImageUpload({
  value,
  onChange,
  onRemove,
  className = ""
}: {
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <ImageUpload
        value={value}
        onChange={onChange}
        onRemove={onRemove}
        maxSize={5}
        folder="course-images"
        accept="image/*"
      />
      {value && (
        <div className="mt-4">
          <p className="text-sm text-royal-600 mb-2">Preview:</p>
          <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-royal-200">
            <Image
              src={value}
              alt="Course preview"
              fill
              className="object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Blog Post Image Upload - Wide aspect ratio
export function BlogImageUpload({
  value,
  onChange,
  onRemove,
  className = ""
}: {
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <ImageUpload
        value={value}
        onChange={onChange}
        onRemove={onRemove}
        maxSize={5}
        folder="blog-images"
        accept="image/*"
      />
      {value && (
        <div className="mt-4">
          <p className="text-sm text-royal-600 mb-2">Preview:</p>
          <div className="relative w-full h-48 rounded-lg overflow-hidden border border-royal-200">
            <Image
              src={value}
              alt="Blog preview"
              fill
              className="object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Profile Image Upload - Circular aspect ratio
export function ProfileImageUpload({
  value,
  onChange,
  onRemove,
  className = ""
}: {
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-royal-200">
            {value ? (
              <Image
                src={value}
                alt="Profile"
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-royal-100 flex items-center justify-center">
                <ImageIcon className="h-8 w-8 text-royal-400" />
              </div>
            )}
          </div>
          <div className="flex-1">
            <ImageUpload
              value={value}
              onChange={onChange}
              onRemove={onRemove}
              maxSize={2}
              folder="profile-images"
              accept="image/*"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Testimonial Image Upload - Small square
export function TestimonialImageUpload({
  value,
  onChange,
  onRemove,
  className = ""
}: {
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <ImageUpload
        value={value}
        onChange={onChange}
        onRemove={onRemove}
        maxSize={2}
        folder="testimonial-images"
        accept="image/*"
      />
      {value && (
        <div className="mt-4">
          <p className="text-sm text-royal-600 mb-2">Preview:</p>
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-royal-200">
            <Image
              src={value}
              alt="Testimonial preview"
              fill
              className="object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Team Member Image Upload - Square with role badge
export function TeamImageUpload({
  value,
  onChange,
  onRemove,
  role,
  className = ""
}: {
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  role?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <ImageUpload
        value={value}
        onChange={onChange}
        onRemove={onRemove}
        maxSize={3}
        folder="team-images"
        accept="image/*"
      />
      {value && (
        <div className="mt-4">
          <p className="text-sm text-royal-600 mb-2">Preview:</p>
          <Card className="w-32">
            <CardContent className="p-0">
              <div className="relative w-full h-32 rounded-t-lg overflow-hidden">
                <Image
                  src={value}
                  alt="Team member preview"
                  fill
                  className="object-cover"
                />
              </div>
              {role && (
                <div className="p-2">
                  <Badge variant="outline" className="text-xs">
                    {role}
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// Mission/Journey Image Upload - Wide with description
export function ContentImageUpload({
  value,
  onChange,
  onRemove,
  title,
  className = ""
}: {
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  title?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <ImageUpload
        value={value}
        onChange={onChange}
        onRemove={onRemove}
        maxSize={5}
        folder="content-images"
        accept="image/*"
      />
      {value && (
        <div className="mt-4">
          <p className="text-sm text-royal-600 mb-2">Preview:</p>
          <Card className="w-full max-w-sm">
            <CardContent className="p-0">
              <div className="relative w-full h-32 rounded-t-lg overflow-hidden">
                <Image
                  src={value}
                  alt={title || "Content preview"}
                  fill
                  className="object-cover"
                />
              </div>
              {title && (
                <div className="p-3">
                  <p className="text-sm font-medium text-royal-900 line-clamp-2">
                    {title}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// Compact Image Upload - For forms with limited space
export function CompactImageUpload({
  value,
  onChange,
  onRemove,
  label,
  className = ""
}: {
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  label?: string;
  className?: string;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && <p className="text-sm font-medium text-royal-900">{label}</p>}
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-royal-200 flex-shrink-0">
          {value ? (
            <Image
              src={value}
              alt="Preview"
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-royal-100 flex items-center justify-center">
              <ImageIcon className="h-5 w-5 text-royal-400" />
            </div>
          )}
        </div>
        <div className="flex-1">
          <ImageUpload
            value={value}
            onChange={onChange}
            onRemove={onRemove}
            maxSize={3}
            folder="general-images"
            accept="image/*"
          />
        </div>
      </div>
    </div>
  );
}
