import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cairo } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import BookingProvider from "@/components/BookingProvider";
import { getServices } from "@/sanity/content";
import { pick, type Locale } from "@/lib/locale";
import { routing } from "@/i18n/routing";
import "../globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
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

  return {
    title: t("title"),
    description: t("description"),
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
  themeColor: "#00204d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const services = await getServices();
  const serviceOptions = services.map((s) => ({
    label: pick(locale as Locale, s.title, s.titleEn),
    value: s.slug,
  }));

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className={cairo.className}>
        <NextIntlClientProvider>
          <BookingProvider services={serviceOptions}>{children}</BookingProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
