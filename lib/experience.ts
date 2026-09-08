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
};

export const CORE_STATE_CONFIG: Record<CoreState, CoreVisualConfig> = {
  CORE_IDLE: {
    rotationSpeed: 0.08,
    particleSpeed: 0.08,
    lineOpacity: 0.2,
    glowIntensity: 0.24,
    scale: 1,
    expand: 1,
    shardOrbit: 1,
    emissive: 1,
    ringSpeed: 1,
    calm: 0.2,
  },
  CORE_AI: {
    rotationSpeed: 0.12,
    particleSpeed: 0.14,
    lineOpacity: 0.34,
    glowIntensity: 0.34,
    scale: 1.04,
    expand: 1.08,
    shardOrbit: 1.1,
    emissive: 1.35,
    ringSpeed: 1.15,
    calm: 0,
  },
  CORE_AUTOMATION: {
    rotationSpeed: 0.16,
    particleSpeed: 0.2,
    lineOpacity: 0.28,
    glowIntensity: 0.3,
    scale: 1.02,
    expand: 1.04,
    shardOrbit: 0.92,
    emissive: 1.15,
    ringSpeed: 1.45,
    calm: 0,
  },
  CORE_SYSTEM: {
    rotationSpeed: 0.09,
    particleSpeed: 0.1,
    lineOpacity: 0.42,
    glowIntensity: 0.32,
    scale: 1.06,
    expand: 1.12,
    shardOrbit: 1.18,
    emissive: 1.25,
    ringSpeed: 0.85,
    calm: 0.05,
  },
  CORE_GROWTH: {
    rotationSpeed: 0.07,
    particleSpeed: 0.09,
    lineOpacity: 0.38,
    glowIntensity: 0.4,
    scale: 1.12,
    expand: 1.28,
    shardOrbit: 1.35,
    emissive: 1.45,
    ringSpeed: 0.7,
    calm: 0.1,
  },
};

export function coreStateFromService(index: number): CoreState {
  if (index <= 0) return "CORE_AI";
  if (index === 1) return "CORE_AUTOMATION";
  return "CORE_SYSTEM";
}

export function coreStateFromSection(
  section: ExperienceSection,
  serviceIndex: number,
): CoreState {
  switch (section) {
    case "home":
    case "about":
      return "CORE_IDLE";
    case "services":
      return coreStateFromService(serviceIndex);
    case "problems":
      return "CORE_AI";
    case "technology":
      return "CORE_SYSTEM";
    case "transformation":
      return "CORE_SYSTEM";
    case "clients":
      return "CORE_GROWTH";
    case "vision":
      return "CORE_GROWTH";
    case "contact":
      return "CORE_IDLE";
    default:
      return "CORE_IDLE";
  }
}
