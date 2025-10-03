import { ContactForm } from "@/components/contact/contact-form";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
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
                <div className="flex gap-3">
                  <dt className="flex-shrink-0">
                    <span className="sr-only">Address</span>
                    <MapPin className="h-6 w-6 text-accent" />
                  </dt>
                  <dd>123 Tech Avenue, Silicon Valley, CA 94000</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex-shrink-0">
                    <span className="sr-only">Phone number</span>
                    <Phone className="h-6 w-6 text-accent" />
                  </dt>
                  <dd>
                    <a href="tel:+1 (234) 567-890" className="hover:text-primary">+1 (234) 567-890</a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="flex-shrink-0">
                    <span className="sr-only">Email</span>
                    <Mail className="h-6 w-6 text-accent" />
                  </dt>
                  <dd>
                    <a href="mailto:info@vsoft.com" className="hover:text-primary">info@vsoft.com</a>
                  </dd>
                </div>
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
