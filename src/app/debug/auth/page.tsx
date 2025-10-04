"use client";

import { AuthDebug } from '@/components/debug/AuthDebug';

export default function AuthDebugPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white p-8">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-royal-900 mb-8 text-center">
          Firebase Authentication Debug
        </h1>
        <AuthDebug />
      </div>
    </div>
  );
}
