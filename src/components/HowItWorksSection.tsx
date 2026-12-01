"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { siteData } from "@/data/siteData";

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.3", "end 0.85"],
  });

  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="w-full bg-white py-[64px] lg:py-[120px] px-[20px] sm:px-[24px] lg:px-[60px]"
    >
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-[36px] lg:gap-[80px] items-start">
        {/* Left Sticky Column: Heading + Vertical Scroll Progress Rail */}
        <div className="lg:sticky lg:top-[130px] flex flex-col items-start gap-[24px]">
          <div className="flex flex-col items-start gap-[10px]">
            <span className="font-sans text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
              {siteData.howItWorks.eyebrow}
            </span>
            <h2 className="font-serif text-[28px] sm:text-[42px] font-normal leading-[1.2] tracking-[-0.02em] text-black max-w-[440px]">
              {siteData.howItWorks.heading}
            </h2>
          </div>

          {/* Vertical Scroll Progress Indicator */}
          <div className="hidden lg:flex items-stretch gap-[18px] mt-[8px]">
            <div className="w-[2px] bg-black/10 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleY: progressScaleY }}
                className="w-full h-full bg-[#0077B6] origin-top"
              />
            </div>
            <div className="flex flex-col gap-[16px] py-[4px]">
              {siteData.howItWorks.steps.map((step) => (
                <div key={step.step} className="flex items-center gap-[10px]">
                  <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
                    {step.step}
                  </span>
                  <span className="font-sans text-[15px] font-medium text-black/75">
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Vertical Stack: Scroll Down to Reveal Step 1 → Step 2 → Step 3 */}
        <div className="flex flex-col gap-[40px] lg:gap-[140px]">
          {siteData.howItWorks.steps.map((step) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-[20px] lg:gap-[36px] min-h-0 lg:min-h-[340px] border-b border-black/10 pb-[36px] lg:pb-[56px] last:border-b-0 last:pb-0"
            >
              {/* Floating Line-Art Mnemonic Illustration */}
              <div className="w-[120px] h-[120px] sm:w-[175px] sm:h-[175px] shrink-0 flex items-center justify-center">
                <img
                  src={step.illustration}
                  alt={step.alt}
                  width={170}
                  height={170}
                  className="w-full h-full object-contain [filter:hue-rotate(28deg)_saturate(1.25)] transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Step Copy */}
              <div className="flex flex-col gap-[10px] text-left">
                <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
                  {step.step}
                </span>
                <h3 className="font-serif text-[28px] sm:text-[32px] font-normal leading-[1.2] tracking-[-0.02em] text-black">
                  {step.title}
                </h3>
                <p className="font-sans text-[17px] sm:text-[18px] font-normal leading-[1.55] text-black/80 max-w-[440px]">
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
