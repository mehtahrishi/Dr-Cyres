"use client";

import React from "react";
import { motion } from "motion/react";
import { siteData } from "@/data/siteData";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-white py-[48px] lg:py-[72px] px-[20px] sm:px-[24px] lg:px-[60px]"
    >
      <div className="mx-auto max-w-[1200px] flex flex-col gap-[32px] lg:gap-[44px]">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-[10px]">
          <span className="font-sans text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
            {siteData.howItWorks.eyebrow}
          </span>
          <h2 className="font-serif text-[28px] sm:text-[40px] font-normal leading-[1.2] tracking-[-0.02em] text-black">
            {siteData.howItWorks.heading}
          </h2>
        </div>

        {/* 3 Steps Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] lg:gap-[28px]">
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
              className="group flex flex-col items-start gap-[16px] bg-[#F7FAFC] border border-black/[0.06] rounded-[18px] p-[24px] lg:p-[28px]"
            >
              {/* Eye Line-Art Illustration */}
              <div className="w-[100px] h-[100px] lg:w-[116px] lg:h-[116px] flex items-center justify-center">
                <img
                  src={step.illustration}
                  alt={step.alt}
                  width={116}
                  height={116}
                  className="w-full h-full object-contain [filter:hue-rotate(28deg)_saturate(1.25)] transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </div>

              {/* Step Copy */}
              <div className="flex flex-col gap-[8px] text-left">
                <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.05em] text-[#0077B6]">
                  {step.step}
                </span>
                <h3 className="font-serif text-[24px] lg:text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-black">
                  {step.title}
                </h3>
                <p className="font-sans text-[15px] lg:text-[16px] font-normal leading-[1.55] text-black/80">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
