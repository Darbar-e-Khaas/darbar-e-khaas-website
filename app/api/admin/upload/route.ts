import { destroyImage, isCloudinaryConfigured, uploadImage } from "@/lib/cloudinary";
import { errorMessage, fail, ok, requireAdminApi } from "@/lib/api";

export const dynamic = "force-dynamic";

const ALLOWED_FOLDERS = new Set([
  "menu",
  "gallery",
  "services",
  "content",
  "general",
]);

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  if (!isCloudinaryConfigured()) {
    return fail(
      "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to .env.local.",
      503
    );
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    const folderRaw = String(form.get("folder") || "general");
    const folder = ALLOWED_FOLDERS.has(folderRaw) ? folderRaw : "general";

    if (!(file instanceof File)) {
      return fail("Please select an image file", 422);
    }
    if (!file.type.startsWith("image/")) {
      return fail("Only image files are allowed", 422);
    }
    if (file.size > 10 * 1024 * 1024) {
      return fail("Image must be 10MB or smaller", 413);
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const uploaded = await uploadImage(buffer, `darbar-e-khaas/${folder}`);
    return ok(uploaded, 201);
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  const body = await request.json().catch(() => null);
  const publicId =
    body && typeof body === "object" && "publicId" in body
      ? String((body as { publicId?: unknown }).publicId || "")
      : "";

  if (!publicId) return fail("publicId is required", 422);
  await destroyImage(publicId);
  return ok({ success: true });
}
