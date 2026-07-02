"use server";

import { createClient } from "@sanity/client";

export type BookingData = {
  name: string;
  phone: string;
  serviceType: string;
  message: string;
};

export async function submitBooking(data: BookingData): Promise<{ success: boolean; error?: string }> {
  const writeToken = process.env.SANITY_WRITE_TOKEN;
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

  // If Sanity write token isn't configured, log and return success
  if (!writeToken || !projectId) {
    console.log("[Booking Request]", data);
    return { success: true };
  }

  try {
    const writeClient = createClient({
      projectId,
      dataset,
      apiVersion: "2024-01-01",
      useCdn: false,
      token: writeToken,
    });

    await writeClient.create({
      _type: "consultationRequest",
      name: data.name,
      phone: data.phone,
      serviceType: data.serviceType,
      message: data.message,
      submittedAt: new Date().toISOString(),
      status: "new",
    });

    return { success: true };
  } catch (err) {
    console.error("[Booking Error]", err);
    return { success: false, error: "فشل إرسال الطلب. يرجى المحاولة مرة أخرى." };
  }
}
