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
    <div className="flex flex-col gap-1  shrink-0">
      <span className="text-xl font-bold text-white leading-7.5">
        {children}
      </span>
      <div className="h-1 w-10 bg-[#d4a044] rounded-full" />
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
    <footer className="bg-primary border-t border-[#1e293b]">
      <div className="px-6 pt-8 pb-8 lg:px-6 lg:pt-8 lg:pb-8 max-w-7xl mx-auto">
        {/* Main grid — desktop 4-col, mobile single col */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 pb-6 lg:pb-8">
          {/* Column 1 (rightmost in RTL): Brand */}
          <div className="flex flex-col gap-4 ">
            {/* Logo + name */}
            <div className="flex flex-row-reverse justify-end
             gap-3">
              <div className="flex flex-col gap-1 ">
                <span className="text-xl font-bold text-white leading-7.5 whitespace-nowrap">
                  {t("brandName")}
                </span>
                <span className="text-xs text-secondary leading-4.5">
                  {t("brandTagline")}
                </span>
              </div>
              <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 relative">
                <Image src={logoUrl} alt="logo" fill sizes="48px" className="object-cover" />
              </div>
            </div>

            {/* Description */}
            <p className="text-[#94a3b8] text-base text-start leading-7">
              {pick(loc, s.footerDescription ?? "", s.footerDescriptionEn)}
            </p>

            {/* Social links */}
            {s.socialLinks && s.socialLinks.length > 0 && (
              <div className="flex gap-4 items-center">
                {s.socialLinks.map(({ platform, url }) => {
                  const Icon = SOCIAL_ICONS[platform] ?? Globe;
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={platform}
                      className="w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center"
                    >
                      <Icon size={18} className="text-secondary" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Column 2: quick links */}
          <div className="flex flex-col gap-4 ">
            <SectionTitle>{t("quickLinksTitle")}</SectionTitle>
            <ul className="flex flex-col gap-4 ">
              {[
                { label: t("servicesTitle"), href: "/services" },
                { label: t("contactTitle"), href: "/contact" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[#94a3b8] text-base leading-7 hover:text-secondary transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: services */}
          <div className="flex flex-col gap-4 ">
            <SectionTitle>{t("servicesTitle")}</SectionTitle>
            <ul className="flex flex-col gap-4 ">
              {services.map((service) => (
                <li key={service._id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[#94a3b8] text-base leading-7 hover:text-secondary transition-colors"
                  >
                    {pick(loc, service.title, service.titleEn)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 (leftmost in RTL): contact */}
          <div className="flex flex-col gap-4 ">
            <SectionTitle>{t("contactTitle")}</SectionTitle>
            <ul className="flex flex-col gap-4  w-full">
              <li className="flex flex-row-reverse items-center gap-3 justify-end w-full">
                <span className="text-[#94a3b8] text-base text-start leading-7">
                  {pick(loc, s.address, s.addressEn)}
                </span>
                <MapPin size={16} className="text-secondary shrink-0" />
              </li>
              <li className="flex flex-row-reverse items-center gap-3 justify-end w-full">
                <span className="text-[#94a3b8] text-base leading-7" dir="ltr">
                  {s.phone}
                </span>
                <Phone size={16} className="text-secondary shrink-0" />
              </li>
              <li className="flex flex-row-reverse items-center gap-3 justify-end w-full">
                <span className="text-[#94a3b8] text-base leading-7" dir="ltr">
                  {s.email}
                </span>
                <Mail size={16} className="text-secondary shrink-0" />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1e293b] pt-4 flex flex-col lg:flex-row items-center justify-between gap-3">
          <div className="flex gap-6">
            {[t("termsOfUse"), t("privacyPolicy")].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-secondary-text text-sm leading-5.5 hover:text-[#94a3b8] transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
          <p className="text-secondary-text text-sm leading-5.5 text-center">
            © {new Date().getFullYear()} {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
