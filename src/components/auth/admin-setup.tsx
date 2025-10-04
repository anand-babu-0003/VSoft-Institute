'use client';

import { useState } from 'react';
import { useFirestore } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UserPlus } from 'lucide-react';

export function AdminSetup() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!firestore) {
      toast({
        title: "Error",
        description: "Firestore not available",
        variant: "destructive",
      });
      return;
    }

    if (!email) {
      toast({
        title: "Error",
        description: "Please enter an email address",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Add user to roles_admin collection
      await addDoc(collection(firestore, 'roles_admin'), {
        email: email,
        createdAt: new Date().toISOString(),
        role: 'admin'
      });

      toast({
        title: "Success",
        description: `Admin privileges granted to ${email}`,
      });
      
      setEmail('');
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add admin user",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-2xl border border-royal-100">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto w-16 h-16 bg-royal-600 rounded-full flex items-center justify-center mb-4">
            <UserPlus className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold text-royal-900 font-headline">
            Admin Setup
          </CardTitle>
          <CardDescription className="text-royal-600 text-lg">
            Grant admin privileges to a user
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddAdmin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-royal-900 font-semibold">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@vsoft.com"
                className="h-12 text-lg border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-royal-600 hover:bg-royal-700 text-white h-12 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Adding Admin...
                </>
              ) : (
                'Grant Admin Access'
              )}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-royal-50 rounded-xl">
            <p className="text-sm text-royal-700">
              <strong>Note:</strong> The user must first create an account using the email address above. 
              After creating an account, you can grant admin privileges using this form.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
