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
    <div className="bg-white rounded-xl overflow-hidden shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05),0px_4px_20px_0px_rgba(0,0,0,0.08)] flex flex-col">
      {/* Header — photo or placeholder */}
      <div className="bg-primary border-b-2 border-secondary relative h-[138px] lg:h-[175px] flex items-center justify-center shrink-0">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="bg-navy-bg border-2 border-secondary rounded-full p-3 lg:p-3">
            <UserRound size={24} className="text-secondary block lg:hidden" />
            <UserRound size={32} className="text-secondary hidden lg:block" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 lg:gap-4 items-end px-4 pt-3 pb-4">
        {/* Name + role */}
        <div className="flex flex-col gap-1 w-full">
          <h3 className="text-[18px] lg:text-[20px] font-bold text-primary leading-[26px] lg:leading-[30px] text-start">
            {name}
          </h3>
          <p className="text-[12px] lg:text-[14px] text-secondary leading-4 lg:leading-[22px] text-start">
            {role}
          </p>
        </div>

        {/* Bio */}
        <p className="text-[12px] lg:text-[14px] text-secondary-text text-start leading-4 lg:leading-[22px] w-full">
          {bio}
        </p>

        {/* Specialty tags */}
        <div className="flex flex-wrap gap-2 lg:gap-3 w-full">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-bg/40 border border-primary/10 rounded-full px-[9px] lg:px-[13px] py-[3px] lg:py-1 text-[9px] lg:text-[12px] font-bold text-primary leading-4"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
