"use client";

import { CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";
import { useBooking } from "./BookingProvider";

type Props = {
  serviceType?: string;
  label?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
};

export default function BookingButton({
  serviceType,
  label,
  className,
  size = "md",
}: Props) {
  const t = useTranslations("cta");
  const { open } = useBooking();

  const sizeClasses = {
    sm: "text-sm px-6 py-2.5",
    md: "text-base px-8 py-3.5",
    lg: "text-base lg:text-lg px-10 py-4",
  };

  return (
    <button
      onClick={() => open(serviceType)}
      className={
        className ??
        `relative shrink-0 flex items-center gap-2.5 bg-gold text-ink font-bold tracking-wide rounded-sm shadow-[0_0_36px_rgba(224,170,63,0.25)] hover:shadow-[0_0_48px_rgba(224,170,63,0.45)] hover:bg-gold-light transition-all duration-400 ${sizeClasses[size]}`
      }
    >
      <CalendarDays size={size === "lg" ? 22 : 20} />
      <span>{label ?? t("button")}</span>
    </button>
  );
}
