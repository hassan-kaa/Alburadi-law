"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import TestimonialCard from "@/components/TestimonialCard";
import SectionHeading from "@/components/SectionHeading";

type Testimonial = {
  _id: string;
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
};

type Props = { testimonials: Testimonial[] };

export default function TestimonialsSection({ testimonials }: Props) {
  const t = useTranslations("sections");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const [activeIndex, setActiveIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: isRtl ? "rtl" : "ltr",
    loop: false,
  });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  const prev = () => setActiveIndex((i) => (i + 1) % testimonials.length);
  const next = () =>
    setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  if (testimonials.length === 0) return null;

  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="mt-6 lg:mt-0">
      <div className="px-6 lg:px-10 max-w-7xl mx-auto">
        <SectionHeading title={t("testimonialsTitle")} />
      </div>

      <div className="bg-primary py-8 lg:py-12">
        <div className="lg:hidden flex flex-col gap-4 items-center">
          <div className="overflow-hidden w-full px-6" ref={emblaRef}>
            <div className="flex gap-8 px-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial._id} className="flex-[0_0_100%] min-w-0">
                  <TestimonialCard {...testimonial} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2 items-center">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                aria-label={`move to ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === activeIndex ? "bg-secondary" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ── Desktop: 2-col grid + prev/next arrows ─────────────────────── */}
        <div className="hidden lg:flex items-center gap-6 max-w-7xl mx-auto px-6">
          <button
            onClick={prev}
            className="text-white/50 hover:text-white transition-colors shrink-0"
            aria-label="previous"
          >
            <PrevIcon className="text-secondary" size={24} />
          </button>
          <div className="grid grid-cols-2 gap-6 flex-1">
            <TestimonialCard {...testimonials[activeIndex]} />
            <TestimonialCard
              {...testimonials[(activeIndex + 1) % testimonials.length]}
            />
          </div>
          <button
            onClick={next}
            className="text-white/50 hover:text-white transition-colors shrink-0"
            aria-label="next"
          >
            <NextIcon className="text-secondary" size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
