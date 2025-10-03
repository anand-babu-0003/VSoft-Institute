
'use client';

import { useState } from 'react';
import { useAuth, useFirebase } from '@/firebase/provider';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.802 8.92C34.553 5.166 29.695 3 24 3C11.31 3 3 12.31 3 24s8.31 21 21 21s21-9.31 21-21c0-1.353-.138-2.683-.389-4.017z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039L38.802 8.92C34.553 5.166 29.695 3 24 3C16.312 3 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 45c5.694 0 10.552-3.166 13.498-7.961L31.09 31.958C28.961 33.846 26.059 35 23 35c-5.223 0-9.65-3.657-11.303-8.334l-6.571 4.819C9.656 39.663 16.312 45 24 45z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.572 4.82c3.553-3.166 6.2-7.91 6.2-13.391c0-1.353-.138-2.683-.389-4.017z"
      />
    </svg>
  );
}


export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth = useAuth();
  const { firestore } = useFirebase();
  const router = useRouter();
  const { toast } = useToast();

  const handleGoogleSignIn = async () => {
    if (!auth || !firestore) {
      toast({ title: "Error", description: "Firebase not initialized", variant: "destructive" });
      return;
    }
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userDocRef = doc(firestore, "users", user.uid);
      const userDoc = await getDoc(userDocRef);

      let userRole = 'student';

      if (userDoc.exists()) {
         userRole = userDoc.data().role;
      } else {
        // Create a new user document for Google sign-in if it's their first time
        await setDoc(userDocRef, {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          role: 'student', // Default role for new Google sign-ups
          enrolledCourses: []
        });
      }

       switch (userRole) {
          case 'admin':
              router.push('/admin');
              break;
          case 'instructor':
              router.push('/instructor');
              break;
          case 'student':
              router.push('/student');
              break;
          default:
              router.push('/');
      }

    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive",
      })
      console.error('Google sign in error:', error);
    }
  };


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
          <div className="grid gap-4">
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
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
            <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
              <GoogleIcon className="mr-2 h-4 w-4" />
              Sign in with Google
            </Button>
          </div>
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
