"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { siteData } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="relative w-full bg-[#03045E] text-white pt-[44px] pb-[88px] md:pb-[40px] lg:pt-[64px] lg:pb-[56px] px-[18px] sm:px-[24px] lg:px-[60px] overflow-hidden">
      {/* Subtle organic decorative dark teal blobs on upper-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[120px] -left-[120px] w-[480px] h-[480px] rounded-full bg-[#000137]/70 blur-[60px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[140px] -left-[80px] w-[320px] h-[320px] rounded-full bg-[#0077B6]/15 blur-[50px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] flex flex-col gap-[32px] lg:gap-[44px]">
        {/* Top Row: Logo (Left) + Editorial Quote (Right) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-between gap-[20px] sm:gap-[32px]"
        >
          <Link
            href="/"
            aria-label={siteData.brand.name}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "14px",
              padding: "10px 18px",
            }}
            className="shrink-0 inline-flex items-center justify-center shadow-[0_12px_28px_rgba(0,0,0,0.3)] transition-transform duration-200 hover:scale-[1.02]"
          >
            <img
              src={siteData.brand.logoSquare}
              alt={`${siteData.brand.name} logo`}
              className="h-[46px] sm:h-[56px] w-auto block"
            />
          </Link>

          <h2 className="font-serif italic text-[22px] sm:text-[28px] lg:text-[34px] font-normal leading-[1.25] tracking-[-0.015em] text-white/95 text-center sm:text-right [text-wrap:balance]">
            &ldquo;{siteData.footer.ctaHeading}&rdquo;
          </h2>
        </motion.div>

        {/* Horizontal Divider */}
        <div className="w-full h-[1px] bg-white/10" />

        {/* Middle Links & Trust Badges Row */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-[32px] lg:gap-[48px]">
          {/* Left: 3 Link Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-[24px] gap-y-[28px] sm:gap-[64px]">
            {siteData.footer.columns.map((col) => (
              <div key={col.heading} className="flex flex-col gap-[16px]">
                <h3 className="font-sans text-[16px] font-medium text-white/60">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-[12px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-sans text-[14px] font-normal leading-[19.6px] text-white hover:text-white/70 transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Trust Badges */}
          <div className="flex flex-col items-start lg:items-end gap-[18px]">
            <p className="font-sans text-[14px] font-normal text-white/70">
              {siteData.footer.trustLabel}
            </p>
            <div className="flex items-center gap-[18px] flex-wrap">
              {siteData.footer.trustBadges.map((badge) => (
                <img
                  key={badge.name}
                  src={badge.image}
                  alt={badge.name}
                  width={badge.width}
                  height={badge.height}
                  className="h-[48px] w-auto object-contain"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright (Left) + Developed By VirtuMedia (Right) */}
        <div className="pt-[20px] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-[12px] text-center sm:text-left">
          <p className="font-sans text-[13px] sm:text-[13.5px] font-normal text-white/60">
            {siteData.footer.copyrightPrefix}
            <a
              href={siteData.footer.creatorHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-white underline underline-offset-4 transition-colors"
            >
              {siteData.footer.creatorLabel}
            </a>
          </p>

          <a
            href="https://virtumedia.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[8px] font-sans text-[13.5px] font-normal text-white/70 hover:text-white transition-colors shrink-0"
          >
            <span>Developed By</span>
            <img
              src="/images/virtumedia-logo.png"
              alt="VirtuMedia logo"
              className="h-[18px] w-auto object-contain"
            />
            <span className="font-medium text-white">VirtuMedia</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
