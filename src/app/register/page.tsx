
'use client';

import { useState } from 'react';
import { useAuth, useFirebase } from '@/firebase/provider';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserRole } from '@/lib/types';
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


export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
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

      if (!userDoc.exists()) {
        await setDoc(userDocRef, {
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          role: 'student',
          enrolledCourses: []
        });
        toast({ title: "Account Created", description: "Welcome! Your account has been created." });
        router.push('/student');
      } else {
        toast({ title: "Welcome Back!", description: "You have been logged in." });
        const userRole = userDoc.data().role;
         switch (userRole) {
            case 'admin': router.push('/admin'); break;
            case 'instructor': router.push('/instructor'); break;
            case 'student': router.push('/student'); break;
            default: router.push('/');
        }
      }
    } catch (error: any) {
      toast({
        title: "Sign-up Failed",
        description: error.message,
        variant: "destructive",
      })
      console.error('Google sign up error:', error);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !firestore) {
        toast({ title: "Error", description: "Firebase not initialized", variant: "destructive" });
        return;
    }
    if (role === 'admin') {
      toast({
        title: "Registration Failed",
        description: "Admin registration is not allowed from this form.",
        variant: "destructive",
      });
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update user's profile with display name
      await updateProfile(user, { displayName: name });

      // Add user to 'users' collection
      await setDoc(doc(firestore, "users", user.uid), {
        uid: user.uid,
        name: name,
        email: user.email,
        role: role,
        enrolledCourses: []
      });

      toast({
        title: "Registration Successful",
        description: "You can now log in.",
      });

      // Redirect based on role
      switch (role) {
        case 'instructor':
            router.push('/instructor');
            break;
        case 'student':
            router.push('/student');
            break;
        default:
            router.push('/'); // Fallback
      }

    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.message,
        variant: "destructive",
      })
      console.error('Registration error:', error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Sign Up</CardTitle>
          <CardDescription>
            Create your account to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <form onSubmit={handleRegister} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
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
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                  <Label htmlFor="role">I am a</Label>
                  <Select onValueChange={(value: UserRole) => setRole(value)} defaultValue={role}>
                      <SelectTrigger id="role">
                          <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="student">Student</SelectItem>
                          <SelectItem value="instructor">Instructor</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
              <Button type="submit" className="w-full">
                Create account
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
              Sign up with Google
            </Button>
          </div>
        </CardContent>
        <CardFooter className="text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline ml-1">
                Log in
            </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
