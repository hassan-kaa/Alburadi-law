"use server";

import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { sendAppointmentEmails } from "@/lib/email";

export type CreateAppointmentInput = {
  serviceSlug: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  name: string;
  phone: string;
  email?: string;
};

export type CreateAppointmentResult = {
  success: boolean;
  error?: string;
};

const POSTGRES_UNIQUE_VIOLATION = "23505";

function addMinutes(time: string, minutes: number): string {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + minutes;
  const hh = Math.floor(total / 60) % 24;
  const mm = total % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

export async function createAppointment(
  input: CreateAppointmentInput
): Promise<CreateAppointmentResult> {
  if (!isSupabaseConfigured) {
    console.log("[Appointment] Supabase not configured, logging only", input);
    return { success: true };
  }

  if (!input.name.trim() || !input.phone.trim()) {
    return { success: false, error: "الاسم ورقم الهاتف مطلوبان." };
  }

  const { data: service } = await supabaseAdmin
    .from("services_lookup")
    .select("duration_minutes")
    .eq("slug", input.serviceSlug)
    .maybeSingle();

  const duration = service?.duration_minutes ?? 30;
  const endTime = addMinutes(input.startTime, duration);

  const { error } = await supabaseAdmin.from("appointments").insert({
    service_slug: input.serviceSlug,
    appointment_date: input.date,
    start_time: input.startTime,
    end_time: endTime,
    client_name: input.name,
    client_phone: input.phone,
    client_email: input.email || null,
  });

  if (error) {
    if (error.code === POSTGRES_UNIQUE_VIOLATION) {
      return {
        success: false,
        error: "هذا الموعد لم يعد متاحاً، يرجى اختيار وقت آخر.",
      };
    }
    console.error("[Appointment] Insert failed", error);
    return { success: false, error: "فشل حجز الموعد. يرجى المحاولة مرة أخرى." };
  }

  // Best-effort — booking already succeeded, email failures must not fail the request.
  sendAppointmentEmails({
    serviceName: input.serviceName,
    date: input.date,
    startTime: input.startTime,
    clientName: input.name,
    clientPhone: input.phone,
    clientEmail: input.email,
  }).catch((err) => console.error("[Appointment] Email send failed", err));

  return { success: true };
}
