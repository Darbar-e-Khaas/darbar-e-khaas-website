import { connectDB, hasDb } from "@/lib/db";
import { FeedbackModel } from "@/lib/models";
import { toFeedback } from "@/lib/data";
import { destroyAsset } from "@/lib/cloudinary";
import { feedbackStatusSchema } from "@/lib/validators";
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
  if (!isObjectId(id)) return fail("Feedback not found", 404);

  const body = await readJson(request);
  const parsed = feedbackStatusSchema.safeParse(body);
  if (!parsed.success) return fail("Invalid status", 422);

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const updated = await FeedbackModel.findByIdAndUpdate(
      id,
      { $set: { status: parsed.data.status } },
      { new: true }
    ).lean();
    if (!updated) return fail("Feedback not found", 404);
    return ok(toFeedback(updated));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const { id } = await params;
  if (!isObjectId(id)) return fail("Feedback not found", 404);

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const deleted: any = await FeedbackModel.findByIdAndDelete(id).lean();
    if (!deleted) return fail("Feedback not found", 404);

    if (Array.isArray(deleted.attachments)) {
      await Promise.all(
        deleted.attachments.map((attachment: any) =>
          destroyAsset(
            attachment.publicId || undefined,
            attachment.resourceType || "image"
          )
        )
      );
    }

    return ok({ success: true });
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
