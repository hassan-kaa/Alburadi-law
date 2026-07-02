import Image from "next/image";
import HeroButtons from "./HeroButtons";

type Props = {
  tag?: string;
  title: string;
  subtitle?: string;
  backgroundImageUrl?: string;
  sideImageUrl?: string;
};

export default function HeroSection({
  tag,
  title,
  subtitle,
  backgroundImageUrl = "/bg.jpeg",
  sideImageUrl = "/hero.webp",
}: Props) {
  return (
    <section className="relative bg-primary overflow-hidden min-h-130 lg:min-h-117.5">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <Image
          src={backgroundImageUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 flex w-full">
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center gap-5">
          {tag && (
            <div className="bg-[rgba(224,170,63,0.2)] border border-[rgba(224,170,63,0.3)] rounded-full px-4 py-1">
              <span className="text-xs font-bold text-secondary">{tag}</span>
            </div>
          )}
          <h1 className="text-[36px] lg:text-[40px] font-black text-white text-center leading-[1.2] ">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base lg:text-lg text-[#cbd5e1] text-center leading-7 lg:leading-8 ">
              {subtitle}
            </p>
          )}
          <HeroButtons />
        </div>
        <div className="hidden md:block md:w-1/2 relative">
          <Image
            src={sideImageUrl}
            alt=""
            width={2832}
            height={1544}
            sizes="50vw"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
