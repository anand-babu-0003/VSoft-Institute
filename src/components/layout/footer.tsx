
"use client";

import Link from "next/link";
import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { VSoftLogo } from "../icons/vsoft-logo";
import { useDoc } from "@/firebase/firestore/use-doc";
import { doc } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { useMemoFirebase } from "@/firebase/provider";
import { SiteSettings } from "@/lib/types";

const socialLinks = [
  { icon: Twitter, href: "#", name: "Twitter" },
  { icon: Github, href: "#", name: "GitHub" },
  { icon: Linkedin, href: "#", name: "LinkedIn" },
];

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const firestore = useFirestore();
  const settingsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, "settings", "main");
  }, [firestore]);
  const { data: settings } = useDoc<SiteSettings>(settingsRef);

  const contactInfo = settings ? [
    { icon: MapPin, text: settings.address },
    { icon: Phone, text: settings.phone, href: `tel:${settings.phone}` },
    { icon: Mail, text: settings.email, href: `mailto:${settings.email}` },
  ] : [];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="inline-block">
              <VSoftLogo className="h-8 w-auto" />
            </Link>
            <p className="mt-4 text-sm">
              Empowering the next generation of tech leaders through quality education.
            </p>
            <div className="mt-6 flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-secondary-foreground/70 hover:text-primary"
                  aria-label={social.name}
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-1">
            <h3 className="font-headline text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-headline text-lg font-semibold">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              {contactInfo.map((info) => (
                <li key={info.text} className="flex items-start text-sm">
                  <info.icon className="mt-1 h-4 w-4 flex-shrink-0 text-accent" />
                  <span className="ml-3">{info.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-secondary-foreground/50">
          <p>&copy; {new Date().getFullYear()} {settings?.siteName || 'VSoft Institute'}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
