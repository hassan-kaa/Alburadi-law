import { Phone, Mail, MapPin, Instagram, Linkedin, Twitter, MessageCircle, Globe, type LucideIcon } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { getSiteSettings, getServices, DEFAULT_SITE_SETTINGS } from "@/sanity/content";
import { urlFor } from "@/sanity/image";
import { pick, type Locale } from "@/lib/locale";

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  whatsapp: MessageCircle,
  snapchat: Globe,
  tiktok: Globe,
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 shrink-0">
      <span className="font-display text-lg font-bold text-ivory tracking-wide">
        {children}
      </span>
      <div className="h-px w-12 bg-gradient-to-r from-gold to-transparent" />
    </div>
  );
}

export default async function Footer() {
  const [settings, services, t, locale] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getTranslations("footer"),
    getLocale(),
  ]);
  const s = settings ?? DEFAULT_SITE_SETTINGS;
  const logoUrl = s.logo ? urlFor(s.logo).width(96).url() : "/logo.png";
  const loc = locale as Locale;

  return (
    <footer className="bg-ink relative">
      {/* Gold filament */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="px-6 pt-16 pb-8 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-12 pb-12">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-sm overflow-hidden shrink-0 relative ring-1 ring-gold/30">
                <Image src={logoUrl} alt="logo" fill sizes="48px" className="object-cover" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-lg font-bold text-ivory leading-tight whitespace-nowrap tracking-wide">
                  {t("brandName")}
                </span>
                <span className="text-[11px] text-gold tracking-[0.2em] leading-tight">
                  {t("brandTagline")}
                </span>
              </div>
            </div>

            <p className="text-mist text-[15px] text-start leading-7">
              {pick(loc, s.footerDescription ?? "", s.footerDescriptionEn)}
            </p>

            {s.socialLinks && s.socialLinks.length > 0 && (
              <div className="flex gap-3 items-center">
                {s.socialLinks.map(({ platform, url }) => {
                  const Icon = SOCIAL_ICONS[platform] ?? Globe;
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={platform}
                      className="w-10 h-10 rounded-sm border border-gold/20 hover:border-gold/60 hover:bg-gold/10 transition-all duration-300 flex items-center justify-center"
                    >
                      <Icon size={16} className="text-gold" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-6">
            <SectionTitle>{t("quickLinksTitle")}</SectionTitle>
            <ul className="flex flex-col gap-3.5">
              {[
                { label: t("servicesTitle"), href: "/services" },
                { label: t("contactTitle"), href: "/contact" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-mist text-[15px] leading-7 hover:text-gold-light transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-6">
            <SectionTitle>{t("servicesTitle")}</SectionTitle>
            <ul className="flex flex-col gap-3.5">
              {services.map((service) => (
                <li key={service._id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-mist text-[15px] leading-7 hover:text-gold-light transition-colors duration-300"
                  >
                    {pick(loc, service.title, service.titleEn)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <SectionTitle>{t("contactTitle")}</SectionTitle>
            <ul className="flex flex-col gap-4 w-full">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold shrink-0 mt-1.5" />
                <span className="text-mist text-[15px] text-start leading-7">
                  {pick(loc, s.address, s.addressEn)}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <span className="text-mist text-[15px] leading-7" dir="ltr">
                  {s.phone}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold shrink-0" />
                <span className="text-mist text-[15px] leading-7" dir="ltr">
                  {s.email}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="hairline-t pt-6 flex flex-col lg:flex-row items-center justify-between gap-3">
          <div className="flex gap-6">
            {[t("termsOfUse"), t("privacyPolicy")].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-mist/60 text-[13px] tracking-wide hover:text-gold-light transition-colors duration-300"
              >
                {item}
              </Link>
            ))}
          </div>
          <p className="text-mist/60 text-[13px] tracking-wide text-center">
            © {new Date().getFullYear()} {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
