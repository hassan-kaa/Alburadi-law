import Image from "next/image";

type TestimonialCardProps = {
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
};

export default function TestimonialCard({
  quote,
  author,
  role,
  avatar,
}: TestimonialCardProps) {
  return (
    <div className="relative bg-navy/40 hairline rounded-sm p-8 lg:p-10 flex flex-col gap-6 h-full transition-all duration-500 hover:border-gold/40">
      {/* Oversized serif quote mark */}
      <span
        aria-hidden
        className="font-display text-[72px] leading-[0.5] text-gold/40 select-none pt-4"
      >
        &ldquo;
      </span>

      <p className="text-ivory/90 text-base lg:text-lg text-start leading-8 flex-1">
        {quote}
      </p>

      <div className="flex items-center gap-4 pt-5 hairline-t">
        {avatar ? (
          <Image
            src={avatar}
            alt={author}
            width={80}
            height={80}
            sizes="80px"
            className="w-13 h-13 lg:w-15 lg:h-15 rounded-full object-cover shrink-0 ring-1 ring-gold/40"
          />
        ) : (
          <div className="w-13 h-13 lg:w-15 lg:h-15 rounded-full bg-gold/10 ring-1 ring-gold/30 shrink-0" />
        )}
        <div className="flex flex-col gap-1">
          <span className="font-display text-base lg:text-lg font-bold text-ivory leading-tight tracking-wide">
            {author}
          </span>
          {role && (
            <span className="text-xs lg:text-[13px] text-gold tracking-wide leading-tight">
              {role}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
