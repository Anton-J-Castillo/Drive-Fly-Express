"use client";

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
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animated-section";

const services = [
  {
    title: "Premium Detail",
    description:
      "Complete interior and exterior rejuvenation. We bring back that showroom shine with our multi-stage process.",
    icon: Sparkles,
    price: "From $100",
    href: "#book",
    learnMoreHref: "/detailing",
    badge: "Most Popular",
    iconGradient: "from-primary/20 to-blue-500/10",
    iconColor: "text-primary",
  },
  {
    title: "Synthetic Oil Change",
    description:
      "High-performance synthetic oil replacement including filter change and multi-point safety inspection.",
    icon: Droplet,
    price: "From $89",
    href: "#book",
    iconGradient: "from-emerald-500/15 to-teal-500/10",
    iconColor: "text-emerald-500",
  },
  {
    title: "Brake Service",
    description:
      "Expert brake pad replacement and rotor resurfacing or replacement. Ensure your safety with our precision service.",
    icon: Disc,
    price: "From $199",
    href: "#book",
    iconGradient: "from-orange-500/15 to-red-500/10",
    iconColor: "text-orange-500",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Services() {
  return (
    <section id="services" className="py-24 px-4 md:px-8 bg-muted/30">
      <div className="container max-w-screen-2xl mx-auto">
        <AnimatedSection className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored automotive solutions delivered with precision and care.
          </p>
        </AnimatedSection>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative h-full"
            >
              {service.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground tracking-wider uppercase shadow-sm shadow-primary/30">
                  {service.badge}
                </div>
              )}
              <Card className={cn(
                "group h-full flex flex-col justify-between border-border/60 hover:border-primary/40 transition-all duration-300 hover:shadow-xl",
                service.badge && "ring-2 ring-primary/20 border-primary/30"
              )}>
                <div>
                  <CardHeader>
                    <div className={cn(
                      "mb-4 h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
                      service.iconGradient,
                      service.iconColor
                    )}>
                      <service.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                    <div className="flex items-baseline gap-1">
                      <span className="font-extrabold text-xl text-foreground">{service.price}</span>
                    </div>
                  </CardContent>
                </div>
                <CardFooter className="flex gap-2 pt-0">
                  {service.learnMoreHref && (
                    <Button className="flex-1" variant="outline" asChild>
                      <Link href={service.learnMoreHref}>Learn More</Link>
                    </Button>
                  )}
                  <Button
                    className={cn(
                      "transition-transform",
                      service.learnMoreHref ? "flex-1" : "w-full"
                    )}
                    variant={service.learnMoreHref ? "default" : "ghost"}
                    asChild
                  >
                    <Link
                      href={service.href}
                      className="flex justify-between items-center"
                    >
                      Book Now <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
