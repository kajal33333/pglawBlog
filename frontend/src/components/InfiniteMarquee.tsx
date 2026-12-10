"use client";

import {
  Briefcase,
  Building2,
  FileCheck2,
  Gavel,
  Landmark,
  Scale,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { siteContent } from "@/data/siteContent";

const legalIcons = [
  Scale,
  Gavel,
  Landmark,
  ShieldCheck,
  Briefcase,
  ScrollText,
  Building2,
  FileCheck2,
];

export default function InfiniteMarquee() {
  const baseItems = siteContent.practiceAreas.items.map((item, idx) => ({
    label: item.title,
    Icon: legalIcons[idx % legalIcons.length],
  }));

  // Repeat items so the infinite loop is seamless on ultra-wide screens
  const marqueeTrack = [...baseItems, ...baseItems, ...baseItems, ...baseItems];

  return (
    <div
      aria-label="Legal Practice Highlights"
      className="relative overflow-hidden border-y border-white/10 bg-brand-primary-dark py-5 text-white select-none"
    >
      {/* Left & Right Luxury Edge Fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-brand-primary-dark to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-brand-primary-dark to-transparent sm:w-32" />

      <div className="animate-marquee flex w-max items-center gap-10 hover:[animation-play-state:paused]">
        {marqueeTrack.map(({ label, Icon }, index) => (
          <div
            key={`${label}-${index}`}
            className="flex items-center gap-3.5 text-xs font-semibold tracking-[0.22em] text-white/85 uppercase"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-accent/40 bg-brand-accent/10 text-brand-accent">
              <Icon className="h-4 w-4" />
            </span>
            <span>{label}</span>
            <span className="ml-6 h-1.5 w-1.5 rotate-45 bg-brand-accent/70" />
          </div>
        ))}
      </div>
    </div>
  );
}