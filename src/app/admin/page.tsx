"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/contexts/AuthContext';

export default function AdminRedirectPage() {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // No user, redirect to login
        router.push('/admin/login');
      } else if (user.role === 'admin' || user.role === 'instructor') {
        // User has correct role, redirect to dashboard
        router.push('/admin/dashboard');
      } else {
        // User has wrong role, redirect to login
        router.push('/admin/login');
      }
    }
  }, [user, loading, router]);

  // Show loading state while checking auth
  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600 mx-auto"></div>
        <p className="text-royal-600 mt-4">Redirecting...</p>
      </div>
    </div>
  );
}