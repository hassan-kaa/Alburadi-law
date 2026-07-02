import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { POST_BY_SLUG_QUERY, POST_SLUGS_QUERY } from "@/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";
import BookingButton from "@/components/BookingButton";
import { pick, localizeCategory, type Locale } from "@/lib/locale";
import { getYoutubeId } from "@/lib/youtube";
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

// Portable Text components — styled for the dark luxury theme.
const ptComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-base text-mist leading-8 text-start mb-5">
        {children}
      </p>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="font-display text-2xl lg:text-[28px] font-bold text-ivory tracking-wide text-start mt-10 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="font-display text-xl font-bold text-ivory tracking-wide text-start mt-8 mb-3">
        {children}
      </h3>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-s-2 border-gold bg-gold/5 ps-5 py-3 my-6 text-start text-ivory/85 italic rounded-sm leading-8">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-bold text-ivory">{children}</strong>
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
        className="text-gold underline decoration-gold/40 underline-offset-4 hover:text-gold-light transition-colors"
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
        className="rounded-sm w-full my-8 object-cover ring-1 ring-gold/20"
      />
    ),
    youtube: ({ value }: { value: { url: string; caption?: string } }) => {
      const videoId = getYoutubeId(value.url);
      if (!videoId) return null;
      return (
        <div className="my-8">
          <div className="relative w-full aspect-video rounded-sm overflow-hidden ring-1 ring-gold/20">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title={value.caption || "YouTube video"}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          {value.caption && (
            <p className="text-sm text-mist text-center mt-3">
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
    <div className="min-h-screen bg-ink">
      <Header />

      <PageHero
        eyebrow={post.category ? localizeCategory(loc, post.category) : undefined}
        title={title}
        subtitle={post.publishedAt ? formatDate(post.publishedAt) : undefined}
        backgroundImageUrl={
          post.mainImage ? urlFor(post.mainImage).width(1600).url() : "/bg.jpeg"
        }
        breadcrumbs={[
          { label: tBreadcrumb("home"), href: "/" },
          { label: t("badge"), href: "/blog" },
          { label: title },
        ]}
      />

      {/* Article body */}
      <article className="vignette">
        <div className="px-6 lg:px-10 py-14 lg:py-20 max-w-3xl mx-auto">
          {excerpt && (
            <p className="font-display text-lg lg:text-xl text-ivory/90 text-start leading-9 mb-10 pb-10 hairline-b">
              {excerpt}
            </p>
          )}
          {body && body.length > 0 ? (
            <PortableText value={body} components={ptComponents} />
          ) : (
            <p className="text-center text-mist py-12">{t("contentPending")}</p>
          )}
        </div>
      </article>

      {/* CTA */}
      <section className="bg-ink py-16 lg:py-20 px-6 lg:px-10">
        <Reveal>
          <div className="relative max-w-5xl mx-auto overflow-hidden rounded-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/50 via-gold/10 to-gold/40 p-px rounded-sm pointer-events-none" />
            <div className="relative m-px bg-abyss rounded-sm px-8 py-12 lg:px-16 lg:py-14 flex flex-col lg:flex-row items-center justify-between gap-8 overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-gold/10 blur-3xl rounded-full pointer-events-none" />
              <div className="relative flex flex-col items-center lg:items-start gap-3 text-center lg:text-start">
                <h2 className="font-display text-[22px] lg:text-[28px] font-bold text-ivory leading-tight tracking-wide">
                  {t("ctaHeading")}
                </h2>
                <p className="text-sm lg:text-base text-mist leading-7 max-w-md">
                  {t("ctaSubtitle")}
                </p>
              </div>
              <BookingButton />
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
