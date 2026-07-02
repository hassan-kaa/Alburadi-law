import { type LucideIcon } from "lucide-react";

type ValuesCardProps = {
  title: string;
  body: string;
  icon: LucideIcon;
};

export default function ValuesCard({ title, body, icon: Icon }: ValuesCardProps) {
  return (
    <div className="group bg-navy/40 hairline rounded-sm p-7 lg:p-9 flex flex-col gap-5 flex-1 transition-all duration-500 hover:border-gold/50 hover:bg-navy/70">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-sm border border-gold/30 bg-gold/5 flex items-center justify-center shrink-0 group-hover:border-gold/70 group-hover:bg-gold/10 transition-all duration-500">
          <Icon size={26} className="text-gold" />
        </div>
        <span className="font-display text-xl lg:text-[24px] font-bold text-ivory leading-snug tracking-wide">
          {title}
        </span>
      </div>
      <p className="text-[15px] lg:text-base text-mist text-start leading-7 lg:leading-8 w-full">
        {body}
      </p>
    </div>
  );
}
