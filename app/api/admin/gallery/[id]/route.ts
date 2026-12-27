import { connectDB, hasDb } from "@/lib/db";
import { GalleryModel } from "@/lib/models";
import { toGallery } from "@/lib/data";
import { destroyImage } from "@/lib/cloudinary";
import { gallerySchema } from "@/lib/validators";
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
  if (!isObjectId(id)) return fail("Gallery image not found", 404);

  const body = await readJson(request);
  const parsed = gallerySchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid gallery data", 422);
  }

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const existing: any = await GalleryModel.findById(id).lean();
    if (!existing) return fail("Gallery image not found", 404);

    const updated = await GalleryModel.findByIdAndUpdate(
      id,
      {
        $set: {
          title: parsed.data.title,
          eventType: parsed.data.eventType || "Catering",
          imageUrl: parsed.data.imageUrl,
          publicId: parsed.data.publicId,
          isFeatured: parsed.data.isFeatured,
          sortOrder: parsed.data.sortOrder,
        },
      },
      { new: true }
    ).lean();

    if (existing.publicId && existing.publicId !== parsed.data.publicId) {
      await destroyImage(existing.publicId);
    }

    return ok(toGallery(updated));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const { id } = await params;
  if (!isObjectId(id)) return fail("Gallery image not found", 404);

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const deleted: any = await GalleryModel.findByIdAndDelete(id).lean();
    if (!deleted) return fail("Gallery image not found", 404);
    await destroyImage(deleted.publicId || undefined);
    return ok({ success: true });
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
