'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useFirebase } from '@/firebase';
import { AuthForm } from './auth-form';
import { Loader2 } from 'lucide-react';

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
}

export function AuthGuard({ children, requireAuth = true }: AuthGuardProps) {
  const { user, isUserLoading } = useFirebase();
  const router = useRouter();
  const pathname = usePathname();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Only check auth for admin routes
    if (pathname.startsWith('/admin')) {
      if (!isUserLoading) {
        if (requireAuth && !user) {
          // User is not authenticated and auth is required
          setIsChecking(false);
        } else {
          // User is authenticated or auth is not required
          setIsChecking(false);
        }
      }
    } else {
      // Not an admin route, no need to check auth
      setIsChecking(false);
    }
  }, [user, isUserLoading, pathname, requireAuth]);

  // Show loading spinner while checking authentication
  if (isChecking || isUserLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-royal-600 mx-auto mb-4" />
          <p className="text-royal-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  // If auth is required but user is not authenticated, show login form
  if (requireAuth && !user && pathname.startsWith('/admin')) {
    return <AuthForm />;
  }

  // User is authenticated or auth is not required, render children
  return <>{children}</>;
}
