import { getTranslations } from "next-intl/server";
import ValuesCard from "@/components/ValuesCard";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { resolveIcon } from "@/lib/icons";

type Value = { title: string; body: string; icon: string };

type Props = { values: Value[] };

export default async function ValuesSection({ values }: Props) {
  const t = await getTranslations("sections");

  if (values.length === 0) return null;

  return (
    <section className="vignette py-20 lg:py-28">
      <div className="px-6 lg:px-10 max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading title={t("valuesTitle")} />
        </Reveal>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 150} className="flex-1 flex">
              <ValuesCard
                title={value.title}
                body={value.body}
                icon={resolveIcon(value.icon)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
