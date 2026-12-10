"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteContent } from "@/data/siteContent";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-brand-accent-soft bg-white/95 py-3 shadow-md backdrop-blur-xl"
          : "border-b border-white/10 bg-brand-primary-dark/45 py-5 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Original Unmodified Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-transform duration-300 hover:scale-[1.02] sm:gap-3"
          aria-label={siteContent.brand.name}
        >
          <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full  p-1 shadow-sm">
            <span className="relative h-full w-full">
              <Image
                src={siteContent.brand.logoSrc}
                alt={siteContent.brand.logoAlt}
                fill
                className="object-contain"
                priority
              />
            </span>
          </span>
          <span className={`font-serif text-[12px] font-semibold tracking-wide transition-colors sm:text-base ${scrolled ? "text-brand-primary" : "text-white"}`}>
            {siteContent.brand.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-2 lg:flex">
          {siteContent.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3.5 py-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-accent/10 hover:text-brand-accent ${
                pathname === item.href ? "text-brand-accent" : scrolled ? "text-neutral-800" : "text-white/90"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className={`group inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-[12px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 ${
              scrolled
                ? "bg-brand-primary text-white shadow-sm hover:bg-brand-primary-dark"
                : "bg-brand-accent text-white shadow-md hover:bg-white hover:text-brand-primary"
            }`}
          >
            <span>Consultation</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors lg:hidden ${
            scrolled
              ? "border-brand-accent-soft text-brand-primary"
              : "border-white/20 text-white"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-brand-accent-soft bg-white lg:hidden"
          >
            <nav className="flex flex-col space-y-1 px-6 py-6">
              {siteContent.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-neutral-100 py-3 text-xs font-semibold tracking-[0.18em] text-neutral-800 uppercase hover:text-brand-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-brand-primary px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase"
              >
                Schedule Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
