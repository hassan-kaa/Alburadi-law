"use client";

import { useTranslations, useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Languages } from "lucide-react";

export default function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("languageSwitcher");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <button
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      className={
        className ??
        "flex items-center gap-1.5 text-sm font-semibold text-ivory/80 hover:text-gold transition-colors duration-300"
      }
      aria-label="Switch language"
    >
      <Languages size={18} />
      <span>{t("label")}</span>
    </button>
  );
}
