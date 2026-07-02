import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { getServices } from "@/sanity/content";
import { resolveIcon } from "@/lib/icons";
import { pick, type Locale } from "@/lib/locale";

type Props = { params: Promise<{ locale: string }> };

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const [services, t, tSections, tBreadcrumb] = await Promise.all([
    getServices(),
    getTranslations("services"),
    getTranslations("sections"),
    getTranslations("breadcrumb"),
  ]);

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

      {/* Services grid */}
      <section className="vignette py-20 lg:py-28">
        <div className="px-6 lg:px-10 max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading title={tSections("servicesGridTitle")} />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, i) => (
              <Reveal key={service._id} delay={(i % 3) * 120}>
                <ServiceCard
                  title={pick(loc, service.title, service.titleEn)}
                  description={pick(loc, service.description, service.descriptionEn)}
                  icon={resolveIcon(service.icon)}
                  href={`/services/${service.slug}`}
                  detailsLabel={t("detailsLink")}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
