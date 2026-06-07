"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown, ShieldCheck, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { value: "20+", label: "Vehicles Detailed" },
  { value: "5.0★", label: "Average Rating" },
  { value: "Same Day", label: "Service Available" },
];

const trustBadges = [
  { icon: ShieldCheck, label: "Fully Insured" },
  { icon: Star, label: "5-Star Rated" },
  { icon: Zap, label: "Local & Fast" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden bg-background px-4 md:px-8 text-center">
      {/* Grid pattern */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:28px_28px]" />

      {/* Radial gradient orbs */}
      <div className="absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-primary/20 to-transparent blur-3xl rounded-full" />
      <div className="absolute -z-10 bottom-0 left-1/4 w-[300px] h-[300px] bg-blue-500/10 blur-3xl rounded-full" />
      <div className="absolute -z-10 bottom-0 right-1/4 w-[300px] h-[300px] bg-primary/10 blur-3xl rounded-full" />

      <div className="max-w-4xl space-y-8">
        {/* Trust badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {trustBadges.map((badge) => (
            <span
              key={badge.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm"
            >
              <badge.icon className="h-3.5 w-3.5" />
              {badge.label}
            </span>
          ))}
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-5xl font-extrabold tracking-tight lg:text-7xl leading-[1.08]">
            Premium Care for{" "}
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Your Vehicle
            </span>
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          className="mx-auto max-w-[640px] text-lg text-muted-foreground md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          Experience the ultimate in automotive luxury. From precision detailing
          to essential maintenance — your drive, always exceptional.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button
            size="lg"
            className="h-12 w-full sm:w-auto px-8 text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow"
            asChild
          >
            <Link href="#book">
              Book Service <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 w-full sm:w-auto px-8 text-base"
            asChild
          >
            <Link href="#services">View Services</Link>
          </Button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-6 pt-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
            >
              <span className="text-2xl font-extrabold tracking-tight text-foreground">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground font-medium mt-0.5">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
