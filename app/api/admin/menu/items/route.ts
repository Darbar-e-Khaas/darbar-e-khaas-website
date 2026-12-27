import { connectDB, hasDb } from "@/lib/db";
import { MenuCategoryModel, MenuItemModel } from "@/lib/models";
import { toItem } from "@/lib/data";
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

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const docs = await MenuItemModel.find({})
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    return ok(docs.map(toItem));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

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
    const categoryExists = await MenuCategoryModel.exists({
      _id: parsed.data.categoryId,
    });
    if (!categoryExists) return fail("Selected category was not found", 422);

    const doc = await MenuItemModel.create({
      name: parsed.data.name,
      description: parsed.data.description,
      price: parsed.data.price,
      imageUrl: parsed.data.imageUrl,
      publicId: parsed.data.publicId,
      category: parsed.data.categoryId,
      isFeatured: parsed.data.isFeatured,
      isAvailable: parsed.data.isAvailable,
      sortOrder: parsed.data.sortOrder,
    });
    return ok(toItem(doc.toObject()), 201);
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
