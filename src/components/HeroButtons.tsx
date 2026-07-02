"use client";

import { CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";
import { useBooking } from "./BookingProvider";

export default function HeroButtons() {
  const t = useTranslations("hero");
  const { open } = useBooking();

  return (
    <>
      {/* Mobile buttons */}
      <div className="flex flex-col w-full gap-3 max-w-85.5 lg:hidden">
        <button
          onClick={() => open()}
          className="flex items-center justify-center gap-2 bg-secondary text-primary font-bold text-base py-3 rounded-lg shadow-lg w-full"
        >
          <CalendarDays size={20} />
          <span>{t("bookButton")}</span>
        </button>
        <a
          href="#services"
          className="backdrop-blur-sm bg-white/10 border border-white/30 text-white font-bold text-base py-3 rounded-lg w-full text-center"
        >
          {t("servicesButton")}
        </a>
      </div>
      {/* Desktop CTA */}
      <button
        onClick={() => open()}
        className="hidden lg:flex items-center justify-center gap-2 bg-secondary text-primary font-bold text-base px-16 py-3 rounded-lg shadow-lg hover:brightness-105 transition"
      >
        <span>{t("bookNow")}</span>
      </button>
    </>
  );
}
