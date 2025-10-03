
"use client";

import { Button } from "@/components/ui/button";
import { VSoftLogo } from "@/components/icons/vsoft-logo";
import Link from "next/link";

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 w-full border-b bg-background">
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <VSoftLogo className="h-7 w-auto" />
                </Link>
                 <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold hidden sm:block">Instructor Dashboard</h1>
                    <Button asChild variant="outline">
                      <Link href="/">Home</Link>
                    </Button>
                </div>
            </div>
        </header>
        <main className="flex-1">{children}</main>
    </div>
  );
}
