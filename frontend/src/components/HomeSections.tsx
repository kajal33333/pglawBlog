



"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  Gavel,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
  UsersRound,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { siteContent, TeamMember } from "@/data/siteContent";
import axiosInstance from "@/utils/axiosInstance";
import { Fileurl } from "@/utils/constants";

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  status: string;
  categoryId?: number | null;
  authorId?: number | null;
  featuredImage: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt?: string;
  category?: {
    name: string;
    slug: string;
  } | null;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const practiceIcons = [
  Scale,
  Gavel,
  Landmark,
  ShieldCheck,
  Briefcase,
  BookOpen,
];

const firmHighlights = [
  {
    icon: Award,
    count: 10,
    suffix: "+",
    label: "Years of Experience",
  },
  {
    icon: UsersRound,
    count: 100,
    suffix: "+",
    label: "Clients Advised",
  },
  {
    icon: Scale,
    value: "Supreme Court",
    label: "Cases before NCLT, NCLAT, High Courts",
  },
];

function AnimatedCount({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.35,
  });

  const prefersReducedMotion = useReducedMotion();
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const [display, setDisplay] = useState(0);
  


  useMotionValueEvent(rounded, "change", (latest) => {
    setDisplay(latest);
  });

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      count.set(target);
      return;
    }

    const controls = animate(count, target, {
      duration: 1.8,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [count, isInView, prefersReducedMotion, target]);

  return (
    <span ref={ref} aria-label={`${target}${suffix}`}>
      {display}
      {suffix}
    </span>
  );
}

