import { connectDB, hasDb } from "@/lib/db";
import { MenuCategoryModel, MenuItemModel } from "@/lib/models";
import { toItem } from "@/lib/data";
import { destroyImage } from "@/lib/cloudinary";
import { menuItemSchema } from "@/lib/validators";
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
  if (!isObjectId(id)) return fail("Menu item not found", 404);

  const body = await readJson(request);
  const parsed = menuItemSchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid item data", 422);
  }

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    if (!isObjectId(parsed.data.categoryId)) {
      return fail("Please select a valid category", 422);
    }

    const existing: any = await MenuItemModel.findById(id).lean();
    if (!existing) return fail("Menu item not found", 404);

    const categoryExists = await MenuCategoryModel.exists({
      _id: parsed.data.categoryId,
    });
    if (!categoryExists) return fail("Selected category was not found", 422);

    const updated = await MenuItemModel.findByIdAndUpdate(
      id,
      {
        $set: {
          name: parsed.data.name,
          description: parsed.data.description,
          price: parsed.data.price,
          imageUrl: parsed.data.imageUrl,
          publicId: parsed.data.publicId,
          category: parsed.data.categoryId,
          isFeatured: parsed.data.isFeatured,
          isAvailable: parsed.data.isAvailable,
          sortOrder: parsed.data.sortOrder,
        },
      },
      { new: true }
    ).lean();

    if (existing.publicId && existing.publicId !== parsed.data.publicId) {
      await destroyImage(existing.publicId);
    }

    return ok(toItem(updated));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const { id } = await params;
  if (!isObjectId(id)) return fail("Menu item not found", 404);

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const deleted: any = await MenuItemModel.findByIdAndDelete(id).lean();
    if (!deleted) return fail("Menu item not found", 404);
    await destroyImage(deleted.publicId || undefined);
    return ok({ success: true });
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
