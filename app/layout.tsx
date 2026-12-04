import type { Metadata, Viewport } from "next";
import { getContent } from "@/lib/content";
import { fontVars } from "@/lib/fonts";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getContent();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.titles.home, template: "%s | Pawly" },
    description: dict.meta.description,
    applicationName: "Pawly",
    keywords: dict.meta.keywords,
    category: "Pets",
    creator: "Pawly",
    publisher: "Pawly",
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: "Pawly",
      locale: "en_US",
      url: "/",
      title: dict.meta.titles.home,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.titles.home,
      description: dict.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#10261f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Smooth scrolling is for in-page anchors; data-scroll-behavior makes route changes jump instantly.
    <html lang="en" className={fontVars} data-scroll-behavior="smooth">
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body>; ignore those mismatches. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
