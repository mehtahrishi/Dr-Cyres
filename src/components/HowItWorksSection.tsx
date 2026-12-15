"use client";

import React from "react";
import { motion } from "motion/react";
import { siteData } from "@/data/siteData";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-white pt-[16px] pb-[36px] sm:pt-[20px] sm:pb-[44px] lg:pt-[24px] lg:pb-[56px] px-[18px] sm:px-[24px] lg:px-[60px]"
    >
      <div className="mx-auto max-w-[1200px] flex flex-col gap-[24px] lg:gap-[44px]">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-[8px] sm:gap-[10px]">
          <span className="font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
            {siteData.howItWorks.eyebrow}
          </span>
          <h2 className="font-serif text-[25px] sm:text-[38px] lg:text-[40px] font-normal leading-[1.2] tracking-[-0.02em] text-black [text-wrap:balance]">
            {siteData.howItWorks.heading}
          </h2>
        </div>

        {/* 3 Steps Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px] sm:gap-[20px] lg:gap-[28px]">
          {siteData.howItWorks.steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col gap-[14px] sm:gap-[16px] bg-[#F7FAFC] border border-black/[0.06] rounded-[16px] sm:rounded-[18px] p-[18px] sm:p-[24px] lg:p-[28px]"
            >
              {/* Compact Header Row on All Sizes: Eye Icon + Step/Title */}
              <div className="flex flex-row items-center gap-[14px] sm:gap-[16px]">
                {/* Eye Line-Art Illustration */}
                <div className="w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] shrink-0 flex items-center justify-center">
                  <img
                    src={step.illustration}
                    alt={step.alt}
                    width={68}
                    height={68}
                    className="w-full h-full object-contain [filter:hue-rotate(28deg)_saturate(1.25)] transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Step Badge + Title */}
                <div className="flex flex-col gap-[2px] text-left">
                  <span className="font-sans text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.05em] text-[#0077B6]">
                    {step.step}
                  </span>
                  <h3 className="font-serif text-[22px] sm:text-[24px] lg:text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-black">
                    {step.title}
                  </h3>
                </div>
              </div>

              {/* Full-Width Description */}
              <p className="font-sans text-[14.5px] sm:text-[15px] lg:text-[16px] font-normal leading-[1.55] text-black/80 text-left">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
