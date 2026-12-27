import { connectDB, hasDb } from "@/lib/db";
import { TestimonialModel } from "@/lib/models";
import { toTestimonial } from "@/lib/data";
import { testimonialSchema } from "@/lib/validators";
import {
  errorMessage,
  fail,
  isObjectId,
  ok,
  readJson,
  requireAdminApi,
} from "@/lib/api";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const { id } = await params;
  if (!isObjectId(id)) return fail("Testimonial not found", 404);

  const body = await readJson(request);
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid testimonial data", 422);
  }

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const updated = await TestimonialModel.findByIdAndUpdate(
      id,
      {
        $set: {
          clientName: parsed.data.clientName,
          eventType: parsed.data.eventType,
          message: parsed.data.message,
          rating: parsed.data.rating,
          imageUrl: parsed.data.imageUrl,
          isApproved: parsed.data.isApproved,
          isFeatured: parsed.data.isFeatured,
          sortOrder: parsed.data.sortOrder,
        },
      },
      { new: true }
    ).lean();

    if (!updated) return fail("Testimonial not found", 404);
    return ok(toTestimonial(updated));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const { id } = await params;
  if (!isObjectId(id)) return fail("Testimonial not found", 404);

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const deleted = await TestimonialModel.findByIdAndDelete(id).lean();
    if (!deleted) return fail("Testimonial not found", 404);
    return ok({ success: true });
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
