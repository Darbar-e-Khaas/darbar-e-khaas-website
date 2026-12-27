import type { Metadata } from "next";
import { getContent, getMenu, getSettings } from "@/lib/data";
import { CtaBanner } from "@/components/CtaBanner";
import { MenuExplorer } from "@/components/MenuExplorer";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Explore the Darbar-E-Khaas catering menu — live BBQ and tandoor, royal Pakistani cuisine, continental and Chinese favourites and elegant desserts for weddings, walima and corporate events in Karachi.",
};

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const [settings, menu, content] = await Promise.all([
    getSettings(),
    getMenu(),
    getContent(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Royal Catering Menu"
        title={content.sections.menu.title}
        subtitle={content.sections.menu.subtitle}
        image="/images/royal-spread.jpg"
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell">
          <MenuExplorer
            categories={menu.categories}
            items={menu.items}
            showPrices={settings.showPrices}
            currency={settings.currency}
            variant="full"
          />
          <p className="mt-8 text-center font-serif text-base italic text-ink-soft">
            {settings.showPrices
              ? "Prices shown are indicative and may vary for customized event packages. Contact us for an exact per-head quote."
              : "For event packages and a custom quote, please contact our team — we will tailor a menu for your guests and budget."}
          </p>
        </div>
      </section>

      <CtaBanner cta={content.cta} whatsapp={settings.whatsapp} />
    </>
  );
}
