import { connectDB, hasDb } from "@/lib/db";
import { InquiryModel } from "@/lib/models";
import { inquirySchema } from "@/lib/validators";
import { fail, ok, readJson } from "@/lib/api";

export async function POST(request: Request) {
  const body = await readJson(request);

  if (body && typeof body === "object" && "website" in body) {
    const honeypot = (body as { website?: unknown }).website;
    if (typeof honeypot === "string" && honeypot.trim()) {
      return ok({ success: true }, 201);
    }
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Please check the form fields", 422);
  }

  if (!hasDb()) {
    return fail(
      "Booking service is not configured yet. Please contact us on WhatsApp or call us.",
      503
    );
  }

  try {
    await connectDB();
    const data = parsed.data;
    const doc = await InquiryModel.create({
      name: data.name,
      phone: data.phone,
      email: data.email || "",
      eventType: data.eventType || "",
      eventDate: data.eventDate || "",
      guestCount: data.guestCount ?? null,
      venue: data.venue || "",
      message: data.message || "",
      status: "new",
    });
    return ok({ success: true, id: String(doc._id) }, 201);
  } catch {
    return fail(
      "Could not submit your inquiry right now. Please try WhatsApp or call us.",
      500
    );
  }
}
