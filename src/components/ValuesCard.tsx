import { type LucideIcon } from "lucide-react";

type ValuesCardProps = {
  title: string;
  body: string;
  icon: LucideIcon;
  iconBg: string;
};

export default function ValuesCard({
  title,
  body,
  icon: Icon,
  iconBg,
}: ValuesCardProps) {
  return (
    <div className="backdrop-blur-[10px] bg-white/10 border border-white/20 rounded-2xl p-6.25 flex flex-col gap-3 flex-1">
      <div className="flex items-center gap-3 shrink-0">
        <div className={`${iconBg} rounded-lg p-2 shrink-0`}>
          <Icon size={24} className="block lg:hidden text-white" />
          <Icon size={48} className="hidden lg:block text-white" />
        </div>
        <span className="text-base lg:text-[20px] font-bold text-white leading-5 lg:leading-7.5">
          {title}
        </span>
      </div>
      <p className="text-base lg:text-lg text-gray-bg text-start leading-6.25 lg:leading-7.5 w-full">
        {body}
      </p>
    </div>
  );
}
