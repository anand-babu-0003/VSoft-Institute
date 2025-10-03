
"use client";

import { ContactForm } from "@/components/contact/contact-form";
import { Mail, Phone, MapPin } from "lucide-react";
import { useDoc } from "@/firebase/firestore/use-doc";
import { doc } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { useMemoFirebase } from "@/firebase/provider";
import { SiteSettings } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function ContactPage() {
  const firestore = useFirestore();
  const settingsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, "settings", "main");
  }, [firestore]);
  const { data: settings, isLoading } = useDoc<SiteSettings>(settingsRef);

  return (
    <div className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="lg:pr-8">
            <div className="max-w-lg">
              <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Get in Touch
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Have a question or want to learn more about our courses? We'd
                love to hear from you. Fill out the form, and we'll get back to
                you shortly.
              </p>
              <dl className="mt-12 space-y-6 text-base text-muted-foreground">
                {isLoading ? (
                  <>
                    <div className="flex gap-3"><Skeleton className="h-6 w-6" /><Skeleton className="h-6 w-64" /></div>
                    <div className="flex gap-3"><Skeleton className="h-6 w-6" /><Skeleton className="h-6 w-48" /></div>
                    <div className="flex gap-3"><Skeleton className="h-6 w-6" /><Skeleton className="h-6 w-56" /></div>
                  </>
                ) : settings ? (
                  <>
                  <div className="flex gap-3">
                    <dt className="flex-shrink-0">
                      <span className="sr-only">Address</span>
                      <MapPin className="h-6 w-6 text-accent" />
                    </dt>
                    <dd>{settings.address}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="flex-shrink-0">
                      <span className="sr-only">Phone number</span>
                      <Phone className="h-6 w-6 text-accent" />
                    </dt>
                    <dd>
                      <a href={`tel:${settings.phone}`} className="hover:text-primary">{settings.phone}</a>
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="flex-shrink-0">
                      <span className="sr-only">Email</span>
                      <Mail className="h-6 w-6 text-accent" />
                    </dt>
                    <dd>
                      <a href={`mailto:${settings.email}`} className="hover:text-primary">{settings.email}</a>
                    </dd>
                  </div>
                  </>
                ) : (
                  <p>Contact information not available.</p>
                )}
              </dl>
            </div>
          </div>
          <div className="rounded-lg bg-card p-8 shadow-lg border">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
