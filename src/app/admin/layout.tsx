
"use client";

import { useUser } from "@/firebase/provider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { Sidebar, SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/sidebar";
import { Button } from "@/components/ui/button";
import { signOut } from "firebase/auth";
import { useFirebase } from "@/firebase";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { firestore, auth } = useFirebase();

  useEffect(() => {
    if (!isUserLoading && firestore && user) {
        const checkAdmin = async () => {
          const userRef = doc(firestore, "users", user.uid);
          const userDoc = await getDoc(userRef);
          if (userDoc.exists() && userDoc.data().role === 'admin') {
            setIsAdmin(true);
          } else {
            router.push("/login");
          }
          setIsLoading(false);
        };
        checkAdmin();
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

  if (isLoading || isUserLoading || !isAdmin) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <AdminSidebar />
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger />
            <h1 className="text-2xl font-bold">Admin Panel</h1>
            <Button onClick={handleLogout} variant="outline">Logout</Button>
        </header>
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
