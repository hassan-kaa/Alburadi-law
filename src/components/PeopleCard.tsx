import { UserRound } from "lucide-react";
import Image from "next/image";

type PeopleCardProps = {
  name: string;
  role: string;
  bio: string;
  tags: string[];
  image?: string;
};

export default function PeopleCard({
  name,
  role,
  bio,
  tags,
  image,
}: PeopleCardProps) {
  return (
    <div className="group bg-navy/40 hairline rounded-sm overflow-hidden flex flex-col h-full transition-all duration-500 hover:border-gold/50 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]">
      {/* Portrait */}
      <div className="relative h-64 lg:h-72 shrink-0 overflow-hidden bg-ink">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover object-top grayscale-[35%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-gold/40 bg-gold/5 flex items-center justify-center">
              <UserRound size={36} className="text-gold" />
            </div>
          </div>
        )}
        {/* Fade into card */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0c2140] to-transparent pointer-events-none" />
        {/* Gold filament under portrait */}
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 px-6 pt-5 pb-6 flex-1">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-display text-xl lg:text-[22px] font-bold text-ivory leading-snug tracking-wide text-start">
            {name}
          </h3>
          <p className="text-[12px] lg:text-[13px] text-gold tracking-[0.15em] uppercase text-start">
            {role}
          </p>
        </div>

        <p className="text-[13px] lg:text-sm text-mist text-start leading-6 flex-1">
          {bio}
        </p>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="border border-gold/25 bg-gold/5 rounded-sm px-3 py-1 text-[10px] lg:text-[11px] font-bold text-gold-light tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
