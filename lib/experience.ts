export type CoreState =
  | "CORE_IDLE"
  | "CORE_AI"
  | "CORE_AUTOMATION"
  | "CORE_SYSTEM"
  | "CORE_GROWTH";

export type ExperienceSection =
  | "home"
  | "about"
  | "services"
  | "problems"
  | "technology"
  | "transformation"
  | "clients"
  | "vision"
  | "contact";

export type SpatialMode = "idle" | "organic" | "orbit" | "grid" | "expand" | "calm";

export const EXPERIENCE_STEPS = [
  { id: "about", label: "ABOUT", number: "01" },
  { id: "services", label: "SERVICES", number: "02" },
  { id: "problems", label: "CHALLENGES", number: "03" },
  { id: "transformation", label: "TRANSFORM", number: "04" },
  { id: "clients", label: "CLIENTS", number: "05" },
  { id: "technology", label: "TECHNOLOGY", number: "06" },
  { id: "vision", label: "VISION", number: "07" },
  { id: "contact", label: "CONTACT", number: "08" },
] as const;

export type CoreVisualConfig = {
  rotationSpeed: number;
  particleSpeed: number;
  lineOpacity: number;
  glowIntensity: number;
  scale: number;
  expand: number;
  shardOrbit: number;
  emissive: number;
  ringSpeed: number;
  calm: number;
  /** 0 = sphere, 1 = full spatial behavior */
  spatial: number;
  /** How strongly nodes leave the sphere for the spatial mode */
  drift: number;
  /** Connection pulse / data packet intensity */
  signal: number;
  mode: SpatialMode;
};

export const CORE_STATE_CONFIG: Record<CoreState, CoreVisualConfig> = {
  CORE_IDLE: {
    rotationSpeed: 0.07,
    particleSpeed: 0.07,
    lineOpacity: 0.18,
    glowIntensity: 0.22,
    scale: 1,
    expand: 1,
    shardOrbit: 1,
    emissive: 1,
    ringSpeed: 0.9,
    calm: 0.25,
    spatial: 0.15,
    drift: 0.12,
    signal: 0.25,
    mode: "idle",
  },
  CORE_AI: {
    rotationSpeed: 0.1,
    particleSpeed: 0.16,
    lineOpacity: 0.32,
    glowIntensity: 0.34,
    scale: 1.05,
    expand: 1.1,
    shardOrbit: 1.12,
    emissive: 1.4,
    ringSpeed: 1.1,
    calm: 0,
    spatial: 1,
    drift: 0.55,
    signal: 0.85,
    mode: "organic",
  },
  CORE_AUTOMATION: {
    rotationSpeed: 0.14,
    particleSpeed: 0.22,
    lineOpacity: 0.28,
    glowIntensity: 0.3,
    scale: 1.03,
    expand: 1.06,
    shardOrbit: 0.95,
    emissive: 1.2,
    ringSpeed: 1.55,
    calm: 0,
    spatial: 1,
    drift: 0.7,
    signal: 0.95,
    mode: "orbit",
  },
  CORE_SYSTEM: {
    rotationSpeed: 0.06,
    particleSpeed: 0.09,
    lineOpacity: 0.44,
    glowIntensity: 0.3,
    scale: 1.08,
    expand: 1.14,
    shardOrbit: 1.05,
    emissive: 1.25,
    ringSpeed: 0.7,
    calm: 0.08,
    spatial: 1,
    drift: 0.85,
    signal: 0.55,
    mode: "grid",
  },
  CORE_GROWTH: {
    rotationSpeed: 0.05,
    particleSpeed: 0.1,
    lineOpacity: 0.36,
    glowIntensity: 0.38,
    scale: 1.16,
    expand: 1.32,
    shardOrbit: 1.4,
    emissive: 1.5,
    ringSpeed: 0.55,
    calm: 0.12,
    spatial: 1,
    drift: 1,
    signal: 0.7,
    mode: "expand",
  },
};

/** Contact uses IDLE visuals with elevated calm applied in the Core. */
export const CONTACT_CALM = 0.85;

export function coreStateFromService(index: number): CoreState {
  if (index <= 0) return "CORE_AI";
  if (index === 1) return "CORE_AUTOMATION";
  return "CORE_SYSTEM";
}

export function coreStateFromSection(
  section: ExperienceSection,
  serviceIndex: number,
  techStage = 0,
): CoreState {
  switch (section) {
    case "home":
      return "CORE_IDLE";
    case "about":
      return "CORE_IDLE";
    case "services":
      return coreStateFromService(serviceIndex);
    case "problems":
      return "CORE_AI";
    case "transformation":
      return "CORE_SYSTEM";
    case "clients":
      return "CORE_GROWTH";
    case "technology": {
      if (techStage <= 1) return "CORE_IDLE";
      if (techStage === 2) return "CORE_AI";
      if (techStage === 3) return "CORE_AUTOMATION";
      if (techStage === 4) return "CORE_SYSTEM";
      return "CORE_GROWTH";
    }
    case "vision":
      return "CORE_GROWTH";
    case "contact":
      return "CORE_IDLE";
    default:
      return "CORE_IDLE";
  }
}

export const TECH_NODE_COPY: Record<
  string,
  { concept: string; description: string }
> = {
  IDEA: {
    concept: "ORIGIN",
    description: "業務課題と目標を整理し、変革の起点を定義する。",
  },
  DESIGN: {
    concept: "BLUEPRINT",
    description: "プロセスとデータ構造を設計し、実装可能な形へ落とし込む。",
  },
  AI: {
    concept: "INTELLIGENCE",
    description: "判断と分析を支援するAIレイヤーを業務に接続する。",
  },
  AUTOMATION: {
    concept: "EFFICIENCY",
    description: "繰り返し処理を自動化し、運用コストを削減する。",
  },
  SYSTEM: {
    concept: "STRUCTURE",
    description: "業務に合わせたWebシステムとして基盤を構築する。",
  },
  GROWTH: {
    concept: "SCALE",
    description: "改善と拡張を続け、ビジネス成長につなげる。",
  },
};
