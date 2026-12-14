// "use client";

// import { useRef } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
// import { ArrowRight, Gavel, Scale, ShieldCheck } from "lucide-react";
// import { siteContent } from "@/data/siteContent";

// export default function HeroSection() {
//   const containerRef = useRef<HTMLElement>(null);
//   const reduceMotion = useReducedMotion();
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end start"],
//   });

//   const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
//   const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

//   return (
//     <section
//       id="top"
//       ref={containerRef}
//       className="relative flex min-h-[96svh] items-center overflow-hidden bg-brand-primary-dark pt-32 pb-20 lg:pt-36 lg:pb-24"
//     >
//       {/* Background Video + Animated Ken Burns Fallback Layer */}
//       <motion.div
//         style={{ y: reduceMotion ? 0 : mediaY }}
//         className="pointer-events-none absolute inset-0 -top-12 -bottom-12"
//       >
//         {/* Animated High-Res Architectural Image (Visible while video loads or if video file is omitted) */}
//         <motion.div
//           animate={reduceMotion ? undefined : { scale: [1, 1.07, 1] }}
//           transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
//           className="relative h-full w-full"
//         >
//           <Image
//              src={siteContent.hero.imageSrc}
//             alt={siteContent.hero.imageAlt}
//             fill
//             priority
//             sizes="100vw"
//             className="object-cover object-center opacity-35"
//           />
//         </motion.div>

//         {/* Muted cinematic legal video, with the still image above as its fallback. */}
//         <div className="absolute inset-0">
//   <video
//     autoPlay
//     loop
//     muted
//     playsInline
//     preload="auto"
//      poster={siteContent.hero.imageSrc}
//     className="absolute inset-0 h-full w-full object-cover"
//   >
//     <source src="/videos/dll cc.mp4" type="video/mp4" />
//   </video>

//   {/* Full Black Overlay */}
//   <div className="absolute inset-0 bg-black/30"></div>
// </div>


//         {/* Deep Brand Gradient Overlay */}
//         <div
//           className="absolute inset-0"
//           style={{
//             background:
//               "linear-gradient(105deg, rgba(7,17,31,.80) 0%, rgba(7,17,31,.50) 54%, rgba(7,17,31,.58) 100%)",
//           }}
//         />
//         <div className="ambient-breathe pointer-events-none absolute -top-32 right-[8%] h-[34rem] w-[34rem] rounded-full bg-brand-accent/10 blur-[110px]" />
//         <div className="ambient-float-delayed pointer-events-none absolute right-[32%] bottom-[12%] h-36 w-36 rounded-full bg-brand-accent/10 blur-[70px]" />
//       </motion.div>

//       {/* Main Content */}
//       <motion.div
//         style={{ opacity: reduceMotion ? 1 : textOpacity }}
//         className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10"
//       >
//         {/* Left 7 Columns: Bold Editorial Headline */}
//         <div className="lg:col-span-7">
//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="mb-7 inline-flex items-center gap-3 rounded-full border border-brand-accent/35 bg-brand-primary-dark/30 px-5 py-2 backdrop-blur-md"
//           >
//             <Scale className="h-4 w-4 text-brand-accent" />
//             <span className="text-xs font-semibold tracking-[0.24em] text-white uppercase">
//               {siteContent.hero.eyebrow}
//             </span>
//           </motion.div>

//           <motion.h1
//             initial={reduceMotion ? false : { opacity: 0, y: 26 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
//             className="max-w-3xl font-serif text-[clamp(2.3rem,4.4vw,4.3rem)] leading-[1.08] font-medium tracking-[-.02em] text-white"
//           >
//             {siteContent.hero.headline}
//           </motion.h1>

//           <motion.p
//             initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.75, delay: 0.25 }}
//             className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg"
//           >
//             {siteContent.hero.subheadline}
//           </motion.p>

//           <motion.div
//             initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7, delay: 0.38 }}
//             className="mt-10 flex flex-wrap items-center gap-4"
//           >
//             <Link
//               href={siteContent.hero.primaryCta.href}
//               className="group inline-flex items-center gap-4 rounded-full bg-brand-accent px-7 py-4 text-[10px] font-bold tracking-[0.18em] text-brand-primary-dark uppercase shadow-[0_12px_32px_rgba(196,164,106,.2)] transition-all duration-500 hover:-translate-y-1 hover:bg-white"
//             >
//               <span>{siteContent.hero.primaryCta.label}</span>
//               <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
//             </Link>

//             <Link
//               href={siteContent.hero.secondaryCta.href}
//               className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.04] px-7 py-4 text-[10px] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-brand-accent hover:bg-white/10"
//             >
//               <span>{siteContent.hero.secondaryCta.label}</span>
//             </Link>
//           </motion.div>
//         </div>

