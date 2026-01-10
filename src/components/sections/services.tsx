import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Droplet, Disc, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Premium Detail",
    description:
      "Complete interior and exterior rejuvenation. We bring back that showroom shine with our multi-stage process.",
    icon: Sparkles,
    price: "From $150",
  },
  {
    title: "Synthetic Oil Change",
    description:
      "High-performance synthetic oil replacement including filter change and multi-point safety inspection.",
    icon: Droplet,
    price: "From $89",
  },
  {
    title: "Brake Service",
    description:
      "Expert brake pad replacement and rotor resurfacing or replacement. Ensure your safety with our precision service.",
    icon: Disc,
    price: "From $199",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 px-4 md:px-8 bg-muted/30">
      <div className="container max-w-screen-2xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored automotive solutions delivered with precision and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group hover:shadow-lg transition-all border-primary/10 hover:border-primary/30"
            >
              <CardHeader>
                <div className="mb-4 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
                <div className="font-semibold text-lg">{service.price}</div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full group-hover:translate-x-1 transition-transform"
                  variant="ghost"
                  asChild
                >
                  <Link
                    href="#book"
                    className="w-full flex justify-between items-center"
                  >
                    Book Now <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
