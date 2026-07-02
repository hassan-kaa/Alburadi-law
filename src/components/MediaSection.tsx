import { getTranslations, getLocale } from "next-intl/server";
import { Linkedin, ExternalLink, Tv } from "lucide-react";
import { getMediaSection, getSiteSettings } from "@/sanity/content";
import { getYoutubeId } from "@/lib/youtube";
import { pick, type Locale } from "@/lib/locale";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default async function MediaSection() {
  const [media, settings, t, locale] = await Promise.all([
    getMediaSection(),
    getSiteSettings(),
    getTranslations("media"),
    getLocale(),
  ]);
  const loc = locale as Locale;

  if (!media || media.enabled === false) return null;

  const videoId = media.youtubeUrl ? getYoutubeId(media.youtubeUrl) : null;
  const posts = media.linkedinPosts ?? [];
  if (!videoId && posts.length === 0) return null;

  const linkedinProfileUrl = settings?.socialLinks?.find((l) =>
    l.platform?.toLowerCase().includes("linkedin")
  )?.url;

  const heading = pick(loc, media.heading ?? "", media.headingEn) || t("title");
  const subtitle = pick(loc, media.subtitle ?? "", media.subtitleEn) || t("subtitle");
  const showName = pick(loc, media.showName ?? "", media.showNameEn);
  const quote = pick(loc, media.quote ?? "", media.quoteEn);

  return (
    <section id="media" className="bg-ink py-20 lg:py-28">
      <div className="px-6 lg:px-10 max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading title={heading} eyebrow={t("badge")} />
        </Reveal>

        {subtitle && (
          <Reveal delay={80}>
            <p className="text-[15px] text-mist leading-8 text-center max-w-2xl mx-auto -mt-6 mb-12">
              {subtitle}
            </p>
          </Reveal>
        )}

        <div
          className={`grid grid-cols-1 gap-10 lg:gap-14 items-center ${
            videoId && posts.length > 0 ? "lg:grid-cols-5" : ""
          }`}
        >
          {videoId && (
            <Reveal
              delay={120}
              className={posts.length > 0 ? "lg:col-span-3" : "max-w-4xl mx-auto w-full"}
            >
              <div className="relative rounded-sm overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/50 via-gold/10 to-gold/40 pointer-events-none" />
                <div className="relative m-px bg-abyss rounded-sm p-2 lg:p-3">
                  <div className="relative w-full aspect-video rounded-sm overflow-hidden">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                      title={showName || t("videoTitle")}
                      className="absolute inset-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              {showName && (
                <div className="flex items-center justify-center gap-2.5 mt-5">
                  <Tv size={15} className="text-gold" />
                  <span className="text-[13px] font-semibold text-ivory/80 tracking-wide">
                    {showName}
                  </span>
                </div>
              )}
            </Reveal>
          )}

          {(quote || posts.length > 0 || linkedinProfileUrl) && (
            <Reveal
              delay={240}
              className={videoId && posts.length > 0 ? "lg:col-span-2" : "max-w-2xl mx-auto w-full"}
            >
              <div className="flex flex-col gap-8">
                {quote && (
                  <blockquote className="relative ps-6 border-s-2 border-gold">
                    <p className="font-display text-lg lg:text-xl text-ivory/90 italic leading-9 text-start">
                      &ldquo;{quote}&rdquo;
                    </p>
                  </blockquote>
                )}

                {posts.length > 0 && (
                  <div className="flex flex-col gap-3">
                    <span className="text-[11px] font-bold text-gold tracking-[0.3em] uppercase text-start">
                      {t("linkedinHeading")}
                    </span>
                    {posts.map((post) => (
                      <a
                        key={post.url}
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-navy/40 hairline rounded-sm px-5 py-4 flex items-center gap-4 transition-all duration-500 hover:border-gold/40"
                      >
                        <span className="w-10 h-10 shrink-0 rounded-sm border border-gold/30 bg-gold/5 flex items-center justify-center">
                          <Linkedin size={16} className="text-gold" />
                        </span>
                        <span className="flex-1 text-[14px] font-semibold text-ivory text-start leading-6 group-hover:text-gold transition-colors duration-300">
                          {pick(loc, post.title, post.titleEn)}
                        </span>
                        <ExternalLink
                          size={14}
                          className="text-mist shrink-0 group-hover:text-gold transition-colors duration-300"
                        />
                      </a>
                    ))}
                  </div>
                )}

                {linkedinProfileUrl && (
                  <a
                    href={linkedinProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start flex items-center gap-2 text-gold font-bold text-xs tracking-widest hover:text-gold-light transition-colors"
                  >
                    <Linkedin size={14} />
                    <span>{t("followLinkedin")}</span>
                  </a>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
