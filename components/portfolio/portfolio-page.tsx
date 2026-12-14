"use client";

import { MotionConfig } from "framer-motion";
import { HeroSection } from "@/components/portfolio/hero";
import { SiteHeader } from "@/components/portfolio/site-header";
import { SelectedWork } from "@/components/portfolio/selected-work";
import {
  AboutProfile,
  CareerSection,
  ToolkitSection,
  RecognitionSection,
  ConnectSection,
} from "@/components/portfolio/profile-sections";

export function PortfolioPage() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteHeader />
      <main id="content">
        <HeroSection />
        <SelectedWork />
        <AboutProfile />
        <CareerSection />
        <ToolkitSection />
        <RecognitionSection />
        <ConnectSection />
      </main>
    </MotionConfig>
  );
}
