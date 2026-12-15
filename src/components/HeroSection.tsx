"use client";

import React from "react";
import { motion } from "motion/react";
import { siteData } from "@/data/siteData";

export function HeroSection() {
  return (
    <section className="w-full bg-white">
      <div className="relative w-full min-h-[450px] sm:min-h-[580px] lg:h-[660px] overflow-hidden bg-[#03045E] flex flex-col justify-end">
        {/* Full-bleed background photograph */}
        <motion.img
          initial={{ scale: 1.04, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          src={siteData.hero.backgroundImage}
          alt={siteData.hero.backgroundAlt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle bottom & edge gradient overlays for text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20"
        />

        {/* Bottom-pinned content */}
        <div className="relative z-10 w-full pt-[92px] sm:pt-[110px] lg:pt-[120px] px-[18px] sm:px-[40px] lg:px-[60px] pb-[28px] sm:pb-[48px] lg:pb-[60px]">
          <div className="mx-auto w-full max-w-[1200px] flex flex-col items-start gap-[12px] sm:gap-[20px]">
            {/* 5-Star Review Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-[6px] sm:gap-[12px]"
            >
              <div className="flex items-center gap-[3px]" aria-label="5 out of 5 stars">
                {Array.from({ length: siteData.hero.starCount }).map((_, idx) => (
                  <svg
                    key={idx}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#FFD942"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
                  </svg>
                ))}
              </div>
              <span className="hidden sm:inline-block h-[16px] w-[1px] bg-white/35" aria-hidden="true" />
              <span className="font-sans text-[12px] sm:text-[15px] font-medium leading-[1.35] text-white/90">
                {siteData.hero.ratingText}
              </span>
            </motion.div>

            {/* H1 Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[640px] font-serif text-[28px] sm:text-[44px] lg:text-[52px] font-normal leading-[1.16] text-white tracking-[-0.01em] [text-wrap:balance]"
            >
              {siteData.hero.heading}
            </motion.h1>
          </div>
        </div>
      </div>
    </section>
  );
}
