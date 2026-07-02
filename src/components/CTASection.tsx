"use client";

import { useTranslations } from "next-intl";
import { useBooking } from "./BookingProvider";
import Reveal from "./Reveal";

export default function CTASection() {
  const t = useTranslations("cta");
  const { open } = useBooking();

  return (
    <section className="bg-ink py-16 lg:py-24 px-6 lg:px-10">
      <Reveal>
        <div className="relative max-w-5xl mx-auto overflow-hidden rounded-sm">
          {/* Gold gradient frame */}
          <div className="absolute inset-0 bg-gradient-to-br from-gold/50 via-gold/10 to-gold/40 p-px rounded-sm pointer-events-none" />

          <div className="relative m-px bg-abyss rounded-sm px-8 py-14 lg:px-20 lg:py-20 flex flex-col items-center gap-6 text-center overflow-hidden">
            {/* Ambient gold glow */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-gold/10 blur-3xl rounded-full pointer-events-none" />

            <div className="gold-rule">
              <span className="diamond" />
            </div>

            <h2 className="font-display text-[26px] lg:text-[40px] font-bold text-ivory leading-tight tracking-wide">
              {t("heading")}
            </h2>

            <p className="text-[15px] lg:text-lg text-mist leading-8 max-w-xl">
              {t("subtitle")}
            </p>

            <button
              onClick={() => open()}
              className="mt-2 bg-gold text-ink font-bold text-base lg:text-lg tracking-wide px-12 py-4 rounded-sm shadow-[0_0_36px_rgba(224,170,63,0.3)] hover:shadow-[0_0_56px_rgba(224,170,63,0.5)] hover:bg-gold-light transition-all duration-400"
            >
              {t("button")}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
