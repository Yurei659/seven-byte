import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/constants";
import { absoluteUrl, getSiteUrl } from "@/lib/site";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.metaDescription,
  applicationName: SITE.name,
  keywords: [
    "Seven Byte",
    "サイト制作",
    "ランディングページ",
    "浜松",
    "自動見積もり",
    "多言語",
    "LP",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE.title,
    description: SITE.metaDescription,
    type: "website",
    locale: "ja_JP",
    siteName: SITE.name,
    url: absoluteUrl("/"),
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.metaDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: absoluteUrl("/"),
    description: SITE.metaDescription,
    slogan: SITE.slogan,
    knowsAbout: ["サイト制作", "ランディングページ", "自動見積もり", "多言語対応"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <OrganizationJsonLd />
        {children}
      </body>
    </html>
  );
}
