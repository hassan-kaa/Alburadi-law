import { ArrowLeft, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  detailsLabel: string;
};

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href = "#",
  detailsLabel,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group relative bg-navy/40 hairline rounded-sm p-7 lg:p-9 flex flex-col gap-5 overflow-hidden transition-all duration-500 hover:border-gold/50 hover:bg-navy/70 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]"
    >
      {/* Gold sheen on hover */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="w-14 h-14 rounded-sm border border-gold/30 bg-gold/5 flex items-center justify-center group-hover:border-gold/70 group-hover:bg-gold/10 transition-all duration-500">
        <Icon size={26} className="text-gold" />
      </div>

      <h3 className="font-display text-xl lg:text-[24px] font-bold text-ivory leading-snug tracking-wide text-start">
        {title}
      </h3>

      <p className="text-[15px] text-mist leading-7 text-start flex-1">
        {description}
      </p>

      <span className="flex items-center gap-2 text-gold font-bold text-sm tracking-wide group-hover:gap-3 transition-all duration-300">
        <span>{detailsLabel}</span>
        <ArrowLeft size={18} className="ltr:rotate-180" />
      </span>
    </Link>
  );
}
