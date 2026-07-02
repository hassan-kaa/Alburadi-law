import Image from "next/image";
import HeroButtons from "./HeroButtons";

type Props = {
  tag?: string;
  title: string;
  subtitle?: string;
  backgroundImageUrl?: string;
  sideImageUrl?: string;
};

export default function HeroSection({
  tag,
  title,
  subtitle,
  backgroundImageUrl = "/bg.jpeg",
}: Props) {
  return (
    <section className="relative bg-ink overflow-hidden min-h-[88vh] flex items-center justify-center">
      {/* Cinematic background */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={backgroundImageUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 scale-105"
        />
        {/* Layered dark gradients for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/40 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_45%,transparent_0%,rgba(4,13,26,0.75)_100%)]" />
      </div>

      {/* Gold corner ornaments */}
      <div className="absolute top-10 start-6 lg:start-14 w-16 h-16 border-t border-s border-gold/30 pointer-events-none hidden md:block" />
      <div className="absolute bottom-10 end-6 lg:end-14 w-16 h-16 border-b border-e border-gold/30 pointer-events-none hidden md:block" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-7 px-6 py-24 lg:py-32 max-w-4xl mx-auto text-center">
        {tag && (
          <div className="hero-rise gold-rule" style={{ "--rise-delay": "100ms" } as React.CSSProperties}>
            <span className="diamond" />
            <span className="text-[12px] lg:text-[13px] font-bold text-gold tracking-[0.35em] uppercase px-1">
              {tag}
            </span>
            <span className="diamond" />
          </div>
        )}

        <h1
          className="hero-rise font-display text-[38px] lg:text-[64px] font-bold text-ivory leading-[1.25] lg:leading-[1.2] tracking-wide"
          style={{ "--rise-delay": "250ms" } as React.CSSProperties}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="hero-rise text-base lg:text-xl text-mist leading-8 lg:leading-9 max-w-2xl"
            style={{ "--rise-delay": "450ms" } as React.CSSProperties}
          >
            {subtitle}
          </p>
        )}

        <div
          className="hero-rise mt-2"
          style={{ "--rise-delay": "650ms" } as React.CSSProperties}
        >
          <HeroButtons />
        </div>
      </div>

      {/* Bottom gold filament */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  );
}
