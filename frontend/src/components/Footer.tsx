


// import Link from "next/link";
// import { ArrowRight, ArrowUpRight } from "lucide-react";
// import { siteContent } from "@/data/siteContent";
// import { BackToTop, DisclaimerControl } from "@/components/FooterControls";

// function SocialMark({ label }: { label: string }) {
//   if (label === "Instagram") {
//     return (
//       <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
//         <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" stroke="currentColor" strokeWidth="1.8" />
//         <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
//         <circle cx="17.8" cy="6.5" r="1.1" fill="currentColor" />
//       </svg>
//     );
//   }

//   return (
//     <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
//       <path d="M5.2 3.5a2.05 2.05 0 1 0 0 4.1 2.05 2.05 0 0 0 0-4.1ZM3.5 9h3.4v11.5H3.5V9Zm5.6 0h3.26v1.57h.05c.45-.86 1.56-1.77 3.2-1.77 3.43 0 4.07 2.26 4.07 5.2v6.5h-3.4v-5.77c0-1.38-.03-3.16-1.93-3.16-1.94 0-2.24 1.51-2.24 3.06v5.87H9.1V9Z" />
//     </svg>
//   );
// }

// function ColumnHeading({ children }: { children: React.ReactNode }) {
//   return (
//     <div>
//       <h3 className="text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
//         {children}
//       </h3>
//       <span className="mt-3 block h-px w-8 bg-brand-accent/60" />
//     </div>
//   );
// }

// export default function Footer() {
//   const addressLines = siteContent.contact.addressLines ?? [siteContent.contact.address];

//   return (
//     <footer className="relative bg-brand-primary-dark text-white">
//       {/* Top golden accent line */}
//       <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-brand-accent to-transparent" />

//       <div className="mx-auto max-w-7xl px-6 pt-14 pb-6 lg:px-10">
//         <div className="grid gap-10 lg:grid-cols-12">
//           {/* Stay Updated */}
//           <div className="lg:col-span-5">
//           <h2 className="text-2xl font-semibold tracking-[0.18em] text-white uppercase lg:text-3xl">
//   Stay <span className="text-brand-accent">Updated</span>
// </h2>
//             <span className="mt-3 block h-px w-12 bg-brand-accent/70" />

//             <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
//               Sign up to receive our newsletter and updates
//             </p>

//             <Link
//               href="/contact"
//               className="group mt-5 inline-flex items-center gap-3 border border-brand-accent px-6 py-2.5 text-sm font-medium tracking-wide text-white uppercase transition-colors duration-300 hover:bg-brand-accent hover:text-brand-primary-dark"
//             >
//               Subscribe
//               <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
//             </Link>

//             <div className="mt-8 flex items-center gap-3">
//               {siteContent.brand.socialLinks.map(({ label, href }) => (
//                 <a
//                   key={label}
//                   href={href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label={`Visit PG Law Office on ${label}`}
//                   className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/60 hover:bg-brand-accent hover:text-brand-primary-dark"
//                 >
//                   <span className="transition-transform duration-300 group-hover:scale-110">
//                     <SocialMark label={label} />
//                   </span>
//                 </a>
//               ))}
//             </div>

//             <DisclaimerControl />
//           </div>

//           {/* Navigation */}
//           <div className="lg:col-span-3 lg:pl-6">
//             <ColumnHeading>Navigation</ColumnHeading>
//             <ul className="mt-5 space-y-2.5 text-sm text-white/75">
//               {siteContent.navigation.map((item) => (
//                 <li key={item.href}>
//                   <Link
//                     href={item.href}
//                     className="group inline-flex items-center gap-2 transition-all duration-300 hover:translate-x-1 hover:text-white"
//                   >
//                     <span className="h-px w-0 bg-brand-accent transition-all duration-300 group-hover:w-3" />
//                     {item.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Office details with PGLAW watermark */}
//           <div className="relative pb-16 lg:col-span-4 lg:pb-20">
//           <span
//   aria-hidden="true"
//   className="pointer-events-none absolute -bottom-6 -left-3 flex items-end font-serif text-[5.5rem] leading-[0.8] font-medium tracking-[-0.07em] whitespace-nowrap select-none lg:-bottom-9 lg:-left-4 lg:text-[7.5rem]"
// >
//   <span className="text-brand-accent/30">PG</span>
//   <span className="text-white/[0.1]">LAW</span>
// </span>

