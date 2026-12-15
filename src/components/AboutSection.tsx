"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { siteData } from "@/data/siteData";

function RevealWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function AboutSection() {
  const statementRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start 0.85", "end 0.4"],
  });

  const words = siteData.about.editorialStatement.split(" ");
  const orbitImages = siteData.about.orbitImages;

  return (
    <section id="about" className="w-full bg-[#03045E]">
      <div className="w-full bg-[#03045E] overflow-hidden">
        {/* Top Half: Word-by-Word Scroll Reveal Editorial Statement */}
        <div
          ref={statementRef}
          className="px-[18px] sm:px-[48px] lg:px-[60px] pt-[38px] pb-[10px] lg:pt-[96px] lg:pb-[32px] flex items-center justify-center"
        >
          <p className="mx-auto max-w-[920px] text-center font-serif text-[20px] sm:text-[32px] lg:text-[40px] font-normal leading-[1.35] text-white [text-wrap:balance]">
            {words.map((word, idx) => {
              const start = idx / words.length;
              const end = Math.min(1, start + 1 / words.length + 0.08);
              return (
                <RevealWord
                  key={`${word}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>
        </div>

        {/* Bottom Half: Circular Orbit of 6 Photos Around Centered H2 */}
        <div className="relative px-[18px] pt-[20px] pb-[40px] sm:py-[64px] lg:py-[72px] min-h-0 md:min-h-[700px] lg:min-h-[790px] flex items-center justify-center overflow-hidden">
          {/* Desktop / Tablet Circular Orbit Ring */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] lg:w-[680px] lg:h-[680px] pointer-events-none"
          >
            <div className="relative w-full h-full animate-clinichub-orbit">
              {orbitImages.map((img, index) => {
                const angleDeg = (index * 360) / orbitImages.length - 90;
                const angleRad = (angleDeg * Math.PI) / 180;
                const radiusPct = 46; // 46% of ring width/height
                const leftPct = 50 + radiusPct * Math.cos(angleRad);
                const topPct = 50 + radiusPct * Math.sin(angleRad);

                return (
                  <div
                    key={img.src}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-[124px] h-[124px] lg:w-[150px] lg:h-[150px]"
                  >
                    <div className="w-full h-full animate-clinichub-counter-orbit">
                      <img
                        src={img.src}
                        alt={img.alt}
                        style={{ objectPosition: img.objectPosition || "center" }}
                        className="w-full h-full object-cover rounded-[15px] shadow-[0_14px_30px_rgba(0,0,0,0.35)]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Heading */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] text-center"
          >
            <h2 className="font-serif text-[24px] sm:text-[36px] lg:text-[42px] font-normal leading-[1.22] tracking-[-0.02em] text-white [text-wrap:balance]">
              {siteData.about.heading}
            </h2>

            {/* Mobile Photo Grid Fallback */}
            <div className="mt-[24px] grid grid-cols-3 gap-[8px] md:hidden">
              {orbitImages.map((img) => (
                <img
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  style={{ objectPosition: img.objectPosition || "center" }}
                  className="w-full aspect-square object-cover rounded-[12px]"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
