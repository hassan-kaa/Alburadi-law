"use client";

import { useState } from "react";
import { CalendarDays, CheckCircle, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { submitBooking } from "@/app/actions/booking";

export type ServiceOption = { label: string; value: string };

type Props = { services: ServiceOption[] };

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
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="bg-green-50 rounded-full p-5">
          <CheckCircle size={52} className="text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-primary">
          {t("successTitle")}
        </h3>
        <p className="text-base text-secondary-text max-w-sm">
          {t("successSubtitle")}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl lg:text-3xl font-bold text-primary text-start">
          {t("heading")}
        </h2>
        <div className="h-1 w-12 bg-secondary rounded-full self-end" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-primary text-start">
          {t("nameLabel")} <span className="text-tertiary">*</span>
        </label>
        <input
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder={t("namePlaceholder")}
          required
          className="w-full border border-primary/20 rounded-lg px-4 py-3 text-start text-base text-primary placeholder:text-secondary-text/60 focus:outline-none focus:border-secondary transition-colors"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-primary text-start">
          {t("phoneLabel")} <span className="text-tertiary">*</span>
        </label>
        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="+966 5XX XXX XXX"
          required
          dir="ltr"
          className="w-full border border-primary/20 rounded-lg px-4 py-3 text-start text-base text-primary placeholder:text-secondary-text/60 focus:outline-none focus:border-secondary transition-colors"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-primary text-start">
          {t("serviceLabel")}
        </label>
        <select
          name="serviceType"
          value={form.serviceType}
          onChange={handleChange}
          className="w-full border border-primary/20 rounded-lg px-4 py-3 text-start text-base text-primary focus:outline-none focus:border-secondary transition-colors bg-white"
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

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-primary text-start">
          {t("messageLabel")}
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder={t("messagePlaceholder")}
          className="w-full border border-primary/20 rounded-lg px-4 py-3 text-start text-base text-primary placeholder:text-secondary-text/60 focus:outline-none focus:border-secondary transition-colors resize-none"
        />
      </div>

      {error && (
        <p className="text-sm text-tertiary text-start bg-red-50 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex items-center justify-center gap-2 bg-primary text-white font-bold text-base py-3 rounded-lg shadow-lg hover:bg-[#003070] transition-colors mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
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
