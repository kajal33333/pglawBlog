"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock3, Filter, Mail, MapPin, Phone, Search, UserRound } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import axiosInstance from "@/utils/axiosInstance";
import { Fileurl } from "@/utils/constants";

const ease = [.22, 1, .36, 1] as const;
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .65, delay, ease }}>{children}</motion.div>;
}
function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="mb-12 max-w-3xl"><p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.23em] text-brand-accent">{eyebrow}</p><h2 className="font-serif text-4xl leading-tight text-brand-primary sm:text-6xl">{title}</h2>{copy && <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-600">{copy}</p>}</div>;
}

export function AboutContent() {
  const timeline = [
    ["2014", "Foundation", "PG Law Office established by Adv. Pranav Gupta"],
    ["2017", "Supreme Court Practice", "Began practice before the Supreme Court of India"],
    ["2019", "CREDAI Partnership", "Became trusted advisor to top real estate groups & CREDAI"],
    ["2022", "Team Expansion", "Expanded team with specialized associates"],
    ["2025", "Continued Excellence", "100+ clients served with unwavering integrity"],
  ];
  const values = [
    ["Integrity", "We uphold the highest ethical standards in all our professional dealings, ensuring transparency and honesty in every client relationship."],
    ["Excellence", "We strive for excellence in every aspect of our practice, from legal research to client service, ensuring superior outcomes."],
    ["Partnership", "We view our clients as partners, working collaboratively to understand their unique needs and deliver tailored legal solutions."],
  ];
  return <>
    <section className="bg-white py-20 sm:py-28"><div className="mx-auto max-w-6xl px-6 sm:px-10"><SectionHeading eyebrow="Our story" title="Meet Our Founder" copy="Adv. Pranav Gupta — Advocate & Founder of PG Law Offices." /><div className="grid items-center gap-12 lg:grid-cols-2">
    <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-2xl bg-[#f5f3ef]">
  <Image
    src="/images/pranav.jpeg"
    alt="Adv. Pranav Gupta, Founder"
    fill
    sizes="380px"
    className="object-cover"
    style={{
      objectPosition: "50% 10%",
      transform: "scale(1.25)",
      transformOrigin: "50% 10%",
    }}
  />
</Reveal>
    
    
    <Reveal delay={.1}><h3 className="font-serif text-3xl text-brand-primary sm:text-4xl">
      Adv. Pranav Gupta</h3><p className="mt-2 text-sm font-semibold text-brand-accent">Advocate & Founder of PG Law Offices</p><div className="mt-8 space-y-6">{[["Education", "Symbiosis International University, BBA LLB — Focus: International Law and Legal Studies"], ["Experience", "10+ years of legal practice with expertise in litigation and advisory solutions"], ["Recognition", "Trusted advisor to top real estate groups & CREDAI members"], ["Approach", "Combines deep legal expertise with strategic business acumen to deliver comprehensive solutions"]].map(([a, b]) => <div key={a} className="border-l border-brand-accent pl-5"><h4 className="font-serif text-lg text-brand-primary">{a}</h4><p className="mt-1 text-sm leading-6 text-neutral-600">{b}</p></div>)}
      </div></Reveal></div></div></section>

    <section className="bg-surface-paper py-20 sm:py-28"><div className="mx-auto max-w-5xl px-6 text-center sm:px-10"><SectionHeading eyebrow="Our philosophy" title="Outcomes that matter" /><blockquote className="font-serif text-2xl leading-relaxed text-brand-primary sm:text-4xl">“{siteContent.philosophy.statement}”</blockquote><p className="mt-7 text-[10px] font-bold uppercase tracking-[.2em] text-brand-accent">— Adv. Pranav Gupta, Founder</p></div></section>
    <section className="bg-white py-20 sm:py-28"><div className="mx-auto max-w-5xl px-6 sm:px-10"><SectionHeading eyebrow="Our journey" title="Key milestones in our firm's evolution" /><div className="grid gap-x-12 sm:grid-cols-2">{timeline.map(([year, title, description], i) => <Reveal key={year} delay={i * .05} className="grid grid-cols-[70px_1fr] gap-5 border-t border-brand-accent-soft py-7"><span className="font-serif text-2xl text-brand-accent">{year}</span><div><h3 className="font-serif text-xl text-brand-primary">{title}</h3><p className="mt-2 text-sm leading-6 text-neutral-600">{description}</p></div></Reveal>)}</div></div></section>
    <section className="bg-brand-primary-dark py-20 text-white sm:py-28"><div className="mx-auto max-w-6xl px-6 sm:px-10"><SectionHeading eyebrow="Our values" title="The principles that guide everything we do" /><div className="grid gap-8 md:grid-cols-3">{values.map(([title, copy], i) => <Reveal key={title} delay={i * .08} className="border-t border-white/20 pt-6"><span className="text-xs text-brand-accent">0{i + 1}</span><h3 className="mt-5 font-serif text-2xl">{title}</h3><p className="mt-3 text-sm leading-7 text-white/65">{copy}</p></Reveal>)}</div></div></section>
  </>;
}

const team = [
  {
    name: "Pranav Gupta",
    title: "Advocate & Founder",
    imageSrc: "/images/pranav.jpeg",
    focus: "50% 1%",
    zoom: 1.3,
    education: "Symbiosis International University, BBA LLB",
    specialization: "International Law and Legal Studies",
    bio: "With over 10 years of experience, Pranav Gupta has established himself as a trusted advisor in complex legal matters. His expertise spans insolvency, real estate litigation, and commercial disputes, with a particular focus on cases before NCLT, NCLAT, and the Supreme Court."
  },
  { name: "Unnati Chauhan", title: "Associate", imageSrc: "/images/unnati.jpeg", zoom: 1.3, focus: "50% 40%", education: "The ICFAI University, BBA LLB (H)", specialization: "Arbitration & Litigation", bio: "Unnati brings specialized expertise in arbitration and litigation matters. Her meticulous approach to legal research and case preparation has contributed significantly to the firm's success in complex commercial disputes." },
  { name: "Sanchita Jain", title: "Associate", imageSrc: "/images/sanchita.jpeg", zoom: 1.3, focus: "50% 28%", education: "Amity University, B.Com LLB (H)", specialization: "Corporate Litigation", bio: "As a promising associate, Sanchita demonstrates exceptional dedication to corporate litigation and legal research. Her fresh perspective and attention to detail make her an invaluable member of our team." },
  { name: "Ansh Kulshreshtha", title: "Associate", imageSrc: "/images/ansh.png", zoom: 1.3, focus: "50% 40%", education: "Amity University, B.Com LLB (H)", specialization: "Corporate & Commercial Litigation", bio: "Ansh contributes to corporate and commercial litigation matters, with a focus on legal research, case preparation, and strategic dispute resolution. His analytical approach and dedication support the firm's commitment to effective legal solutions." },
];

export function AttorneysContent() {
  const strengths = [
    [
      "Diverse Expertise",
      "Our team covers all major practice areas with specialized knowledge and complementary skills.",
    ],
    [
      "Proven Track Record",
      "Successful representation in high-profile cases across various courts and tribunals.",
    ],
    [
      "Continuous Learning",
      "We stay current with evolving legal landscapes and emerging practice areas.",
    ],
  ];

  return (
    <>
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <SectionHeading
            eyebrow="Legal team"
            title="Experienced professionals dedicated to your success"
            copy="Our team combines diverse expertise and shared commitment to delivering exceptional legal services. Each member brings unique skills and perspectives, ensuring comprehensive coverage of our clients' legal needs across all practice areas."
          />

          <div className="space-y-20">
            {team.map((m, i) => (
              <Reveal
                key={m.name}
                className="grid items-center gap-10 border-t border-brand-accent-soft pt-10 lg:grid-cols-2 lg:gap-16"
              >
                <div className={i % 2 ? "lg:order-2" : ""}>

                  <div className="relative mx-auto h-[460px] w-full max-w-[370px] overflow-hidden rounded-2xl bg-surface-paper shadow-[0_20px_50px_-20px_rgba(0,0,0,.25)]">
                    <Image
                      src={m.imageSrc}
                      alt={`${m.name}, ${m.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 370px"
                      className="object-cover"
                      style={{ objectPosition: m.focus, transform: `scale(${m.zoom})`, transformOrigin: m.focus }}
                    />
                  </div>

                </div>

                <div className={i % 2 ? "lg:order-1" : ""}>
                  <p className="text-[10px] font-bold uppercase tracking-[.2em] text-brand-accent">{m.title}</p>
                  <h2 className="mt-3 font-serif text-4xl text-brand-primary sm:text-5xl">{m.name}</h2>
                  <div className="mt-7 grid gap-5 border-y border-brand-accent-soft py-6 sm:grid-cols-2">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[.18em] text-neutral-400">Education</p>
                      <p className="mt-2 text-sm leading-6 text-brand-primary">{m.education}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[.18em] text-neutral-400">Specialization</p>
                      <p className="mt-2 text-sm leading-6 text-brand-primary">{m.specialization}</p>
                    </div>
                  </div>
                  <p className="mt-7 text-sm leading-7 text-neutral-600">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Collective Strengths */}
      <section className="bg-surface-paper py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <SectionHeading
            eyebrow="Collective strengths"
            title="What sets our team apart"
          />

          <div className="grid gap-8 md:grid-cols-3">
            {strengths.map(([title, copy], i) => (
              <Reveal
                key={title}
                delay={i * 0.08}
                className="border-t border-brand-accent-soft pt-6"
              >
                <span className="text-[10px] text-brand-accent">
                  0{i + 1}
                </span>

                <h3 className="mt-5 font-serif text-2xl text-brand-primary">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-neutral-600">
                  {copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Callout
        title="Ready to learn more about our team?"
        copy="Our team brings together diverse expertise across practice areas."
      />
    </>
  );
}

const serviceDetails = [
  { title: "Insolvency & Bankruptcy Code (IBC)", description: "Comprehensive expertise in corporate insolvency resolution processes and debt restructuring.", details: ["Corporate Insolvency Resolution Process (CIRP)", "Debt restructuring and rehabilitation", "NCLT and NCLAT matters", "Creditor rights protection", "Resolution plan formulation", "Liquidation proceedings"] },
  { title: "Real Estate Litigation", description: "Specialized representation in real estate disputes and regulatory compliance.", details: ["RERA dispute resolution", "Developer-buyer conflicts", "Project delay matters", "Refund and compensation claims", "Regulatory compliance guidance", "Construction contract disputes"] },
  { title: "Commercial Litigation", description: "Strategic litigation services for complex commercial disputes and contractual matters.", details: ["High-stakes commercial disputes", "Contract breach matters", "White-collar crime defense", "Partnership and corporate disputes", "Intellectual property litigation", "Employment and labor disputes"] },
  { title: "Advisory Services", description: "Proactive legal consulting to help clients navigate complex regulatory environments.", details: ["Regulatory compliance consulting", "Risk assessment and management", "Strategic legal planning", "Corporate governance advisory", "Merger and acquisition support", "Due diligence services"] },
];
export function ServicesContent() {
  const additional = [["Arbitration & Mediation", "Alternative dispute resolution services for efficient conflict resolution"], ["Corporate Law", "Comprehensive corporate legal services and compliance support"], ["Tax & Financial Law", "Tax planning, compliance, and financial regulatory matters"], ["Legal Research & Documentation", "Comprehensive legal research and document preparation services"]];
  const steps = [["01", "Consultation", "Initial assessment of your legal needs and objectives"], ["02", "Strategy", "Development of tailored legal strategy and action plan"], ["03", "Execution", "Skilled implementation with regular progress updates"], ["04", "Resolution", "Successful outcome achievement and ongoing support"]];
  return <><section className="bg-white py-20 sm:py-28"><div className="mx-auto max-w-6xl px-6 sm:px-10"><SectionHeading eyebrow="Core practice areas" title="Our Practice Areas" copy="Our firm specializes in four key areas where we have developed deep expertise and established a track record of successful outcomes for our clients." /><div className="space-y-5">{serviceDetails.map((p, i) => <Reveal key={p.title} delay={i * .05} className="grid gap-8 border-t border-brand-accent-soft py-9 md:grid-cols-12 md:gap-12"><div className="md:col-span-5"><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-brand-accent">Practice 0{i + 1}</p><h3 className="mt-3 font-serif text-3xl text-brand-primary">{p.title}</h3><p className="mt-4 max-w-md text-sm leading-7 text-neutral-600">{p.description}</p></div><ul className="grid gap-3 sm:grid-cols-2 md:col-span-7">{p.details.map(d => <li key={d} className="flex items-start gap-3 text-sm leading-6 text-neutral-700"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand-accent" />{d}</li>)}</ul></Reveal>)}</div></div></section><section className="bg-surface-paper py-20 sm:py-28"><div className="mx-auto max-w-6xl px-6 sm:px-10"><SectionHeading eyebrow="Beyond our core work" title="Additional Services" copy="Extending our expertise to meet diverse legal needs." /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{additional.map(([title, copy], i) => <Reveal key={title} delay={i * .06} className="premium-card rounded-2xl border border-brand-accent-soft/70 bg-white p-7"><span className="text-[10px] text-brand-accent">0{i + 1}</span><h3 className="mt-6 font-serif text-xl text-brand-primary">{title}</h3><p className="mt-3 text-sm leading-6 text-neutral-600">{copy}</p></Reveal>)}</div></div></section><section className="bg-white py-20 sm:py-28"><div className="mx-auto max-w-6xl px-6 sm:px-10"><SectionHeading eyebrow="Our approach" title="A systematic approach to delivering exceptional legal services" /><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([number, title, copy], i) => <Reveal key={number} delay={i * .06} className="border-t border-brand-primary pt-5"><span className="font-serif text-3xl text-brand-accent">{number}</span><h3 className="mt-7 font-serif text-xl text-brand-primary">{title}</h3><p className="mt-3 text-sm leading-6 text-neutral-600">{copy}</p></Reveal>)}</div></div></section><Callout title="Dedicated to Excellence in Law" copy="You may connect with us to know more." /></>;
}

function Callout({ title, copy }: { title: string; copy: string }) { return <section className="bg-brand-primary-dark py-16 text-white sm:py-20"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-7 px-6 sm:flex-row sm:items-end sm:px-10"><div><h2 className="font-serif text-3xl sm:text-4xl">{title}</h2><p className="mt-3 text-sm text-white/60">{copy}</p></div><Link href="/contact" className="inline-flex items-center gap-3 bg-brand-accent px-5 py-4 text-[10px] font-bold uppercase tracking-[.16em] text-brand-primary-dark">Get Started <ArrowUpRight className="h-4 w-4" /></Link></div></section>; }

/* ----------------------------- Resources (API driven) ----------------------------- */

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string;
  status?: string;
  featuredImage?: string | null;
  publishedAt?: string | null;
  createdAt?: string;
  category?: { name: string; slug: string } | null;
  author?: { name?: string; firstName?: string; lastName?: string } | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  const baseUrl = (Fileurl || "").replace(/\/+$/, "");
  const path = image.replace(/^\/+/, "");
  return baseUrl ? `${baseUrl}/${path}` : `/${path}`;
};

const formatDate = (date?: string | null) => {
  if (!date) return "";
  const d = new Date(date.replace(" ", "T"));
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
};

const getAuthor = (a: Article) =>
  a.author?.name ||
  [a.author?.firstName, a.author?.lastName].filter(Boolean).join(" ") ||
  "PG Law Office";

const getReadTime = (html?: string) => {
  if (!html) return "";
  const words = html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
};

export function ResourcesContent() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [subscribed, setSubscribed] = useState(false);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const instance = axiosInstance();

  useEffect(() => {
    let isMounted = true;

    const fetchArticles = async () => {
      try {
        setLoading(true);
        const res = await instance.get("/posts?page=1&limit=50");
        const list: Article[] = (res.data?.data || []).filter(
          (a: Article) => String(a.status).toLowerCase() === "published"
        );
        if (isMounted) setArticles(list);
      } catch (err) {
        console.error("Error fetching articles:", err);
        if (isMounted) setArticles([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchArticles();
    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Categories are now built dynamically from API data
  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(articles.map((a) => a.category?.name).filter(Boolean) as string[])
      ),
    ],
    [articles]
  );

  const filtered = useMemo(
    () =>
      articles.filter(
        (a) =>
          (category === "All" || a.category?.name === category) &&
          `${a.title} ${a.excerpt ?? ""}`.toLowerCase().includes(query.toLowerCase())
      ),
    [articles, query, category]
  );

  return (
    <>
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <SectionHeading eyebrow="Legal resources" title="Insights, articles, and updates from our legal experts" />

          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="flex items-center gap-3 border border-brand-accent-soft bg-surface-paper px-4">
              <Search className="h-4 w-4 text-neutral-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, insights, and legal updates..."
                className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none"
              />
            </label>

            <label className="flex items-center gap-3 border border-brand-accent-soft bg-surface-paper px-4">
              <Filter className="h-4 w-4 text-neutral-400" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-transparent py-4 text-sm outline-none"
              >
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[.13em] ${
                  category === c
                    ? "bg-brand-primary text-white"
                    : "bg-surface-paper text-neutral-600 hover:bg-brand-accent-soft"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-paper py-12 sm:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:px-16">
          {/* Loading skeleton */}
          {loading &&
            [1, 2, 3].map((n) => (
              <div
                key={n}
                className="overflow-hidden rounded-2xl border border-brand-accent-soft/70 bg-white"
              >
                <div className="aspect-[1.55] animate-pulse bg-neutral-200" />
                <div className="space-y-3 p-6">
                  <div className="h-3 w-24 animate-pulse rounded bg-neutral-200" />
                  <div className="h-6 w-4/5 animate-pulse rounded bg-neutral-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-neutral-200" />
                </div>
              </div>
            ))}

          {/* Articles */}
          {!loading &&
            filtered.map((a, i) => {
              const img = getImageUrl(a.featuredImage);
              const readTime = getReadTime(a.content);

              return (
                <Reveal
                  key={a.id}
                  delay={i * 0.04}
                  className="premium-card group overflow-hidden rounded-2xl border border-brand-accent-soft/70 bg-white"
                >
                  <Link href={`/blog/${a.slug}`} className="block">
                    <div className="relative aspect-[1.55] overflow-hidden bg-brand-primary">
                      {img && (
                        <Image
                          src={img}
                          alt={a.title}
                          fill
                          unoptimized
                          sizes="(max-width:768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      {a.category?.name && (
                        <span className="absolute left-4 top-4 bg-brand-accent px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.14em] text-brand-primary-dark">
                          {a.category.name}
                        </span>
                      )}
                    </div>

                    <div className="p-6">
                      <p className="text-[9px] uppercase tracking-[.12em] text-neutral-400">
                        {formatDate(a.publishedAt || a.createdAt)}
                        {readTime && ` · ${readTime}`}
                      </p>
                      <h2 className="mt-4 font-serif text-xl leading-snug text-brand-primary">
                        {a.title}
                      </h2>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600">
                        {a.excerpt}
                      </p>
                      <div className="mt-6 flex items-center justify-between border-t border-brand-accent-soft pt-4 text-[10px] text-neutral-500">
                        <span className="flex items-center gap-2">
                          <UserRound className="h-3.5 w-3.5" />
                          {getAuthor(a)}
                        </span>
                        <ArrowRight className="h-4 w-4 text-brand-accent" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
        </div>

        {!loading && !filtered.length && (
          <p className="px-6 py-12 text-center text-sm text-neutral-500">
            No articles found. Try adjusting your search terms or category filter.
          </p>
        )}
      </section>

      <section className="bg-brand-primary py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-7 px-6 sm:flex-row sm:items-end sm:justify-between sm:px-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-brand-accent">Stay Updated</p>
            <h2 className="mt-3 max-w-xl font-serif text-3xl">Sign up to receive our newsletter and updates</h2>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}
            className="flex w-full max-w-md gap-2"
          >
            <input
              type="email"
              required
              aria-label="Email address"
              placeholder="Email address"
              className="min-w-0 flex-1 border border-white/20 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-white/45"
            />
            <button className="bg-brand-accent px-4 text-[10px] font-bold uppercase tracking-[.13em] text-brand-primary-dark">
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

const offices = [
  ["Main Office", "608, ICONIC Tower By Corenthum\nSector 62, NOIDA, U.P.-201301"],
  ["Supreme Court Chamber", "19, Supreme Court Building\nNew Delhi-110001"],
  ["Associate Office", "11 & 11A, Golflink Apartment\nMaharshi Raman Marg, New Delhi-110003"],
];
export function ContactContent() {
  const [status, setStatus] = useState("");
  return <><section className="bg-white py-16 sm:py-24"><div className="mx-auto max-w-6xl px-6 sm:px-10"><SectionHeading eyebrow="Contact PG Law Office" title="Get in touch" copy="We're here to help you navigate your legal challenges. Contact us today for a confidential consultation with our experienced legal team." /><div className="grid gap-12 lg:grid-cols-2"><div><div className="border-y border-brand-accent-soft py-6"><p className="mb-4 text-[10px] font-bold uppercase tracking-[.18em] text-brand-accent">Primary Contact</p><a className="flex items-center gap-3 py-2 text-sm text-brand-primary" href="tel:+919958123005"><Phone className="h-4 w-4 text-brand-accent" />Mobile: +91 9958123005</a><a className="flex items-center gap-3 py-2 text-sm text-brand-primary" href="mailto:pranav@pglawoffice.co.in"><Mail className="h-4 w-4 text-brand-accent" />Email: pranav@pglawoffice.co.in</a></div><div className="mt-8"><p className="mb-5 text-[10px] font-bold uppercase tracking-[.18em] text-brand-accent">Office Locations</p>{offices.map(([title, address], i) => <div key={title} className="mb-6 flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-accent" /><div><h3 className="font-serif text-lg text-brand-primary">{title}</h3><p className="whitespace-pre-line text-sm leading-6 text-neutral-600">{address}</p>{i === 2 && <a href="https://maps.app.goo.gl/rZWCnbBbo8aAAvSN7" target="_blank" rel="noreferrer" className="mt-2 inline-flex text-xs font-semibold text-brand-accent">View on Maps ↗</a>}</div></div>)}</div><div className="border-t border-brand-accent-soft pt-6"><p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-brand-accent"><Clock3 className="h-4 w-4" />Business Hours</p><p className="mt-3 text-sm text-neutral-600">Monday - Friday: 9:00 AM - 6:00 PM</p><p className="mt-2 text-sm text-neutral-600">Saturday: 10:00 AM - 2:00 PM</p></div></div><div className="rounded-3xl border border-brand-accent-soft/60 bg-surface-paper p-6 sm:p-9"><h2 className="font-serif text-2xl text-brand-primary">Send Us a Message</h2><form className="mt-7 space-y-5" onSubmit={e => { e.preventDefault(); const d = new FormData(e.currentTarget); const subject = encodeURIComponent(String(d.get("subject"))); const body = encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`); window.location.href = `mailto:pranav@pglawoffice.co.in?subject=${subject}&body=${body}`; setStatus("Your email application has been opened with your message.") }}><label className="block text-xs font-semibold text-brand-primary">Name *<input required minLength={2} maxLength={100} name="name" className="mt-2 w-full border border-brand-accent-soft bg-white px-4 py-3 text-sm outline-none focus:border-brand-accent" /></label><label className="block text-xs font-semibold text-brand-primary">Email *<input required type="email" maxLength={254} name="email" className="mt-2 w-full border border-brand-accent-soft bg-white px-4 py-3 text-sm outline-none focus:border-brand-accent" /></label><label className="block text-xs font-semibold text-brand-primary">Subject *<select required name="subject" defaultValue="" className="mt-2 w-full border border-brand-accent-soft bg-white px-4 py-3 text-sm outline-none focus:border-brand-accent"><option value="" disabled>Select a subject</option><option value="insolvency">Insolvency & Bankruptcy</option><option value="real-estate">Real Estate Litigation</option><option value="commercial">Commercial Litigation</option><option value="advisory">Advisory Services</option><option value="other">Other Legal Matter</option></select></label><label className="block text-xs font-semibold text-brand-primary">Message *<textarea required minLength={10} maxLength={2000} name="message" rows={5} placeholder="Please describe your legal matter in detail..." className="mt-2 w-full resize-y border border-brand-accent-soft bg-white px-4 py-3 text-sm outline-none focus:border-brand-accent" /></label><button className="inline-flex items-center gap-3 bg-brand-primary px-6 py-4 text-[10px] font-bold uppercase tracking-[.16em] text-white transition hover:bg-brand-accent hover:text-brand-primary-dark">Submit <ArrowUpRight className="h-4 w-4" /></button>{status && <p role="status" className="text-sm text-brand-primary">{status}</p>}<p className="text-center text-xs text-neutral-500">We typically respond within 24 hours during business days.</p></form></div></div></div></section><section className="bg-surface-paper py-16"><div className="mx-auto max-w-6xl px-6 sm:px-10"><h2 className="font-serif text-3xl text-brand-primary">Our Main Office</h2><p className="mt-2 text-sm text-neutral-600">Located in the heart of NOIDA&apos;s business district</p><div className="mt-6 overflow-hidden border border-brand-accent-soft bg-white p-2"><iframe title="Map of ICONIC Tower in Noida Sector 62" src="https://www.google.com/maps?q=ICONIC%20Tower%20Sector%2062%20Noida&output=embed" width="100%" height="400" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="border-0" /></div></div></section><Callout title="Office Contact Information" copy="Our office contact details are provided for reference." /></>;
}