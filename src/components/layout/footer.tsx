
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
import Image from "next/image";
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
    <footer className="bg-royal-900 text-white">
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="VSoft Institute"
                width={200}
                height={70}
                className="object-contain"
              />
            </Link>
            <p className="mt-6 text-royal-200 leading-relaxed">
              Empowering the next generation of tech leaders through quality education and hands-on learning experiences.
            </p>
            <div className="mt-8 flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-800 text-royal-300 transition-all duration-200 hover:bg-royal-700 hover:text-white hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-1">
            <h3 className="font-headline text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-royal-200 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-headline text-lg font-semibold text-white mb-6">Contact Information</h3>
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <div key={info.text} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-800">
                    <info.icon className="h-5 w-5 text-royal-300" />
                  </div>
                  <div>
                    <p className="text-royal-200 text-sm">{info.text}</p>
                    {info.href && (
                      <a 
                        href={info.href} 
                        className="text-royal-300 hover:text-white transition-colors duration-200 text-sm"
                      >
                        Click to contact
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-6 rounded-lg bg-royal-800">
              <h4 className="font-semibold text-white mb-2">Newsletter Signup</h4>
              <p className="text-royal-200 text-sm mb-4">Stay updated with our latest courses and tech insights.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 rounded-lg border border-royal-700 bg-royal-900 px-3 py-2 text-white placeholder-royal-400 focus:border-royal-500 focus:outline-none"
                />
                <button className="rounded-lg bg-royal-600 px-4 py-2 text-white hover:bg-royal-700 transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-royal-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-royal-300 text-sm">
              &copy; {new Date().getFullYear()} {settings?.siteName || 'VSoft Institute'}. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-royal-300 hover:text-white transition-colors duration-200">Privacy Policy</Link>
              <Link href="/terms" className="text-royal-300 hover:text-white transition-colors duration-200">Terms of Service</Link>
              <Link href="/cookies" className="text-royal-300 hover:text-white transition-colors duration-200">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
