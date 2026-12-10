// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { useParams } from "next/navigation";
// import Link from "next/link";
// import Navbar from "@/components/Navbar"; 
// import Image from "next/image";
// import {
//   ArrowLeft,
//   ArrowRight,
//   ArrowUpRight,
//   BookOpen,
//   CalendarDays,
//   ChevronRight,
//   Clock3,
//   ListTree,
//   Tag,
//   UserRound,
// } from "lucide-react";

// import axiosInstance from "@/utils/axiosInstance";
// import { Fileurl } from "@/utils/constants";

// /* ----------------------------- Types ----------------------------- */

// interface BlogPost {
//   id: number;
//   title: string;
//   slug: string;
//   excerpt?: string | null;
//   content?: string;
//   status?: string;
//   featuredImage?: string | null;
//   publishedAt?: string | null;
//   createdAt?: string;
//   seoTitle?: string;
//   seoDescription?: string;
//   category?: {
//     name: string;
//     slug: string;
//   } | null;
//   author?: {
//     name?: string;
//     firstName?: string;
//     lastName?: string;
//   } | null;
//   tags?: {
//     id: number;
//     name: string;
//     slug: string;
//   }[];
// }

// interface TocItem {
//   id: string;
//   text: string;
//   level: 2 | 3;
// }

// /* ----------------------------- Helpers ----------------------------- */

// const getImageUrl = (image?: string | null) => {
//   if (!image) return "";

//   if (image.startsWith("http://") || image.startsWith("https://")) {
//     return image;
//   }

//   const baseUrl = (Fileurl || "").replace(/\/+$/, "");
//   const imagePath = image.replace(/^\/+/, "");

//   return baseUrl ? `${baseUrl}/${imagePath}` : `/${imagePath}`;
// };

// const formatDate = (date?: string | null) => {
//   if (!date) return "";

//   const parsedDate = new Date(date.replace(" ", "T"));

//   if (Number.isNaN(parsedDate.getTime())) return "";

//   return parsedDate.toLocaleDateString("en-IN", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//   });
// };

// const slugify = (text: string) =>
//   text
//     .toLowerCase()
//     .replace(/[^a-z0-9\s-]/g, "")
//     .trim()
//     .replace(/\s+/g, "-");

// // Adds ids to h2/h3 headings and returns a table of contents.
// const buildContent = (html: string): { html: string; toc: TocItem[] } => {
//   if (typeof window === "undefined" || !html) return { html, toc: [] };

//   const doc = new DOMParser().parseFromString(html, "text/html");
//   const used = new Set<string>();
//   const toc: TocItem[] = [];

//   doc.body.querySelectorAll("h2, h3").forEach((el, index) => {
//     const text = el.textContent?.trim() || "";
//     if (!text) return;

//     let id = slugify(text) || `section-${index}`;
//     while (used.has(id)) id = `${id}-${index}`;
//     used.add(id);

//     el.id = id;
//     toc.push({ id, text, level: el.tagName === "H2" ? 2 : 3 });
//   });

//   return { html: doc.body.innerHTML, toc };
// };

// const getReadingTime = (html: string) => {
//   const words = html
//     .replace(/<[^>]*>/g, " ")
//     .split(/\s+/)
//     .filter(Boolean).length;

//   return Math.max(1, Math.round(words / 200));
// };

// /* ----------------------------- Page ----------------------------- */

// export default function BlogDetailPage() {
//   const params = useParams();
//   const slug = params?.slug as string;

//   // axiosInstance is a hook (useRouter/useMemo inside) -> top level only.
//   const instance = axiosInstance();

//   const [post, setPost] = useState<BlogPost | null>(null);
//   const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [activeId, setActiveId] = useState("");

//   /* ---- Fetch current article ---- */
//   useEffect(() => {
//     if (!slug) return;

//     let isMounted = true;

//     const fetchPost = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await instance.get(
//           `/posts?slug=${encodeURIComponent(slug)}`
//         );

//         const raw = response.data?.data;

//         // Backend may return an array or a single object
//         const postData: BlogPost | undefined = Array.isArray(raw)
//           ? raw.find((p: BlogPost) => p.slug === slug)
//           : raw;

//         if (
//           !postData ||
//           String(postData.status).toLowerCase() !== "published"
//         ) {
//           throw new Error("Blog article not found.");
//         }

//         if (isMounted) setPost(postData);
//       } catch (err: any) {
//         console.error("Error fetching blog:", err);

//         if (isMounted) {
//           setError(
//             err.response?.status === 404
//               ? "This article could not be found."
//               : err.message || "Unable to load this article."
//           );
//         }
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     };

//     fetchPost();

