import bcrypt from "bcryptjs";
import { connectDB, hasDb } from "@/lib/db";
import { AdminUser } from "@/lib/models";
import { passwordSchema } from "@/lib/validators";
import {
  errorMessage,
  fail,
  isObjectId,
  ok,
  readJson,
  requireAdminApi,
} from "@/lib/api";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const body = await readJson(request);
  const parsed = passwordSchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid password data", 422);
  }

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  const session = auth.session!;
  if (!isObjectId(session.sub)) return fail("Unauthorized", 401);

  try {
    await connectDB();
    const user: any = await AdminUser.findById(session.sub).lean();
    if (!user) return fail("Admin user not found", 404);

    const valid = await bcrypt.compare(
      parsed.data.currentPassword,
      user.passwordHash || ""
    );
    if (!valid) return fail("Current password is incorrect", 400);

    const passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await AdminUser.updateOne(
      { _id: session.sub },
      { $set: { passwordHash } }
    );

    return ok({ success: true });
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
