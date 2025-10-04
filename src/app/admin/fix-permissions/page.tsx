"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, CheckCircle, AlertCircle, Copy, RefreshCw } from 'lucide-react';
import { useAuthContext } from '@/contexts/AuthContext';
import { useFirestore } from '@/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function FixPermissionsPage() {
  const { user, firebaseUser } = useAuthContext();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const [isLoading, setIsLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check admin status
  const checkAdminStatus = async () => {
    if (!firestore || !firebaseUser) {
      setChecking(false);
      return;
    }

    try {
      const adminDoc = await getDoc(doc(firestore, 'roles_admin', firebaseUser.uid));
      setIsAdmin(adminDoc.exists());
      setError(null);
    } catch (err) {
      console.error('Error checking admin status:', err);
      setError('Failed to check admin status');
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    checkAdminStatus();
  }, [firestore, firebaseUser]);

  const fixPermissions = async () => {
    if (!firestore || !firebaseUser) {
      toast({ title: "Error: Not authenticated", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      // Add user to admin roles collection
      await setDoc(doc(firestore, 'roles_admin', firebaseUser.uid), {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        createdAt: new Date().toISOString(),
        assignedBy: 'permissions-fix'
      });
      
      setIsAdmin(true);
      toast({ title: "✅ Admin permissions granted successfully!" });
      
      // Refresh the page after a short delay
      setTimeout(() => {
        window.location.reload();
      }, 2000);
      
    } catch (err: any) {
      console.error('Error fixing permissions:', err);
      setError(err.message || 'Failed to grant admin permissions');
      toast({ title: "❌ Error fixing permissions", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const copyAdminData = () => {
    const adminData = {
      uid: firebaseUser?.uid,
      email: firebaseUser?.email,
      createdAt: new Date().toISOString(),
      assignedBy: 'manual-setup'
    };
    
    navigator.clipboard.writeText(JSON.stringify(adminData, null, 2));
    toast({ title: "Admin data copied to clipboard!" });
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-royal-600 mx-auto mb-4"></div>
          <p className="text-royal-600">Checking permissions...</p>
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
              You need to be logged in to fix permissions.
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
                Fix Firebase Permissions
              </CardTitle>
              <CardDescription className="text-royal-600">
                Resolve Firebase permission errors by granting admin access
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
                    <strong>✅ Admin permissions are already granted!</strong> You should be able to access all admin features now.
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert className="border-yellow-200 bg-yellow-50">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    <strong>⚠️ Admin permissions not found.</strong> This is why you're getting Firebase permission errors.
                  </AlertDescription>
                </Alert>
              )}

              {/* Error Display */}
              {error && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    <strong>Error:</strong> {error}
                  </AlertDescription>
                </Alert>
              )}

              {/* Action Buttons */}
              <div className="space-y-4">
                {!isAdmin && (
                  <Button 
                    onClick={fixPermissions}
                    disabled={isLoading}
                    className="w-full bg-royal-600 hover:bg-royal-700 text-white"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Fixing Permissions...
                      </>
                    ) : (
                      <>
                        <Shield className="h-4 w-4 mr-2" />
                        Fix Permissions Now
                      </>
                    )}
                  </Button>
                )}

                <div className="flex gap-2">
                  <Button 
                    onClick={checkAdminStatus}
                    variant="outline"
                    className="flex-1"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Check Status
                  </Button>
                  
                  <Button 
                    onClick={copyAdminData}
                    variant="outline"
                    className="flex-1"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Data
                  </Button>
                </div>
              </div>

              {/* Manual Setup Instructions */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Manual Setup (If button doesn't work)</h3>
                <p className="text-sm text-blue-800 mb-2">Go to Firebase Console and add this document:</p>
                <div className="bg-white rounded border p-3 text-xs font-mono">
                  <div className="mb-2">
                    <strong>Collection:</strong> roles_admin
                  </div>
                  <div className="mb-2">
                    <strong>Document ID:</strong> {firebaseUser.uid}
                  </div>
                  <div>
                    <strong>Data:</strong>
                    <pre className="mt-1 whitespace-pre-wrap">
{JSON.stringify({
  uid: firebaseUser.uid,
  email: firebaseUser.email,
  createdAt: new Date().toISOString(),
  assignedBy: 'manual-setup'
}, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Next Steps */}
              {isAdmin && (
                <div className="text-center space-y-2">
                  <p className="text-royal-600">Permissions fixed! You can now:</p>
                  <div className="flex gap-2 justify-center">
                    <Button asChild variant="outline">
                      <a href="/admin/dashboard">Go to Dashboard</a>
                    </Button>
                    <Button asChild variant="outline">
                      <a href="/admin/settings">Go to Settings</a>
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
