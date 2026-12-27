import { connectDB, hasDb } from "@/lib/db";
import { FeedbackModel } from "@/lib/models";
import { toFeedback } from "@/lib/data";
import { errorMessage, fail, ok, requireAdminApi } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  if (!hasDb()) return fail("MongoDB is not configured.", 503);

  try {
    await connectDB();
    const status = new URL(request.url).searchParams.get("status");
    const filter =
      status && ["new", "reviewed", "resolved"].includes(status)
        ? { status }
        : {};
    const docs = await FeedbackModel.find(filter)
      .sort({ createdAt: -1 })
      .lean();
    return ok(docs.map(toFeedback));
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