//     return () => {
//       isMounted = false;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [slug]);

//   /* ---- Fetch list for related / previous / next ---- */
//   useEffect(() => {
//     let isMounted = true;

//     const fetchList = async () => {
//       try {
//         const response = await instance.get("/posts?page=1&limit=20");
//         const list: BlogPost[] = (response.data?.data || []).filter(
//           (p: BlogPost) => String(p.status).toLowerCase() === "published"
//         );

//         if (isMounted) setAllPosts(list);
//       } catch {
//         if (isMounted) setAllPosts([]);
//       }
//     };

//     fetchList();

//     return () => {
//       isMounted = false;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   /* ---- Content with heading ids + TOC (hooks must stay above returns) ---- */
//   const { html: contentHtml, toc } = useMemo(
//     () =>
//       buildContent(
//         post?.content || "<p>Article content is not available.</p>"
//       ),
//     [post?.content]
//   );

//   const readingTime = useMemo(
//     () => getReadingTime(post?.content || ""),
//     [post?.content]
//   );

//   /* ---- Highlight active TOC item while scrolling ---- */
//   useEffect(() => {
//     if (toc.length === 0) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) setActiveId(entry.target.id);
//         });
//       },
//       { rootMargin: "-90px 0px -65% 0px" }
//     );

//     toc.forEach((item) => {
//       const el = document.getElementById(item.id);
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, [toc]);

//   /* ---- Related / prev / next ---- */
//   const currentIndex = allPosts.findIndex((p) => p.slug === slug);
//   const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
//   const olderPost =
//     currentIndex >= 0 && currentIndex < allPosts.length - 1
//       ? allPosts[currentIndex + 1]
//       : null;
//   const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

//   /* ----------------------------- States ----------------------------- */

//   if (loading) {
//     return (
//       <main className="min-h-screen bg-[#faf9f6]">
//         <div className="mx-auto max-w-6xl px-5 py-20">
//           <div className="animate-pulse">
//             <div className="mb-8 h-4 w-40 rounded bg-gray-200" />
//             <div className="aspect-[16/8] w-full rounded-2xl bg-gray-200" />
//             <div className="mb-5 mt-10 h-12 max-w-3xl rounded bg-gray-200" />
//             <div className="mb-3 h-5 max-w-xl rounded bg-gray-200" />
//             <div className="mt-10 space-y-4">
//               <div className="h-4 w-full rounded bg-gray-200" />
//               <div className="h-4 w-full rounded bg-gray-200" />
//               <div className="h-4 w-4/5 rounded bg-gray-200" />
//             </div>
//           </div>
//         </div>
//       </main>
//     );
//   }

//   if (error || !post) {
//     return (
//       <main className="flex min-h-[70vh] items-center justify-center bg-[#faf9f6] px-5">
//         <div className="max-w-lg text-center">
//           <BookOpen className="mx-auto mb-5 h-12 w-12 text-[#a77b42]" />

//           <h1 className="text-3xl font-semibold text-[#172337]">
//             Article Not Found
//           </h1>

//           <p className="mt-4 text-gray-600">
//             {error || "The article you are looking for is unavailable."}
//           </p>

//           <Link
//             href="/blog"
//             className="mt-8 inline-flex items-center gap-2 bg-[#a77b42] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#896333]"
//           >
//             <ArrowLeft size={17} />
//             Back to Blog
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   const imageUrl = getImageUrl(post.featuredImage);
//   const displayDate = formatDate(post.publishedAt || post.createdAt);

//   const authorName =
//     post.author?.name ||
//     [post.author?.firstName, post.author?.lastName]
//       .filter(Boolean)
//       .join(" ") ||
//     "PG Law Office";

//   const TocList = ({ onNavigate }: { onNavigate?: () => void }) => (
//     <ul className="space-y-1">
//       {toc.map((item) => {
//         const isActive = activeId === item.id;

//         return (
//           <li key={item.id}>
//             <a
//               href={`#${item.id}`}
//               onClick={onNavigate}
//               className={`block border-l-2 py-1.5 text-sm leading-snug transition ${
//                 item.level === 3 ? "pl-7" : "pl-4"
//               } ${
//                 isActive
//                   ? "border-[#a77b42] font-semibold text-[#172337]"
//                   : "border-transparent text-gray-500 hover:border-gray-300 hover:text-[#172337]"
//               }`}
//             >
//               {item.text}
//             </a>
//           </li>
//         );
//       })}
//     </ul>
//   );

//   /* ----------------------------- Render ----------------------------- */

//   return (
//     <main className="min-h-screen bg-[#faf9f6]">
//       {/* Breadcrumb */}
//       <section className="border-b border-gray-200 bg-white">
//         <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
//           <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
//             <Link href="/" className="transition hover:text-[#a77b42]">
//               Home
//             </Link>

