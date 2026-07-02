import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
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
    <div className="min-h-screen bg-gray-bg">
      <Header />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-primary overflow-hidden min-h-[40vh]">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <Image
            src="/bg.jpeg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="relative z-10 py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-5">
            <div className="bg-[rgba(224,170,63,0.2)] border border-[rgba(224,170,63,0.3)] rounded-full px-4 py-1">
              <span className="text-xs font-bold text-secondary">
                {t("badge")}
              </span>
            </div>
            <h1 className="text-[36px] lg:text-[40px] font-black text-white text-center leading-[1.2] max-w-lg">
              {t("pageTitle")}
            </h1>
            <p className="text-base lg:text-lg text-[#cbd5e1] text-center leading-7 lg:leading-8 max-w-lg">
              {t("pageSubtitle")}
            </p>
            <div className="flex gap-3 items-center text-sm text-[#94a3b8]">
              <Link href="/" className="hover:text-secondary transition-colors">
                {tBreadcrumb("home")}
              </Link>
              <span>/</span>
              <span className="text-secondary font-semibold">{t("badge")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT CONTENT ──────────────────────────────────────────────── */}
      <section className="px-6 lg:px-10 py-10 lg:py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact details */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl lg:text-3xl font-bold text-primary text-start">
                {t("infoHeading")}
              </h2>
              <div className="h-1 w-12 bg-secondary rounded-full self-end" />
            </div>
            <p className="text-base text-secondary-text text-start leading-7">
              {t("infoSubtitle")}
            </p>
            <div className="flex flex-col gap-4">
              {contactDetails.map(({ icon: Icon, label, value, dir }) => (
                <div
                  key={label}
                  className="bg-white border border-primary/20 rounded-xl px-6 py-4 flex items-center justify-end gap-4"
                >
                  <div className="flex flex-col gap-1 text-start flex-1">
                    <span className="text-xs text-secondary-text font-medium">
                      {label}
                    </span>
                    <span
                      className="text-base font-semibold text-primary"
                      dir={dir}
                    >
                      {value}
                    </span>
                  </div>
                  <div className="bg-secondary/10 rounded-lg p-3 shrink-0">
                    <Icon size={22} className="text-secondary" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact form — client component */}
          <div className="bg-white border border-primary/20 rounded-2xl p-6 lg:p-8">
            <ContactForm services={serviceOptions} />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
