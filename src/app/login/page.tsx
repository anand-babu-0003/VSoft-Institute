
'use client';

import { useState } from 'react';
import { useAuth, useFirebase } from '@/firebase/provider';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { doc, getDoc } from 'firebase/firestore';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth = useAuth();
  const { firestore } = useFirebase();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !firestore) {
        toast({ title: "Error", description: "Firebase not initialized", variant: "destructive" });
        return;
    }
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userDocRef = doc(firestore, "users", user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const userData = userDoc.data();
        switch (userData.role) {
            case 'admin':
                await auth.signOut();
                toast({
                    title: "Access Denied",
                    description: "Please use the dedicated admin login page.",
                    variant: "destructive",
                });
                router.push('/admin/login');
                break;
            case 'instructor':
                router.push('/instructor');
                break;
            case 'student':
                router.push('/student');
                break;
            default:
                 await auth.signOut();
                 toast({
                    title: "Login Failed",
                    description: "Could not determine user role.",
                    variant: "destructive",
                });
        }
      } else {
         await auth.signOut();
         toast({
            title: "Login Failed",
            description: "No user record found. Please register first.",
            variant: "destructive",
        });
      }

    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      })
      console.error('Login error:', error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">User Login</CardTitle>
          <CardDescription>
            Enter your email below to login to your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </CardContent>
        <CardFooter className="text-sm flex flex-col items-center gap-2">
            <div>
              <span>Don&apos;t have an account? </span>
              <Link href="/register" className="underline">
                  Sign up
              </Link>
            </div>
             <div>
              <span>Are you an admin? </span>
              <Link href="/admin/login" className="underline">
                  Login here
              </Link>
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}
