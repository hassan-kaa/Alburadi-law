"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import TestimonialCard from "@/components/TestimonialCard";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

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
    <section className="vignette py-20 lg:py-28">
      <div className="px-6 lg:px-10 max-w-7xl mx-auto">
        <Reveal>
          <SectionHeading title={t("testimonialsTitle")} />
        </Reveal>
      </div>

      {/* Mobile carousel */}
      <Reveal delay={150}>
        <div className="lg:hidden flex flex-col gap-6 items-center">
          <div className="overflow-hidden w-full px-6" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((testimonial) => (
                <div key={testimonial._id} className="flex-[0_0_100%] min-w-0">
                  <TestimonialCard {...testimonial} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2.5 items-center">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                aria-label={`move to ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-400 ${
                  i === activeIndex ? "w-6 bg-gold" : "w-1.5 bg-ivory/20"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: 2-col grid + arrows */}
        <div className="hidden lg:flex items-center gap-8 max-w-7xl mx-auto px-10">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300 shrink-0"
            aria-label="previous"
          >
            <PrevIcon size={20} />
          </button>
          <div className="grid grid-cols-2 gap-8 flex-1">
            <TestimonialCard {...testimonials[activeIndex]} />
            <TestimonialCard
              {...testimonials[(activeIndex + 1) % testimonials.length]}
            />
          </div>
          <button
            onClick={next}
            className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300 shrink-0"
            aria-label="next"
          >
            <NextIcon size={20} />
          </button>
        </div>
      </Reveal>
    </section>
  );
}
