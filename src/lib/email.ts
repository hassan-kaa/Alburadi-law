import "server-only";
import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const fromEmail = process.env.RESEND_FROM_EMAIL;
const staffEmail = process.env.STAFF_NOTIFICATION_EMAIL;

const resend = apiKey ? new Resend(apiKey) : null;

export type AppointmentEmailData = {
  serviceName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
};

function formatArabicDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("ar-SA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Best-effort notifications: a booking has already succeeded in the database
// by the time this runs, so failures here are logged, never thrown.
export async function sendAppointmentEmails(data: AppointmentEmailData) {
  if (!resend || !fromEmail) {
    console.log("[Booking Email] Resend not configured, skipping", data);
    return;
  }

  const formattedDate = formatArabicDate(data.date);

  if (data.clientEmail) {
    try {
      await resend.emails.send({
        from: fromEmail,
        to: data.clientEmail,
        subject: "تأكيد حجز موعدك — مكتب عبدالله البرادي للمحاماة",
        html: `
          <div dir="rtl" style="font-family: sans-serif; text-align: right;">
            <h2>تم تأكيد حجزك</h2>
            <p>مرحباً ${data.clientName}،</p>
            <p>تم تأكيد موعدك بنجاح مع مكتب عبدالله البرادي للمحاماة.</p>
            <ul>
              <li><strong>الخدمة:</strong> ${data.serviceName}</li>
              <li><strong>التاريخ:</strong> ${formattedDate}</li>
              <li><strong>الوقت:</strong> ${data.startTime}</li>
            </ul>
            <p>سنكون في انتظارك. لأي استفسار يرجى التواصل معنا على ${data.clientPhone}.</p>
          </div>
        `,
      });
    } catch (err) {
      console.error("[Booking Email] Failed to send client confirmation", err);
    }
  }

  if (staffEmail) {
    try {
      await resend.emails.send({
        from: fromEmail,
        to: staffEmail,
        subject: `حجز جديد: ${data.clientName} — ${formattedDate}`,
        html: `
          <div dir="rtl" style="font-family: sans-serif; text-align: right;">
            <h2>موعد جديد</h2>
            <ul>
              <li><strong>الاسم:</strong> ${data.clientName}</li>
              <li><strong>الهاتف:</strong> ${data.clientPhone}</li>
              ${data.clientEmail ? `<li><strong>البريد:</strong> ${data.clientEmail}</li>` : ""}
              <li><strong>الخدمة:</strong> ${data.serviceName}</li>
              <li><strong>التاريخ:</strong> ${formattedDate}</li>
              <li><strong>الوقت:</strong> ${data.startTime}</li>
            </ul>
          </div>
        `,
      });
    } catch (err) {
      console.error("[Booking Email] Failed to send staff alert", err);
    }
  }
}
