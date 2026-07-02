import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PeopleSection from "@/components/PeopleSection";
import CTASection from "@/components/CTASection";
import ValuesSection from "@/components/ValuesSection";
import { Link } from "@/i18n/navigation";
import { getAboutPage, DEFAULT_ABOUT_PAGE } from "@/sanity/content";
import { urlFor } from "@/sanity/image";
import { pick, type Locale } from "@/lib/locale";

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const [aboutPageRaw, t, tBreadcrumb] = await Promise.all([
    getAboutPage(),
    getTranslations("about"),
    getTranslations("breadcrumb"),
  ]);
  const aboutPage = aboutPageRaw ?? DEFAULT_ABOUT_PAGE;
  const backgroundImageUrl = aboutPage.heroImage
    ? urlFor(aboutPage.heroImage).width(2400).height(1200).url()
    : "/bg.jpeg";

  const values = (aboutPage.values ?? []).map((v) => ({
    title: pick(loc, v.title, v.titleEn),
    body: pick(loc, v.body, v.bodyEn),
    icon: v.icon,
  }));

  return (
    <div className="min-h-screen bg-gray-bg">
      <Header />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-primary overflow-hidden min-h-[40vh] h-fit ">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <Image
            src={backgroundImageUrl}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="h-full py-12">
          <div className="w-full m-auto flex flex-col items-center gap-5">
            <div className="bg-[rgba(224,170,63,0.2)] border border-[rgba(224,170,63,0.3)] rounded-full px-4 py-1">
              <span className="text-xs font-bold text-secondary">{t("badge")}</span>
            </div>
            <h1 className="text-[36px] lg:text-[40px] font-black text-white text-center leading-[1.2] max-w-lg">
              {pick(loc, aboutPage.heroTitle, aboutPage.heroTitleEn)}
            </h1>
            <p className="text-base lg:text-lg text-[#cbd5e1] text-center  leading-7 lg:leading-8 max-w-lg">
              {pick(loc, aboutPage.heroSubtitle ?? "", aboutPage.heroSubtitleEn)}
            </p>
            <span className="lg:hidden flex gap-5 items-center">
              <Link
                href="/"
                className="text-base  text-[#cbd5e1] text-center  leading-7 "
              >
                {tBreadcrumb("home")} /
              </Link>

              <span className="text-base text-secondary text-center leading-7 font-bold">
                {t("badge")}
              </span>
            </span>
          </div>
        </div>
      </section>
      <ValuesSection values={values} />
      <PeopleSection />
      <CTASection />
      <Footer />
    </div>
  );
}
