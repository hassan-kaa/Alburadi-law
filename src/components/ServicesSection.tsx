import { getTranslations, getLocale } from "next-intl/server";
import { getServices } from "@/sanity/content";
import { resolveIcon } from "@/lib/icons";
import { pick, type Locale } from "@/lib/locale";
import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";

export default async function ServicesSection() {
  const [services, t, tSections, locale] = await Promise.all([
    getServices(),
    getTranslations("services"),
    getTranslations("sections"),
    getLocale(),
  ]);
  const loc = locale as Locale;

  return (
    <section
      id="services"
      className="pt-10 pb-6 lg:py-20 px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <SectionHeading
        title={tSections("servicesTitle")}
        viewAllHref="/services"
        viewAllLabel={tSections("viewAll")}
      />
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-3 lg:gap-8">
        {services.map((service) => (
          <ServiceCard
            key={service._id}
            title={pick(loc, service.title, service.titleEn)}
            description={pick(loc, service.description, service.descriptionEn)}
            icon={resolveIcon(service.icon)}
            href={`/services/${service.slug}`}
            detailsLabel={t("detailsLink")}
          />
        ))}
      </div>
    </section>
  );
}
