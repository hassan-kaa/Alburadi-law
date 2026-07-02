"use client";

import { useState, useEffect, useMemo } from "react";
import { X, CalendarDays, CheckCircle, Loader2, ChevronRight, ChevronLeft } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { getAvailableSlots } from "@/app/actions/availability";
import { createAppointment } from "@/app/actions/createAppointment";

export type ServiceOption = { label: string; value: string };

type Props = {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  services: ServiceOption[];
};

type Step = "details" | "datetime" | "success";

type FormState = {
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  message: string;
};

function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function nextDays(count: number): Date[] {
  const days: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

export default function BookingModal({ isOpen, onClose, defaultService, services }: Props) {
  const t = useTranslations("booking");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const BackIcon = isRtl ? ChevronRight : ChevronLeft;

  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    serviceType: defaultService ?? "",
    message: "",
  });
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [slots, setSlots] = useState<string[]>([]);
  const [slotsKey, setSlotsKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Adjust form.serviceType when defaultService changes, computed during
  // render rather than in an effect (see https://react.dev/learn/you-might-not-need-an-effect).
  const [prevDefaultService, setPrevDefaultService] = useState(defaultService);
  if (defaultService !== prevDefaultService) {
    setPrevDefaultService(defaultService);
    setForm((f) => ({ ...f, serviceType: defaultService ?? "" }));
  }

  // Slot fetch is keyed by (serviceType, date); loading is true whenever the
  // fetched slotsKey doesn't match the currently selected key yet.
  const currentSlotsKey =
    selectedDate && form.serviceType ? `${form.serviceType}:${selectedDate}` : null;
  const slotsLoading = currentSlotsKey !== null && slotsKey !== currentSlotsKey;

  // Clear the selected time when the date changes, computed during render.
  const [prevSelectedDate, setPrevSelectedDate] = useState(selectedDate);
  if (selectedDate !== prevSelectedDate) {
    setPrevSelectedDate(selectedDate);
    setSelectedTime(null);
  }

  const days = useMemo(() => nextDays(21), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep("details");
        setError(null);
        setLoading(false);
        setSelectedDate(null);
        setSelectedTime(null);
        setSlots([]);
        setSlotsKey(null);
        setForm({ name: "", phone: "", email: "", serviceType: "", message: "" });
      }, 300);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!currentSlotsKey || !selectedDate) return;
    let cancelled = false;
    getAvailableSlots(form.serviceType, selectedDate).then((result) => {
      if (!cancelled) {
        setSlots(result);
        setSlotsKey(currentSlotsKey);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [currentSlotsKey, selectedDate, form.serviceType]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function goToDatetime(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.serviceType) return;
    setStep("datetime");
  }

  async function handleConfirm() {
    if (!selectedDate || !selectedTime) return;
    setLoading(true);
    setError(null);
    const serviceName =
      services.find((s) => s.value === form.serviceType)?.label ?? form.serviceType;
    const result = await createAppointment({
      serviceSlug: form.serviceType,
      serviceName,
      date: selectedDate,
      startTime: selectedTime,
      name: form.name,
      phone: form.phone,
      email: form.email || undefined,
    });
    setLoading(false);
    if (result.success) {
      setStep("success");
    } else {
      setError(result.error ?? t("genericError"));
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end lg:items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="relative z-10 bg-white w-full lg:max-w-lg lg:rounded-2xl rounded-t-2xl shadow-2xl max-h-[92dvh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-primary/10 shrink-0">
          {step === "datetime" ? (
            <button
              onClick={() => setStep("details")}
              className="text-secondary-text hover:text-primary transition-colors p-1 rounded-lg"
              aria-label="back"
            >
              <BackIcon size={22} />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="text-secondary-text hover:text-primary transition-colors p-1 rounded-lg"
              aria-label="close"
            >
              <X size={22} />
            </button>
          )}
          <div className="flex flex-col items-end gap-0.5">
            <span className="text-lg font-bold text-primary leading-tight">
              {t("title")}
            </span>
            <span className="text-xs text-secondary-text">
              {step === "details" && t("step1Subtitle")}
              {step === "datetime" && t("step2Subtitle")}
              {step === "success" && t("confirmedSubtitle")}
            </span>
          </div>
          <div className="bg-secondary/10 rounded-xl p-2">
            <CalendarDays size={22} className="text-secondary" />
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] flex-1">
          {step === "success" ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <div className="bg-green-50 rounded-full p-4">
                <CheckCircle size={48} className="text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-primary">{t("successTitle")}</h3>
              <p className="text-base text-secondary-text max-w-xs">
                {t("successSubtitle")}
              </p>
              <button
                onClick={onClose}
                className="mt-2 bg-primary text-white font-bold text-base px-10 py-3 rounded-xl hover:bg-[#003070] transition-colors"
              >
                {t("closeButton")}
              </button>
            </div>
          ) : step === "details" ? (
            <form onSubmit={goToDatetime} className="flex flex-col gap-4">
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
                  {t("emailLabel")}
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t("emailPlaceholder")}
                  dir="ltr"
                  className="w-full border border-primary/20 rounded-lg px-4 py-3 text-start text-base text-primary placeholder:text-secondary-text/60 focus:outline-none focus:border-secondary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-primary text-start">
                  {t("serviceLabel")} <span className="text-tertiary">*</span>
                </label>
                <select
                  name="serviceType"
                  value={form.serviceType}
                  onChange={handleChange}
                  required
                  className="w-full border border-primary/20 rounded-lg px-4 py-3 text-start text-base text-primary focus:outline-none focus:border-secondary transition-colors bg-white"
                >
                  <option value="">{t("servicePlaceholder")}</option>
                  {services.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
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
                  rows={3}
                  placeholder={t("messagePlaceholder")}
                  className="w-full border border-primary/20 rounded-lg px-4 py-3 text-start text-base text-primary placeholder:text-secondary-text/60 focus:outline-none focus:border-secondary transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-primary text-white font-bold text-base py-3.5 rounded-xl shadow-lg hover:bg-[#003070] transition-colors mt-1"
              >
                <span>{t("nextButton")}</span>
              </button>
            </form>
          ) : (
            <div className="flex flex-col gap-5">
              {/* Date picker */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-primary text-start">
                  {t("chooseDateLabel")}
                </label>
                <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
                  {days.map((d) => {
                    const iso = toISODate(d);
                    const isSelected = selectedDate === iso;
                    return (
                      <button
                        key={iso}
                        type="button"
                        onClick={() => setSelectedDate(iso)}
                        className={`shrink-0 flex flex-col items-center gap-0.5 rounded-lg px-3 py-2 min-w-[60px] border transition-colors ${
                          isSelected
                            ? "bg-primary border-primary text-white"
                            : "bg-white border-primary/20 text-primary hover:border-secondary"
                        }`}
                      >
                        <span className="text-[11px] font-medium">
                          {d.toLocaleDateString(locale === "ar" ? "ar-SA" : "en-US", {
                            weekday: "short",
                          })}
                        </span>
                        <span className="text-base font-bold">{d.getDate()}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time slots */}
              {selectedDate && (
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-primary text-start">
                    {t("chooseTimeLabel")}
                  </label>
                  {slotsLoading ? (
                    <div className="flex justify-center py-6">
                      <Loader2 size={24} className="animate-spin text-secondary" />
                    </div>
                  ) : slots.length === 0 ? (
                    <p className="text-sm text-secondary-text text-center py-6">
                      {t("noSlotsMessage")}
                    </p>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      {slots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          dir="ltr"
                          className={`rounded-lg py-2.5 text-sm font-semibold border transition-colors ${
                            selectedTime === slot
                              ? "bg-secondary border-secondary text-primary"
                              : "bg-white border-primary/20 text-primary hover:border-secondary"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {error && (
                <p className="text-sm text-tertiary text-start bg-red-50 rounded-lg px-4 py-2">
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={handleConfirm}
                disabled={loading || !selectedDate || !selectedTime}
                className="flex items-center justify-center gap-2 bg-primary text-white font-bold text-base py-3.5 rounded-xl shadow-lg hover:bg-[#003070] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-1"
              >
                {loading ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <CalendarDays size={20} />
                )}
                <span>{loading ? t("confirmingButton") : t("confirmButton")}</span>
              </button>

              <p className="text-xs text-secondary-text text-center">
                {t("consentText")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
