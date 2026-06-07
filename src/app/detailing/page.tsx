"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  CheckCircle2,
  Car,
  Truck,
  Star,
  Clock,
  Compass,
} from "lucide-react";
import { motion } from "framer-motion";

const pricingOptions = [
  {
    title: "Regular",
    price: "$100",
    description: "Sedans, Coupes, and Small Hatchbacks",
    icon: Car,
    features: [
      "Placeholder",
      "Placeholder",
      "Placeholder",
      "Placeholder",
      "Placeholder",
      "Placeholder",
    ],
    highlight: false,
  },
  {
    title: "SUV",
    price: "$130",
    description: "Crossovers, CUVs, and Mid-size SUVs",
    icon: Compass,
    features: [
      "Placeholder",
      "Placeholder",
      "Placeholder",
      "Placeholder",
      "Placeholder",
      "Placeholder",
    ],
    highlight: true,
  },
  {
    title: "Trucks & Large SUVs",
    price: "$150",
    description: "Full-Size Trucks, 3-Row SUVs, and Vans",
    icon: Truck,
    features: [
      "Placeholder",
      "Placeholder",
      "Placeholder",
      "Placeholder",
      "Placeholder",
      "Placeholder",
    ],
    highlight: false,
  },
];

const cardContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const featureVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, delay: i * 0.07, ease: "easeOut" as const },
  }),
};

export default function DetailingPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground pb-20">
      {/* Background patterns */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 top-0 right-0 -z-10 h-[300px] bg-gradient-to-b from-primary/10 to-transparent blur-3xl" />

      <div className="container max-w-6xl mx-auto px-4 pt-8 md:pt-12">

        {/* Navigation / Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Link
            href="/"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
          >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </motion.div>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Star className="w-3.5 h-3.5 fill-current" />
            Premium Service Detail
          </motion.div>

          <motion.h1
            className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            Premium Auto{" "}
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Detailing
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            Our multi-stage detailing process is designed to restore and maintain
            your vehicle&apos;s original brilliance, inside and out.
          </motion.p>
        </div>

        {/* Vehicle Options / Pricing Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 items-stretch"
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {pricingOptions.map((option) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={option.title}
                variants={cardVariants}
                whileHover={{ y: option.highlight ? -6 : -4, transition: { duration: 0.22 } }}
                className={`relative flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-sm transition-shadow duration-300 ${
                  option.highlight
                    ? "border-primary ring-2 ring-primary/20 scale-100 md:scale-[1.03] hover:shadow-2xl hover:shadow-primary/10"
                    : "border-border/50 hover:border-primary/30 hover:shadow-lg"
                }`}
              >
                {option.highlight && (
                  <motion.div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground tracking-wider uppercase"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                  >
                    Most Popular
                  </motion.div>
                )}

                <div className="space-y-6">
                  {/* Option Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold">{option.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {option.description}
                      </p>
                    </div>
                    <div className={`p-3 rounded-xl ${
                      option.highlight ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold tracking-tight">
                      {option.price}
                    </span>
                    <span className="text-sm text-muted-foreground font-medium">
                      / service
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-border/50" />

                  {/* Features List */}
                  <ul className="space-y-3">
                    {option.features.map((feat, index) => (
                      <motion.li
                        key={index}
                        custom={index}
                        variants={featureVariants}
                        className="flex items-start gap-2.5 text-sm"
                      >
                        <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${
                          option.highlight ? "text-primary" : "text-emerald-500"
                        }`} />
                        <span className={feat.startsWith("Everything") ? "font-semibold text-primary" : "text-muted-foreground"}>
                          {feat}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Button
                    className="w-full h-11"
                    variant={option.highlight ? "default" : "outline"}
                    asChild
                  >
                    <Link href="/#book">Book {option.title} Now</Link>
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center bg-gradient-to-r from-primary/10 to-blue-600/10 rounded-3xl border border-primary/20 p-8 md:p-12 space-y-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h2
            className="text-2xl md:text-3xl font-extrabold tracking-tight"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            Ready to give your vehicle a showroom shine?
          </motion.h2>
          <motion.p
            className="max-w-xl mx-auto text-muted-foreground text-sm md:text-base"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.28 }}
          >
            Appointments fill up fast. Lock in your service date today. We provide
            free local pick-up and delivery.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button size="lg" className="px-8" asChild>
              <Link href="/#book">Book Appointment Now</Link>
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <Link href="/" className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4" /> View Other Services
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
