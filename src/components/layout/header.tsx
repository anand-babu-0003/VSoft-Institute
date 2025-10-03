
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  GraduationCap,
  Newspaper,
  Info,
  Mail,
  Phone,
  BookOpen,
  User as UserIcon,
  LayoutDashboard,
} from "lucide-react";

import { VSoftLogo } from "@/components/icons/vsoft-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { useUser } from "@/firebase/provider";
import { doc, getDoc } from "firebase/firestore";
import { useFirebase } from "@/firebase";

const navLinks = [
  { href: "/", label: "Home", icon: GraduationCap },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/blog", label: "Blog", icon: Newspaper },
  { href: "/about", label: "About", icon: Info },
  { href: "/contact", label: "Contact", icon: Mail },
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const { user } = useUser();
  const { firestore } = useFirebase();
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    if(user && firestore) {
      const userDocRef = doc(firestore, "users", user.uid);
      getDoc(userDocRef).then(docSnap => {
        if(docSnap.exists()){
          setUserRole(docSnap.data().role);
        }
      })
    } else {
      setUserRole(null);
    }
  }, [user, firestore])

  const getDashboardLink = () => {
    switch(userRole) {
      case 'admin':
        return '/admin';
      case 'instructor':
        return '/instructor';
      case 'student':
        return '/student';
      default:
        return '/login';
    }
  }


  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <VSoftLogo className="h-7 w-auto" />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {user ? (
             <Button asChild variant="outline">
                <Link href={getDashboardLink()}>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </Link>
            </Button>
          ) : (
            <>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-accent" />
                <span>+1 (234) 567-890</span>
              </div>
              <Button asChild>
                <Link href="/login">Login</Link>
              </Button>
            </>
          )}

        </div>

        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <Link
                  href="/"
                  className="flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  <VSoftLogo className="h-7 w-auto" />
                </Link>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                      pathname === link.href
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                ))}
                 {user && (
                  <Link
                     href={getDashboardLink()}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                      pathname.startsWith(getDashboardLink())
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    <LayoutDashboard className="h-5 w-5" />
                    Dashboard
                  </Link>
                 )}
              </nav>
              <div className="mt-8">
                 {user ? (
                    <Button asChild className="w-full" onClick={() => setIsOpen(false)}>
                        <Link href={getDashboardLink()}>Dashboard</Link>
                    </Button>
                 ) : (
                    <Button asChild className="w-full" onClick={() => setIsOpen(false)}>
                        <Link href="/login">Login</Link>
                    </Button>
                 )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
