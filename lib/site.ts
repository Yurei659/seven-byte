/**
 * Central production site configuration.
 * Change NEXT_PUBLIC_SITE_URL to switch the public domain everywhere
 * (metadataBase, canonical, Open Graph, robots, sitemap, JSON-LD).
 */
const DEFAULT_SITE_URL = "https://sevenbyte.jp";

function normalizeSiteUrl(value: string) {
  return value.replace(/\/+$/, "");
}

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    try {
      return normalizeSiteUrl(new URL(fromEnv).toString());
    } catch {
      // Fall through to default when env is malformed.
    }
  }
  return DEFAULT_SITE_URL;
}

export function absoluteUrl(path = "/") {
  const base = getSiteUrl();
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const SITE_CONFIG = {
  defaultUrl: DEFAULT_SITE_URL,
  locale: "ja_JP",
  language: "ja",
} as const;
