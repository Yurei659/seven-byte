export const SITE = {
  name: "Seven Byte",
  slogan: "ビジネスを変革するテクノロジー",
  description: "AI・業務自動化・システム開発",
  positioning: "企業のためのスマートソリューション",
  category: "テクノロジー＆イノベーション",
  concept: "テクノロジーで、ビジネスの可能性を広げる。",
  title: "Seven Byte | ビジネスを変革するテクノロジー",
  metaDescription:
    "Seven Byteは、AI・業務自動化・システム開発を通じて、企業の業務効率化とデジタル変革を支援します。",
  coreMessage: "企業の中核に、デジタルという新しい力を。",
} as const;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#technology", label: "Technology" },
  { href: "#vision", label: "Vision" },
  { href: "#contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    id: "01",
    title: "AI・人工知能",
    description:
      "AIを活用して、企業の業務・意思決定・顧客対応をスマートに。",
  },
  {
    id: "02",
    title: "業務自動化",
    description: "繰り返し作業を自動化し、時間とコストを削減。",
  },
  {
    id: "03",
    title: "システム開発",
    description:
      "企業ごとの課題に合わせた、柔軟で拡張性の高いシステムを開発。",
  },
] as const;

export const TECH_FLOW = [
  "IDEA",
  "DESIGN",
  "AI",
  "AUTOMATION",
  "SYSTEM",
  "GROWTH",
] as const;

export const TRANSFORM_BEFORE = [
  "Manual",
  "時間がかかる",
  "ミスが発生する",
  "情報が分散",
] as const;

export const TRANSFORM_CORE = ["AI", "Automation", "System"] as const;

export const TRANSFORM_AFTER = [
  "効率化",
  "自動化",
  "可視化",
  "成長",
] as const;

export const COLORS = {
  background: "#080B12",
  secondary: "#111827",
  primary: "#3B82F6",
  cyan: "#22D3EE",
  text: "#F8FAFC",
  muted: "#94A3B8",
} as const;
