"use client";

export default function AdminTestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-royal-900 mb-4">
          Admin Test Page
        </h1>
        <p className="text-royal-600 mb-6">
          This page is working! The admin routes are accessible.
        </p>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-royal-900 mb-4">Debug Info</h2>
          <div className="text-left space-y-2 text-sm text-royal-700">
            <p><strong>Current URL:</strong> {typeof window !== 'undefined' ? window.location.href : 'Server-side'}</p>
            <p><strong>Timestamp:</strong> {new Date().toISOString()}</p>
            <p><strong>User Agent:</strong> {typeof window !== 'undefined' ? window.navigator.userAgent : 'Server-side'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
