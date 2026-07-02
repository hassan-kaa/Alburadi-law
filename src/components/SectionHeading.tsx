import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";

type SectionHeadingProps = {
  title: string;
  viewAllHref?: string;
  viewAllLabel?: string;
};

export default function SectionHeading({
  title,
  viewAllHref,
  viewAllLabel,
}: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-between mb-6 lg:mb-10">
      <div className="flex flex-col gap-1">
        <h2 className="text-[22px] lg:text-[32px] font-bold text-primary leading-8 lg:leading-10 text-start">
          {title}
        </h2>
        <div className="h-1 w-12 lg:w-20 bg-secondary rounded-full" />
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="flex flex-row-reverse lg:hidden items-center gap-1 text-secondary font-bold text-xs leading-4"
        >
          <ChevronLeft size={12} />
          <span>{viewAllLabel}</span>
        </Link>
      )}
    </div>
  );
}
