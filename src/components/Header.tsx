"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { useBooking } from "./BookingProvider";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("nav");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { open: openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t("home"), href: "/" },
    { label: t("about"), href: "/about" },
    { label: t("services"), href: "/services" },
    { label: t("blog"), href: "/blog" },
    { label: t("contact"), href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-ink/95 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          : "bg-ink/60 backdrop-blur-sm"
      } hairline-b`}
    >
      {/* Gold top filament */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="px-4 lg:px-10 py-4 lg:py-5 flex items-center justify-between max-w-[1440px] mx-auto">
        {/* Logo + Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 lg:w-12 lg:h-12 rounded-sm overflow-hidden shrink-0 relative ring-1 ring-gold/30 group-hover:ring-gold/60 transition-all duration-300">
            <Image src="/logo.png" alt="logo" fill sizes="48px" className="object-cover" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-[17px] lg:text-[19px] font-bold text-ivory leading-tight tracking-wide">
              عبدالله البرادي
            </span>
            <span className="text-[10px] lg:text-[11px] text-gold tracking-[0.2em] leading-tight">
              محامون ومستشارون
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map(({ label, href }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`relative text-[15px] leading-none tracking-wide pb-1.5 transition-colors duration-300 ${
                  isActive ? "text-gold" : "text-ivory/80 hover:text-gold-light"
                } after:absolute after:bottom-0 after:start-0 after:h-px after:bg-gold after:transition-all after:duration-300 ${
                  isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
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
            className="relative overflow-hidden border border-gold/60 text-gold font-bold text-[15px] tracking-wide px-8 py-3 rounded-sm transition-all duration-400 hover:bg-gold hover:text-ink hover:shadow-[0_0_28px_rgba(224,170,63,0.35)]"
          >
            {t("bookButton")}
          </button>
        </div>

        <button
          className="flex lg:hidden text-gold p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-ink/98 backdrop-blur-md hairline-t px-6 py-5 flex flex-col gap-1">
          {navLinks.map(({ label, href }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`text-base text-start py-3 border-b border-gold/10 tracking-wide transition-colors ${
                  isActive ? "text-gold font-bold" : "text-ivory/85"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
          <div className="flex items-center justify-center py-3 border-b border-gold/10">
            <LanguageSwitcher />
          </div>
          <button
            onClick={() => { openBooking(); setMenuOpen(false); }}
            className="border border-gold/60 text-gold font-bold text-base px-6 py-3.5 rounded-sm mt-4 transition-colors hover:bg-gold hover:text-ink"
          >
            {t("bookButton")}
          </button>
        </div>
      )}
    </header>
  );
}
