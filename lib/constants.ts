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
  { href: "#clients", label: "Clients" },
  { href: "#vision", label: "Vision" },
  { href: "#contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    id: "01",
    title: "AI SOLUTIONS",
    concept: "INTELLIGENCE",
    description: "AIを活用して、業務の意思決定と生産性を向上。",
    problem: "意思決定に必要な情報整理や分析に時間がかかる",
    solution: "業務に適したAI活用の仕組みを設計",
    result: "判断の迅速化と生産性の向上",
    state: "CORE_AI",
  },
  {
    id: "02",
    title: "BUSINESS AUTOMATION",
    concept: "EFFICIENCY",
    description: "繰り返し作業を自動化し、時間とコストを削減。",
    problem: "定型業務が担当者の時間を圧迫している",
    solution: "業務フローを整理し、自動処理へ接続",
    result: "工数と運用コストの削減",
    state: "CORE_AUTOMATION",
  },
  {
    id: "03",
    title: "SYSTEM DEVELOPMENT",
    concept: "STRUCTURE",
    description: "企業の業務に合わせたWebシステムを設計・開発。",
    problem: "既存ツールでは業務に合わず、情報が分散している",
    solution: "業務に合わせた柔軟なシステムを設計・開発",
    result: "つながる業務基盤と継続的な改善",
    state: "CORE_SYSTEM",
  },
] as const;

export const BUSINESS_PROBLEMS = [
  "手作業が多い",
  "業務が非効率",
  "データが分散している",
  "システムが古い",
  "AIを導入したいが方法が分からない",
] as const;

export const TRANSFORMATION_COLUMNS = {
  before: ["Excel", "Manual Work", "Multiple Tools", "Human Errors", "Lost Time"],
  core: ["AI", "Automation", "Systems", "Integration", "Data"],
  after: [
    "Efficiency",
    "Automation",
    "Better Decisions",
    "Connected Operations",
    "Growth",
  ],
} as const;

export type Client = {
  name: string;
  logo?: string;
  industry?: string;
  service?: string;
  description?: string;
};

/**
 * Add verified client data here when it becomes available.
 * The public UI intentionally does not render fabricated client names.
 */
export const CLIENTS: readonly Client[] = [];

export const TECH_FLOW = [
  "IDEA",
  "DESIGN",
  "AI",
  "AUTOMATION",
  "SYSTEM",
  "GROWTH",
] as const;

export const COLORS = {
  background: "#080B12",
  secondary: "#111827",
  primary: "#3B82F6",
  cyan: "#22D3EE",
  text: "#F8FAFC",
  muted: "#94A3B8",
} as const;
