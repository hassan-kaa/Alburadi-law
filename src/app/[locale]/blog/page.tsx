import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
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
    <div className="min-h-screen bg-ink">
      <Header />

      <PageHero
        eyebrow={t("badge")}
        title={t("pageTitle")}
        subtitle={t("pageSubtitle")}
        breadcrumbs={[
          { label: tBreadcrumb("home"), href: "/" },
          { label: t("badge") },
        ]}
      />

      {/* Posts grid */}
      <section className="vignette py-20 lg:py-28">
        <div className="px-6 lg:px-10 max-w-7xl mx-auto">
          {posts.length === 0 ? (
            <Reveal>
              <div className="flex flex-col items-center gap-5 py-20 text-center">
                <span className="font-display text-7xl text-gold/20 select-none">
                  ⚖
                </span>
                <h2 className="font-display text-2xl font-bold text-ivory tracking-wide">
                  {t("emptyTitle")}
                </h2>
                <p className="text-base text-mist max-w-sm leading-7">
                  {t("emptySubtitle")}
                </p>
              </div>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {posts.map((post, i) => {
                const title = pick(loc, post.title, post.titleEn);
                const excerpt = pick(loc, post.excerpt, post.excerptEn);
                return (
                  <Reveal key={post._id} delay={(i % 3) * 120}>
                    <Link href={`/blog/${post.slug}`} className="group block h-full">
                      <article className="bg-navy/40 hairline rounded-sm overflow-hidden flex flex-col h-full transition-all duration-500 group-hover:border-gold/50 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]">
                        {/* Thumbnail */}
                        <div className="bg-ink h-52 overflow-hidden relative shrink-0">
                          {post.mainImage ? (
                            <Image
                              src={urlFor(post.mainImage).width(600).height(320).url()}
                              alt={title}
                              fill
                              sizes="(min-width: 1024px) 33vw, 100vw"
                              className="object-cover grayscale-[25%] group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-700"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="font-display text-gold/15 text-7xl select-none">
                                ⚖
                              </span>
                            </div>
                          )}
                          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0c2140] to-transparent pointer-events-none" />
                          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                        </div>

                        {/* Content */}
                        <div className="p-6 lg:p-7 flex flex-col gap-3.5 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            {post.publishedAt && (
                              <span className="text-[11px] text-mist/80 tracking-[0.15em] uppercase">
                                {formatDate(post.publishedAt)}
                              </span>
                            )}
                            {post.category && (
                              <span className="border border-gold/25 bg-gold/5 rounded-sm px-3 py-1 text-[10px] font-bold text-gold-light tracking-wide">
                                {localizeCategory(loc, post.category)}
                              </span>
                            )}
                          </div>
                          <h2 className="font-display text-lg lg:text-xl font-bold text-ivory text-start leading-snug tracking-wide group-hover:text-gold-light transition-colors duration-300">
                            {title}
                          </h2>
                          <p className="text-sm text-mist text-start leading-6 flex-1 line-clamp-3">
                            {excerpt}
                          </p>
                          <span className="mt-1 text-gold font-bold text-sm tracking-wide text-start">
                            {t("readMore")}
                          </span>
                        </div>
                      </article>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
