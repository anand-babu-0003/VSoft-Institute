
"use client";

import { useUser, useFirebase } from "@/firebase/provider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { signOut } from "firebase/auth";
import { VSoftLogo } from "@/components/icons/vsoft-logo";
import Link from "next/link";
import { LayoutDashboard } from "lucide-react";

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [isInstructor, setIsInstructor] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { firestore, auth } = useFirebase();

  useEffect(() => {
    if (!isUserLoading && firestore && user) {
        const checkRole = async () => {
          const userRef = doc(firestore, "users", user.uid);
          const userDoc = await getDoc(userRef);
          if (userDoc.exists() && userDoc.data().role === 'instructor') {
            setIsInstructor(true);
          } else {
            router.push("/login");
          }
          setIsLoading(false);
        };
        checkRole();
    } else if (!isUserLoading && !user) {
        router.push("/login");
    }
  }, [user, isUserLoading, router, firestore]);

  const handleLogout = async () => {
    if(auth) {
        await signOut(auth);
        router.push('/login');
    }
  };

  if (isLoading || isUserLoading || !isInstructor) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 w-full border-b bg-background">
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <VSoftLogo className="h-7 w-auto" />
                </Link>
                 <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold hidden sm:block">Instructor Dashboard</h1>
                    <Button onClick={handleLogout} variant="outline">Logout</Button>
                </div>
            </div>
        </header>
        <main className="flex-1">{children}</main>
    </div>
  );
}
