import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { getSiteSettings, getServices, DEFAULT_SITE_SETTINGS } from "@/sanity/content";
import { pick, type Locale } from "@/lib/locale";

type Props = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const isRtl = loc === "ar";

  const [settingsRaw, services, t, tBreadcrumb] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getTranslations("contact"),
    getTranslations("breadcrumb"),
  ]);
  const settings = settingsRaw ?? DEFAULT_SITE_SETTINGS;

  const contactDetails = [
    {
      icon: MapPin,
      label: t("addressLabel"),
      value: pick(loc, settings.address, settings.addressEn),
      dir: isRtl ? ("rtl" as const) : ("ltr" as const),
    },
    {
      icon: Phone,
      label: t("phoneLabel"),
      value: settings.phone,
      dir: "ltr" as const,
    },
    {
      icon: Mail,
      label: t("emailLabel"),
      value: settings.email,
      dir: "ltr" as const,
    },
    {
      icon: Clock,
      label: t("hoursLabel"),
      value: pick(loc, settings.workingHours ?? "", settings.workingHoursEn),
      dir: isRtl ? ("rtl" as const) : ("ltr" as const),
    },
  ];

  const serviceOptions = services.map((s) => ({
    label: pick(loc, s.title, s.titleEn),
    value: s.slug,
  }));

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

      {/* Contact content */}
      <section className="vignette py-20 lg:py-28">
        <div className="px-6 lg:px-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Contact details */}
          <Reveal>
            <div className="flex flex-col gap-7">
              <div className="flex flex-col gap-3 items-start">
                <h2 className="font-display text-[26px] lg:text-[32px] font-bold text-ivory tracking-wide text-start">
                  {t("infoHeading")}
                </h2>
                <div className="h-px w-14 bg-gradient-to-r from-gold to-transparent" />
              </div>
              <p className="text-[15px] text-mist text-start leading-8">
                {t("infoSubtitle")}
              </p>
              <div className="flex flex-col gap-4">
                {contactDetails.map(({ icon: Icon, label, value, dir }) => (
                  <div
                    key={label}
                    className="bg-navy/40 hairline rounded-sm px-6 py-5 flex items-center gap-5 transition-all duration-500 hover:border-gold/40"
                  >
                    <div className="w-12 h-12 rounded-sm border border-gold/30 bg-gold/5 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-gold" />
                    </div>
                    <div className="flex flex-col gap-1 text-start flex-1">
                      <span className="text-[11px] text-mist tracking-[0.2em] uppercase">
                        {label}
                      </span>
                      <span className="text-[15px] font-semibold text-ivory" dir={dir}>
                        {value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={150}>
            <div className="relative rounded-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/40 via-gold/10 to-gold/30 pointer-events-none" />
              <div className="relative m-px bg-abyss rounded-sm p-7 lg:p-10">
                <ContactForm services={serviceOptions} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
