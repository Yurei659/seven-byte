"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  coreStateFromSection,
  type CoreState,
  type ExperienceSection,
} from "@/lib/experience";

type ExperienceContextValue = {
  section: ExperienceSection;
  coreState: CoreState;
  serviceIndex: number;
  techStage: number;
  setServiceIndex: (index: number) => void;
  setTechStage: (stage: number) => void;
  setSection: (section: ExperienceSection) => void;
};

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

const SECTION_IDS: ExperienceSection[] = [
  "home",
  "about",
  "services",
  "problems",
  "transformation",
  "clients",
  "technology",
  "vision",
  "contact",
];

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [section, setSectionState] = useState<ExperienceSection>("home");
  const [serviceIndex, setServiceIndex] = useState(0);
  const [techStage, setTechStage] = useState(0);

  const setSection = useCallback((next: ExperienceSection) => {
    setSectionState(next);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible?.target?.id) return;
        const id = visible.target.id as ExperienceSection;
        if (SECTION_IDS.includes(id)) {
          setSectionState(id);
        }
      },
      {
        rootMargin: "-28% 0px -42% 0px",
        threshold: [0.12, 0.28, 0.45, 0.65],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const coreState = useMemo(
    () => coreStateFromSection(section, serviceIndex, techStage),
    [section, serviceIndex, techStage],
  );

  const value = useMemo(
    () => ({
      section,
      coreState,
      serviceIndex,
      techStage,
      setServiceIndex,
      setTechStage,
      setSection,
    }),
    [section, coreState, serviceIndex, techStage, setSection],
  );

  return (
    <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used within ExperienceProvider");
  }
  return ctx;
}

export function useExperienceOptional() {
  return useContext(ExperienceContext);
}
