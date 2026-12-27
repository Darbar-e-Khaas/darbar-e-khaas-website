import { getSettings } from "@/lib/data";
import { SiteNavbar } from "@/components/SiteNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import { PremiumEffects } from "@/components/PremiumEffects";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();
  return (
    <SmoothScroll>
      <div className="relative flex min-h-screen flex-col bg-cream">
        <ScrollProgress />
        <SiteNavbar settings={settings} />
        <main className="flex-1">{children}</main>
        <SiteFooter settings={settings} />
        <WhatsAppFloat whatsapp={settings.whatsapp} />
        <PremiumEffects />
      </div>
    </SmoothScroll>
  );
}
