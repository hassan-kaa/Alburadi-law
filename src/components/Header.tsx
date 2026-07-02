"use client";

import { useState } from "react";
import { Menu, X, CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { useBooking } from "./BookingProvider";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("nav");
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { open: openBooking } = useBooking();

  const navLinks = [
    { label: t("home"), href: "/" },
    { label: t("about"), href: "/about" },
    { label: t("services"), href: "/services" },
    { label: t("blog"), href: "/blog" },
    { label: t("contact"), href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[rgba(9,47,78,0.1)]">
      <div className="px-4 lg:px-9 py-4 flex items-center justify-between">
        {/* Logo + Name */}
        <Link href="/" className="flex flex-row-reverse items-center gap-3">
          <div className="flex flex-col gap-0.5 ">
            <span className="text-[18px] lg:text-xl font-bold text-primary leading-tight">
              عبدالله البرادي
            </span>
            <span className="text-[10px] lg:text-xs text-secondary leading-tight">
              محامون ومستشارون
            </span>
          </div>
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg overflow-hidden shrink-0 relative">
            <Image src="/logo.png" alt="logo" fill sizes="48px" className="object-cover" />
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map(({ label, href }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`text-[18px] leading-none transition-colors ${
                  isActive
                    ? "font-bold text-secondary"
                    : "font-normal text-primary hover:text-secondary"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <LanguageSwitcher />
          <button
            onClick={() => openBooking()}
            className="flex items-center gap-2 bg-primary text-white font-bold text-base px-8 py-3 rounded-lg shadow-[0px_10px_15px_-3px_rgba(9,47,78,0.2)] hover:bg-[#003070] transition-colors"
          >
            <CalendarDays size={20} />
            <span>{t("bookButton")}</span>
          </button>
        </div>

        <button
          className="flex lg:hidden text-primary p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[rgba(9,47,78,0.1)] px-4 py-4 flex flex-col gap-3">
          {navLinks.map(({ label, href }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`text-base text-start py-2 border-b border-gray-bg ${
                  isActive
                    ? "font-bold text-secondary"
                    : "text-primary font-normal"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
          <div className="flex items-center justify-center py-2 border-b border-gray-bg">
            <LanguageSwitcher />
          </div>
          <button
            onClick={() => { openBooking(); setMenuOpen(false); }}
            className="flex items-center justify-center gap-2 bg-primary text-white font-bold text-base px-6 py-3 rounded-lg mt-2"
          >
            <CalendarDays size={18} />
            <span>{t("bookButton")}</span>
          </button>
        </div>
      )}
    </header>
  );
}
