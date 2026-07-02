"use client";

import { useState } from "react";
import { CalendarDays, CheckCircle, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { submitBooking } from "@/app/actions/booking";

export type ServiceOption = { label: string; value: string };

type Props = { services: ServiceOption[] };

const inputClasses =
  "w-full bg-ink/60 border border-gold/20 rounded-sm px-4 py-3 text-start text-base text-ivory placeholder:text-mist/50 focus:outline-none focus:border-gold/70 focus:bg-ink/80 transition-all duration-300";

export default function ContactForm({ services }: Props) {
  const t = useTranslations("contactForm");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    serviceType: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const result = await submitBooking(form);
    setLoading(false);
    if (result.success) {
      setSuccess(true);
    } else {
      setError(result.error ?? null);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-5 py-16 text-center">
        <div className="w-24 h-24 rounded-full border border-gold/40 bg-gold/10 flex items-center justify-center">
          <CheckCircle size={44} className="text-gold" />
        </div>
        <h3 className="font-display text-2xl font-bold text-ivory tracking-wide">
          {t("successTitle")}
        </h3>
        <p className="text-[15px] text-mist max-w-sm leading-7">
          {t("successSubtitle")}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 items-start">
        <h2 className="font-display text-[26px] lg:text-[32px] font-bold text-ivory tracking-wide text-start">
          {t("heading")}
        </h2>
        <div className="h-px w-14 bg-gradient-to-r from-gold to-transparent" />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-semibold text-ivory/90 tracking-wide text-start">
          {t("nameLabel")} <span className="text-gold">*</span>
        </label>
        <input
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder={t("namePlaceholder")}
          required
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-semibold text-ivory/90 tracking-wide text-start">
          {t("phoneLabel")} <span className="text-gold">*</span>
        </label>
        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="+966 5XX XXX XXX"
          required
          dir="ltr"
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-semibold text-ivory/90 tracking-wide text-start">
          {t("serviceLabel")}
        </label>
        <select
          name="serviceType"
          value={form.serviceType}
          onChange={handleChange}
          className={`${inputClasses} appearance-none cursor-pointer [&>option]:bg-ink [&>option]:text-ivory`}
        >
          <option value="">{t("servicePlaceholder")}</option>
          {services.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
          <option value="other">{t("serviceOther")}</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-semibold text-ivory/90 tracking-wide text-start">
          {t("messageLabel")}
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder={t("messagePlaceholder")}
          className={`${inputClasses} resize-none`}
        />
      </div>

      {error && (
        <p className="text-sm text-[#d46b6d] text-start border border-tertiary/30 bg-tertiary/10 rounded-sm px-4 py-2.5">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex items-center justify-center gap-2.5 bg-gold text-ink font-bold text-base tracking-wide py-3.5 rounded-sm shadow-[0_0_28px_rgba(224,170,63,0.2)] hover:shadow-[0_0_40px_rgba(224,170,63,0.4)] hover:bg-gold-light transition-all duration-400 mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <Loader2 size={20} className="animate-spin" />
        ) : (
          <CalendarDays size={20} />
        )}
        <span>{loading ? t("submittingButton") : t("submitButton")}</span>
      </button>
    </form>
  );
}
