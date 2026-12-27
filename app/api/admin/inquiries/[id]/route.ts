import { connectDB, hasDb } from "@/lib/db";
import { InquiryModel } from "@/lib/models";
import { toInquiry } from "@/lib/data";
import { inquiryStatusSchema } from "@/lib/validators";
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

export async function PATCH(request: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const { id } = await params;
  if (!isObjectId(id)) return fail("Inquiry not found", 404);

  const body = await readJson(request);
  const parsed = inquiryStatusSchema.safeParse(body);
  if (!parsed.success) return fail("Invalid status", 422);

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const updated = await InquiryModel.findByIdAndUpdate(
      id,
      { $set: { status: parsed.data.status } },
      { new: true }
    ).lean();
    if (!updated) return fail("Inquiry not found", 404);
    return ok(toInquiry(updated));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const { id } = await params;
  if (!isObjectId(id)) return fail("Inquiry not found", 404);

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const deleted = await InquiryModel.findByIdAndDelete(id).lean();
    if (!deleted) return fail("Inquiry not found", 404);
    return ok({ success: true });
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
