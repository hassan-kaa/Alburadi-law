import {
  GraduationCap,
  Gavel,
  Scale,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import SectionHeading from "@/components/SectionHeading";

type Stat = {
  value: string;
  labelKey: "experience" | "cases" | "clients" | "specialties";
  icon: LucideIcon;
  iconBg: string;
};

const stats: Stat[] = [
  { value: "+5", labelKey: "experience", icon: TrendingUp, iconBg: "bg-tertiary" },
  { value: "+500", labelKey: "cases", icon: Scale, iconBg: "bg-primary" },
  { value: "+300", labelKey: "clients", icon: Gavel, iconBg: "bg-[#377fe6]" },
  { value: "+6", labelKey: "specialties", icon: GraduationCap, iconBg: "bg-secondary" },
];

export default async function StatsSection() {
  const [t, tSections] = await Promise.all([
    getTranslations("stats"),
    getTranslations("sections"),
  ]);

  return (
    <section className="my-6 ">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading title={tSections("statsTitle")} />
      </div>
      <div className="border-b bg-white py-12 px-6 lg:px-10 w-full border-[#f1f5f9]">
        {/* Stats grid */}
        <div className="max-w-7xl mx-auto">
          {/* Mobile: 2×2 grid — icon on top, number, label */}
          <div className="grid grid-cols-2 gap-6 lg:hidden">
            {stats.map(({ value, labelKey, icon: Icon, iconBg }) => (
              <div key={labelKey} className="flex flex-col items-center gap-2">
                <div className={`${iconBg} p-1.5 rounded-full shrink-0`}>
                  <Icon size={28} color="white" />
                </div>
                <span className="text-[24px] font-black text-primary leading-8">
                  {value}
                </span>
                <span className="text-sm text-secondary-text text-center leading-5.5">
                  {t(labelKey)}
                </span>
              </div>
            ))}
          </div>

          {/* Desktop: single row — number + icon side-by-side, label below */}
          <div className="hidden lg:flex justify-center gap-8">
            {stats.map(({ value, labelKey, icon: Icon, iconBg }) => (
              <div
                key={labelKey}
                className="flex-1 flex flex-col items-center gap-2"
              >
                <div className="flex flex-row-reverse items-center gap-2">
                  <span className="text-[32px] font-black text-primary leading-10">
                    {value}
                  </span>
                  <div className={`${iconBg} p-1.5 rounded-full shrink-0`}>
                    <Icon size={28} color="white" />
                  </div>
                </div>
                <span className="text-lg text-secondary-text text-center leading-7.5">
                  {t(labelKey)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
