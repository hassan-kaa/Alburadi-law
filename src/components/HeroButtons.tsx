"use client";

import { useTranslations } from "next-intl";
import { useBooking } from "./BookingProvider";

export default function HeroButtons() {
  const t = useTranslations("hero");
  const { open } = useBooking();

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
      <button
        onClick={() => open()}
        className="w-full sm:w-auto bg-gold text-ink font-bold text-base tracking-wide px-12 py-4 rounded-sm shadow-[0_0_36px_rgba(224,170,63,0.25)] hover:shadow-[0_0_48px_rgba(224,170,63,0.45)] hover:bg-gold-light transition-all duration-400"
      >
        {t("bookButton")}
      </button>
      <a
        href="#services"
        className="w-full sm:w-auto border border-ivory/30 text-ivory font-bold text-base tracking-wide px-12 py-4 rounded-sm text-center hover:border-gold/70 hover:text-gold-light transition-all duration-400 backdrop-blur-sm"
      >
        {t("servicesButton")}
      </a>
    </div>
  );
}
