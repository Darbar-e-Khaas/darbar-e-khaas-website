import type { Metadata } from "next";
import { getContent, getGallery, getSettings } from "@/lib/data";
import { CtaBanner } from "@/components/CtaBanner";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "See the weddings, walima receptions, corporate dinners, live BBQ stations and private dawats catered by Darbar-E-Khaas across Karachi.",
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const [settings, gallery, content] = await Promise.all([
    getSettings(),
    getGallery(),
    getContent(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Our Gallery"
        title={content.sections.gallery.title}
        subtitle={content.sections.gallery.subtitle}
        image="/images/banquet-hall.jpg"
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell">
          <GalleryGrid images={gallery} />
        </div>
      </section>

      <CtaBanner cta={content.cta} whatsapp={settings.whatsapp} />
    </>
  );
}