//             <ChevronRight size={15} />

//             <Link href="/blog" className="transition hover:text-[#a77b42]">
//               Blog
//             </Link>

//             <ChevronRight size={15} />

//             <span className="max-w-[220px] truncate text-[#a77b42]">
//               {post.title}
//             </span>
//           </div>
//         </div>
//       </section>

//       {/* Featured image (top, like reference) */}
//       {imageUrl && (
//         <section className="px-5 pt-10 sm:px-8">
//           <div className="relative mx-auto aspect-[16/8] max-w-6xl overflow-hidden rounded-2xl bg-gray-200 shadow-sm">
//             <Image
//               src={imageUrl}
//               alt={post.title}
//               fill
//               priority
//               unoptimized
//               className="object-cover"
//               sizes="(max-width: 768px) 100vw, 1200px"
//             />
//           </div>
//         </section>
//       )}

//       {/* Article header */}
//       <section className="px-5 pb-10 pt-10 sm:px-8 sm:pt-12">
//         <div className="mx-auto max-w-6xl">
//           <div className="max-w-4xl">
//             <div className="mb-5 flex flex-wrap items-center gap-3">
//               {post.category?.name && (
//                 <span className="inline-flex items-center gap-2 bg-[#f0e8dc] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#946c37]">
//                   <Tag size={13} />
//                   {post.category.name}
//                 </span>
//               )}
//             </div>

//             <h1 className="font-serif text-3xl font-semibold leading-[1.2] tracking-tight text-[#172337] sm:text-4xl lg:text-5xl">
//               {post.title}
//             </h1>

//             {post.excerpt && (
//               <p className="mt-6 text-lg leading-8 text-gray-600">
//                 {post.excerpt}
//               </p>
//             )}

//             <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 border-y border-gray-200 py-5">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#172337] text-white">
//                   <UserRound size={18} />
//                 </div>

//                 <div>
//                   <p className="text-[10px] uppercase tracking-widest text-gray-400">
//                     Written by
//                   </p>
//                   <p className="text-sm font-semibold text-[#172337]">
//                     {authorName}
//                   </p>
//                 </div>
//               </div>

//               {displayDate && (
//                 <div className="flex items-center gap-2 text-sm text-gray-500">
//                   <CalendarDays size={17} className="text-[#a77b42]" />
//                   {displayDate}
//                 </div>
//               )}

//               <div className="flex items-center gap-2 text-sm text-gray-500">
//                 <Clock3 size={17} className="text-[#a77b42]" />
//                 {readingTime} min read
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Article body + sidebar */}
//       <section className="px-5 pb-16 sm:px-8 sm:pb-20">
//         <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
//           {/* Main column */}
//           <article className="min-w-0">
//             {/* Mobile TOC */}
//             {toc.length > 0 && (
//               <details className="group mb-10 border border-gray-200 bg-white lg:hidden">
//                 <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-semibold text-[#172337]">
//                   <span className="inline-flex items-center gap-2">
//                     <ListTree size={18} className="text-[#a77b42]" />
//                     Table of Contents
//                   </span>
//                   <ChevronRight
//                     size={18}
//                     className="transition group-open:rotate-90"
//                   />
//                 </summary>
//                 <div className="border-t border-gray-100 px-3 py-3">
//                   <TocList />
//                 </div>
//               </details>
//             )}

//             <div
//               className="
//                 blog-content
//                 text-[16px] leading-[1.95] text-[#4b5563]
//                 [&_h1]:mb-5 [&_h1]:mt-10 [&_h1]:scroll-mt-28 [&_h1]:font-serif [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:text-[#172337]
//                 [&_h2]:mb-5 [&_h2]:mt-12 [&_h2]:scroll-mt-28 [&_h2]:border-l-4 [&_h2]:border-[#a77b42] [&_h2]:pl-4 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-snug [&_h2]:text-[#172337]
//                 [&_h3]:mb-4 [&_h3]:mt-9 [&_h3]:scroll-mt-28 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#172337]
//                 [&_p]:mb-6
//                 [&_ul]:mb-7 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-7
//                 [&_ol]:mb-7 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-7
//                 [&_li]:pl-1
//                 [&_a]:font-medium [&_a]:text-[#a77b42] [&_a]:underline
//                 [&_strong]:font-semibold [&_strong]:text-[#172337]
//                 [&_blockquote]:my-8 [&_blockquote]:border-l-4 [&_blockquote]:border-[#a77b42] [&_blockquote]:bg-white [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:italic
//                 [&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl
//                 [&_table]:my-8 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:text-sm
//                 [&_th]:border [&_th]:border-gray-200 [&_th]:bg-[#172337] [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:text-white
//                 [&_td]:border [&_td]:border-gray-200 [&_td]:bg-white [&_td]:px-4 [&_td]:py-3
//               "
//               dangerouslySetInnerHTML={{ __html: contentHtml }}
//             />

