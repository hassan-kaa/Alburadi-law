import { getTranslations } from "next-intl/server";
import ValuesCard from "@/components/ValuesCard";
import SectionHeading from "@/components/SectionHeading";
import { resolveIcon } from "@/lib/icons";

const ICON_BG = ["bg-[rgba(224,170,63,0.3)]", "bg-[rgba(55,127,230,0.3)]"];

type Value = { title: string; body: string; icon: string };

type Props = { values: Value[] };

export default async function ValuesSection({ values }: Props) {
  const t = await getTranslations("sections");

  return (
    <section>
      {/* Heading — outside dark bg */}
      <div className="px-6 lg:px-10 max-w-7xl mx-auto">
        <SectionHeading title={t("valuesTitle")} />
      </div>

      {/* Dark bg with cards */}
      <div className="bg-primary px-6 lg:px-20 py-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 lg:gap-12">
          {values.map((value, i) => (
            <ValuesCard
              key={value.title}
              title={value.title}
              body={value.body}
              icon={resolveIcon(value.icon)}
              iconBg={ICON_BG[i % ICON_BG.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
