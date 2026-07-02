import { getTranslations } from "next-intl/server";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";

type Stat = {
  value: string;
  labelKey: "experience" | "cases" | "clients" | "specialties";
};

const stats: Stat[] = [
  { value: "+5", labelKey: "experience" },
  { value: "+500", labelKey: "cases" },
  { value: "+300", labelKey: "clients" },
  { value: "+6", labelKey: "specialties" },
];

export default async function StatsSection() {
  const t = await getTranslations("stats");

  return (
    <section className="relative bg-ink py-16 lg:py-24 overflow-hidden">
      {/* Gold filaments */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
          {stats.map(({ value, labelKey }, i) => (
            <Reveal key={labelKey} delay={i * 120}>
              <div
                className={`flex flex-col items-center gap-3 text-center ${
                  i > 0 ? "lg:border-s lg:border-gold/15" : ""
                }`}
              >
                <CountUp
                  value={value}
                  className="font-display text-[44px] lg:text-[56px] font-bold text-gold-gradient leading-none"
                />
                <div className="h-px w-8 bg-gold/40" />
                <span className="text-[13px] lg:text-sm text-mist tracking-[0.15em] uppercase leading-6">
                  {t(labelKey)}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