export default function HomeSections() {
  const [selectedPracticeIdx, setSelectedPracticeIdx] = useState(0);
  const [selectedMember, setSelectedMember] =
    useState<TeamMember | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  
  const [teamIndex, setTeamIndex] = useState(0);

  // ── YEH NAYA CODE YAHAN ADD KARO ──
  const [visibleCount, setVisibleCount] = useState(1);




  // ── Team carousel: how many cards are visible at current breakpoint ──
useEffect(() => {
  const getVisible = () => {
    if (typeof window === "undefined") return 1;
    if (window.matchMedia("(min-width: 1024px)").matches) return 3;
    if (window.matchMedia("(min-width: 640px)").matches) return 2;
    return 1;
  };
  const update = () => setVisibleCount(getVisible());
  update();
  window.addEventListener("resize", update);
  return () => window.removeEventListener("resize", update);
}, []);

const totalTeamPages = Math.max(1, Math.ceil(siteContent.team.members.length / visibleCount));
const clampedTeamIndex = Math.min(teamIndex, totalTeamPages - 1);

useEffect(() => {
  setTeamIndex((prev) => Math.min(prev, totalTeamPages - 1));
}, [totalTeamPages]);




  // Articles API states
  const [articles, setArticles] = useState<Article[]>([]);
  const [articlesLoading, setArticlesLoading] = useState(true);

  const activeArea =
    siteContent.practiceAreas.items[selectedPracticeIdx] ||
    siteContent.practiceAreas.items[0];

  const ActivePracticeIcon =
    practiceIcons[selectedPracticeIdx % practiceIcons.length];

  // Axios instance
  const instance = axiosInstance();

  // Fetch published articles from backend
  useEffect(() => {
    let isMounted = true;

    const fetchArticles = async () => {
      try {
        setArticlesLoading(true);

        const response = await instance.get(
          "/posts?page=1&limit=10"
        );

        if (!isMounted) return;

        if (response?.data?.success) {
          const publishedArticles: Article[] = (
            response.data.data || []
          )
            .filter(
              (article: Article) =>
                article.status === "published"
            )
            .slice(0, 3);

          setArticles(publishedArticles);
        } else {
          setArticles([]);
        }
      } catch (error) {
        console.error("Error fetching articles:", error);

        if (isMounted) {
          setArticles([]);
        }
      } finally {
        if (isMounted) {
          setArticlesLoading(false);
        }
      }
    };

    fetchArticles();

    return () => {
      isMounted = false;
    };
  }, []);

  // Build featured image URL
  const getArticleImage = (image: string | null) => {
    if (!image) return null;

    if (
      image.startsWith("http://") ||
      image.startsWith("https://")
    ) {
      return image;
    }

    const baseUrl = Fileurl?.replace(/\/+$/, "");
    const cleanPath = image.replace(/^\/+/, "");

    return baseUrl
      ? `${baseUrl}/${cleanPath}`
      : `/${cleanPath}`;
  };

  // Format article date
  const formatArticleDate = (date: string | null) => {
    if (!date) return "Recently Published";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Recently Published";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteContent.contact.email);
    setCopiedEmail(true);

    setTimeout(() => {
      setCopiedEmail(false);
    }, 2000);
  };

  return (
    <>
      {/* 2. ABOUT PG LAW OFFICE */}
      <section id="about" className="bg-surface-paper py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
              <span>{siteContent.about.eyebrow}</span>
            </div>

            <h2 className="heading-accent mt-4 font-serif text-3xl leading-tight font-bold text-brand-primary sm:text-4xl">
              {siteContent.about.heading}
            </h2>

            <div className="mt-8 overflow-hidden rounded-xl border border-brand-accent-soft bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary text-brand-accent">
                  <Landmark className="icon-float h-5 w-5" />
                </div>

                <div>
                  <p className="font-serif text-base font-bold text-brand-primary">
                    {siteContent.brand.name}
                  </p>

                  <p className="text-xs text-neutral-500">
                    {siteContent.brand.tagline}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="rounded-2xl border border-brand-accent-soft bg-white p-8 shadow-sm sm:p-11 lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-8 text-neutral-700">
              {siteContent.about.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mx-auto mt-14 grid max-w-7xl gap-5 px-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:px-10">
          {firmHighlights.map(
            ({ icon: Icon, value, count, suffix, label }, index) => (
              <motion.article
                key={label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.1 }}
                className="premium-card group relative flex min-h-64 flex-col items-center justify-center overflow-hidden rounded-3xl border border-brand-accent-soft/70 bg-white px-6 py-9 text-center shadow-[0_16px_44px_rgba(16,28,48,.07)]"
              >
                <div className="ambient-breathe absolute -right-10 -top-12 h-36 w-36 rounded-full bg-brand-accent/10 blur-3xl" />

                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-surface-paper text-brand-accent transition-transform duration-500 group-hover:scale-110">
                  <Icon className="icon-float h-8 w-8" />
                </span>

                <p className="relative mt-6 font-serif text-3xl font-bold leading-tight text-brand-primary sm:text-4xl">
                  {count !== undefined ? (
                    <AnimatedCount target={count} suffix={suffix} />
                  ) : (
                    value
                  )}
                </p>

                <p className="relative mt-2 max-w-sm text-sm leading-6 text-neutral-600 sm:text-base">
                  {label}
                </p>
              </motion.article>
            )
          )}
        </div>
      </section>

      {/* 3. OUR PHILOSOPHY */}
      <section
        id="philosophy"
        className="relative isolate overflow-hidden bg-[#1b2022] py-20 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="ambient-breathe pointer-events-none absolute -top-36 right-[8%] h-96 w-96 rounded-full bg-brand-accent/15 blur-[100px]"
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10"
        >
          <span className="inline-flex items-center gap-2 rounded-md border border-brand-accent/40 bg-brand-accent/15 px-4 py-1.5 text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
            <Scale className="icon-turn h-3.5 w-3.5" />
            {siteContent.philosophy.eyebrow}
          </span>

          <h2 className="heading-accent heading-accent-center mt-5 font-serif text-2xl font-bold text-white sm:text-3xl">
            {siteContent.philosophy.heading}
          </h2>

          <blockquote className="mt-6 font-serif text-lg leading-relaxed font-medium text-white italic sm:text-xl lg:text-2xl">
            &ldquo;{siteContent.philosophy.statement}&rdquo;
          </blockquote>
        </motion.div>
      </section>

      {/* 4. PRACTICE AREAS */}
      <section
        id="practice-areas"
        className="relative isolate overflow-hidden bg-[#f2efe8] py-20 sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="ambient-breathe pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-brand-accent/10 blur-[100px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-brand-accent-soft pb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
                <span>{siteContent.practiceAreas.eyebrow}</span>
              </div>

              <h2 className="heading-accent mt-4 font-serif text-3xl font-bold text-brand-primary sm:text-4xl">
                {siteContent.practiceAreas.heading}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-neutral-600">
              {siteContent.practiceAreas.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              {siteContent.practiceAreas.items.map((area, index) => {
                const IconComponent =
                  practiceIcons[index % practiceIcons.length];

                const isActive = selectedPracticeIdx === index;

                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedPracticeIdx(index)}
                    className={`flex w-full items-center justify-between premium-card rounded-2xl border p-5 text-left transition-all duration-500 ${
                      isActive
                        ? "border-brand-primary bg-brand-primary text-white shadow-lg"
                        : "border-brand-accent-soft bg-white text-neutral-800 hover:border-brand-accent"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? "bg-brand-accent text-white"
                            : "bg-surface-paper text-brand-primary"
                        }`}
                      >
                        <IconComponent className="h-5 w-5" />
                      </span>

                      <div>
                        <span
                          className={`block text-[11px] font-bold tracking-widest uppercase ${
                            isActive
                              ? "text-brand-accent"
                              : "text-neutral-400"
                          }`}
                        >
                          Practice 0{index + 1}
                        </span>

                        <span className="font-serif text-lg font-bold">
                          {area.title}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-brand-accent"
                          : "text-neutral-400"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {activeArea && (
                  <motion.div
                    key={activeArea.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-full flex-col justify-between premium-card rounded-3xl border border-brand-accent-soft/70 bg-white p-8 shadow-[0_20px_60px_rgba(16,28,48,.08)] sm:p-12"
                  >
                    <div>
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-primary text-brand-accent shadow-sm">
                        <ActivePracticeIcon className="icon-float h-7 w-7" />
                      </div>

                      <h3 className="mt-6 font-serif text-2xl font-bold text-brand-primary sm:text-3xl">
                        {activeArea.title}
                      </h3>

                      <p className="mt-6 text-base leading-8 text-neutral-700">
                        {activeArea.description}
                      </p>
                    </div>

                    <div className="mt-10 border-t border-brand-accent-soft pt-6">
                      <Link
                        href="#contact"
                        className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-brand-primary uppercase transition-colors hover:text-brand-accent"
                      >
                        <span>Enquire Regarding This Practice</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE PG LAW OFFICE */}
      <section className="relative isolate overflow-hidden bg-[#141a1c] py-20 text-white sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="ambient-breathe pointer-events-none absolute -right-24 top-8 h-[26rem] w-[26rem] rounded-full bg-brand-accent/10 blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
              <span>{siteContent.whyChoose.eyebrow}</span>
            </div>

            <h2 className="heading-accent mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
              {siteContent.whyChoose.heading}
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {siteContent.whyChoose.points.map((point, index) => {
              const Icon = practiceIcons[index % practiceIcons.length];

              return (
                <motion.div
                  key={point.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.1 }}
                  className="premium-card group rounded-2xl border border-brand-accent/25 bg-white/[0.08] p-8 backdrop-blur-md hover:border-brand-accent/60 hover:bg-white/[0.11]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-accent/15 text-brand-accent">
                      <Icon className="icon-float h-6 w-6" />
                    </div>

                    <span className="font-serif text-2xl font-bold text-white/25">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-bold text-white">
                    {point.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/85">
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. OUR TEAM */}
      <section id="team" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
                <span>{siteContent.team.eyebrow}</span>
              </div>

              <h2 className="heading-accent mt-4 font-serif text-3xl font-bold text-brand-primary sm:text-4xl">
                {siteContent.team.heading}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setTeamIndex((prev) =>
                    prev === 0
                      ? totalTeamPages - 1
                      : prev - 1
                  )
                }
                aria-label="Previous team member"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-accent-soft text-brand-primary transition-all hover:bg-brand-primary hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setTeamIndex(
                    (prev) =>
                      (prev + 1) % totalTeamPages
                  )
                }
                aria-label="Next team member"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-accent-soft text-brand-primary transition-all hover:bg-brand-primary hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-14 overflow-hidden">
            <motion.div
              className="flex"
              animate={{
                x: `-${clampedTeamIndex * (100 / visibleCount)}%`,
              }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {siteContent.team.members.map((member) => (
                <div
                  key={member.id}
                  className="w-full shrink-0 px-2 sm:w-1/2 lg:w-1/3"
                >
                  <motion.article
                    onClick={() => setSelectedMember(member)}
                    className="premium-card group h-full cursor-pointer overflow-hidden rounded-2xl border border-brand-accent-soft/70 bg-white transition-all duration-500 hover:border-brand-accent"
                  >
                   <div className="relative h-[360px] sm:h-[380px] w-full overflow-hidden bg-[#292929]">
                      <Image
                        src={member.imageSrc}
                        alt={`${member.name}, ${member.designation}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`object-cover origin-top ${
                          member.id === "member-1"
                            ? "object-[center_12%] scale-[1.30]"
                            : member.id === "member-2"
                            ? "object-[center_44%] scale-[1.02] transition-transform duration-700 group-hover:scale-105"
                            : member.id === "member-3"
                            ? "object-[center_35%] scale-[1.10] transition-transform duration-700 group-hover:scale-105"
                            : member.id === "member-4"
                            ? "object-[center_47%] scale-[1.10] transition-transform duration-700 group-hover:scale-105"
                            : ""
                        }`}
                      />
                    </div>

                    <div className="p-7">
                      <h3 className="font-serif text-xl font-bold text-brand-primary sm:text-2xl">
                        {member.name}
                      </h3>

                      <p className="mt-1 text-xs font-bold tracking-[0.18em] text-brand-accent uppercase">
                        {member.designation}
                      </p>

                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-600">
                        {member.bio}
                      </p>

                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-brand-primary uppercase">
                        Read Full Profile
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </motion.article>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="mt-8 flex justify-center gap-2">
  {Array.from({ length: totalTeamPages }).map((_, index) => (
    <button
      key={index}
      type="button"
      onClick={() => setTeamIndex(index)}
      aria-label={`Go to page ${index + 1}`}
      className={`h-2 rounded-full transition-all duration-300 ${
        clampedTeamIndex === index
          ? "w-8 bg-brand-primary"
          : "w-2 bg-brand-accent-soft"
      }`}
    />
  ))}
</div>

          <AnimatePresence>
            {selectedMember && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedMember(null)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 16 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl rounded-2xl border border-brand-accent-soft bg-white p-8 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedMember(null)}
                    aria-label="Close profile"
                    className="absolute right-5 top-5 rounded-full border border-brand-accent-soft p-2 text-neutral-600 hover:bg-surface-paper"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <span className="text-xs font-bold tracking-[0.2em] text-brand-accent uppercase">
                    {selectedMember.designation}
                  </span>

                  <h3 className="mt-2 font-serif text-3xl font-bold text-brand-primary">
                    {selectedMember.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-neutral-700">
                    {selectedMember.bio}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 7. EXPERIENCE & PROFESSIONAL EXCELLENCE */}
      <section className="relative isolate overflow-hidden border-y border-brand-accent-soft bg-[#f0ede6] py-18 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="ambient-float pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-brand-accent/10 blur-[90px]"
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:px-10"
        >
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
              <span>{siteContent.experience.eyebrow}</span>
            </div>

            <h2 className="heading-accent mt-4 font-serif text-2xl font-bold text-brand-primary sm:text-3xl">
              {siteContent.experience.heading}
            </h2>
          </div>

          <div className="border-l-2 border-brand-accent pl-6 lg:col-span-7">
            <p className="text-base leading-8 text-neutral-700">
              {siteContent.experience.description}
            </p>
          </div>
        </motion.div>
      </section>

      {/* 8. INSIGHTS & PUBLICATIONS - DYNAMIC API */}
      <section
        id="insights"
        className="relative isolate overflow-hidden bg-[#f7f5f0] py-18 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="ambient-breathe pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-brand-accent/10 blur-[100px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          {/* Section Heading */}
          <div className="flex flex-col gap-6 border-b border-brand-accent-soft pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
                <span>{siteContent.insights.eyebrow}</span>
              </div>

              <h2 className="heading-accent mt-3 font-serif text-3xl font-semibold text-brand-primary sm:text-4xl">
                {siteContent.insights.heading}
              </h2>
            </div>

            <Link
              href="/resources"
              className="group inline-flex items-center gap-2 self-start text-xs font-bold uppercase tracking-[.15em] text-brand-primary transition-colors hover:text-brand-accent sm:self-auto"
            >
              All articles
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Loading State */}
          {articlesLoading && (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-2xl border border-brand-accent-soft/70 bg-white"
                >
                  <div className="aspect-[1.65] animate-pulse bg-neutral-200" />

                  <div className="space-y-4 p-6">
                    <div className="h-3 w-24 animate-pulse rounded bg-neutral-200" />
                    <div className="h-6 w-4/5 animate-pulse rounded bg-neutral-200" />
                    <div className="h-4 w-full animate-pulse rounded bg-neutral-200" />
                    <div className="h-4 w-3/4 animate-pulse rounded bg-neutral-200" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Articles */}
          {!articlesLoading && articles.length > 0 && (
            <motion.div
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.12,
                  },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {articles.map((article) => {
                const imageUrl = getArticleImage(
                  article.featuredImage
                );

                const articleDate = formatArticleDate(
                  article.publishedAt || article.createdAt
                );

                return (
                  <motion.article
                    key={article.id}
                    variants={fadeUp}
                    className="premium-card group overflow-hidden rounded-2xl border border-brand-accent-soft/70 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Article Image */}
                    <Link
                      href={`/resources/${article.slug}`}
                      className="block"
                      aria-label={`Read ${article.title}`}
                    >
                      <div className="relative aspect-[1.65] overflow-hidden bg-brand-primary">
                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={article.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-brand-primary">
                            <BookOpen className="h-12 w-12 text-brand-accent/70" />
                          </div>
                        )}

                        <span className="absolute inset-0 bg-gradient-to-t from-brand-primary-dark/65 via-transparent to-transparent" />

                        <span className="absolute bottom-4 left-5 text-[10px] font-bold uppercase tracking-[.16em] text-white/90">
                          {article.category?.name || "Legal Insights"}
                        </span>
                      </div>
                    </Link>

                    {/* Article Content */}
                    <div className="flex min-h-[250px] flex-col p-6">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="text-[10px] font-bold tracking-[.14em] text-brand-accent uppercase">
                          {article.category?.name || "Legal Resources"}
                        </span>

                        <span className="shrink-0 text-[11px] text-neutral-400">
                          {articleDate}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl leading-snug font-semibold text-brand-primary transition-colors group-hover:text-brand-accent sm:text-2xl">
                        {article.title}
                      </h3>

                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600">
                        {article.excerpt ||
                          "Explore this legal insight and learn more about the latest developments, practical perspectives and important legal updates."}
                      </p>

                      <Link
  href={`/blog/${article.slug}`}
  aria-label={`Read ${article.title}`}
  className="mt-auto inline-flex items-center gap-2 pt-6 text-[10px] font-bold uppercase tracking-[.16em] text-brand-primary transition-colors hover:text-brand-accent"
>
  Read Article
  <ArrowUpRight className="icon-turn h-4 w-4 text-brand-accent transition-transform group-hover:translate-x-1" />
</Link>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}

          {/* Empty State */}
          {!articlesLoading && articles.length === 0 && (
            <div className="mt-10 rounded-2xl border border-brand-accent-soft bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-paper text-brand-accent">
                <BookOpen className="h-8 w-8" />
              </div>

              <h3 className="mt-5 font-serif text-2xl font-bold text-brand-primary">
                No Articles Available
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-neutral-500">
                Our legal insights and publications will be available here soon.
                Please check back for updates.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 9. CONTACT / CONSULTATION CTA */}
      <section
        id="contact"
        className="relative isolate overflow-hidden bg-[#f0ede6] py-20 sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="ambient-breathe pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-brand-accent/10 blur-[100px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="overflow-hidden rounded-2xl border border-brand-accent-soft bg-white shadow-lg lg:grid lg:grid-cols-12">
            <div className="bg-brand-primary-dark p-10 text-white sm:p-12 lg:col-span-5">
              <span className="text-xs font-bold tracking-[0.22em] text-brand-accent uppercase">
                {siteContent.contact.eyebrow}
              </span>

              <h2 className="heading-accent mt-4 font-serif text-2xl font-bold text-white sm:text-3xl">
                {siteContent.contact.heading}
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/75">
                {siteContent.contact.description}
              </p>
            </div>

            <div className="space-y-7 p-10 sm:p-12 lg:col-span-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-paper text-brand-primary">
                  <MapPin className="icon-float h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-bold tracking-widest text-neutral-400 uppercase">
                    Office Address
                  </p>

                  <p className="mt-1 text-base text-neutral-800">
                    {siteContent.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-paper text-brand-primary">
                  <Phone className="icon-float h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-bold tracking-widest text-neutral-400 uppercase">
                    Telephone
                  </p>

                  <p className="mt-1 text-base text-neutral-800">
                    {siteContent.contact.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-paper text-brand-primary">
                  <Mail className="icon-float h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs font-bold tracking-widest text-neutral-400 uppercase">
                    Email
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <p className="text-base text-neutral-800">
                      {siteContent.contact.email}
                    </p>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-md border border-brand-accent-soft px-3 py-1 text-xs font-semibold text-neutral-700 hover:border-brand-primary"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href={`mailto:${siteContent.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-brand-primary px-7 py-4 text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors hover:bg-brand-primary-dark"
                >
                  <span>Write to Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