//             {/* Tags */}
//             {post.tags && post.tags.length > 0 && (
//               <div className="mt-12 border-t border-gray-200 pt-7">
//                 <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
//                   Article Tags
//                 </p>

//                 <div className="flex flex-wrap gap-2">
//                   {post.tags.map((tag) => (
//                     <span
//                       key={tag.id}
//                       className="border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600"
//                     >
//                       #{tag.name}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* About the author */}
//             <div className="mt-12 flex flex-col gap-5 border border-gray-200 bg-white p-7 sm:flex-row sm:items-start">
//               <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#172337] text-white">
//                 <UserRound size={28} />
//               </div>

//               <div>
//                 <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a77b42]">
//                   About the Author
//                 </p>
//                 <h3 className="mt-1 font-serif text-xl font-semibold text-[#172337]">
//                   {authorName}
//                 </h3>
//                 <p className="mt-2 text-sm leading-7 text-gray-500">
//                   Insights and legal updates shared by the team at PG Law
//                   Office, covering corporate, insolvency, dispute resolution
//                   and regulatory matters.
//                 </p>
//               </div>
//             </div>

//             {/* Previous / Next */}
//             {(olderPost || newerPost) && (
//               <div className="mt-10 grid gap-4 sm:grid-cols-2">
//                 {olderPost ? (
//                   <Link
//                     href={`/blog/${olderPost.slug}`}
//                     className="group border border-gray-200 bg-white p-5 transition hover:border-[#a77b42]"
//                   >
//                     <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
//                       <ArrowLeft size={14} />
//                       Previous
//                     </span>
//                     <p className="mt-2 line-clamp-2 font-serif text-lg font-semibold leading-snug text-[#172337] transition group-hover:text-[#a77b42]">
//                       {olderPost.title}
//                     </p>
//                   </Link>
//                 ) : (
//                   <div />
//                 )}

//                 {newerPost ? (
//                   <Link
//                     href={`/blog/${newerPost.slug}`}
//                     className="group border border-gray-200 bg-white p-5 text-left transition hover:border-[#a77b42] sm:text-right"
//                   >
//                     <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
//                       Next
//                       <ArrowRight size={14} />
//                     </span>
//                     <p className="mt-2 line-clamp-2 font-serif text-lg font-semibold leading-snug text-[#172337] transition group-hover:text-[#a77b42]">
//                       {newerPost.title}
//                     </p>
//                   </Link>
//                 ) : (
//                   <div />
//                 )}
//               </div>
//             )}

//             <div className="mt-10">
//               <Link
//                 href="/blog"
//                 className="inline-flex items-center gap-3 text-sm font-semibold text-[#172337] transition hover:text-[#a77b42]"
//               >
//                 <ArrowLeft size={18} />
//                 Back to All Articles
//               </Link>
//             </div>
//           </article>

//           {/* Sidebar */}
//           <aside className="space-y-7 lg:sticky lg:top-24 lg:self-start">
//             {toc.length > 0 && (
//               <div className="hidden border border-gray-200 bg-white p-6 lg:block">
//                 <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a77b42]">
//                   <ListTree size={16} />
//                   Table of Contents
//                 </p>

//                 <div className="max-h-[50vh] overflow-y-auto pr-1">
//                   <TocList />
//                 </div>
//               </div>
//             )}

//             <div className="border border-gray-200 bg-white p-7">
//               <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a77b42]">
//                 PG Law Office
//               </span>

//               <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#172337]">
//                 Legal Clarity. Strategic Solutions.
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-gray-500">
//                 Get professional legal guidance for your business, disputes,
//                 and regulatory matters.
//               </p>

//               <Link
//                 href="/contact-us"
//                 className="mt-7 flex items-center justify-between bg-[#172337] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#a77b42]"
//               >
//                 Consult Our Team
//                 <ArrowUpRight size={18} />
//               </Link>
//             </div>
//           </aside>
//         </div>
//       </section>

//       {/* CTA banner (like "Plan Your Trip / Enquire Now") */}
//       <section className="px-5 sm:px-8">
//         <div className="relative mx-auto max-w-6xl overflow-hidden bg-[#172337] px-8 py-12 text-white sm:px-14 sm:py-14">
//           <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#a77b42]/20 blur-3xl" />

