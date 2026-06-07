"use client";

import Link from "next/link";
import Image from "next/image";
import { Sparkles, Phone, MapPin, Instagram, Facebook } from "lucide-react";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Our Team", href: "#team" },
  { label: "Reviews", href: "#reviews" },
  { label: "Book Now", href: "#book" },
  { label: "Detailing Packages", href: "/detailing" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-card">
      {/* Gradient top accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container max-w-screen-2xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <Image
                src="/autologo.png"
                alt="Temecula Auto Detailing Logo"
                width={36}
                height={36}
                className="rounded-full"
              />
              <span className="font-bold text-lg tracking-tight">
                Temecula Auto Detailing
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[240px]">
              Premium automotive care delivered with precision and passion. Temecula&apos;s most trusted detail shop.
            </p>
            <div className="flex gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-lg border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-lg border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links column */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wide uppercase text-muted-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="h-1 w-1 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wide uppercase text-muted-foreground">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary/70" />
                Temecula, CA
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0 text-primary/70" />
                Available by booking
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 shrink-0 text-primary/70" />
                Free local pickup &amp; delivery
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Temecula Auto Detailing. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with care in Temecula, CA
          </span>
        </div>
      </div>
    </footer>
  );
}