//             <div className="relative z-10">
//               <ColumnHeading>Office Details</ColumnHeading>
//               <div className="mt-5 space-y-2.5 text-sm text-white/90">
//                 {addressLines.map((line) => (
//                   <p key={line}>{line}</p>
//                 ))}
//                 <p>
//                   <a
//                     href={`tel:${siteContent.contact.phone.replaceAll(" ", "")}`}
//                     className="transition-colors hover:text-brand-accent"
//                   >
//                     {siteContent.contact.phone}
//                   </a>
//                 </p>
//                 <p>
//                   <a
//                     href={`mailto:${siteContent.contact.email}`}
//                     className="break-all transition-colors hover:text-brand-accent"
//                   >
//                     {siteContent.contact.email}
//                   </a>
//                 </p>
//                 <p className="pt-1">
//                   <Link
//                     href="/contact"
//                     className="group inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors hover:text-brand-accent"
//                   >
//                     Contact Us
//                     <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                   </Link>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom bar */}
//         <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row sm:items-center">
//           <p>&copy; 2026 {siteContent.brand.name}. All rights reserved.</p>
//           <span className="sm:pr-20">{siteContent.brand.domain}</span>
//         </div>
//       </div>

//       {/* Yellow back-to-top square, bottom right */}
//       <BackToTop className="absolute right-6 bottom-4 z-20 lg:right-10" />
//     </footer>
//   );
// }



import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { BackToTop, DisclaimerControl } from "@/components/FooterControls";

function SocialMark({ label }: { label: string }) {
  if (label === "Instagram") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-4 w-4"
      >
        <rect
          x="3.25"
          y="3.25"
          width="17.5"
          height="17.5"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="17.8"
          cy="6.5"
          r="1.1"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path d="M5.2 3.5a2.05 2.05 0 1 0 0 4.1 2.05 2.05 0 0 0 0-4.1ZM3.5 9h3.4v11.5H3.5V9Zm5.6 0h3.26v1.57h.05c.45-.86 1.56-1.77 3.2-1.77 3.43 0 4.07 2.26 4.07 5.2v6.5h-3.4v-5.77c0-1.38-.03-3.16-1.93-3.16-1.94 0-2.24 1.51-2.24 3.06v5.87H9.1V9Z" />
    </svg>
  );
}

function ColumnHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
        {children}
      </h3>

      <span className="mt-3 block h-px w-8 bg-brand-accent/60" />
    </div>
  );
}

export default function Footer() {
  const addressLines: string[] = siteContent.contact.address
    ? [siteContent.contact.address]
    : [];

  return (
    <footer className="relative bg-brand-primary-dark text-white">
      {/* Top golden accent line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-brand-accent to-transparent" />

      <div className="mx-auto max-w-7xl px-6 pt-14 pb-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Stay Updated */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold tracking-[0.18em] text-white uppercase lg:text-3xl">
              Stay <span className="text-brand-accent">Updated</span>
            </h2>

            <span className="mt-3 block h-px w-12 bg-brand-accent/70" />

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Sign up to receive our newsletter and updates
            </p>

            <Link
              href="/contact"
              className="group mt-5 inline-flex items-center gap-3 border border-brand-accent px-6 py-2.5 text-sm font-medium tracking-wide text-white uppercase transition-colors duration-300 hover:bg-brand-accent hover:text-brand-primary-dark"
            >
              Subscribe

              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <div className="mt-8 flex items-center gap-3">
              {siteContent.brand.socialLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit PG Law Office on ${label}`}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/60 hover:bg-brand-accent hover:text-brand-primary-dark"
                >
                  <span className="transition-transform duration-300 group-hover:scale-110">
                    <SocialMark label={label} />
                  </span>
                </a>
              ))}
            </div>

            <DisclaimerControl />
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 lg:pl-6">
            <ColumnHeading>Navigation</ColumnHeading>

            <ul className="mt-5 space-y-2.5 text-sm text-white/75">
              {siteContent.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-px w-0 bg-brand-accent transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office details with PGLAW watermark */}
          <div className="relative pb-16 lg:col-span-4 lg:pb-20">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -left-3 flex items-end font-serif text-[5.5rem] leading-[0.8] font-medium tracking-[-0.07em] whitespace-nowrap select-none lg:-bottom-9 lg:-left-4 lg:text-[7.5rem]"
            >
              <span className="text-brand-accent/30">PG</span>
              <span className="text-white/[0.1]">LAW</span>
            </span>

            <div className="relative z-10">
              <ColumnHeading>Office Details</ColumnHeading>

              <div className="mt-5 space-y-2.5 text-sm text-white/90">
                {addressLines.map((line: string, index: number) => (
                  <p key={index}>{line}</p>
                ))}

                <p>
                  <a
                    href={`tel:${siteContent.contact.phone.replaceAll(" ", "")}`}
                    className="transition-colors hover:text-brand-accent"
                  >
                    {siteContent.contact.phone}
                  </a>
                </p>

                <p>
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="break-all transition-colors hover:text-brand-accent"
                  >
                    {siteContent.contact.email}
                  </a>
                </p>

                <p className="pt-1">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors hover:text-brand-accent"
                  >
                    Contact Us

                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {siteContent.brand.name}. All rights reserved.
          </p>

          <span className="sm:pr-20">
            {siteContent.brand.domain}
          </span>
        </div>
      </div>

      {/* Back to top */}
      <BackToTop className="absolute right-6 bottom-4 z-20 lg:right-10" />
    </footer>
  );
}