//           <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
//             <div className="max-w-xl">
//               <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d5ad76]">
//                 Need Legal Advice?
//               </span>
//               <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug sm:text-3xl">
//                 Speak with our team about your matter
//               </h2>
//               <p className="mt-3 text-sm leading-7 text-gray-300">
//                 Reach out for a confidential consultation tailored to your
//                 business and legal requirements.
//               </p>
//             </div>

//             <Link
//               href="/contact-us"
//               className="inline-flex shrink-0 items-center gap-2 bg-[#a77b42] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#896333]"
//             >
//               Enquire Now
//               <ArrowUpRight size={18} />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Related articles */}
//       {relatedPosts.length > 0 && (
//         <section className="px-5 py-16 sm:px-8 sm:py-20">
//           <div className="mx-auto max-w-6xl">
//             <div className="mb-10 flex items-end justify-between gap-4 border-b border-gray-200 pb-6">
//               <h2 className="font-serif text-2xl font-semibold text-[#172337] sm:text-3xl">
//                 Related Articles
//               </h2>

//               <Link
//                 href="/blog"
//                 className="hidden items-center gap-2 text-sm font-semibold text-[#a77b42] transition hover:gap-3 sm:inline-flex"
//               >
//                 View All
//                 <ArrowRight size={17} />
//               </Link>
//             </div>

//             <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
//               {relatedPosts.map((item) => {
//                 const relatedImage = getImageUrl(item.featuredImage);

//                 return (
//                   <Link
//                     key={item.id}
//                     href={`/blog/${item.slug}`}
//                     className="group overflow-hidden border border-gray-200 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-lg"
//                   >
//                     <div className="relative aspect-[16/10] overflow-hidden bg-[#172337]">
//                       {relatedImage ? (
//                         <Image
//                           src={relatedImage}
//                           alt={item.title}
//                           fill
//                           unoptimized
//                           className="object-cover transition-transform duration-700 group-hover:scale-105"
//                           sizes="(max-width: 768px) 100vw, 33vw"
//                         />
//                       ) : (
//                         <div className="flex h-full items-center justify-center">
//                           <BookOpen className="h-10 w-10 text-[#c69b60]" />
//                         </div>
//                       )}
//                     </div>

//                     <div className="p-6">
//                       {item.category?.name && (
//                         <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a77b42]">
//                           {item.category.name}
//                         </span>
//                       )}

//                       <h3 className="mt-2 line-clamp-2 font-serif text-xl font-semibold leading-snug text-[#172337] transition group-hover:text-[#a77b42]">
//                         {item.title}
//                       </h3>

//                       <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#172337]">
//                         Read Article
//                         <ArrowUpRight size={15} className="text-[#a77b42]" />
//                       </span>
//                     </div>
//                   </Link>
//                 );
//               })}
//             </div>
//           </div>
//         </section>
//       )}
//     </main>
//   );
// }



"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  ListTree,
  Tag,
  UserRound,
} from "lucide-react";

import axiosInstance from "@/utils/axiosInstance";
import { Fileurl } from "@/utils/constants";

/* ----------------------------- Types ----------------------------- */

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string;
  status?: string;
  featuredImage?: string | null;
  publishedAt?: string | null;
  createdAt?: string;
  seoTitle?: string;
  seoDescription?: string;
  category?: {
    name: string;
    slug: string;
  } | null;
  author?: {
    name?: string;
    firstName?: string;
    lastName?: string;
  } | null;
  tags?: {
    id: number;
    name: string;
    slug: string;
  }[];
}

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/* ----------------------------- Helpers ----------------------------- */

const getImageUrl = (image?: string | null) => {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  const baseUrl = (Fileurl || "").replace(/\/+$/, "");
  const imagePath = image.replace(/^\/+/, "");

  return baseUrl ? `${baseUrl}/${imagePath}` : `/${imagePath}`;
};

const formatDate = (date?: string | null) => {
  if (!date) return "";

  const parsedDate = new Date(date.replace(" ", "T"));

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

// Adds ids to h2/h3 headings and returns a table of contents.
const buildContent = (html: string): { html: string; toc: TocItem[] } => {
  if (typeof window === "undefined" || !html) return { html, toc: [] };

  const doc = new DOMParser().parseFromString(html, "text/html");
  const used = new Set<string>();
  const toc: TocItem[] = [];

  doc.body.querySelectorAll("h2, h3").forEach((el, index) => {
    const text = el.textContent?.trim() || "";
    if (!text) return;

    let id = slugify(text) || `section-${index}`;
    while (used.has(id)) id = `${id}-${index}`;
    used.add(id);

    el.id = id;
    toc.push({ id, text, level: el.tagName === "H2" ? 2 : 3 });
  });

  return { html: doc.body.innerHTML, toc };
};

const getReadingTime = (html: string) => {
  const words = html
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.round(words / 200));
};

