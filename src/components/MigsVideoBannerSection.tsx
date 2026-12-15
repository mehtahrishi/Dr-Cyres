"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { siteData } from "@/data/siteData";

export function MigsVideoBannerSection() {
  return (
    <section className="w-full bg-white pt-[12px] pb-[40px] sm:pt-[20px] sm:pb-[56px] lg:pt-[24px] lg:pb-[80px] px-[18px] sm:px-[24px] lg:px-[60px]">
      <div className="mx-auto max-w-[1200px] rounded-[18px] sm:rounded-[25px] bg-gradient-to-br from-[#EFFCFF] to-[#DFF9FF] p-[20px] sm:p-[40px] lg:p-[52px] grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-[22px] lg:gap-[48px] items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-[12px] sm:gap-[16px]"
        >
          <span className="font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
            SEE MIGS IN ACTION
          </span>
          <h2 className="font-serif text-[24px] sm:text-[38px] font-normal leading-[1.2] tracking-[-0.02em] text-[#03045E] [text-wrap:balance]">
            {siteData.hero.videoPreview.videoTitle}
          </h2>
          <p className="font-sans text-[15px] sm:text-[17px] font-normal leading-[1.55] text-[#03045E]/80 max-w-[460px]">
            {siteData.hero.videoPreview.caption}
          </p>
          <Link
            href={siteData.hero.cta.href}
            className="mt-[6px] inline-flex items-center justify-center bg-[#03045E] text-white font-sans text-[15px] sm:text-[16px] font-medium px-[22px] py-[12px] rounded-[12px] transition-all duration-200 hover:bg-[#0077B6] active:scale-[0.98]"
          >
            {siteData.hero.cta.label}
          </Link>
        </motion.div>

        {/* Right Autoplaying MIGS Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full aspect-video rounded-[16px] overflow-hidden bg-black shadow-[0_14px_34px_rgba(3,4,94,0.18)] border border-[#03045E]/10"
        >
          <video
            src={siteData.hero.videoPreview.videoSrc}
            poster={siteData.hero.videoPreview.thumbnail}
            autoPlay
            muted
            loop
            playsInline
            controls
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
