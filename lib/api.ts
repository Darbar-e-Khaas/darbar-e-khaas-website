import { isValidObjectId } from "mongoose";
import { getSession } from "./auth";
import type { AdminSession } from "./types";

export function isObjectId(value: string) {
  return isValidObjectId(value);
}

export function ok<T>(data: T, status = 200) {
  return Response.json(data, { status });
}

export function fail(error: string, status = 400, extra?: Record<string, unknown>) {
  return Response.json({ error, ...(extra || {}) }, { status });
}

export function errorMessage(error: unknown) {
  if (error instanceof Error && error.message) return error.message;
  return "Something went wrong";
}

export async function requireAdminApi(): Promise<{
  response: Response | null;
  session: AdminSession | null;
}> {
  const session = await getSession();
  if (!session) {
    return { response: fail("Unauthorized. Please login again.", 401), session: null };
  }
  return { response: null, session };
}

export function readJson(request: Request): Promise<unknown> {
  return request.json().catch(() => null);
}

export function idString(value: unknown): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object" && value !== null && "toString" in value) {
    return String(value);
  }
  return String(value);
}
