import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/data";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const title = settings.seo.title || settings.brandName;
  const description = settings.seo.description;
  return {
    metadataBase: new URL("https://darbarekhaas.app"),
    title: {
      default: title,
      template: `%s | ${settings.brandName}`,
    },
    description,
    keywords: settings.seo.keywords
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_PK",
      siteName: settings.brandName,
      images: [{ url: "/images/hero.jpg", width: 620, height: 780 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    icons: {
      icon: "/favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${cormorant.variable} ${manrope.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