//         {/* Right 5 Columns: Animated Architectural Legal Emblem Frame */}
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 18 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.85, delay: 0.28 }}
//           className="lg:col-span-5"
//         >
//           <div className="ambient-float relative rounded-3xl border border-white/10 bg-white/[0.055] p-7 shadow-[0_30px_100px_rgba(0,0,0,.28)] backdrop-blur-2xl sm:p-9">
//             <div className="flex items-center justify-between pb-5">
//               <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
//                   <Gavel className="h-5 w-5" />
//                 </div>
//                 <div>
//                   <p className="font-serif text-lg font-semibold text-white">
//                     {siteContent.brand.name}
//                   </p>
//                   <p className="text-xs tracking-wider text-white/60">
//                     {siteContent.brand.domain}
//                   </p>
//                 </div>
//               </div>
//               <ShieldCheck className="h-6 w-6 text-brand-accent" />
//             </div>

//             <div className="mt-6 space-y-4">
//               {siteContent.practiceAreas.items.map((item, i) => (
//                 <Link
//                   key={item.id}
//                   href="/services"
//                   className="group flex items-center justify-between rounded-xl px-4 py-4 transition-all duration-500 hover:bg-white/[0.07]"
//                 >
//                   <div className="flex items-center gap-3">
//                     <span className="font-serif text-sm font-bold text-brand-accent">
//                       0{i + 1}
//                     </span>
//                     <span className="line-clamp-1 text-sm font-medium text-white/90">
//                       {item.title}
//                     </span>
//                   </div>
//                   <ArrowRight className="h-4 w-4 shrink-0 text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-accent" />
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }




"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Gavel, Scale, ShieldCheck } from "lucide-react";
import { siteContent } from "@/data/siteContent";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-[96svh] items-center overflow-hidden bg-brand-primary-dark pt-32 pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Background Video */}
      <motion.div
        style={{ y: reduceMotion ? 0 : mediaY }}
        className="pointer-events-none absolute inset-0 -top-12 -bottom-12"
      >
        {/* Background Video */}
        <div className="absolute inset-0">
          {/* <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="PG Law Office background video"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/pglaw-video.mp4" type="video/mp4" />
          </video> */}

<video
  autoPlay
  loop
  muted
  playsInline
  preload="auto"
  className="absolute inset-0 h-full w-full object-cover"
>
  <source src="/videos/pglaw-video.mp4" type="video/mp4" />
</video>
        </div>

        {/* Full Black Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Deep Brand Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(7,17,31,.80) 0%, rgba(7,17,31,.50) 54%, rgba(7,17,31,.58) 100%)",
          }}
        />

        <div className="ambient-breathe pointer-events-none absolute -top-32 right-[8%] h-[34rem] w-[34rem] rounded-full bg-brand-accent/10 blur-[110px]" />

        <div className="ambient-float-delayed pointer-events-none absolute right-[32%] bottom-[12%] h-36 w-36 rounded-full bg-brand-accent/10 blur-[70px]" />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: reduceMotion ? 1 : textOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10"
      >
        {/* Left 7 Columns: Headline */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-brand-accent/35 bg-brand-primary-dark/30 px-5 py-2 backdrop-blur-md"
          >
            <Scale className="h-4 w-4 text-brand-accent" />
            <span className="text-xs font-semibold tracking-[0.24em] text-white uppercase">
              {siteContent.hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-3xl font-serif text-[clamp(2.3rem,4.4vw,4.3rem)] leading-[1.08] font-medium tracking-[-.02em] text-white"
          >
            {siteContent.hero.headline}
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg"
          >
            {siteContent.hero.subheadline}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href={siteContent.hero.primaryCta.href}
              className="group inline-flex items-center gap-4 rounded-full bg-brand-accent px-7 py-4 text-[10px] font-bold tracking-[0.18em] text-brand-primary-dark uppercase shadow-[0_12px_32px_rgba(196,164,106,.2)] transition-all duration-500 hover:-translate-y-1 hover:bg-white"
            >
              <span>{siteContent.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href={siteContent.hero.secondaryCta.href}
              className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.04] px-7 py-4 text-[10px] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-brand-accent hover:bg-white/10"
            >
              <span>{siteContent.hero.secondaryCta.label}</span>
            </Link>
          </motion.div>
        </div>

        {/* Right 5 Columns: Practice Areas */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.28 }}
          className="lg:col-span-5"
        >
          <div className="ambient-float relative rounded-3xl border border-white/10 bg-white/[0.055] p-7 shadow-[0_30px_100px_rgba(0,0,0,.28)] backdrop-blur-2xl sm:p-9">
            <div className="flex items-center justify-between pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
                  <Gavel className="h-5 w-5" />
                </div>

                <div>
                  <p className="font-serif text-lg font-semibold text-white">
                    {siteContent.brand.name}
                  </p>
                  <p className="text-xs tracking-wider text-white/60">
                    {siteContent.brand.domain}
                  </p>
                </div>
              </div>

              <ShieldCheck className="h-6 w-6 text-brand-accent" />
            </div>

            <div className="mt-6 space-y-4">
              {siteContent.practiceAreas.items.map((item, i) => (
                <Link
                  key={item.id}
                  href="/services"
                  className="group flex items-center justify-between rounded-xl px-4 py-4 transition-all duration-500 hover:bg-white/[0.07]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-sm font-bold text-brand-accent">
                      0{i + 1}
                    </span>

                    <span className="line-clamp-1 text-sm font-medium text-white/90">
                      {item.title}
                    </span>
                  </div>

                  <ArrowRight className="h-4 w-4 shrink-0 text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-accent" />
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
