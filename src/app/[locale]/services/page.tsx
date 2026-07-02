import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import DynamicIcon from "@/components/DynamicIcon";
import { Link } from "@/i18n/navigation";
import { getServices } from "@/sanity/content";
import { pick, type Locale } from "@/lib/locale";
import { ArrowLeft } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;

  const [services, t, tBreadcrumb] = await Promise.all([
    getServices(),
    getTranslations("services"),
    getTranslations("breadcrumb"),
  ]);

  return (
    <div className="min-h-screen bg-gray-bg">
      <Header />

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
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
            <div className="bg-[rgba(224,170,63,0.2)] border border-[rgba(224,170,63,0.3)] rounded-full px-4 py-1">
              <span className="text-xs font-bold text-secondary">
                {t("badge")}
              </span>
            </div>
            <h1 className="text-[36px] lg:text-[40px] font-black text-white text-center leading-[1.2] max-w-lg">
              {t("pageTitle")}
            </h1>
            <p className="text-base lg:text-lg text-[#cbd5e1] text-center leading-7 lg:leading-8 max-w-lg">
              {t("pageSubtitle")}
            </p>
            <div className="flex gap-3 items-center text-sm text-[#94a3b8]">
              <Link href="/" className="hover:text-secondary transition-colors">
                {tBreadcrumb("home")}
              </Link>
              <span>/</span>
              <span className="text-secondary font-semibold">{t("badge")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ──────────────────────────────────────────────────── */}
      <section className="px-6 lg:px-10 py-10 lg:py-20 max-w-7xl mx-auto">
        <SectionHeading title={t("badge")} />
        <div className="flex flex-col gap-4 lg:grid lg:grid-cols-3 lg:gap-8">
          {services.map(({ _id, slug, title, titleEn, description, descriptionEn, icon }) => {
            return (
              <Link key={_id} href={`/services/${slug}`} className="group">
                <div className="bg-white border border-primary/30 rounded-xl overflow-hidden h-full flex flex-col">
                  {/* Mobile layout */}
                  <div className="flex lg:hidden items-start gap-4 justify-end px-6 py-4">
                    <div className="bg-navy-bg p-2 rounded-lg shrink-0">
                      <DynamicIcon name={icon} size={24} className="text-primary" />
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                      <h3 className="text-lg font-bold text-primary leading-6.5 text-start">
                        {pick(loc, title, titleEn)}
                      </h3>
                      <p className="text-sm text-secondary-text leading-5.5 text-start">
                        {pick(loc, description, descriptionEn)}
                      </p>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden lg:flex flex-col gap-5 p-8 flex-1">
                    <div className="bg-navy-bg p-3 rounded-xl w-fit">
                      <DynamicIcon name={icon} size={28} className="text-primary" />
                    </div>
                    <h3 className="text-[26px] font-bold text-primary leading-9 text-start">
                      {pick(loc, title, titleEn)}
                    </h3>
                    <p className="text-base text-secondary-text leading-7 text-start flex-1">
                      {pick(loc, description, descriptionEn)}
                    </p>
                    <span className="flex items-center gap-2 text-secondary font-bold text-base leading-5 group-hover:opacity-70 transition-opacity">
                      <ArrowLeft size={24} />
                      <span>{t("detailsLink")}</span>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="px-4 lg:px-6">
        <CTASection />
      </div>
      <Footer />
    </div>
  );
}
