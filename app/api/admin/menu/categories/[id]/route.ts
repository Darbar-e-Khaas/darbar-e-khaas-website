import { connectDB, hasDb } from "@/lib/db";
import { MenuCategoryModel, MenuItemModel } from "@/lib/models";
import { toCategory } from "@/lib/data";
import { destroyImage } from "@/lib/cloudinary";
import { categorySchema } from "@/lib/validators";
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
  if (!isObjectId(id)) return fail("Category not found", 404);

  const body = await readJson(request);
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid category data", 422);
  }

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const updated = await MenuCategoryModel.findByIdAndUpdate(
      id,
      {
        $set: {
          name: parsed.data.name,
          description: parsed.data.description,
          sortOrder: parsed.data.sortOrder,
          isActive: parsed.data.isActive,
        },
      },
      { new: true }
    ).lean();

    if (!updated) return fail("Category not found", 404);
    return ok(toCategory(updated));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const { id } = await params;
  if (!isObjectId(id)) return fail("Category not found", 404);

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const category = await MenuCategoryModel.findById(id).lean();
    if (!category) return fail("Category not found", 404);

    const items = await MenuItemModel.find({ category: id }).lean();
    await Promise.all(
      items.map((item: any) => destroyImage(item.publicId || undefined))
    );
    await MenuItemModel.deleteMany({ category: id });
    await MenuCategoryModel.findByIdAndDelete(id);

    return ok({ success: true });
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
