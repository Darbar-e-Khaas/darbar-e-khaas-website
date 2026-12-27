import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
  password: z.string().min(1, "Please enter your password"),
});

export const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
});

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(25),
  email: z.string().trim().email("Please enter a valid email").max(150).optional().or(z.literal("")),
  eventType: z.string().trim().max(80).optional().default(""),
  eventDate: z.string().trim().max(30).optional().default(""),
  guestCount: z.number().int().min(1).max(100000).nullable().optional(),
  venue: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Category name is required").max(100),
  description: z.string().trim().max(400).optional().default(""),
  sortOrder: z.coerce.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const menuItemSchema = z.object({
  name: z.string().trim().min(2, "Item name is required").max(120),
  description: z.string().trim().max(800).optional().default(""),
  price: z.number().min(0, "Price cannot be negative").nullable().optional().default(null),
  imageUrl: z.string().trim().optional().default(""),
  publicId: z.string().trim().optional().default(""),
  categoryId: z.string().min(1, "Please select a category"),
  isFeatured: z.boolean().optional().default(false),
  isAvailable: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2, "Service title is required").max(120),
  description: z.string().trim().max(1000).optional().default(""),
  features: z.array(z.string().trim()).optional().default([]),
  imageUrl: z.string().trim().optional().default(""),
  publicId: z.string().trim().optional().default(""),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export const gallerySchema = z.object({
  title: z.string().trim().max(150).optional().default(""),
  eventType: z.string().trim().max(80).optional().default("Catering"),
  imageUrl: z.string().trim().min(1, "Image is required"),
  publicId: z.string().trim().optional().default(""),
  isFeatured: z.boolean().optional().default(false),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export const testimonialSchema = z.object({
  clientName: z.string().trim().min(2, "Client name is required").max(120),
  eventType: z.string().trim().max(100).optional().default(""),
  message: z.string().trim().min(5, "Message is required").max(1200),
  rating: z.coerce.number().int().min(1).max(5).optional().default(5),
  imageUrl: z.string().trim().optional().default(""),
  isApproved: z.boolean().optional().default(false),
  isFeatured: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export const inquiryStatusSchema = z.object({
  status: z.enum(["new", "contacted", "confirmed", "cancelled"]),
});

export const feedbackStatusSchema = z.object({
  status: z.enum(["new", "reviewed", "resolved"]),
});

export const settingsSchema = z.object({
  brandName: z.string().trim().min(1).max(120),
  tagline: z.string().trim().max(200),
  logoUrl: z.string().trim().max(500),
  phones: z.array(z.string().trim().max(40)).max(5),
  whatsapp: z.string().trim().max(40),
  email: z.string().trim().max(150),
  secondaryEmail: z.string().trim().max(150),
  address: z.string().trim().max(300),
  mapEmbedUrl: z.string().trim().max(1000),
  socials: z.object({
    instagram: z.string().trim().max(300),
    facebook: z.string().trim().max(300),
    tiktok: z.string().trim().max(300),
    youtube: z.string().trim().max(300),
    google: z.string().trim().max(300),
  }),
  showPrices: z.boolean(),
  currency: z.string().trim().min(1).max(10),
  footerNote: z.string().trim().max(500),
  seo: z.object({
    title: z.string().trim().max(200),
    description: z.string().trim().max(500),
    keywords: z.string().trim().max(500),
  }),
  analyticsId: z.string().trim().max(100),
});

const heroSchema = z.object({
  eyebrow: z.string().trim().max(200),
  heading: z.string().trim().min(2).max(300),
  subheading: z.string().trim().max(1200),
  primaryCta: z.string().trim().max(80),
  secondaryCta: z.string().trim().max(80),
  image: z.string().trim().max(1000),
});

const aboutSchema = z.object({
  heading: z.string().trim().max(200),
  lead: z.string().trim().max(600),
  body: z.string().trim().max(4000),
  image: z.string().trim().max(1000),
  badge: z.string().trim().max(120),
});

const sectionHeadingSchema = z.object({
  title: z.string().trim().max(200),
  subtitle: z.string().trim().max(600),
});

export const contentSchema = z.object({
  hero: heroSchema,
  about: aboutSchema,
  stats: z
    .array(
      z.object({
        value: z.string().trim().max(40),
        label: z.string().trim().max(80),
      })
    )
    .max(6),
  sections: z.object({
    services: sectionHeadingSchema,
    menu: sectionHeadingSchema,
    gallery: sectionHeadingSchema,
    testimonials: sectionHeadingSchema,
  }),
  cta: z.object({
    title: z.string().trim().max(200),
    text: z.string().trim().max(800),
    buttonLabel: z.string().trim().max(80),
    image: z.string().trim().max(1000),
  }),
});
