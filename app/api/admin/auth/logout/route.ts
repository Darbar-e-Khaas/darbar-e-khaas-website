import { cookies } from "next/headers";
import { ADMIN_COOKIE } from "@/lib/jwt";
import { adminCookieOptionsFor } from "@/lib/auth";
import { ok } from "@/lib/api";

export async function POST(request: Request) {
  const store = await cookies();
  store.set(ADMIN_COOKIE, "", {
    ...adminCookieOptionsFor(request.headers.get("host")),
    maxAge: 0,
  });
  return ok({ success: true });
}
