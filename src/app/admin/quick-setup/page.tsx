"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, CheckCircle, AlertCircle, Copy } from 'lucide-react';
import { useAuthContext } from '@/contexts/AuthContext';
import { useFirestore } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function QuickSetupPage() {
  const { user, firebaseUser } = useAuthContext();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const makeAdmin = async () => {
    if (!firestore || !firebaseUser) {
      toast({ title: "Error: Not authenticated", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      // Add user to admin roles collection
      await setDoc(doc(firestore, 'roles_admin', firebaseUser.uid), {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        createdAt: new Date().toISOString(),
        assignedBy: 'quick-setup'
      });
      
      setSuccess(true);
      toast({ title: "Admin privileges granted successfully!" });
    } catch (error) {
      console.error('Error making admin:', error);
      toast({ title: "Error granting admin privileges", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard!" });
  };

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

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-green-600 flex items-center justify-center gap-2">
              <CheckCircle className="h-6 w-6" />
              Success!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-royal-600 mb-4">
              Admin privileges have been granted successfully!
            </p>
            <div className="space-y-2">
              <Button asChild className="w-full">
                <a href="/admin/dashboard">Go to Admin Dashboard</a>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <a href="/admin/settings">Go to Settings</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-royal-50 to-white flex items-center justify-center py-16">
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
                Quick Admin Setup
              </CardTitle>
              <CardDescription className="text-royal-600">
                Grant admin privileges to resolve permissions issues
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

              {/* Error Explanation */}
              <Alert className="border-yellow-200 bg-yellow-50">
                <AlertCircle className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800">
                  <strong>Permission Error:</strong> You're getting Firebase permission errors because your account isn't in the admin roles collection. Click the button below to fix this.
                </AlertDescription>
              </Alert>

              {/* Action Button */}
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

              {/* Manual Setup Instructions */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Alternative: Manual Setup</h3>
                <p className="text-sm text-blue-800 mb-2">If the button doesn't work, you can manually add this to Firestore:</p>
                <div className="bg-white rounded border p-3 text-xs font-mono">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Collection: roles_admin</span>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => copyToClipboard(firebaseUser.uid)}
                    >
                      <Copy className="h-3 w-3 mr-1" />
                      Copy UID
                    </Button>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span>Document ID: {firebaseUser.uid}</span>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => copyToClipboard(JSON.stringify({
                        uid: firebaseUser.uid,
                        email: firebaseUser.email,
                        createdAt: new Date().toISOString(),
                        assignedBy: 'manual-setup'
                      }, null, 2))}
                    >
                      <Copy className="h-3 w-3 mr-1" />
                      Copy Data
                    </Button>
                  </div>
                  <div className="text-gray-600">
                    Data: {JSON.stringify({
                      uid: firebaseUser.uid,
                      email: firebaseUser.email,
                      createdAt: new Date().toISOString(),
                      assignedBy: 'manual-setup'
                    }, null, 2)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
