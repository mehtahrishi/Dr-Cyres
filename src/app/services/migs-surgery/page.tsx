import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { MetricsSection } from "@/components/MetricsSection";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { WhyClinicHubSection } from "@/components/WhyClinicHubSection";
import { DoctorsSection } from "@/components/DoctorsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { VideosSection } from "@/components/VideosSection";
import { FaqSection } from "@/components/FaqSection";
import { MigsVideoBannerSection } from "@/components/MigsVideoBannerSection";
import { Footer } from "@/components/Footer";
import { MigsHeroSection } from "@/components/MigsHeroSection";

export const metadata: Metadata = {
  title:
    "Minimally Invasive Glaucoma Surgery (MIGS) in Mumbai | Dr. Cyres K. Mehta",
  description:
    "Minimally Invasive Glaucoma Surgery (MIGS) in Mumbai using Hydrus® Microstent and iStent inject® W implants by Dr. Cyres K. Mehta.",
};

export default function MigsSurgeryPage() {
  return (
    <main className="min-h-screen w-full bg-white text-black">
      <Navbar />
      <MigsHeroSection />
      <MetricsSection />
      <AboutSection />
      <ExpertiseSection />
      <HowItWorksSection />
      <WhyClinicHubSection />
      <DoctorsSection />
      <TestimonialsSection />
      <VideosSection />
      <FaqSection />
      <MigsVideoBannerSection />
      <Footer />
    </main>
  );
}
