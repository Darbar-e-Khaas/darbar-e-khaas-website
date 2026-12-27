import { connectDB, hasDb } from "@/lib/db";
import { MenuCategoryModel } from "@/lib/models";
import { toCategory } from "@/lib/data";
import { categorySchema } from "@/lib/validators";
import { errorMessage, fail, ok, readJson, requireAdminApi } from "@/lib/api";
import { slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const docs = await MenuCategoryModel.find({})
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    return ok(docs.map(toCategory));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const body = await readJson(request);
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid category data", 422);
  }

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const base = slugify(parsed.data.name);
    let slug = base;
    let counter = 2;
    while (await MenuCategoryModel.exists({ slug })) {
      slug = `${base}-${counter++}`;
    }

    const doc = await MenuCategoryModel.create({
      name: parsed.data.name,
      slug,
      description: parsed.data.description,
      sortOrder: parsed.data.sortOrder,
      isActive: parsed.data.isActive,
    });
    return ok(toCategory(doc.toObject()), 201);
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
