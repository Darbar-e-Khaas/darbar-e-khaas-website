import { cookies } from "next/headers";
import { ADMIN_COOKIE, ADMIN_COOKIE_MAX_AGE, verifyAdminToken } from "./jwt";
import type { AdminSession } from "./types";

export async function getSession(): Promise<AdminSession | null> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

export const adminCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: ADMIN_COOKIE_MAX_AGE,
};

export function adminCookieOptionsFor(host: string | null) {
  const hostname = (host || "").split(":")[0].toLowerCase();
  const isLocal =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1";
  return {
    ...adminCookieOptions,
    secure: adminCookieOptions.secure && !isLocal,
  };
}
