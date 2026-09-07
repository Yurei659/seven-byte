export const SITE = {
  name: "Seven Byte",
  slogan: "ビジネスを変革するテクノロジー",
  description: "AI・業務自動化・システム開発",
  positioning: "企業のためのスマートソリューション",
  category: "テクノロジー＆イノベーション",
  concept: "テクノロジーで、ビジネスを変える。",
  title: "Seven Byte | ビジネスを変革するテクノロジー",
  metaDescription:
    "Seven Byteは、AI・業務自動化・システム開発を通じて企業のビジネスを変革するテクノロジー企業です。",
} as const;

export const NAV_LINKS = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#services", label: "SERVICES" },
  { href: "#technology", label: "TECHNOLOGY" },
  { href: "#vision", label: "VISION" },
  { href: "#contact", label: "CONTACT" },
] as const;

export const SERVICES = [
  {
    id: "01",
    title: "AI SOLUTIONS",
    description: "人工知能を活用し、ビジネスに新しい可能性を。",
  },
  {
    id: "02",
    title: "業務自動化",
    description: "繰り返す業務をスマートに自動化。",
  },
  {
    id: "03",
    title: "システム開発",
    description: "企業の課題に合わせたシステムを設計・開発。",
  },
  {
    id: "04",
    title: "SMART SOLUTIONS",
    description: "テクノロジーで企業の未来を最適化。",
  },
] as const;

export const TECH_FLOW = [
  "AI",
  "DATA",
  "AUTOMATION",
  "SYSTEM",
  "BUSINESS",
] as const;

export const TRANSFORM_FLOW = [
  "TRADITIONAL BUSINESS",
  "DATA",
  "AI",
  "AUTOMATION",
  "SMART BUSINESS",
] as const;

export const COLORS = {
  background: "#080B12",
  secondary: "#111827",
  primary: "#3B82F6",
  cyan: "#22D3EE",
  text: "#F8FAFC",
  muted: "#94A3B8",
} as const;
