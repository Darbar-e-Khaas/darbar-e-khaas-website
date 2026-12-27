import { connectDB, hasDb } from "@/lib/db";
import { GalleryModel } from "@/lib/models";
import { toGallery } from "@/lib/data";
import { gallerySchema } from "@/lib/validators";
import { errorMessage, fail, ok, readJson, requireAdminApi } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const docs = await GalleryModel.find({})
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    return ok(docs.map(toGallery));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const body = await readJson(request);
  const parsed = gallerySchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid gallery data", 422);
  }

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const doc = await GalleryModel.create({
      title: parsed.data.title,
      eventType: parsed.data.eventType || "Catering",
      imageUrl: parsed.data.imageUrl,
      publicId: parsed.data.publicId,
      isFeatured: parsed.data.isFeatured,
      sortOrder: parsed.data.sortOrder,
    });
    return ok(toGallery(doc.toObject()), 201);
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
