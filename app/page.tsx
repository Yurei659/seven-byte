"use client";

import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { ExperienceProgress } from "@/components/experience/ExperienceProgress";
import { ExperienceProvider } from "@/components/experience/ExperienceProvider";
import { PersistentCore } from "@/components/experience/PersistentCore";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Services } from "@/components/Services";
import { Technology } from "@/components/Technology";
import { Transformation } from "@/components/Transformation";
import { Vision } from "@/components/Vision";

export default function HomePage() {
  return (
    <ExperienceProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        メインコンテンツへスキップ
      </a>
      <ScrollProgress />
      <ExperienceProgress />
      <PersistentCore />
      <CustomCursor />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Technology />
        <Transformation />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </ExperienceProvider>
  );
}
