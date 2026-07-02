import { setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import StatsSection from "@/components/StatsSection";
import PeopleSection from "@/components/PeopleSection";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import MediaSection from "@/components/MediaSection";
import FaqSection from "@/components/FaqSection";
import { getHomePage, getTestimonials, DEFAULT_HOME_PAGE } from "@/sanity/content";
import { urlFor } from "@/sanity/image";
import { pick, type Locale } from "@/lib/locale";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const [homePage, testimonials] = await Promise.all([
    getHomePage(),
    getTestimonials(),
  ]);
  const home = homePage ?? DEFAULT_HOME_PAGE;

  return (
    <div className="min-h-screen bg-ink">
      <Header />
      <HeroSection
        tag={pick(loc, home.heroTag ?? "", home.heroTagEn)}
        title={pick(loc, home.heroTitle, home.heroTitleEn)}
        subtitle={pick(loc, home.heroSubtitle ?? "", home.heroSubtitleEn)}
        backgroundImageUrl={
          home.heroBackgroundImage
            ? urlFor(home.heroBackgroundImage).width(2400).height(1600).url()
            : undefined
        }
        sideImageUrl={
          home.heroSideImage
            ? urlFor(home.heroSideImage).width(2832).height(1544).url()
            : undefined
        }
      />
      <ServicesSection />
      <StatsSection />
      <PeopleSection />
      <MediaSection />
      <TestimonialsSection
        testimonials={testimonials.map((t) => ({
          _id: t._id,
          quote: pick(loc, t.quote, t.quoteEn),
          author: pick(loc, t.author, t.authorEn),
          role: pick(loc, t.role ?? "", t.roleEn),
          avatar: t.avatar ? urlFor(t.avatar).width(160).url() : undefined,
        }))}
      />
      <FaqSection />
      <CTASection />
      <Footer />
    </div>
  );
}