/* ----------------------------- Page ----------------------------- */

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  // axiosInstance is a hook (useRouter/useMemo inside) -> top level only.
  const instance = axiosInstance();

  const [post, setPost] = useState<BlogPost | null>(null);
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeId, setActiveId] = useState("");

  /* ---- Fetch current article ---- */
  useEffect(() => {
    if (!slug) return;

    let isMounted = true;

    const fetchPost = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await instance.get(
          `/posts?slug=${encodeURIComponent(slug)}`
        );

        const raw = response.data?.data;

        // Backend may return an array or a single object
        const postData: BlogPost | undefined = Array.isArray(raw)
          ? raw.find((p: BlogPost) => p.slug === slug)
          : raw;

        if (
          !postData ||
          String(postData.status).toLowerCase() !== "published"
        ) {
          throw new Error("Blog article not found.");
        }

        if (isMounted) setPost(postData);
      } catch (err: any) {
        console.error("Error fetching blog:", err);

        if (isMounted) {
          setError(
            err.response?.status === 404
              ? "This article could not be found."
              : err.message || "Unable to load this article."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchPost();

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  /* ---- Fetch list for related / previous / next ---- */
  useEffect(() => {
    let isMounted = true;

    const fetchList = async () => {
      try {
        const response = await instance.get("/posts?page=1&limit=20");
        const list: BlogPost[] = (response.data?.data || []).filter(
          (p: BlogPost) => String(p.status).toLowerCase() === "published"
        );

        if (isMounted) setAllPosts(list);
      } catch {
        if (isMounted) setAllPosts([]);
      }
    };

    fetchList();

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- Content with heading ids + TOC (hooks must stay above returns) ---- */
  const { html: contentHtml, toc } = useMemo(
    () =>
      buildContent(
        post?.content || "<p>Article content is not available.</p>"
      ),
    [post?.content]
  );

  const readingTime = useMemo(
    () => getReadingTime(post?.content || ""),
    [post?.content]
  );

  /* ---- Highlight active TOC item while scrolling ---- */
  useEffect(() => {
    if (toc.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-90px 0px -65% 0px" }
    );

    toc.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [toc]);

  /* ---- Related / prev / next ---- */
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const olderPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null;
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  /* ----------------------------- States ----------------------------- */

  if (loading) {
    return (
      <>
        <Navbar />
        {/* Dark strip behind the fixed navbar */}
        <div className="h-[100px] bg-[#172337]" />

        <main className="min-h-screen bg-[#faf9f6]">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="animate-pulse">
              <div className="mb-8 h-4 w-40 rounded bg-gray-200" />
              <div className="aspect-[16/8] w-full rounded-2xl bg-gray-200" />
              <div className="mb-5 mt-10 h-12 max-w-3xl rounded bg-gray-200" />
              <div className="mb-3 h-5 max-w-xl rounded bg-gray-200" />
              <div className="mt-10 space-y-4">
                <div className="h-4 w-full rounded bg-gray-200" />
                <div className="h-4 w-full rounded bg-gray-200" />
                <div className="h-4 w-4/5 rounded bg-gray-200" />
              </div>
            </div>
          </div>
        </main>
      </>
    );
  }

  if (error || !post) {
    return (
      <>
        <Navbar />
        {/* Dark strip behind the fixed navbar */}
        <div className="h-[100px] bg-[#172337]" />

        <main className="flex min-h-[70vh] items-center justify-center bg-[#faf9f6] px-5">
          <div className="max-w-lg text-center">
            <BookOpen className="mx-auto mb-5 h-12 w-12 text-[#a77b42]" />

            <h1 className="text-3xl font-semibold text-[#172337]">
              Article Not Found
            </h1>

            <p className="mt-4 text-gray-600">
              {error || "The article you are looking for is unavailable."}
            </p>

            <Link
              href="/blog"
              className="mt-8 inline-flex items-center gap-2 bg-[#a77b42] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#896333]"
            >
              <ArrowLeft size={17} />
              Back to Blog
            </Link>
          </div>
        </main>
      </>
    );
  }

  const imageUrl = getImageUrl(post.featuredImage);
  const displayDate = formatDate(post.publishedAt || post.createdAt);

  const authorName =
    post.author?.name ||
    [post.author?.firstName, post.author?.lastName]
      .filter(Boolean)
      .join(" ") ||
    "PG Law Office";

  const TocList = ({ onNavigate }: { onNavigate?: () => void }) => (
    <ul className="space-y-1">
      {toc.map((item) => {
        const isActive = activeId === item.id;

        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              className={`block border-l-2 py-1.5 text-sm leading-snug transition ${
                item.level === 3 ? "pl-7" : "pl-4"
              } ${
                isActive
                  ? "border-[#a77b42] font-semibold text-[#172337]"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-[#172337]"
              }`}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  /* ----------------------------- Render ----------------------------- */

  return (
    <>
      <Navbar />
      {/* Dark strip behind the fixed navbar */}
      <div className="h-[100px] bg-[#172337]" />

      <main className="min-h-screen bg-[#faf9f6]">
        {/* Breadcrumb */}
        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
              <Link href="/" className="transition hover:text-[#a77b42]">
                Home
              </Link>

              <ChevronRight size={15} />

              <Link href="/blog" className="transition hover:text-[#a77b42]">
                Blog
              </Link>

              <ChevronRight size={15} />

              <span className="max-w-[220px] truncate text-[#a77b42]">
                {post.title}
              </span>
            </div>
          </div>
        </section>

        {/* Featured image (top, like reference) */}
        {imageUrl && (
          <section className="px-5 pt-10 sm:px-8">
            <div className="relative mx-auto aspect-[16/8] max-w-6xl overflow-hidden rounded-2xl bg-gray-200 shadow-sm">
              <Image
                src={imageUrl}
                alt={post.title}
                fill
                priority
                unoptimized
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1200px"
              />
            </div>
          </section>
        )}

        {/* Article header */}
        <section className="px-5 pb-10 pt-10 sm:px-8 sm:pt-12">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                {post.category?.name && (
                  <span className="inline-flex items-center gap-2 bg-[#f0e8dc] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#946c37]">
                    <Tag size={13} />
                    {post.category.name}
                  </span>
                )}
              </div>

              <h1 className="font-serif text-3xl font-semibold leading-[1.2] tracking-tight text-[#172337] sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  {post.excerpt}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 border-y border-gray-200 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#172337] text-white">
                    <UserRound size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">
                      Written by
                    </p>
                    <p className="text-sm font-semibold text-[#172337]">
                      {authorName}
                    </p>
                  </div>
                </div>

                {displayDate && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CalendarDays size={17} className="text-[#a77b42]" />
                    {displayDate}
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock3 size={17} className="text-[#a77b42]" />
                  {readingTime} min read
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article body + sidebar */}
        <section className="px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
            {/* Main column */}
            <article className="min-w-0">
              {/* Mobile TOC */}
              {toc.length > 0 && (
                <details className="group mb-10 border border-gray-200 bg-white lg:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-semibold text-[#172337]">
                    <span className="inline-flex items-center gap-2">
                      <ListTree size={18} className="text-[#a77b42]" />
                      Table of Contents
                    </span>
                    <ChevronRight
                      size={18}
                      className="transition group-open:rotate-90"
                    />
                  </summary>
                  <div className="border-t border-gray-100 px-3 py-3">
                    <TocList />
                  </div>
                </details>
              )}

              <div
                className="
                  blog-content
                  text-[16px] leading-[1.95] text-[#4b5563]
                  [&_h1]:mb-5 [&_h1]:mt-10 [&_h1]:scroll-mt-28 [&_h1]:font-serif [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:text-[#172337]
                  [&_h2]:mb-5 [&_h2]:mt-12 [&_h2]:scroll-mt-28 [&_h2]:border-l-4 [&_h2]:border-[#a77b42] [&_h2]:pl-4 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-snug [&_h2]:text-[#172337]
                  [&_h3]:mb-4 [&_h3]:mt-9 [&_h3]:scroll-mt-28 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#172337]
                  [&_p]:mb-6
                  [&_ul]:mb-7 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-7
                  [&_ol]:mb-7 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-7
                  [&_li]:pl-1
                  [&_a]:font-medium [&_a]:text-[#a77b42] [&_a]:underline
                  [&_strong]:font-semibold [&_strong]:text-[#172337]
                  [&_blockquote]:my-8 [&_blockquote]:border-l-4 [&_blockquote]:border-[#a77b42] [&_blockquote]:bg-white [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:italic
                  [&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl
                  [&_table]:my-8 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:text-sm
                  [&_th]:border [&_th]:border-gray-200 [&_th]:bg-[#172337] [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:text-white
                  [&_td]:border [&_td]:border-gray-200 [&_td]:bg-white [&_td]:px-4 [&_td]:py-3
                "
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-12 border-t border-gray-200 pt-7">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
                    Article Tags
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag.id}
                        className="border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600"
                      >
                        #{tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* About the author */}
              <div className="mt-12 flex flex-col gap-5 border border-gray-200 bg-white p-7 sm:flex-row sm:items-start">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#172337] text-white">
                  <UserRound size={28} />
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a77b42]">
                    About the Author
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#172337]">
                    {authorName}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-500">
                    Insights and legal updates shared by the team at PG Law
                    Office, covering corporate, insolvency, dispute resolution
                    and regulatory matters.
                  </p>
                </div>
              </div>

              {/* Previous / Next */}
              {(olderPost || newerPost) && (
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {olderPost ? (
                    <Link
                      href={`/blog/${olderPost.slug}`}
                      className="group border border-gray-200 bg-white p-5 transition hover:border-[#a77b42]"
                    >
                      <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                        <ArrowLeft size={14} />
                        Previous
                      </span>
                      <p className="mt-2 line-clamp-2 font-serif text-lg font-semibold leading-snug text-[#172337] transition group-hover:text-[#a77b42]">
                        {olderPost.title}
                      </p>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {newerPost ? (
                    <Link
                      href={`/blog/${newerPost.slug}`}
                      className="group border border-gray-200 bg-white p-5 text-left transition hover:border-[#a77b42] sm:text-right"
                    >
                      <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                        Next
                        <ArrowRight size={14} />
                      </span>
                      <p className="mt-2 line-clamp-2 font-serif text-lg font-semibold leading-snug text-[#172337] transition group-hover:text-[#a77b42]">
                        {newerPost.title}
                      </p>
                    </Link>
                  ) : (
                    <div />
                  )}
                </div>
              )}

              <div className="mt-10">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-3 text-sm font-semibold text-[#172337] transition hover:text-[#a77b42]"
                >
                  <ArrowLeft size={18} />
                  Back to All Articles
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-7 lg:sticky lg:top-24 lg:self-start">
              {toc.length > 0 && (
                <div className="hidden border border-gray-200 bg-white p-6 lg:block">
                  <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a77b42]">
                    <ListTree size={16} />
                    Table of Contents
                  </p>

                  <div className="max-h-[50vh] overflow-y-auto pr-1">
                    <TocList />
                  </div>
                </div>
              )}

              <div className="border border-gray-200 bg-white p-7">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a77b42]">
                  PG Law Office
                </span>

                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#172337]">
                  Legal Clarity. Strategic Solutions.
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  Get professional legal guidance for your business, disputes,
                  and regulatory matters.
                </p>

                <Link
                  href="/contact-us"
                  className="mt-7 flex items-center justify-between bg-[#172337] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#a77b42]"
                >
                  Consult Our Team
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* CTA banner (like "Plan Your Trip / Enquire Now") */}
        <section className="px-5 sm:px-8">
          <div className="relative mx-auto max-w-6xl overflow-hidden bg-[#172337] px-8 py-12 text-white sm:px-14 sm:py-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#a77b42]/20 blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d5ad76]">
                  Need Legal Advice?
                </span>
                <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug sm:text-3xl">
                  Speak with our team about your matter
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-300">
                  Reach out for a confidential consultation tailored to your
                  business and legal requirements.
                </p>
              </div>

              <Link
                href="/contact-us"
                className="inline-flex shrink-0 items-center gap-2 bg-[#a77b42] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#896333]"
              >
                Enquire Now
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Related articles */}
        {relatedPosts.length > 0 && (
          <section className="px-5 py-16 sm:px-8 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <div className="mb-10 flex items-end justify-between gap-4 border-b border-gray-200 pb-6">
                <h2 className="font-serif text-2xl font-semibold text-[#172337] sm:text-3xl">
                  Related Articles
                </h2>

                <Link
                  href="/blog"
                  className="hidden items-center gap-2 text-sm font-semibold text-[#a77b42] transition hover:gap-3 sm:inline-flex"
                >
                  View All
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((item) => {
                  const relatedImage = getImageUrl(item.featuredImage);

                  return (
                    <Link
                      key={item.id}
                      href={`/blog/${item.slug}`}
                      className="group overflow-hidden border border-gray-200 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#172337]">
                        {relatedImage ? (
                          <Image
                            src={relatedImage}
                            alt={item.title}
                            fill
                            unoptimized
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <BookOpen className="h-10 w-10 text-[#c69b60]" />
                          </div>
                        )}
                      </div>

                      <div className="p-6">
                        {item.category?.name && (
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a77b42]">
                            {item.category.name}
                          </span>
                        )}

                        <h3 className="mt-2 line-clamp-2 font-serif text-xl font-semibold leading-snug text-[#172337] transition group-hover:text-[#a77b42]">
                          {item.title}
                        </h3>

                        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#172337]">
                          Read Article
                          <ArrowUpRight size={15} className="text-[#a77b42]" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}