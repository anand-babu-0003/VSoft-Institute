"use client";

import { SimpleAuthProvider } from '@/contexts/SimpleAuthContext';

export default function AuthTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SimpleAuthProvider>
      <div className="min-h-screen">
        {children}
      </div>
    </SimpleAuthProvider>
  );
}
