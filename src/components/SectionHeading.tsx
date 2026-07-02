import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  /** centered luxury layout (default) or start-aligned */
  align?: "center" | "start";
};

export default function SectionHeading({
  title,
  eyebrow,
  viewAllHref,
  viewAllLabel,
  align = "center",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`flex ${
        centered ? "flex-col items-center text-center" : "items-end justify-between"
      } mb-10 lg:mb-14`}
    >
      <div
        className={`flex flex-col gap-3 ${centered ? "items-center" : "items-start"}`}
      >
        {eyebrow && (
          <span className="text-[11px] lg:text-xs font-bold text-gold tracking-[0.35em] uppercase">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-[28px] lg:text-[40px] font-bold text-ivory leading-tight tracking-wide text-start">
          {title}
        </h2>
        <div className="gold-rule mt-1">
          <span className="diamond" />
        </div>
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className={`${
            centered ? "mt-4" : ""
          } flex items-center gap-1 text-gold font-bold text-xs tracking-widest hover:text-gold-light transition-colors`}
        >
          <span>{viewAllLabel}</span>
          <ChevronLeft size={13} className="ltr:rotate-180" />
        </Link>
      )}
    </div>
  );
}
