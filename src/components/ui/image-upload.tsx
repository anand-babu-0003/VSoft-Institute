"use client";

import { useState, useRef, useCallback } from 'react';
import { useStorage } from '@/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Upload, 
  X, 
  Image as ImageIcon, 
  CheckCircle, 
  AlertCircle,
  Loader2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  onRemove?: () => void;
  accept?: string;
  maxSize?: number; // in MB
  folder?: string;
  className?: string;
}

export function ImageUpload({
  value,
  onChange,
  onRemove,
  accept = "image/*",
  maxSize = 5, // 5MB default
  folder = "hero-images",
  className = ""
}: ImageUploadProps) {
  const storage = useStorage();
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check if storage is available
  if (!storage) {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          Firebase Storage is not available. Please check your configuration.
        </div>
        <div className="space-y-2">
          <Label htmlFor="imageUrl">Enter image URL instead</Label>
          <Input
            id="imageUrl"
            type="url"
            placeholder="https://example.com/image.jpg"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </div>
    );
  }

  const handleFile = useCallback(async (file: File) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate file size
    if (file.size > maxSize * 1024 * 1024) {
      setError(`File size must be less than ${maxSize}MB`);
      return;
    }

    setError(null);
    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Create a unique filename
      const timestamp = Date.now();
      const fileName = `${timestamp}-${file.name}`;
      const storageRef = ref(storage, `${folder}/${fileName}`);

      // Upload file
      const snapshot = await uploadBytes(storageRef, file);
      
      // Simulate progress (Firebase doesn't provide real-time progress for uploadBytes)
      for (let i = 0; i <= 100; i += 10) {
        setUploadProgress(i);
        await new Promise(resolve => setTimeout(resolve, 50));
      }

      // Get download URL
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      onChange(downloadURL);
      toast({
        title: "Image uploaded successfully",
        description: "Your image has been uploaded and is ready to use.",
      });
    } catch (error) {
      console.error('Upload error:', error);
      setError(error instanceof Error ? error.message : 'Upload failed');
      toast({
        title: "Upload failed",
        description: "There was an error uploading your image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  }, [storage, onChange, maxSize, folder, toast]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, [handleFile]);

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleRemove = useCallback(() => {
    onChange('');
    onRemove?.();
    setError(null);
  }, [onChange, onRemove]);

  return (
    <div className={`space-y-4 ${className}`}>
      <Label>Background Image</Label>
      
      {value ? (
        <Card className="relative">
          <CardContent className="p-0">
            <div className="relative h-48 w-full">
              <Image
                src={value}
                alt="Uploaded image"
                fill
                className="object-cover rounded-lg"
              />
              <Button
                size="sm"
                variant="destructive"
                className="absolute top-2 right-2"
                onClick={handleRemove}
                disabled={isUploading}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 text-sm text-green-600">
                <CheckCircle className="h-4 w-4" />
                Image uploaded successfully
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive
              ? 'border-royal-500 bg-royal-50'
              : 'border-royal-200 hover:border-royal-300'
          } ${isUploading ? 'pointer-events-none opacity-50' : 'cursor-pointer'}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileInput}
            className="hidden"
            disabled={isUploading}
          />
          
          <div className="space-y-4">
            {isUploading ? (
              <div className="space-y-4">
                <Loader2 className="h-12 w-12 text-royal-600 animate-spin mx-auto" />
                <div className="space-y-2">
                  <p className="text-sm font-medium text-royal-900">Uploading image...</p>
                  <Progress value={uploadProgress} className="w-full" />
                  <p className="text-xs text-royal-600">{uploadProgress}% complete</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center mx-auto">
                  <ImageIcon className="h-6 w-6 text-royal-600" />
                </div>
                <div>
                  <p className="text-lg font-medium text-royal-900">
                    {dragActive ? 'Drop your image here' : 'Upload an image'}
                  </p>
                  <p className="text-sm text-royal-600">
                    Drag and drop or click to browse
                  </p>
                  <p className="text-xs text-royal-500 mt-2">
                    Max size: {maxSize}MB • Supports: JPG, PNG, WebP
                  </p>
                </div>
                <Button type="button" variant="outline" className="border-royal-200 text-royal-700 hover:bg-royal-50">
                  <Upload className="h-4 w-4 mr-2" />
                  Choose File
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      {/* URL Input as Alternative */}
      <div className="space-y-2">
        <Label htmlFor="imageUrl">Or enter image URL</Label>
        <Input
          id="imageUrl"
          placeholder="https://example.com/image.jpg"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          disabled={isUploading}
        />
      </div>
    </div>
  );
}
