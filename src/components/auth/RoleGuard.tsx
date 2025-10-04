"use client";

import { useAuthContext } from '@/contexts/AuthContext';
import { UserRole } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
  fallbackPath?: string;
  showLoading?: boolean;
}

export function RoleGuard({ 
  children, 
  allowedRoles, 
  fallbackPath = '/', 
  showLoading = true 
}: RoleGuardProps) {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user && !allowedRoles.includes(user.role)) {
      console.log('User role not allowed, redirecting to:', fallbackPath);
      router.push(fallbackPath);
    }
  }, [user, loading, allowedRoles, fallbackPath, router]);

  // Show loading state
  if (loading) {
    console.log('RoleGuard: Loading...');
    return showLoading ? (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
        <div className="p-6 md:p-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-5 w-64 mt-2" />
          </div>
          <div className="grid gap-8">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    ) : (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600 mx-auto"></div>
          <p className="text-royal-600 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  // No user - show login prompt
  if (!user) {
    console.log('RoleGuard: No user, showing login prompt');
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-royal-900 mb-4">Please log in</h1>
          <p className="text-royal-600 mb-6">You need to be logged in to access this page.</p>
          <a 
            href="/auth" 
            className="bg-royal-600 hover:bg-royal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  // User role not allowed
  if (!allowedRoles.includes(user.role)) {
    console.log('RoleGuard: User role not allowed:', user.role, 'Allowed:', allowedRoles);
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-royal-900 mb-4">Access Denied</h1>
          <p className="text-royal-600 mb-6">You don't have permission to access this page.</p>
          <a 
            href="/" 
            className="bg-royal-600 hover:bg-royal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  console.log('RoleGuard: Rendering children for user:', user.role);
  return <>{children}</>;
}

// Convenience components for specific roles
export function AdminGuard({ children, fallbackPath = '/' }: { children: React.ReactNode; fallbackPath?: string }) {
  return (
    <RoleGuard allowedRoles={['admin']} fallbackPath={fallbackPath}>
      {children}
    </RoleGuard>
  );
}

export function InstructorGuard({ children, fallbackPath = '/' }: { children: React.ReactNode; fallbackPath?: string }) {
  return (
    <RoleGuard allowedRoles={['admin', 'instructor']} fallbackPath={fallbackPath}>
      {children}
    </RoleGuard>
  );
}

export function StudentGuard({ children, fallbackPath = '/' }: { children: React.ReactNode; fallbackPath?: string }) {
  return (
    <RoleGuard allowedRoles={['admin', 'instructor', 'student']} fallbackPath={fallbackPath}>
      {children}
    </RoleGuard>
  );
}
