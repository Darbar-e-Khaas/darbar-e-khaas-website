import { SignJWT, jwtVerify } from "jose";
import type { AdminSession } from "./types";

export const ADMIN_COOKIE = "dk_admin";
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

function getSecret() {
  return new TextEncoder().encode(
    process.env.JWT_SECRET || "darbar-e-khaas-dev-secret-change-me"
  );
}

export async function signAdminToken(session: AdminSession) {
  return new SignJWT({ email: session.email, name: session.name })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.sub)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifyAdminToken(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    if (!payload.sub) return null;
    return {
      sub: payload.sub,
      email: typeof payload.email === "string" ? payload.email : "",
      name: typeof payload.name === "string" ? payload.name : "",
    };
  } catch {
    return null;
  }
}
