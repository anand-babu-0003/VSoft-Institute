"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuthContext } from '@/contexts/AuthContext';
import { useFirestore } from '@/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function SetupAdminPage() {
  const { user, firebaseUser } = useAuthContext();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const [isLoading, setIsLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  // Check if user is already admin
  const checkAdminStatus = async () => {
    if (!firestore || !firebaseUser) {
      setChecking(false);
      return;
    }

    try {
      const adminDoc = await getDoc(doc(firestore, 'roles_admin', firebaseUser.uid));
      setIsAdmin(adminDoc.exists());
    } catch (error) {
      console.error('Error checking admin status:', error);
    } finally {
      setChecking(false);
    }
  };

  // Run check on component mount
  React.useEffect(() => {
    checkAdminStatus();
  }, [firestore, firebaseUser]);

  const makeAdmin = async () => {
    if (!firestore || !firebaseUser) {
      toast({ title: "Error: Not authenticated", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      await setDoc(doc(firestore, 'roles_admin', firebaseUser.uid), {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        createdAt: new Date().toISOString(),
        assignedBy: 'self-setup'
      });
      
      setIsAdmin(true);
      toast({ title: "Admin privileges granted successfully!" });
    } catch (error) {
      console.error('Error making admin:', error);
      toast({ title: "Error granting admin privileges", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-royal-600 mx-auto mb-4"></div>
          <p className="text-royal-600">Checking admin status...</p>
        </div>
      </div>
    );
  }

  if (!firebaseUser) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-red-600">Not Authenticated</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-royal-600 mb-4">
              You need to be logged in to access this page.
            </p>
            <Button asChild className="w-full">
              <a href="/admin/login">Go to Login</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-lg border-0">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-royal-100 rounded-full">
                  <Shield className="h-8 w-8 text-royal-600" />
                </div>
              </div>
              <CardTitle className="text-2xl font-bold text-royal-900">
                Admin Setup
              </CardTitle>
              <CardDescription className="text-royal-600">
                Grant admin privileges to your account
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* User Info */}
              <div className="bg-royal-50 rounded-lg p-4">
                <h3 className="font-semibold text-royal-900 mb-2">Current User</h3>
                <div className="space-y-1 text-sm text-royal-600">
                  <p><strong>Email:</strong> {firebaseUser.email}</p>
                  <p><strong>UID:</strong> {firebaseUser.uid}</p>
                  <p><strong>Role:</strong> {user?.role || 'Not set'}</p>
                </div>
              </div>

              {/* Admin Status */}
              {isAdmin ? (
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    <strong>Admin privileges already granted!</strong> You can now access all admin features.
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert className="border-yellow-200 bg-yellow-50">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    <strong>Admin privileges not found.</strong> Click the button below to grant admin access to your account.
                  </AlertDescription>
                </Alert>
              )}

              {/* Action Button */}
              {!isAdmin && (
                <div className="text-center">
                  <Button 
                    onClick={makeAdmin}
                    disabled={isLoading}
                    className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-3"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Granting Admin Access...
                      </>
                    ) : (
                      <>
                        <Shield className="h-4 w-4 mr-2" />
                        Grant Admin Access
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Instructions */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">What this does:</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Adds your account to the admin roles collection</li>
                  <li>• Grants access to all admin management features</li>
                  <li>• Allows you to manage courses, instructors, blog posts, etc.</li>
                  <li>• Enables access to the new Mission, Team, and Journey management</li>
                </ul>
              </div>

              {/* Next Steps */}
              {isAdmin && (
                <div className="text-center">
                  <Button asChild className="bg-royal-600 hover:bg-royal-700">
                    <a href="/admin/dashboard">Go to Admin Dashboard</a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
