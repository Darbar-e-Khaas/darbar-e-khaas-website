export interface Socials {
  instagram: string;
  facebook: string;
  tiktok: string;
  youtube: string;
  google: string;
}

export interface Seo {
  title: string;
  description: string;
  keywords: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  logoUrl: string;
  phones: string[];
  whatsapp: string;
  email: string;
  secondaryEmail: string;
  address: string;
  mapEmbedUrl: string;
  socials: Socials;
  showPrices: boolean;
  currency: string;
  footerNote: string;
  seo: Seo;
  analyticsId: string;
}

export interface HeroContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  primaryCta: string;
  secondaryCta: string;
  image: string;
}

export interface AboutContent {
  heading: string;
  lead: string;
  body: string;
  image: string;
  badge: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface SectionHeading {
  title: string;
  subtitle: string;
}

export interface HomeContent {
  hero: HeroContent;
  about: AboutContent;
  stats: Stat[];
  sections: {
    services: SectionHeading;
    menu: SectionHeading;
    gallery: SectionHeading;
    testimonials: SectionHeading;
  };
  cta: {
    title: string;
    text: string;
    buttonLabel: string;
    image: string;
  };
}

export interface MenuCategory {
  _id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  isActive: boolean;
}

export interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number | null;
  imageUrl: string;
  publicId?: string;
  categoryId: string;
  isFeatured: boolean;
  isAvailable: boolean;
  sortOrder: number;
}

export interface Service {
  _id: string;
  title: string;
  slug: string;
  description: string;
  features: string[];
  imageUrl: string;
  publicId?: string;
  isActive: boolean;
  sortOrder: number;
}

export interface GalleryImage {
  _id: string;
  title: string;
  eventType: string;
  imageUrl: string;
  publicId?: string;
  isFeatured: boolean;
  sortOrder: number;
}

export interface Testimonial {
  _id: string;
  clientName: string;
  eventType: string;
  message: string;
  rating: number;
  imageUrl?: string;
  isApproved: boolean;
  isFeatured: boolean;
  sortOrder: number;
}

export type InquiryStatus = "new" | "contacted" | "confirmed" | "cancelled";

export interface Inquiry {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  eventType?: string;
  eventDate?: string;
  guestCount?: number | null;
  venue?: string;
  message?: string;
  status: InquiryStatus;
  createdAt: string;
}

export type FeedbackStatus = "new" | "reviewed" | "resolved";

export interface FeedbackAttachment {
  url: string;
  publicId: string;
  resourceType: string;
  name: string;
  bytes: number;
}

export interface Feedback {
  _id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  subject: string;
  message: string;
  rating: number | null;
  attachments: FeedbackAttachment[];
  status: FeedbackStatus;
  emailStatus?: string;
  createdAt: string;
}

export interface AdminSession {
  sub: string;
  email: string;
  name: string;
}
