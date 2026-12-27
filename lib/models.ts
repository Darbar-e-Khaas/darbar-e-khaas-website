import { Schema, model, models } from "mongoose";

const AdminSchema = new Schema(
  {
    name: { type: String, default: "Admin" },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

const CategorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: "" },
    sortOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const MenuItemSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    price: { type: Number, default: null },
    imageUrl: { type: String, default: "" },
    publicId: { type: String, default: "" },
    category: { type: Schema.Types.ObjectId, ref: "MenuCategory", required: true },
    isFeatured: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ServiceSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: "" },
    features: { type: [String], default: [] },
    imageUrl: { type: String, default: "" },
    publicId: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const GallerySchema = new Schema(
  {
    title: { type: String, default: "" },
    eventType: { type: String, default: "Catering" },
    imageUrl: { type: String, required: true },
    publicId: { type: String, default: "" },
    isFeatured: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const TestimonialSchema = new Schema(
  {
    clientName: { type: String, required: true, trim: true },
    eventType: { type: String, default: "" },
    message: { type: String, required: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    imageUrl: { type: String, default: "" },
    isApproved: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const InquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, default: "" },
    eventType: { type: String, default: "" },
    eventDate: { type: String, default: "" },
    guestCount: { type: Number, default: null },
    venue: { type: String, default: "" },
    message: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "contacted", "confirmed", "cancelled"],
      default: "new",
    },
  },
  { timestamps: true }
);

const FeedbackAttachmentSchema = new Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, default: "" },
    resourceType: { type: String, default: "image" },
    name: { type: String, default: "" },
    bytes: { type: Number, default: 0 },
  },
  { _id: false }
);

const FeedbackSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "" },
    category: { type: String, default: "General" },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true },
    rating: { type: Number, default: null, min: 1, max: 5 },
    attachments: { type: [FeedbackAttachmentSchema], default: [] },
    status: {
      type: String,
      enum: ["new", "reviewed", "resolved"],
      default: "new",
    },
    emailStatus: { type: String, default: "" },
  },
  { timestamps: true, collection: "feedbacks" }
);

const SettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "site" },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false }
);

const ContentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "home" },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false }
);

export const AdminUser = models.AdminUser || model("AdminUser", AdminSchema);
export const MenuCategoryModel =
  models.MenuCategory || model("MenuCategory", CategorySchema);
export const MenuItemModel = models.MenuItem || model("MenuItem", MenuItemSchema);
export const ServiceModel = models.Service || model("Service", ServiceSchema);
export const GalleryModel = models.GalleryImage || model("GalleryImage", GallerySchema);
export const TestimonialModel =
  models.Testimonial || model("Testimonial", TestimonialSchema);
export const InquiryModel = models.Inquiry || model("Inquiry", InquirySchema);
export const FeedbackModel =
  models.Feedback || model("Feedback", FeedbackSchema);
export const SettingModel = models.Setting || model("Setting", SettingSchema);
export const ContentModel = models.Content || model("Content", ContentSchema);
