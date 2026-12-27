import { connectDB, hasDb } from "@/lib/db";
import { ServiceModel } from "@/lib/models";
import { toService } from "@/lib/data";
import { serviceSchema } from "@/lib/validators";
import { errorMessage, fail, ok, readJson, requireAdminApi } from "@/lib/api";
import { slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const docs = await ServiceModel.find({})
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    return ok(docs.map(toService));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const body = await readJson(request);
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid service data", 422);
  }

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const base = slugify(parsed.data.title);
    let slug = base;
    let counter = 2;
    while (await ServiceModel.exists({ slug })) {
      slug = `${base}-${counter++}`;
    }

    const doc = await ServiceModel.create({
      title: parsed.data.title,
      slug,
      description: parsed.data.description,
      features: parsed.data.features.map((f) => f.trim()).filter(Boolean),
      imageUrl: parsed.data.imageUrl,
      publicId: parsed.data.publicId,
      isActive: parsed.data.isActive,
      sortOrder: parsed.data.sortOrder,
    });
    return ok(toService(doc.toObject()), 201);
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
