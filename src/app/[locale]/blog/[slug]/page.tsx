import { notFound } from "next/navigation";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/navigation";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { POST_BY_SLUG_QUERY, POST_SLUGS_QUERY } from "@/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";
import BookingButton from "@/components/BookingButton";
import { pick, localizeCategory, type Locale } from "@/lib/locale";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  if (!isSanityConfigured) return [];
  const posts = await client.fetch(POST_SLUGS_QUERY);
  return routing.locales.flatMap((locale) =>
    posts.map((p: { slug: string }) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isSanityConfigured) return { title: "مقال" };
  const post = await client.fetch(POST_BY_SLUG_QUERY, { slug });
  if (!post) return { title: "مقال" };
  const title = pick(locale as Locale, post.title, post.titleEn);
  const excerpt = pick(locale as Locale, post.excerpt, post.excerptEn);
  return {
    title: `${title} | البرادي للمحاماة`,
    description: excerpt,
  };
}

function getYoutubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

// Portable Text components — styles are structural (not text), so no
// translation is needed here.
const ptComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-base text-secondary-text leading-8 text-start mb-4">
        {children}
      </p>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="text-2xl font-bold text-primary text-start mt-8 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="text-xl font-bold text-primary text-start mt-6 mb-3">
        {children}
      </h3>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-s-4 border-secondary bg-secondary/5 ps-4 py-2 my-4 text-start text-secondary-text italic rounded-sm">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-bold text-primary">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em className="italic">{children}</em>
    ),
    link: ({
      value,
      children,
    }: {
      value?: { href: string; blank?: boolean };
      children?: React.ReactNode;
    }) => (
      <a
        href={value?.href}
        target={value?.blank ? "_blank" : undefined}
        rel="noopener noreferrer"
        className="text-secondary underline hover:opacity-70 transition-opacity"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({
      value,
    }: {
      value: { asset: object; alt?: string };
    }) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={urlFor(value.asset).width(900).url()}
        alt={value.alt || ""}
        className="rounded-xl w-full my-6 object-cover"
      />
    ),
    youtube: ({ value }: { value: { url: string; caption?: string } }) => {
      const videoId = getYoutubeId(value.url);
      if (!videoId) return null;
      return (
        <div className="my-6">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title={value.caption || "YouTube video"}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          {value.caption && (
            <p className="text-sm text-secondary-text text-center mt-2">
              {value.caption}
            </p>
          )}
        </div>
      );
    },
  },
};

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  if (!isSanityConfigured) notFound();

  const [post, t, tBreadcrumb] = await Promise.all([
    client.fetch(POST_BY_SLUG_QUERY, { slug }),
    getTranslations("blog"),
    getTranslations("breadcrumb"),
  ]);
  if (!post) notFound();

  const title = pick(loc, post.title, post.titleEn);
  const excerpt = pick(loc, post.excerpt, post.excerptEn);
  const body = loc === "en" && post.bodyEn?.length ? post.bodyEn : post.body;

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString(loc === "ar" ? "ar-SA" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  return (
    <div className="min-h-screen bg-gray-bg">
      <Header />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-primary overflow-hidden min-h-[40vh]">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <Image
            src={post.mainImage ? urlFor(post.mainImage).width(1600).url() : "/bg.jpeg"}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="relative z-10 py-12 px-6">
          <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
            {post.category && (
              <div className="bg-[rgba(224,170,63,0.2)] border border-[rgba(224,170,63,0.3)] rounded-full px-4 py-1">
                <span className="text-xs font-bold text-secondary">
                  {localizeCategory(loc, post.category)}
                </span>
              </div>
            )}
            <h1 className="text-[28px] lg:text-[38px] font-black text-white text-center leading-[1.3]">
              {title}
            </h1>
            {post.publishedAt && (
              <span className="text-sm text-[#94a3b8]">
                {formatDate(post.publishedAt)}
              </span>
            )}
            <div className="flex gap-3 items-center text-sm text-[#94a3b8]">
              <Link href="/" className="hover:text-secondary transition-colors">
                {tBreadcrumb("home")}
              </Link>
              <span>/</span>
              <Link
                href="/blog"
                className="hover:text-secondary transition-colors"
              >
                {t("badge")}
              </Link>
              <span>/</span>
              <span className="text-secondary font-semibold line-clamp-1">
                {title}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ARTICLE BODY ─────────────────────────────────────────────────── */}
      <article className="px-6 lg:px-10 py-10 lg:py-16 max-w-3xl mx-auto">
        {excerpt && (
          <p className="text-lg text-secondary-text text-start leading-8 mb-8 pb-8 border-b border-primary/10 font-medium">
            {excerpt}
          </p>
        )}
        {body && body.length > 0 ? (
          <PortableText value={body} components={ptComponents} />
        ) : (
          <p className="text-center text-secondary-text py-12">
            {t("contentPending")}
          </p>
        )}
      </article>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <div className="px-4 lg:px-6 pb-10 lg:pb-16 max-w-7xl mx-auto">
        <div className="bg-[rgba(212,160,68,0.05)] border border-[rgba(224,170,63,0.2)] rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center lg:items-end gap-2 text-center lg:text-start">
            <h2 className="text-xl lg:text-2xl font-bold text-primary">
              {t("ctaHeading")}
            </h2>
            <p className="text-sm lg:text-base text-secondary-text max-w-md">
              {t("ctaSubtitle")}
            </p>
          </div>
          <BookingButton />
        </div>
      </div>

      <Footer />
    </div>
  );
}
