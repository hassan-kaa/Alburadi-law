export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

// Picks the English value for locale "en" (falling back to Arabic if no
// translation exists yet), otherwise always returns the Arabic value.
export function pick<T>(locale: Locale, ar: T, en: T | undefined | null): T {
  if (locale === "en" && en) return en;
  return ar;
}

const CATEGORY_LABELS_EN: Record<string, string> = {
  "القانون التجاري": "Commercial Law",
  "الأحوال الشخصية": "Personal Status",
  العقارات: "Real Estate",
  "قانون العمل": "Labor Law",
  "الملكية الفكرية": "Intellectual Property",
  "التقاضي والتحكيم": "Litigation & Arbitration",
  "نصائح قانونية": "Legal Tips",
  "أخبار قانونية": "Legal News",
};

export function localizeCategory(locale: Locale, category?: string): string | undefined {
  if (!category) return category;
  if (locale === "en") return CATEGORY_LABELS_EN[category] ?? category;
  return category;
}
