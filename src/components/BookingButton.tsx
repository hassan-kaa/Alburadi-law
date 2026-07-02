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
    md: "text-base px-8 py-3",
    lg: "text-base lg:text-xl px-10 py-4",
  };

  return (
    <button
      onClick={() => open(serviceType)}
      className={
        className ??
        `shrink-0 flex items-center gap-2 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-[#003070] transition-colors ${sizeClasses[size]}`
      }
    >
      <CalendarDays size={size === "lg" ? 22 : 20} />
      <span>{label ?? t("button")}</span>
    </button>
  );
}
