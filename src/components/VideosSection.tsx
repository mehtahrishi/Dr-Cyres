"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Play, ExternalLink } from "lucide-react";
import { siteData } from "@/data/siteData";
import { InvertedNotch } from "./InvertedNotch";

export function VideosSection() {
  const categories = siteData.videos.categories;
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);

  const filteredVideos = activeCategory.startsWith("All")
    ? siteData.videos.items
    : siteData.videos.items.filter((v) => v.category === activeCategory);

  return (
    <section
      id="videos"
      className="w-full bg-white py-[28px] sm:py-[36px] lg:py-[40px] px-[18px] sm:px-[24px] lg:px-[60px]"
    >
      <div className="mx-auto max-w-[1200px] flex flex-col items-center gap-[24px] lg:gap-[40px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center gap-[8px] sm:gap-[10px] max-w-[640px]"
        >
          <span className="font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
            {siteData.videos.eyebrow}
          </span>
          <h2 className="font-serif text-[25px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.2] tracking-[-0.02em] text-black [text-wrap:balance]">
            {siteData.videos.heading}
          </h2>
          <p className="font-sans text-[14.5px] sm:text-[17px] font-normal leading-[1.5] text-black/70">
            {siteData.videos.subtitle}
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-[8px] sm:gap-[10px]">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-[14px] py-[8px] sm:px-[18px] sm:py-[10px] rounded-[10px] font-sans text-[13px] sm:text-[14px] font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#03045E] text-white shadow-sm"
                    : "bg-[#DFF9FF] text-[#03045E] hover:bg-[#C6F1FC]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Video Grid — Centered Flex Wrap (Inverse Pyramid for Orphan Last Row) */}
        <div className="w-full flex flex-wrap justify-center gap-[20px]">
          {filteredVideos.map((video, idx) => (
            <motion.a
              key={video.videoId}
              href={`https://www.youtube.com/watch?v=${video.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.04, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)] flex flex-col text-left gap-[14px] cursor-pointer"
            >
              {/* Thumbnail Card with Signature Inverted Notch (notch outside overflow-hidden to prevent hover corner bleed) */}
              <div className="relative w-full aspect-video">
                <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-[#03045E]">
                  <img
                    src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center transition-colors duration-300 group-hover:bg-black/15">
                    <div className="w-[52px] h-[52px] rounded-full bg-black/60 backdrop-blur-[4px] border border-white/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Play size={20} className="text-white fill-white ml-[2px]" />
                    </div>
                  </div>
                </div>
                <InvertedNotch cornerSize={18} className="px-[14px] py-[8px]">
                  <span className="font-sans text-[12px] font-medium text-[#0077B6] whitespace-nowrap">
                    {video.category}
                  </span>
                </InvertedNotch>
              </div>

              {/* Video Title */}
              <h3 className="font-sans text-[16px] sm:text-[17px] font-medium leading-[1.35] text-black group-hover:text-[#0077B6] transition-colors line-clamp-2 px-[4px]">
                {video.title}
              </h3>
            </motion.a>
          ))}
        </div>

        {/* Channel CTA Link */}
        <a
          href={siteData.videos.channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-[8px] px-[22px] py-[12px] rounded-[12px] bg-[#03045E] text-white font-sans text-[15px] font-medium transition-all duration-200 hover:bg-[#0077B6] active:scale-[0.98]"
        >
          <span>{siteData.videos.channelCtaLabel}</span>
          <ExternalLink size={15} />
        </a>
      </div>
    </section>
  );
}
