"use client";

import React from "react";
import { motion } from "motion/react";

export function MigsHeroSection() {
  return (
    <section className="w-full bg-white">
      <div className="relative w-full min-h-[540px] sm:min-h-[600px] lg:h-[660px] overflow-hidden bg-[#03045E] flex flex-col justify-end">
        <motion.img
          initial={{ scale: 1.04, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          src="/images/migs/hero-migs-banner.jpg"
          alt="Modern ophthalmic microsurgery suite for Minimally Invasive Glaucoma Surgery (MIGS)"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/15"
        />

        <div className="relative z-10 w-full pt-[96px] sm:pt-[110px] lg:pt-[120px] px-[20px] sm:px-[40px] lg:px-[60px] pb-[36px] sm:pb-[48px] lg:pb-[60px]">
          <div className="mx-auto w-full max-w-[1200px] flex flex-col items-start gap-[18px] sm:gap-[22px]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-[8px] sm:gap-[12px]"
            >
              <div
                className="flex items-center gap-[3px]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <svg
                    key={idx}
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="#FFD942"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
                  </svg>
                ))}
              </div>
              <span
                className="hidden sm:inline-block h-[16px] w-[1px] bg-white/35"
                aria-hidden="true"
              />
              <span className="font-sans text-[13px] sm:text-[16px] font-medium leading-[1.3] text-white">
                Hydrus® Microstent · iStent inject® W · Mumbai
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[680px] font-serif text-[32px] sm:text-[44px] lg:text-[52px] font-normal leading-[1.18] text-white tracking-[-0.01em]"
            >
              Minimally Invasive Glaucoma Surgery (MIGS)
            </motion.h1>
          </div>
        </div>
      </div>
    </section>
  );
}
