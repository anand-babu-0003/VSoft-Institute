"use client";

import { useAuthContext } from "@/contexts/AuthContext";
import { useAuth, useFirestore } from "@/firebase";

export default function DebugPage() {
  const { user, loading, firebaseUser } = useAuthContext();
  const auth = useAuth();
  const firestore = useFirestore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-royal-900 mb-8">Debug Information</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-royal-900 mb-4">Firebase Services</h2>
            <div className="space-y-2">
              <p><strong>Auth Available:</strong> {auth ? '✅ Yes' : '❌ No'}</p>
              <p><strong>Firestore Available:</strong> {firestore ? '✅ Yes' : '❌ No'}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-royal-900 mb-4">Auth Context</h2>
            <div className="space-y-2">
              <p><strong>Loading:</strong> {loading ? '⏳ Yes' : '✅ No'}</p>
              <p><strong>User:</strong> {user ? '✅ Logged in' : '❌ Not logged in'}</p>
              <p><strong>Firebase User:</strong> {firebaseUser ? '✅ Available' : '❌ Not available'}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-royal-900 mb-4">User Details</h2>
            {user ? (
              <div className="space-y-2">
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong> {user.role}</p>
                <p><strong>UID:</strong> {user.uid}</p>
              </div>
            ) : (
              <p className="text-royal-600">No user data available</p>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-royal-900 mb-4">Firebase User Details</h2>
            {firebaseUser ? (
              <div className="space-y-2">
                <p><strong>UID:</strong> {firebaseUser.uid}</p>
                <p><strong>Email:</strong> {firebaseUser.email}</p>
                <p><strong>Email Verified:</strong> {firebaseUser.emailVerified ? '✅ Yes' : '❌ No'}</p>
                <p><strong>Display Name:</strong> {firebaseUser.displayName || 'Not set'}</p>
              </div>
            ) : (
              <p className="text-royal-600">No Firebase user available</p>
            )}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-royal-900 mb-4">Raw Data</h2>
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm">
            {JSON.stringify({
              user,
              firebaseUser: firebaseUser ? {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                emailVerified: firebaseUser.emailVerified,
                displayName: firebaseUser.displayName
              } : null,
              loading,
              authAvailable: !!auth,
              firestoreAvailable: !!firestore
            }, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
