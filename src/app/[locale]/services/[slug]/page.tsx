import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import BookingButton from "@/components/BookingButton";
import DynamicIcon from "@/components/DynamicIcon";
import { Link } from "@/i18n/navigation";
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
    <div className="min-h-screen bg-gray-bg">
      <Header />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-primary overflow-hidden min-h-[40vh]">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <Image
            src="/bg.jpeg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="relative z-10 py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-5">
            <div className="bg-navy-bg border border-white/20 rounded-full p-3">
              <DynamicIcon name={icon} size={28} className="text-secondary" />
            </div>
            <h1 className="text-[36px] lg:text-[40px] font-black text-white text-center leading-[1.2]">
              {title}
            </h1>
            <p className="text-base lg:text-lg text-[#cbd5e1] text-center leading-7 lg:leading-8 max-w-lg">
              {description}
            </p>
            <div className="flex gap-3 items-center text-sm text-[#94a3b8]">
              <Link href="/" className="hover:text-secondary transition-colors">
                {tBreadcrumb("home")}
              </Link>
              <span>/</span>
              <Link
                href="/services"
                className="hover:text-secondary transition-colors"
              >
                {t("badge")}
              </Link>
              <span>/</span>
              <span className="text-secondary font-semibold">{title}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM + SOLUTION ─────────────────────────────────────────────── */}
      <section className="px-6 lg:px-10 py-10 lg:py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Problem */}
          <div className="bg-white border border-primary/30 rounded-xl p-6 lg:p-8 flex flex-col gap-4">
            <div className="flex items-center justify-end gap-3">
              <h2 className="text-xl lg:text-2xl font-bold text-primary">
                {t("problemHeading")}
              </h2>
              <div className="bg-tertiary/10 rounded-lg p-2 shrink-0">
                <DynamicIcon name={icon} size={22} className="text-tertiary" />
              </div>
            </div>
            <div className="h-1 w-12 bg-tertiary rounded-full self-end" />
            <p className="text-base text-secondary-text text-start leading-7 lg:leading-8">
              {problem}
            </p>
          </div>

          {/* Solution */}
          <div className="bg-primary rounded-xl p-6 lg:p-8 flex flex-col gap-4">
            <div className="flex items-center justify-end gap-3">
              <h2 className="text-xl lg:text-2xl font-bold text-white">
                {t("solutionHeading")}
              </h2>
              <div className="bg-secondary/20 rounded-lg p-2 shrink-0">
                <DynamicIcon name={icon} size={22} className="text-secondary" />
              </div>
            </div>
            <div className="h-1 w-12 bg-secondary rounded-full self-end" />
            <p className="text-base text-gray-bg text-start leading-7 lg:leading-8">
              {solution}
            </p>
          </div>
        </div>
      </section>

      {/* ── WORK STEPS ─────────────────────────────────────────────────────── */}
      <section className="px-6 lg:px-10 pb-10 lg:pb-20 max-w-7xl mx-auto">
        <SectionHeading title={tSections("workStepsTitle")} />
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-6">
          {resolvedSteps.map((step, i) => (
            <div
              key={i}
              className="bg-white border border-primary/30 rounded-xl p-6 flex items-start gap-4 justify-end"
            >
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="text-lg font-bold text-primary text-start leading-6">
                  {step.title}
                </h3>
                <p className="text-sm text-secondary-text text-start leading-6">
                  {step.description}
                </p>
              </div>
              <div className="bg-secondary rounded-full w-9 h-9 flex items-center justify-center shrink-0 text-primary font-black text-base">
                {i + 1}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="mx-4 lg:mx-6 mb-8 lg:mb-12 bg-[rgba(212,160,68,0.05)] border border-[rgba(224,170,63,0.2)] rounded-2xl p-8 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center lg:items-end gap-3 text-center lg:text-start">
          <h2 className="text-xl lg:text-3xl font-bold text-primary">
            {t("ctaNeedHelp")} {title}؟
          </h2>
          <p className="text-sm lg:text-lg text-secondary-text max-w-md">
            {t("ctaSubtitle")}
          </p>
        </div>
        <BookingButton serviceType={service.slug} size="lg" />
      </section>

      <Footer />
    </div>
  );
}
