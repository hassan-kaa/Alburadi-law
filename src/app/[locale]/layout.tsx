import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cairo, Playfair_Display, Amiri } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import BookingProvider from "@/components/BookingProvider";
import { getServices, getSiteSettings, DEFAULT_SITE_SETTINGS } from "@/sanity/content";
import { pick, type Locale } from "@/lib/locale";
import { routing } from "@/i18n/routing";
import { SITE_URL, SITE_NAME_AR, SITE_NAME_EN } from "@/lib/site";
import "../globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-cairo",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-amiri",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const siteName = locale === "ar" ? SITE_NAME_AR : SITE_NAME_EN;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: `%s | ${siteName}`,
    },
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: "/ar",
        en: "/en",
        "x-default": "/ar",
      },
    },
    openGraph: {
      type: "website",
      siteName,
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
    },
    manifest: "/manifest.json",
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: t("shortTitle"),
    },
    icons: {
      icon: "/favicon.ico",
      apple: "/icon-192.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#040d1a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const loc = locale as Locale;
  const [services, settingsRaw] = await Promise.all([
    getServices(),
    getSiteSettings(),
  ]);
  const settings = settingsRaw ?? DEFAULT_SITE_SETTINGS;
  const serviceOptions = services.map((s) => ({
    label: pick(loc, s.title, s.titleEn),
    value: s.slug,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${SITE_URL}/#organization`,
    name: loc === "ar" ? SITE_NAME_AR : SITE_NAME_EN,
    alternateName: loc === "ar" ? SITE_NAME_EN : SITE_NAME_AR,
    url: `${SITE_URL}/${locale}`,
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: pick(loc, settings.address, settings.addressEn),
      addressLocality: loc === "ar" ? "الرياض" : "Riyadh",
      addressCountry: "SA",
    },
    areaServed: loc === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia",
    founder: {
      "@type": "Person",
      name: loc === "ar" ? "عبدالله البرادي" : "Abdullah Al-Buradi",
      jobTitle: loc === "ar" ? "محامٍ ومستشار قانوني" : "Attorney & Legal Consultant",
    },
    knowsAbout: services.map((s) => pick(loc, s.title, s.titleEn)),
  };

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body
        className={`${cairo.variable} ${playfair.variable} ${amiri.variable} ${cairo.className}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider>
          <BookingProvider services={serviceOptions}>{children}</BookingProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
