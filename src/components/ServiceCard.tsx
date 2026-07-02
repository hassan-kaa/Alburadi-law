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
    <div className="bg-white border border-primary/30 rounded-xl flex flex-col gap-0 lg:gap-5 lg:p-8 p-0 overflow-hidden">
      {/* Mobile layout */}
      <div className="flex lg:hidden items-start gap-4 justify-end px-6 py-4">
        <div className="bg-navy-bg p-2 rounded-lg shrink-0">
          <Icon size={24} className="text-primary" />
        </div>
        <div className="flex flex-col gap-2 flex-1">
          <h3 className="text-lg font-bold text-primary leading-6.5 text-start">
            {title}
          </h3>
          <p className="text-sm text-secondary-text leading-5.5 text-start">
            {description}
          </p>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:flex flex-col gap-5 ">
        <div className="bg-navy-bg p-3 rounded-xl w-fit">
          <Icon size={28} className="text-primary" />
        </div>

        <h3 className="text-[26px] font-bold text-primary leading-9 text-start w-full">
          {title}
        </h3>
        <p className="text-base text-secondary-text leading-7 text-start w-full">
          {description}
        </p>
        <Link
          href={href}
          className="flex items-center gap-2 text-secondary font-bold text-base leading-5 hover:opacity-80 transition-opacity"
        >
          <ArrowLeft size={24} />
          <span>{detailsLabel}</span>
        </Link>
      </div>
    </div>
  );
}
