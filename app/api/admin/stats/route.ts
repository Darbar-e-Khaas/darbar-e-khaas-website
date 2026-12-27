import { connectDB, hasDb } from "@/lib/db";
import {
  FeedbackModel,
  GalleryModel,
  InquiryModel,
  MenuItemModel,
  ServiceModel,
  TestimonialModel,
} from "@/lib/models";
import { toInquiry } from "@/lib/data";
import { errorMessage, fail, ok, requireAdminApi } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.response) return auth.response;

  if (!hasDb()) {
    return fail(
      "MongoDB is not configured yet. Add MONGODB_URI to .env.local and restart.",
      503
    );
  }

  try {
    await connectDB();
    const [
      inquiriesTotal,
      inquiriesNew,
      feedbackTotal,
      feedbackNew,
      menuItems,
      services,
      gallery,
      testimonials,
      recentDocs,
    ] = await Promise.all([
      InquiryModel.countDocuments(),
      InquiryModel.countDocuments({ status: "new" }),
      FeedbackModel.countDocuments(),
      FeedbackModel.countDocuments({ status: "new" }),
      MenuItemModel.countDocuments(),
      ServiceModel.countDocuments(),
      GalleryModel.countDocuments(),
      TestimonialModel.countDocuments(),
      InquiryModel.find({}).sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    return ok({
      inquiries: { total: inquiriesTotal, new: inquiriesNew },
      feedback: { total: feedbackTotal, new: feedbackNew },
      menuItems,
      services,
      gallery,
      testimonials,
      recent: recentDocs.map(toInquiry),
    });
  } catch (error) {
    return fail(errorMessage(error), 500);
  }
}
