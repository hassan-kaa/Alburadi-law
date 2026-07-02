import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PeopleSection from "@/components/PeopleSection";
import CTASection from "@/components/CTASection";
import ValuesSection from "@/components/ValuesSection";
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
    <div className="min-h-screen bg-ink">
      <Header />

      <PageHero
        eyebrow={t("badge")}
        title={pick(loc, aboutPage.heroTitle, aboutPage.heroTitleEn)}
        subtitle={pick(loc, aboutPage.heroSubtitle ?? "", aboutPage.heroSubtitleEn)}
        backgroundImageUrl={backgroundImageUrl}
        breadcrumbs={[
          { label: tBreadcrumb("home"), href: "/" },
          { label: t("badge") },
        ]}
      />

      <ValuesSection values={values} />
      <PeopleSection />
      <CTASection />
      <Footer />
    </div>
  );
}
