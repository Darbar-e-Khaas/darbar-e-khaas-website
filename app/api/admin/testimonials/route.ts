import { connectDB, hasDb } from "@/lib/db";
import { TestimonialModel } from "@/lib/models";
import { toTestimonial } from "@/lib/data";
import { testimonialSchema } from "@/lib/validators";
import { errorMessage, fail, ok, readJson, requireAdminApi } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const docs = await TestimonialModel.find({})
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    return ok(docs.map(toTestimonial));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const body = await readJson(request);
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid testimonial data", 422);
  }

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const doc = await TestimonialModel.create({
      clientName: parsed.data.clientName,
      eventType: parsed.data.eventType,
      message: parsed.data.message,
      rating: parsed.data.rating,
      imageUrl: parsed.data.imageUrl,
      isApproved: parsed.data.isApproved,
      isFeatured: parsed.data.isFeatured,
      sortOrder: parsed.data.sortOrder,
    });
    return ok(toTestimonial(doc.toObject()), 201);
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
