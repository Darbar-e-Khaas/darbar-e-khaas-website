import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { connectDB, hasDb } from "@/lib/db";
import { AdminUser } from "@/lib/models";
import { ADMIN_COOKIE, signAdminToken } from "@/lib/jwt";
import { adminCookieOptionsFor } from "@/lib/auth";
import { loginSchema } from "@/lib/validators";
import { errorMessage, fail, ok, readJson } from "@/lib/api";

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 8;

function getIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

export async function POST(request: Request) {
  const ip = getIp(request);
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && entry.resetAt > now && entry.count >= MAX_ATTEMPTS) {
    return fail("Too many login attempts. Please try again in a few minutes.", 429);
  }
  if (!entry || entry.resetAt <= now) {
    attempts.set(ip, { count: 0, resetAt: now + WINDOW_MS });
  }

  const body = await readJson(request);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message || "Invalid input", 422);
  }

  if (!hasDb()) {
    return fail(
      "MongoDB is not configured yet. Add MONGODB_URI to .env.local and run npm run seed.",
      503
    );
  }

  try {
    await connectDB();
    const user: any = await AdminUser.findOne({
      email: parsed.data.email.toLowerCase(),
    }).lean();

    const valid = user
      ? await bcrypt.compare(parsed.data.password, user.passwordHash || "")
      : false;

    if (!user || !valid) {
      const current = attempts.get(ip);
      if (current) current.count += 1;
      return fail("Invalid email or password", 401);
    }

    attempts.delete(ip);
    const token = await signAdminToken({
      sub: String(user._id),
      email: user.email,
      name: user.name || "Admin",
    });

    const store = await cookies();
    store.set(
      ADMIN_COOKIE,
      token,
      adminCookieOptionsFor(request.headers.get("host"))
    );

    return ok({
      success: true,
      user: { name: user.name || "Admin", email: user.email },
    });
  } catch (error) {
    console.error("[admin login error]", error);
    const detail =
      process.env.NODE_ENV !== "production" ? ` (${errorMessage(error)})` : "";
    return fail(`Could not log in right now. Please try again.${detail}`, 500);
  }
}
