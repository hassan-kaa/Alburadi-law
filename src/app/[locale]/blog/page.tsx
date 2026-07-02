import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { Link } from "@/i18n/navigation";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { POSTS_QUERY } from "@/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";
import { pick, localizeCategory, type Locale } from "@/lib/locale";

type Props = { params: Promise<{ locale: string }> };

type Post = {
  _id: string;
  title: string;
  titleEn?: string;
  slug: string;
  excerpt: string;
  excerptEn?: string;
  category?: string;
  publishedAt?: string;
  mainImage?: object;
};

const categoryColors: Record<string, string> = {
  "القانون التجاري": "bg-primary/5 text-primary border-primary/20",
  "قانون العمل": "bg-blue-50 text-blue-700 border-blue-200",
  "الملكية الفكرية": "bg-purple-50 text-purple-700 border-purple-200",
  العقارات: "bg-green-50 text-green-700 border-green-200",
  "نصائح قانونية": "bg-amber-50 text-amber-700 border-amber-200",
  "التقاضي والتحكيم": "bg-red-50 text-red-700 border-red-200",
  "الأحوال الشخصية": "bg-pink-50 text-pink-700 border-pink-200",
  "أخبار قانونية": "bg-indigo-50 text-indigo-700 border-indigo-200",
};

async function getPosts(): Promise<Post[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(POSTS_QUERY);
  } catch {
    return [];
  }
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const [posts, t, tBreadcrumb] = await Promise.all([
    getPosts(),
    getTranslations("blog"),
    getTranslations("breadcrumb"),
  ]);

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString(loc === "ar" ? "ar-SA" : "en-US", {
      year: "numeric",
      month: "long",
    });
  }

  return (
    <div className="min-h-screen bg-gray-bg">
      <Header />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-primary overflow-hidden min-h-[40vh]">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <Image
            src="/bg.jpeg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="relative z-10 py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-5">
            <div className="bg-[rgba(224,170,63,0.2)] border border-[rgba(224,170,63,0.3)] rounded-full px-4 py-1">
              <span className="text-xs font-bold text-secondary">
                {t("badge")}
              </span>
            </div>
            <h1 className="text-[36px] lg:text-[40px] font-black text-white text-center leading-[1.2] max-w-lg">
              {t("pageTitle")}
            </h1>
            <p className="text-base lg:text-lg text-[#cbd5e1] text-center leading-7 lg:leading-8 max-w-lg">
              {t("pageSubtitle")}
            </p>
            <div className="flex gap-3 items-center text-sm text-[#94a3b8]">
              <Link href="/" className="hover:text-secondary transition-colors">
                {tBreadcrumb("home")}
              </Link>
              <span>/</span>
              <span className="text-secondary font-semibold">{t("badge")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── POSTS GRID ──────────────────────────────────────────────────── */}
      <section className="px-6 lg:px-10 py-10 lg:py-20 max-w-7xl mx-auto">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <div className="text-6xl font-black text-primary/10 select-none">
              ✍
            </div>
            <h2 className="text-xl font-bold text-primary">
              {t("emptyTitle")}
            </h2>
            <p className="text-base text-secondary-text max-w-sm">
              {t("emptySubtitle")}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 lg:grid lg:grid-cols-3 lg:gap-8">
            {posts.map((post) => {
              const title = pick(loc, post.title, post.titleEn);
              const excerpt = pick(loc, post.excerpt, post.excerptEn);
              return (
                <Link
                  key={post._id}
                  href={`/blog/${post.slug}`}
                  className="group"
                >
                  <article className="bg-white border border-primary/30 rounded-xl overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
                    {/* Thumbnail */}
                    <div className="bg-primary/5 h-48 overflow-hidden relative">
                      {post.mainImage ? (
                        <Image
                          src={urlFor(post.mainImage).width(600).height(300).url()}
                          alt={title}
                          fill
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-primary/20 text-7xl font-black select-none">
                            ⚖
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col gap-3 flex-1">
                      <div className="flex items-center justify-between">
                        {post.publishedAt && (
                          <span className="text-xs text-secondary-text">
                            {formatDate(post.publishedAt)}
                          </span>
                        )}
                        {post.category && (
                          <span
                            className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                              categoryColors[post.category] ??
                              "bg-gray-50 text-gray-600 border-gray-200"
                            }`}
                          >
                            {localizeCategory(loc, post.category)}
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold text-primary text-start leading-7 group-hover:text-secondary transition-colors">
                        {title}
                      </h2>
                      <p className="text-sm text-secondary-text text-start leading-6 flex-1 line-clamp-3">
                        {excerpt}
                      </p>
                      <span className="mt-2 text-secondary font-bold text-sm text-start">
                        {t("readMore")}
                      </span>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <div className="px-4 lg:px-6">
        <CTASection />
      </div>
      <Footer />
    </div>
  );
}
