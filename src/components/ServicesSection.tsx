import { getTranslations, getLocale } from "next-intl/server";
import { getServices } from "@/sanity/content";
import { resolveIcon } from "@/lib/icons";
import { pick, type Locale } from "@/lib/locale";
import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";
import Reveal from "./Reveal";

export default async function ServicesSection() {
  const [services, t, tSections, locale] = await Promise.all([
    getServices(),
    getTranslations("services"),
    getTranslations("sections"),
    getLocale(),
  ]);
  const loc = locale as Locale;

  return (
    <section id="services" className="vignette py-20 lg:py-28">
      <div className="px-6 lg:px-10 max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading
            title={tSections("servicesTitle")}
            eyebrow={t("badge")}
            viewAllHref="/services"
            viewAllLabel={tSections("viewAll")}
          />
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
  );
}
