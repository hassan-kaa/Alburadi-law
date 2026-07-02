import { getTranslations, getLocale } from "next-intl/server";
import { getFaqs } from "@/sanity/content";
import { pick, type Locale } from "@/lib/locale";
import SectionHeading from "./SectionHeading";
import FaqAccordion from "./FaqAccordion";
import Reveal from "./Reveal";

export default async function FaqSection() {
  const [faqs, t, locale] = await Promise.all([
    getFaqs(),
    getTranslations("faq"),
    getLocale(),
  ]);
  const loc = locale as Locale;

  if (faqs.length === 0) return null;

  const items = faqs.map((f) => ({
    id: f._id,
    question: pick(loc, f.question, f.questionEn),
    answer: pick(loc, f.answer, f.answerEn),
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section id="faq" className="vignette py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="px-6 lg:px-10 max-w-4xl mx-auto">
        <Reveal>
          <SectionHeading title={t("title")} eyebrow={t("badge")} />
        </Reveal>
        <Reveal delay={120}>
          <FaqAccordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
