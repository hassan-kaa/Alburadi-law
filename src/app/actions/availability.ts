"use server";

import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

const RIYADH_TZ = "Asia/Riyadh";

function addMinutes(time: string, minutes: number): string {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + minutes;
  const hh = Math.floor(total / 60) % 24;
  const mm = total % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

function isBefore(a: string, b: string): boolean {
  return a < b;
}

function nowInRiyadh(): { date: string; time: string } {
  const now = new Date();
  const date = now.toLocaleDateString("en-CA", { timeZone: RIYADH_TZ }); // YYYY-MM-DD
  const time = now.toLocaleTimeString("en-GB", {
    timeZone: RIYADH_TZ,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return { date, time };
}

export async function getAvailableSlots(
  serviceSlug: string,
  date: string
): Promise<string[]> {
  if (!isSupabaseConfigured) return [];

  // date is expected as YYYY-MM-DD; derive day-of-week (0 = Sunday) without
  // timezone drift by parsing components directly.
  const [year, month, day] = date.split("-").map(Number);
  const dayOfWeek = new Date(Date.UTC(year, month - 1, day)).getUTCDay();

  const { data: hours } = await supabaseAdmin
    .from("business_hours")
    .select("start_time, end_time, is_closed")
    .eq("day_of_week", dayOfWeek)
    .maybeSingle();

  if (!hours || hours.is_closed) return [];

  const { data: blocked } = await supabaseAdmin
    .from("blocked_dates")
    .select("date")
    .eq("date", date)
    .maybeSingle();

  if (blocked) return [];

  const { data: service } = await supabaseAdmin
    .from("services_lookup")
    .select("duration_minutes")
    .eq("slug", serviceSlug)
    .maybeSingle();

  const duration = service?.duration_minutes ?? 30;

  const { data: booked } = await supabaseAdmin
    .from("appointments")
    .select("start_time")
    .eq("appointment_date", date)
    .eq("status", "confirmed");

  const bookedTimes = new Set((booked ?? []).map((b) => b.start_time.slice(0, 5)));

  const { date: todayDate, time: nowTime } = nowInRiyadh();
  const isToday = date === todayDate;

  const slots: string[] = [];
  let cursor = hours.start_time.slice(0, 5);
  const end = hours.end_time.slice(0, 5);

  while (isBefore(cursor, end)) {
    const slotEnd = addMinutes(cursor, duration);
    if (isBefore(end, slotEnd)) break;

    const isPast = isToday && !isBefore(nowTime, cursor);
    if (!bookedTimes.has(cursor) && !isPast) {
      slots.push(cursor);
    }
    cursor = slotEnd;
  }

  return slots;
}
