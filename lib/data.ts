import { connectDB, hasDb } from "./db";
import {
  ContentModel,
  GalleryModel,
  MenuCategoryModel,
  MenuItemModel,
  ServiceModel,
  SettingModel,
  TestimonialModel,
} from "./models";
import {
  defaultContent,
  defaultGallery,
  defaultMenu,
  defaultServices,
  defaultSettings,
  defaultTestimonials,
} from "./defaults";
import { idString } from "./api";
import type {
  Feedback,
  FeedbackAttachment,
  GalleryImage,
  HomeContent,
  MenuCategory,
  MenuItem,
  Service,
  SiteSettings,
  Testimonial,
} from "./types";

function str(value: unknown): string {
  return typeof value === "string" ? value : value == null ? "" : String(value);
}

function num(value: unknown, fallback = 0): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function bool(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

export function toCategory(doc: any): MenuCategory {
  return {
    _id: idString(doc._id),
    name: str(doc.name),
    slug: str(doc.slug),
    description: str(doc.description),
    sortOrder: num(doc.sortOrder),
    isActive: bool(doc.isActive, true),
  };
}

export function toItem(doc: any): MenuItem {
  return {
    _id: idString(doc._id),
    name: str(doc.name),
    description: str(doc.description),
    price:
      doc.price === null || doc.price === undefined || doc.price === ""
        ? null
        : num(doc.price),
    imageUrl: str(doc.imageUrl),
    publicId: str(doc.publicId),
    categoryId: idString(doc.category),
    isFeatured: bool(doc.isFeatured),
    isAvailable: bool(doc.isAvailable, true),
    sortOrder: num(doc.sortOrder),
  };
}

export function toService(doc: any): Service {
  return {
    _id: idString(doc._id),
    title: str(doc.title),
    slug: str(doc.slug),
    description: str(doc.description),
    features: Array.isArray(doc.features) ? doc.features.map(String) : [],
    imageUrl: str(doc.imageUrl),
    publicId: str(doc.publicId),
    isActive: bool(doc.isActive, true),
    sortOrder: num(doc.sortOrder),
  };
}

export function toGallery(doc: any): GalleryImage {
  return {
    _id: idString(doc._id),
    title: str(doc.title),
    eventType: str(doc.eventType) || "Catering",
    imageUrl: str(doc.imageUrl),
    publicId: str(doc.publicId),
    isFeatured: bool(doc.isFeatured),
    sortOrder: num(doc.sortOrder),
  };
}

export function toTestimonial(doc: any): Testimonial {
  return {
    _id: idString(doc._id),
    clientName: str(doc.clientName),
    eventType: str(doc.eventType),
    message: str(doc.message),
    rating: Math.min(5, Math.max(1, num(doc.rating, 5))),
    imageUrl: str(doc.imageUrl),
    isApproved: bool(doc.isApproved),
    isFeatured: bool(doc.isFeatured, true),
    sortOrder: num(doc.sortOrder),
  };
}

export function toInquiry(doc: any) {
  return {
    _id: idString(doc._id),
    name: str(doc.name),
    phone: str(doc.phone),
    email: str(doc.email),
    eventType: str(doc.eventType),
    eventDate: str(doc.eventDate),
    guestCount:
      doc.guestCount === null || doc.guestCount === undefined
        ? null
        : num(doc.guestCount),
    venue: str(doc.venue),
    message: str(doc.message),
    status: str(doc.status) || "new",
    createdAt: doc.createdAt
      ? new Date(doc.createdAt).toISOString()
      : new Date().toISOString(),
  };
}

export function toFeedback(doc: any): Feedback {
  const attachments: FeedbackAttachment[] = Array.isArray(doc.attachments)
    ? doc.attachments.map((attachment: any) => ({
        url: str(attachment.url),
        publicId: str(attachment.publicId),
        resourceType: str(attachment.resourceType) || "image",
        name: str(attachment.name),
        bytes: num(attachment.bytes),
      }))
    : [];

  const rawStatus = str(doc.status);
  const status: Feedback["status"] =
    rawStatus === "reviewed" || rawStatus === "resolved" ? rawStatus : "new";

  return {
    _id: idString(doc._id),
    name: str(doc.name),
    email: str(doc.email),
    phone: str(doc.phone),
    category: str(doc.category) || "General",
    subject: str(doc.subject),
    message: str(doc.message),
    rating:
      doc.rating === null || doc.rating === undefined || doc.rating === ""
        ? null
        : num(doc.rating),
    attachments,
    status,
    emailStatus: str(doc.emailStatus),
    createdAt: doc.createdAt
      ? new Date(doc.createdAt).toISOString()
      : new Date().toISOString(),
  };
}

async function isSeeded(): Promise<boolean> {
  const exists = await SettingModel.exists({ key: "site" });
  return Boolean(exists);
}

export async function getSettings(): Promise<SiteSettings> {
  if (!hasDb()) return defaultSettings;
  try {
    await connectDB();
    const doc: any = await SettingModel.findOne({ key: "site" }).lean();
    const data = (doc?.data || {}) as Partial<SiteSettings>;
    return {
      ...defaultSettings,
      ...data,
      phones: Array.isArray(data.phones) ? data.phones.map(String) : defaultSettings.phones,
      socials: { ...defaultSettings.socials, ...(data.socials || {}) },
      seo: { ...defaultSettings.seo, ...(data.seo || {}) },
      showPrices:
        typeof data.showPrices === "boolean"
          ? data.showPrices
          : defaultSettings.showPrices,
    };
  } catch {
    return defaultSettings;
  }
}

export async function getContent(): Promise<HomeContent> {
  if (!hasDb()) return defaultContent;
  try {
    await connectDB();
    const doc: any = await ContentModel.findOne({ key: "home" }).lean();
    const data = (doc?.data || {}) as Partial<HomeContent>;
    return {
      hero: { ...defaultContent.hero, ...(data.hero || {}) },
      about: { ...defaultContent.about, ...(data.about || {}) },
      stats:
        Array.isArray(data.stats) && data.stats.length
          ? data.stats
          : defaultContent.stats,
      sections: {
        services: {
          ...defaultContent.sections.services,
          ...(data.sections?.services || {}),
        },
        menu: {
          ...defaultContent.sections.menu,
          ...(data.sections?.menu || {}),
        },
        gallery: {
          ...defaultContent.sections.gallery,
          ...(data.sections?.gallery || {}),
        },
        testimonials: {
          ...defaultContent.sections.testimonials,
          ...(data.sections?.testimonials || {}),
        },
      },
      cta: { ...defaultContent.cta, ...(data.cta || {}) },
    };
  } catch {
    return defaultContent;
  }
}

export async function getMenu(): Promise<{
  categories: MenuCategory[];
  items: MenuItem[];
}> {
  if (!hasDb()) return defaultMenu;
  try {
    await connectDB();
    const [catDocs, itemDocs, seeded] = await Promise.all([
      MenuCategoryModel.find({ isActive: true })
        .sort({ sortOrder: 1, createdAt: 1 })
        .lean(),
      MenuItemModel.find({ isAvailable: true })
        .sort({ sortOrder: 1, createdAt: 1 })
        .lean(),
      isSeeded(),
    ]);
    if (!seeded && catDocs.length === 0 && itemDocs.length === 0) {
      return defaultMenu;
    }
    return {
      categories: catDocs.map(toCategory),
      items: itemDocs.map(toItem),
    };
  } catch {
    return defaultMenu;
  }
}

export async function getServices(): Promise<Service[]> {
  if (!hasDb()) return defaultServices;
  try {
    await connectDB();
    const seeded = await isSeeded();
    const docs = await ServiceModel.find({ isActive: true })
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    if (!seeded && docs.length === 0) return defaultServices;
    return docs.map(toService);
  } catch {
    return defaultServices;
  }
}

export async function getGallery(): Promise<GalleryImage[]> {
  if (!hasDb()) return defaultGallery;
  try {
    await connectDB();
    const seeded = await isSeeded();
    const docs = await GalleryModel.find({})
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    if (!seeded && docs.length === 0) return defaultGallery;
    return docs.map(toGallery);
  } catch {
    return defaultGallery;
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!hasDb()) return defaultTestimonials;
  try {
    await connectDB();
    const seeded = await isSeeded();
    const docs = await TestimonialModel.find({ isApproved: true })
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    if (!seeded && docs.length === 0) return defaultTestimonials;
    return docs.map(toTestimonial);
  } catch {
    return defaultTestimonials;
  }
}
