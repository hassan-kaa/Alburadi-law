import Image from "next/image";
import { Link } from "@/i18n/navigation";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  backgroundImageUrl?: string;
  breadcrumbs?: Crumb[];
  /** optional icon node rendered above the eyebrow (e.g. service icon) */
  icon?: React.ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  backgroundImageUrl = "/bg.jpeg",
  breadcrumbs,
  icon,
}: Props) {
  return (
    <section className="relative bg-ink overflow-hidden">
      {/* Cinematic background */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={backgroundImageUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/50 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_40%,transparent_0%,rgba(4,13,26,0.7)_100%)]" />
      </div>

      {/* Gold corner ornaments */}
      <div className="absolute top-8 start-6 lg:start-14 w-12 h-12 border-t border-s border-gold/30 pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 end-6 lg:end-14 w-12 h-12 border-b border-e border-gold/30 pointer-events-none hidden md:block" />

      <div className="relative z-10 flex flex-col items-center gap-5 px-6 py-20 lg:py-28 max-w-4xl mx-auto text-center">
        {icon && (
          <div
            className="hero-rise w-16 h-16 rounded-sm border border-gold/40 bg-gold/10 flex items-center justify-center"
            style={{ "--rise-delay": "50ms" } as React.CSSProperties}
          >
            {icon}
          </div>
        )}

        {eyebrow && (
          <div
            className="hero-rise gold-rule"
            style={{ "--rise-delay": "100ms" } as React.CSSProperties}
          >
            <span className="diamond" />
            <span className="text-[11px] lg:text-xs font-bold text-gold tracking-[0.35em] uppercase px-1">
              {eyebrow}
            </span>
            <span className="diamond" />
          </div>
        )}

        <h1
          className="hero-rise font-display text-[32px] lg:text-[52px] font-bold text-ivory leading-[1.25] tracking-wide"
          style={{ "--rise-delay": "220ms" } as React.CSSProperties}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="hero-rise text-base lg:text-lg text-mist leading-8 max-w-2xl"
            style={{ "--rise-delay": "380ms" } as React.CSSProperties}
          >
            {subtitle}
          </p>
        )}

        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            className="hero-rise flex flex-wrap justify-center gap-3 items-center text-[13px] text-mist/80 tracking-wide mt-2"
            style={{ "--rise-delay": "500ms" } as React.CSSProperties}
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-3">
                {i > 0 && <span className="text-gold/50">/</span>}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-gold-light transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold font-semibold line-clamp-1">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}
      </div>

      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  );
}
