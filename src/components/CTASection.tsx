"use client";

import { CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";
import { useBooking } from "./BookingProvider";

export default function CTASection() {
  const t = useTranslations("cta");
  const { open } = useBooking();

  return (
    <section className="max-w-7xl mx-auto my-8 lg:my-12 bg-[rgba(212,160,68,0.05)] border border-[rgba(224,170,63,0.2)] rounded-2xl p-8 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-6">
      <div className="flex flex-col items-center lg:items-start gap-4 text-center lg:text-start">
        <h2 className="text-xl lg:text-3xl font-bold text-primary">
          {t("heading")}
        </h2>
        <p className="text-sm lg:text-lg text-secondary-text max-w-md">
          {t("subtitle")}
        </p>
      </div>
      <button
        onClick={() => open()}
        className="shrink-0 flex items-center gap-3 bg-primary text-white font-bold text-base lg:text-xl px-10 py-4 rounded-xl shadow-lg hover:bg-[#003070] transition-colors"
      >
        <CalendarDays size={20} />
        <span>{t("button")}</span>
      </button>
    </section>
  );
}
