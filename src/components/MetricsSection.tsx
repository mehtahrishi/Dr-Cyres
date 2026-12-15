"use client";

import React from "react";
import { motion } from "motion/react";
import { siteData } from "@/data/siteData";

export function MetricsSection() {
  return (
    <section className="w-full bg-white py-[20px] sm:py-[36px] px-[12px] sm:px-[24px] lg:px-[60px]">
      <div className="mx-auto max-w-[1200px] grid grid-cols-3 divide-x divide-black/10">
        {siteData.metrics.map((metric, idx) => (
          <motion.div
            key={metric.value}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col md:flex-row items-center justify-start md:justify-center text-center md:text-left gap-[4px] md:gap-[18px] py-[4px] md:py-[6px] px-[8px] sm:px-[14px] md:px-[20px]"
          >
            <span className="font-serif text-[26px] sm:text-[38px] lg:text-[50px] font-normal leading-[1.1] text-black tracking-[-0.02em]">
              {metric.value}
            </span>
            <p className="font-sans text-[11px] sm:text-[13px] md:text-[14px] font-normal leading-[1.35] text-[#03045E] whitespace-normal md:whitespace-pre-line">
              {metric.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
