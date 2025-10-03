import { Briefcase, Code, Users, Calendar } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "../ui/card";

const services = [
  {
    icon: Code,
    title: "Real-Time Projects",
    description: "Gain hands-on experience by working on industry-standard projects, guided by expert mentors.",
  },
  {
    icon: Briefcase,
    title: "Internships",
    description: "Secure internships with our partner companies and get a foothold in the tech industry.",
  },
  {
    icon: Users,
    title: "Workshops",
    description: "Participate in specialized workshops to learn new skills and technologies from experts.",
  },
  {
    icon: Calendar,
    title: "Weekend Training",
    description: "Flexible weekend batches designed for working professionals and students.",
  },
];

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            More Than Just Courses
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide a complete ecosystem for your career growth.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader className="p-6">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="mt-4 font-headline text-lg font-semibold">{service.title}</CardTitle>
                <CardDescription className="mt-2 text-sm">{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
