import { connectDB, hasDb } from "@/lib/db";
import { ContentModel } from "@/lib/models";
import { getContent } from "@/lib/data";
import { contentSchema } from "@/lib/validators";
import { errorMessage, fail, ok, readJson, requireAdminApi } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;
  return ok(await getContent());
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  const body = await readJson(request);
  const parsed = contentSchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid content data", 422);
  }

  try {
    await connectDB();
    await ContentModel.updateOne(
      { key: "home" },
      { $set: { key: "home", data: parsed.data } },
      { upsert: true }
    );
    return ok(parsed.data);
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
