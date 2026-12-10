
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axiosInstance from "@/utils/axiosInstance";
import { Fileurl } from "@/utils/constants";
import { ArrowRight, CalendarDays } from "lucide-react";

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  status: string;
  featuredImage: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: string | null;
  createdAt: string;
  category?: {
    id: number;
    name: string;
    slug: string;
  };
}

export default function InsightsSection() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const instance = axiosInstance();

  const getImageUrl = (image: string | null) => {
    if (!image) return null;

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    const baseUrl = Fileurl?.replace(/\/+$/, "");
    const cleanPath = image.replace(/^\/+/, "");

    return baseUrl ? `${baseUrl}/${cleanPath}` : `/${cleanPath}`;
  };

  const fetchArticles = async () => {
    try {
      setLoading(true);

      const response = await instance.get(
        "/posts?page=1&limit=10"
      );

      if (response?.data?.success) {
        const publishedArticles = (response.data.data || []).filter(
          (article: Article) => article.status === "published"
        );

        setArticles(publishedArticles);
      } else {
        setArticles([]);
      }
    } catch (error) {
      console.error("Error fetching articles:", error);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatDate = (date: string | null) => {
    if (!date) return "";

    const parsedDate = new Date(date.replace(" ", "T"));

    if (Number.isNaN(parsedDate.getTime())) return "";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <section className="bg-[#f8f7f4] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#a77b45]">
              Insights & Publications
            </span>

            <h2 className="mt-3 text-3xl font-semibold text-[#172b3a] sm:text-4xl">
              Legal Resources
            </h2>

            <p className="mt-3 max-w-xl text-gray-600">
              Explore our latest legal insights, publications and
              developments across various practice areas.
            </p>
          </div>

          <Link
            href="/resources"
            className="inline-flex items-center gap-2 font-semibold text-[#a77b45] transition hover:gap-3"
          >
            View All Articles
            <ArrowRight size={18} />
          </Link>

        </div>

        {/* Loading */}
        {loading ? (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-xl bg-white"
              >
                <div className="h-56 bg-gray-200" />
                <div className="space-y-4 p-6">
                  <div className="h-4 w-1/3 rounded bg-gray-200" />
                  <div className="h-6 rounded bg-gray-200" />
                  <div className="h-4 rounded bg-gray-200" />
                  <div className="h-4 w-2/3 rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        ) : articles.length > 0 ? (

          /* Article Cards */
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {articles.slice(0, 3).map((article) => {
              const imageUrl = getImageUrl(article.featuredImage);

              return (
                <article
                  key={article.id}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
                >

                  {/* Image */}
                  <Link
                    href={`/resources/${article.slug}`}
                    className="relative block h-56 overflow-hidden bg-gray-100"
                  >
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={article.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gray-400">
                        PG Law Office
                      </div>
                    )}

                    {article.category?.name && (
                      <span className="absolute left-4 top-4 rounded bg-[#a77b45] px-3 py-1.5 text-xs font-semibold text-white">
                        {article.category.name}
                      </span>
                    )}
                  </Link>

                  {/* Content */}
                  <div className="p-6">

                    <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
                      <CalendarDays size={15} />

                      <span>
                        {formatDate(
                          article.publishedAt || article.createdAt
                        )}
                      </span>
                    </div>

                    <h3 className="mb-3 text-xl font-semibold leading-snug text-[#172b3a] transition group-hover:text-[#a77b45]">
                      <Link href={`/resources/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mb-5 line-clamp-3 text-sm leading-7 text-gray-600">
                      {article.excerpt ||
                        "Read our latest legal insights and analysis."}
                    </p>

                    <Link
                      href={`/resources/${article.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#a77b45] transition hover:gap-3"
                    >
                      Read Article
                      <ArrowRight size={17} />
                    </Link>

                  </div>
                </article>
              );
            })}

          </div>

        ) : (
          <div className="py-12 text-center text-gray-500">
            No articles available at the moment.
          </div>
        )}

      </div>
    </section>
  );
}
