import { Quote } from "lucide-react";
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
    <div className=" backdrop-blur-[10px] bg-white/10 border border-white/20 rounded-2xl p-6.25 flex flex-col gap-3 ">
      <Quote size={24} className="text-secondary shrink-0" />

      <p className="text-gray-bg text-base lg:text-lg text-start leading-6.5 lg:leading-7.5 w-full">
        &ldquo;{quote}&rdquo;
      </p>

      <div className="flex flex-row-reverse items-center gap-2 lg:gap-3 justify-end shrink-0">
        <div className="flex flex-col gap-1.5">
          <span className="text-base lg:text-xl font-bold text-white leading-5 lg:leading-7.5">
            {author}
          </span>
          <span className="text-xs lg:text-sm text-secondary leading-4 lg:leading-5.5">
            {role}
          </span>
        </div>
        {avatar ? (
          <Image
            src={avatar}
            alt={author}
            width={80}
            height={80}
            sizes="80px"
            className="w-12 h-12 lg:w-20 lg:h-20 rounded-full object-cover shrink-0"
          />
        ) : (
          <div className="w-12 h-12 lg:w-20 lg:h-20 rounded-full bg-white/20 shrink-0" />
        )}
      </div>
    </div>
  );
}
