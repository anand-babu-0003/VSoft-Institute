"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function BannersPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the new Hero Section Management
    router.replace('/admin/hero');
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600 mx-auto mb-4"></div>
        <p className="text-royal-600">Redirecting to Hero Section Management...</p>
      </div>
    </div>
  );
}