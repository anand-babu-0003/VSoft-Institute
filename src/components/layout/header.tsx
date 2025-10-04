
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
  LayoutDashboard,
} from "lucide-react";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import React from "react";
import { useDoc } from "@/firebase/firestore/use-doc";
import { doc } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { useMemoFirebase } from "@/firebase/provider";
import { SiteSettings } from "@/lib/types";
import { useAuthContext } from "@/contexts/AuthContext";
import { LogIn, LogOut, User, Shield } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
  const { user, logout, isAdmin, isInstructor, isStudent } = useAuthContext();

  const firestore = useFirestore();
  const settingsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, "settings", "main");
  }, [firestore]);
  const { data: settings } = useDoc<SiteSettings>(settingsRef);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getRoleIcon = () => {
    if (isAdmin) return <Shield className="h-4 w-4" />;
    if (isInstructor) return <BookOpen className="h-4 w-4" />;
    if (isStudent) return <GraduationCap className="h-4 w-4" />;
    return <User className="h-4 w-4" />;
  };

  const getRoleText = () => {
    if (isAdmin) return 'Admin';
    if (isInstructor) return 'Instructor';
    if (isStudent) return 'Student';
    return 'User';
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-royal-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 shadow-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="VSoft Institute"
            width={180}
            height={60}
            className="object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-all duration-200 hover:text-royal-600 relative",
                pathname === link.href 
                  ? "text-royal-600 after:absolute after:bottom-[-8px] after:left-0 after:h-0.5 after:w-full after:bg-royal-600" 
                  : "text-royal-700 hover:scale-105"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
            <div className="flex items-center gap-2 rounded-lg bg-royal-50 px-3 py-2">
                <Phone className="h-4 w-4 text-royal-600" />
                <span className="text-sm font-medium text-royal-700">{settings?.phone || '+1 (555) 123-4567'}</span>
            </div>
            
            {user ? (
              <div className="flex items-center gap-4">
                {(isAdmin || isInstructor) && (
                  <Button asChild className="bg-royal-600 hover:bg-royal-700 text-white shadow-md hover:shadow-lg transition-all duration-200">
                    <Link href="/admin">
                      {isAdmin ? 'Admin Dashboard' : 'Instructor Dashboard'}
                    </Link>
                  </Button>
                )}
                {isStudent && (
                  <Button asChild className="bg-royal-600 hover:bg-royal-700 text-white shadow-md hover:shadow-lg transition-all duration-200">
                    <Link href="/student">Student Dashboard</Link>
                  </Button>
                )}
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="border-royal-200 hover:bg-royal-50">
                      <Avatar className="h-8 w-8 mr-2">
                        <AvatarImage src={user.profileImage} />
                        <AvatarFallback className="bg-royal-100 text-royal-700">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="hidden sm:inline">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                        <div className="flex items-center gap-1 mt-1">
                          {getRoleIcon()}
                          <span className="text-xs text-royal-600">{getRoleText()}</span>
                        </div>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="outline" className="border-royal-200 text-royal-700 hover:bg-royal-50">
                  <Link href="/auth">Sign In</Link>
                </Button>
                <Button asChild className="bg-royal-600 hover:bg-royal-700 text-white shadow-md hover:shadow-lg transition-all duration-200">
                  <Link href="/auth">Sign Up</Link>
                </Button>
              </div>
            )}
        </div>

        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="border-royal-200 hover:bg-royal-50">
                <Menu className="h-5 w-5 text-royal-700" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-white">
              <SheetHeader className="pb-6">
                <Link
                  href="/"
                  className="flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  <Image
                    src="/logo.png"
                    alt="VSoft Institute"
                    width={180}
                    height={60}
                    className="object-contain"
                  />
                </Link>
              </SheetHeader>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium transition-all duration-200",
                      pathname === link.href
                        ? "bg-royal-100 text-royal-700 border-l-4 border-royal-600"
                        : "text-royal-700 hover:bg-royal-50 hover:text-royal-600"
                    )}
                  >
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-2 rounded-lg bg-royal-50 px-4 py-3">
                    <Phone className="h-4 w-4 text-royal-600" />
                    <span className="text-sm font-medium text-royal-700">{settings?.phone || '+1 (555) 123-4567'}</span>
                </div>
                
                {user ? (
                  <div className="space-y-2">
                    {(isAdmin || isInstructor) && (
                      <Button asChild className="w-full bg-royal-600 hover:bg-royal-700 text-white" onClick={() => setIsOpen(false)}>
                        <Link href="/admin">
                          {isAdmin ? 'Admin Dashboard' : 'Instructor Dashboard'}
                        </Link>
                      </Button>
                    )}
                    {isStudent && (
                      <Button asChild className="w-full bg-royal-600 hover:bg-royal-700 text-white" onClick={() => setIsOpen(false)}>
                        <Link href="/student">Student Dashboard</Link>
                      </Button>
                    )}
                    <Button asChild variant="outline" className="w-full border-royal-200 text-royal-700 hover:bg-royal-50" onClick={() => setIsOpen(false)}>
                      <Link href="/profile">Profile</Link>
                    </Button>
                    <Button variant="outline" className="w-full border-red-200 text-red-700 hover:bg-red-50" onClick={() => { handleLogout(); setIsOpen(false); }}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Button asChild variant="outline" className="w-full border-royal-200 text-royal-700 hover:bg-royal-50" onClick={() => setIsOpen(false)}>
                      <Link href="/auth">Sign In</Link>
                    </Button>
                    <Button asChild className="w-full bg-royal-600 hover:bg-royal-700 text-white" onClick={() => setIsOpen(false)}>
                      <Link href="/auth">Sign Up</Link>
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
