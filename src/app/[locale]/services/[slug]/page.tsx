import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import BookingButton from "@/components/BookingButton";
import DynamicIcon from "@/components/DynamicIcon";
import Reveal from "@/components/Reveal";
import { getServiceBySlug, getServiceSlugs } from "@/sanity/content";
import { pick, type Locale } from "@/lib/locale";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const slugs = await getServiceSlugs();
  return routing.locales.flatMap((locale) =>
    slugs.map(({ slug }) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "خدمة" };
  const title = pick(locale as Locale, service.title, service.titleEn);
  return { title: `${title} | البرادي للمحاماة` };
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const [service, t, tBreadcrumb, tSections] = await Promise.all([
    getServiceBySlug(slug),
    getTranslations("services"),
    getTranslations("breadcrumb"),
    getTranslations("sections"),
  ]);
  if (!service) notFound();

  const { icon, steps, stepsEn } = service;
  const title = pick(loc, service.title, service.titleEn);
  const description = pick(loc, service.description, service.descriptionEn);
  const problem = pick(loc, service.problem, service.problemEn);
  const solution = pick(loc, service.solution, service.solutionEn);
  const resolvedSteps = loc === "en" && stepsEn?.length ? stepsEn : steps;

  return (
    <div className="min-h-screen bg-ink">
      <Header />

      <PageHero
        title={title}
        subtitle={description}
        icon={<DynamicIcon name={icon} size={30} className="text-gold" />}
        breadcrumbs={[
          { label: tBreadcrumb("home"), href: "/" },
          { label: t("badge"), href: "/services" },
          { label: title },
        ]}
      />

      {/* Problem + Solution */}
      <section className="vignette py-20 lg:py-28">
        <div className="px-6 lg:px-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Problem */}
          <Reveal>
            <div className="bg-navy/40 hairline rounded-sm p-7 lg:p-10 flex flex-col gap-5 h-full">
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-sm border border-tertiary/40 bg-tertiary/10 flex items-center justify-center shrink-0">
                  <DynamicIcon name={icon} size={24} className="text-[#d46b6d]" />
                </div>
                <h2 className="font-display text-xl lg:text-[26px] font-bold text-ivory tracking-wide">
                  {t("problemHeading")}
                </h2>
              </div>
              <div className="h-px w-14 bg-gradient-to-r from-tertiary/70 to-transparent" />
              <p className="text-[15px] lg:text-base text-mist text-start leading-8">
                {problem}
              </p>
            </div>
          </Reveal>

          {/* Solution — gold framed */}
          <Reveal delay={150}>
            <div className="relative rounded-sm h-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/50 via-gold/10 to-gold/40 pointer-events-none" />
              <div className="relative m-px bg-abyss rounded-sm p-7 lg:p-10 flex flex-col gap-5 h-[calc(100%-2px)]">
                <div className="flex items-center gap-4">
                  <div className="w-13 h-13 rounded-sm border border-gold/40 bg-gold/10 flex items-center justify-center shrink-0">
                    <DynamicIcon name={icon} size={24} className="text-gold" />
                  </div>
                  <h2 className="font-display text-xl lg:text-[26px] font-bold text-ivory tracking-wide">
                    {t("solutionHeading")}
                  </h2>
                </div>
                <div className="h-px w-14 bg-gradient-to-r from-gold/70 to-transparent" />
                <p className="text-[15px] lg:text-base text-ivory/85 text-start leading-8">
                  {solution}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Work steps */}
      {resolvedSteps.length > 0 && (
        <section className="bg-ink py-20 lg:py-28">
          <div className="px-6 lg:px-10 max-w-7xl mx-auto">
            <Reveal>
              <SectionHeading title={tSections("workStepsTitle")} />
            </Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {resolvedSteps.map((step, i) => (
                <Reveal key={i} delay={(i % 2) * 120}>
                  <div className="bg-navy/40 hairline rounded-sm p-6 lg:p-7 flex items-start gap-5 h-full transition-all duration-500 hover:border-gold/40">
                    <span className="font-display text-[40px] lg:text-[48px] font-bold text-gold-gradient leading-none shrink-0 select-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-col gap-2 flex-1 pt-1">
                      <h3 className="font-display text-lg lg:text-xl font-bold text-ivory text-start leading-snug tracking-wide">
                        {step.title}
                      </h3>
                      <p className="text-sm text-mist text-start leading-6">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-ink pb-20 lg:pb-28 px-6 lg:px-10">
        <Reveal>
          <div className="relative max-w-5xl mx-auto overflow-hidden rounded-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/50 via-gold/10 to-gold/40 p-px rounded-sm pointer-events-none" />
            <div className="relative m-px bg-abyss rounded-sm px-8 py-12 lg:px-16 lg:py-16 flex flex-col lg:flex-row items-center justify-between gap-8 overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-gold/10 blur-3xl rounded-full pointer-events-none" />
              <div className="relative flex flex-col items-center lg:items-start gap-3 text-center lg:text-start">
                <h2 className="font-display text-[22px] lg:text-[32px] font-bold text-ivory leading-tight tracking-wide">
                  {t("ctaNeedHelp")} {title}{loc === "ar" ? "؟" : "?"}
                </h2>
                <p className="text-sm lg:text-base text-mist leading-7 max-w-md">
                  {t("ctaSubtitle")}
                </p>
              </div>
              <BookingButton serviceType={service.slug} size="lg" />
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
