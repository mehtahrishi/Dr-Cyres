"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  MotionValue,
} from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InvertedNotch } from "@/components/InvertedNotch";
import { siteData } from "@/data/siteData";

export interface ServiceMetric {
  value: string;
  label: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
  illustration?: string;
  alt?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  ratingText: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  metrics: ServiceMetric[];
  editorialStatement: string;
  overviewEyebrow: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  overviewImage: string;
  overviewImageAlt: string;
  overviewCaption: string;
  stepsEyebrow: string;
  stepsHeading: string;
  steps: ServiceStep[];
  whyEyebrow: string;
  whyHeading: string;
  benefitsHeading: string;
  benefits: string[];
  candidatesHeading: string;
  candidates: string[];
  clinicalNoteTitle: string;
  clinicalNoteBody: string;
  faqEyebrow: string;
  faqHeading: string;
  faqs: ServiceFaq[];
}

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

const DEFAULT_STEP_ILLUSTRATIONS = [
  "/images/migs/mnemonic-bypass.png",
  "/images/migs/mnemonic-restore.png",
  "/images/migs/mnemonic-maintain.png",
];

export function ServiceProcedurePage({ data }: { data: ServicePageData }) {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({
    0: true,
  });
  const statementRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start 0.85", "end 0.4"],
  });

  const words = data.editorialStatement.split(" ");
  const relatedServices = siteData.nav.services.filter(
    (s) => s.href !== data.slug
  );

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <main className="min-h-screen w-full bg-white text-black">
      <Navbar />

      {/* 1. Full-Bleed Hero (exact Home Hero visual language) */}
      <section className="w-full bg-white">
        <div className="relative w-full min-h-[460px] sm:min-h-[580px] lg:h-[660px] overflow-hidden bg-[#03045E] flex flex-col justify-end">
          <motion.img
            initial={{ scale: 1.04, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            src={data.heroImage}
            alt={data.heroAlt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Neutral dark gradient scrim matching Home Hero */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20"
          />

          {/* Bottom-pinned content */}
          <div className="relative z-10 w-full pt-[92px] sm:pt-[110px] lg:pt-[120px] px-[18px] sm:px-[40px] lg:px-[60px] pb-[28px] sm:pb-[48px] lg:pb-[60px]">
            <div className="mx-auto w-full max-w-[1200px] flex flex-col items-start gap-[12px] sm:gap-[18px]">
              {/* 5-Star Review & Procedure Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-[6px] sm:gap-[12px]"
              >
                <div
                  className="flex items-center gap-[3px]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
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
                <span
                  className="hidden sm:inline-block h-[16px] w-[1px] bg-white/35"
                  aria-hidden="true"
                />
                <span className="font-sans text-[12px] sm:text-[15px] font-medium leading-[1.35] text-white/90">
                  {data.ratingText}
                </span>
              </motion.div>

              {/* H1 Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[720px] font-serif text-[28px] sm:text-[44px] lg:text-[52px] font-normal leading-[1.16] text-white tracking-[-0.01em] [text-wrap:balance]"
              >
                {data.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[600px] font-sans text-[14.5px] sm:text-[17px] leading-[1.5] text-white/85"
              >
                {data.subtitle}
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. White 3-Column Metrics Strip (exact MetricsSection style) */}
      <section className="w-full bg-white py-[20px] sm:py-[36px] px-[12px] sm:px-[24px] lg:px-[60px]">
        <div className="mx-auto max-w-[1200px] grid grid-cols-3 divide-x divide-black/10">
          {data.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col md:flex-row items-center justify-start md:justify-center text-center md:text-left gap-[4px] md:gap-[18px] py-[4px] md:py-[6px] px-[6px] sm:px-[14px] md:px-[20px]"
            >
              <span className="font-serif text-[22px] sm:text-[36px] lg:text-[46px] font-normal leading-[1.1] text-black tracking-[-0.02em] whitespace-nowrap">
                {metric.value}
              </span>
              <p className="font-sans text-[10.5px] sm:text-[13px] md:text-[14px] font-normal leading-[1.35] text-[#03045E] whitespace-normal md:whitespace-pre-line">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Deep Navy Scroll-Reveal Editorial Statement (exact AboutSection top style) */}
      <section className="w-full bg-[#03045E] overflow-hidden">
        <div
          ref={statementRef}
          className="px-[18px] sm:px-[48px] lg:px-[60px] py-[40px] lg:py-[88px] flex items-center justify-center"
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
      </section>

      {/* 4. Overview & Surgeon Context */}
      <section className="w-full bg-white py-[40px] sm:py-[56px] lg:py-[84px] px-[18px] sm:px-[40px] lg:px-[60px]">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-[28px] lg:gap-[56px] items-center">
          <div className="flex flex-col gap-[12px] sm:gap-[16px]">
            <span className="font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
              {data.overviewEyebrow}
            </span>
            <h2 className="font-serif text-[25px] sm:text-[38px] lg:text-[40px] font-normal leading-[1.2] tracking-[-0.02em] text-black [text-wrap:balance]">
              {data.overviewHeading}
            </h2>
            <div className="flex flex-col gap-[12px] mt-[2px]">
              {data.overviewParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="font-sans text-[15px] sm:text-[17px] leading-[1.6] text-black/80"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[12px]">
            <div className="overflow-hidden rounded-[20px] bg-[#F2F6FA] shadow-[0_14px_34px_rgba(3,4,94,0.12)] aspect-[4/3]">
              <img
                src={data.overviewImage}
                alt={data.overviewImageAlt}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <p className="font-sans text-[13.5px] leading-[1.45] text-black/65">
              {data.overviewCaption}
            </p>
          </div>
        </div>
      </section>

      {/* 5. How the Procedure Works — 3 Side-by-Side Eye Diagram Cards (exact HowItWorksSection style) */}
      <section className="w-full bg-white pb-[40px] sm:pb-[56px] lg:pb-[84px] px-[18px] sm:px-[24px] lg:px-[60px]">
        <div className="mx-auto max-w-[1200px] flex flex-col gap-[24px] lg:gap-[44px]">
          <div className="flex flex-col items-center text-center gap-[8px] sm:gap-[10px]">
            <span className="font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
              {data.stepsEyebrow}
            </span>
            <h2 className="font-serif text-[25px] sm:text-[38px] lg:text-[40px] font-normal leading-[1.2] tracking-[-0.02em] text-black [text-wrap:balance]">
              {data.stepsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px] sm:gap-[20px] lg:gap-[28px]">
            {data.steps.map((step, index) => (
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
                <div className="flex flex-row items-center gap-[14px] sm:gap-[16px]">
                  <div className="w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] shrink-0 flex items-center justify-center">
                    <img
                      src={
                        step.illustration ||
                        DEFAULT_STEP_ILLUSTRATIONS[index % 3]
                      }
                      alt={step.alt || step.title}
                      width={68}
                      height={68}
                      className="w-full h-full object-contain [filter:hue-rotate(28deg)_saturate(1.25)] transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col gap-[2px] text-left">
                    <span className="font-sans text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.05em] text-[#0077B6]">
                      {step.step}
                    </span>
                    <h3 className="font-serif text-[22px] sm:text-[24px] lg:text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-black">
                      {step.title}
                    </h3>
                  </div>
                </div>

                <p className="font-sans text-[14.5px] sm:text-[15px] lg:text-[16px] font-normal leading-[1.55] text-black/80 text-left">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose This Procedure — Frosted Bento Cards Over Blue Gradient (exact WhyClinicHubSection style) */}
      <section className="w-full bg-white">
        <div
          className="relative w-full overflow-hidden py-[40px] sm:py-[56px] lg:py-[88px] px-[16px] sm:px-[40px] lg:px-[60px]"
          style={{
            background: "linear-gradient(180deg, #0077B6 28%, #03045E 90%)",
          }}
        >
          {/* Masked Top Calm Banner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-[320px] lg:h-[380px] overflow-hidden"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 42%, rgba(0,0,0,0.65) 70%, rgba(0,0,0,0) 100%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 42%, rgba(0,0,0,0.65) 70%, rgba(0,0,0,0) 100%)",
            }}
          >
            <img
              src={siteData.whyClinicHub.bannerImage}
              alt={siteData.whyClinicHub.bannerAlt}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#03045E]/40 via-[#03045E]/15 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-[1100px] flex flex-col items-center gap-[36px] lg:gap-[44px]">
            <div className="flex flex-col items-center text-center gap-[8px] sm:gap-[12px] max-w-[600px]">
              <span className="font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.18)]">
                {data.whyEyebrow}
              </span>
              <h2 className="font-serif text-[25px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.2] tracking-[-0.02em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.2)] [text-wrap:balance]">
                {data.whyHeading}
              </h2>
            </div>

            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-[14px] sm:gap-[16px]">
              {/* Key Advantages */}
              <div className="rounded-[18px] bg-[#000137]/45 backdrop-blur-[8px] border border-white/15 p-[22px] sm:p-[28px] lg:p-[34px] flex flex-col gap-[16px] sm:gap-[20px]">
                <h3 className="font-serif text-[22px] sm:text-[28px] font-normal leading-[1.2] text-white">
                  {data.benefitsHeading}
                </h3>
                <ul className="flex flex-col gap-[14px]">
                  {data.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-[12px]">
                      <CheckCircle2
                        size={19}
                        className="text-[#90E0EF] shrink-0 mt-[3px]"
                      />
                      <span className="font-sans text-[15.5px] leading-[1.55] text-white/90">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ideal Candidates */}
              <div className="rounded-[18px] bg-[#000137]/45 backdrop-blur-[8px] border border-white/15 p-[22px] sm:p-[28px] lg:p-[34px] flex flex-col gap-[16px] sm:gap-[20px]">
                <h3 className="font-serif text-[22px] sm:text-[28px] font-normal leading-[1.2] text-white">
                  {data.candidatesHeading}
                </h3>
                <ul className="flex flex-col gap-[14px]">
                  {data.candidates.map((item) => (
                    <li key={item} className="flex items-start gap-[12px]">
                      <ShieldCheck
                        size={19}
                        className="text-[#90E0EF] shrink-0 mt-[3px]"
                      />
                      <span className="font-sans text-[15.5px] leading-[1.55] text-white/90">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Surgeon Guidance Strip */}
            <div className="w-full rounded-[18px] bg-white/10 backdrop-blur-[8px] border border-white/15 p-[24px] lg:p-[28px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[18px]">
              <div className="flex flex-col gap-[6px] max-w-[740px]">
                <h3 className="font-serif text-[21px] font-normal text-white">
                  {data.clinicalNoteTitle}
                </h3>
                <p className="font-sans text-[15px] leading-[1.6] text-white/85">
                  {data.clinicalNoteBody}
                </p>
              </div>
              <Link
                href="/visit-us"
                className="shrink-0 inline-flex items-center gap-[8px] bg-white text-black font-sans text-[15px] font-medium px-[22px] py-[12px] rounded-[10px] hover:bg-white/90 transition-colors"
              >
                <span>Book Consultation</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Explore Other Glaucoma Services */}
      <section className="w-full bg-[#F7FAFC] py-[40px] sm:py-[52px] lg:py-[72px] px-[18px] sm:px-[40px] lg:px-[60px]">
        <div className="mx-auto max-w-[1200px] flex flex-col gap-[22px] sm:gap-[28px]">
          <div className="flex flex-col gap-[6px]">
            <span className="font-sans text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
              OTHER GLAUCOMA SURGERIES
            </span>
            <h2 className="font-serif text-[24px] sm:text-[36px] font-normal leading-[1.2] text-black [text-wrap:balance]">
              Compare Our Minimally Invasive Glaucoma Options
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
            {relatedServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group flex items-center justify-between gap-[16px] bg-white border border-black/[0.07] rounded-[18px] p-[24px] lg:p-[28px] transition-all duration-200 hover:border-[#0077B6]/40 hover:shadow-[0_10px_28px_rgba(3,4,94,0.08)]"
              >
                <div className="flex flex-col gap-[6px]">
                  <span className="font-serif text-[22px] text-black group-hover:text-[#0077B6] transition-colors">
                    {service.label}
                  </span>
                  <span className="font-sans text-[15px] text-black/70">
                    {service.description}
                  </span>
                </div>
                <ArrowRight
                  size={20}
                  className="text-[#0077B6] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Section with Signature Pale-Ice Inverted-Notch CTA Card (exact FaqSection style) */}
      <section className="w-full bg-white py-[40px] sm:py-[56px] lg:pt-[80px] lg:pb-[104px] px-[18px] sm:px-[24px] lg:px-[60px]">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-[32px] lg:gap-[64px] items-start">
          {/* Left Pale-Ice CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full min-h-[250px] sm:min-h-[360px] lg:min-h-[420px] rounded-[20px] bg-gradient-to-b from-[#EFFCFF] to-[#DFF9FF] p-[22px] sm:p-[38px] flex flex-col justify-between overflow-hidden"
          >
            <div className="flex flex-col items-start gap-[14px] sm:gap-[20px] pb-[56px] sm:pb-[64px]">
              <img
                src={siteData.brand.crossMark}
                alt="International Eye Centre emblem"
                width={59}
                height={59}
                className="w-[46px] h-[46px] sm:w-[59px] sm:h-[59px] object-contain"
              />
              <h3 className="font-serif text-[24px] sm:text-[32px] font-normal leading-[1.22] sm:leading-[38.4px] tracking-[-0.02em] text-[#03045E] [text-wrap:balance]">
                {siteData.faq.ctaCard.heading}
              </h3>
              <p className="font-sans text-[15px] sm:text-[17px] font-normal leading-[1.5] text-[#03045E]/80 max-w-[290px]">
                {siteData.faq.ctaCard.subtitle}
              </p>
            </div>

            <InvertedNotch
              cornerSize={22}
              className="pl-[20px] pt-[14px] pr-[6px] pb-[6px]"
            >
              <Link
                href={siteData.faq.ctaCard.buttonHref}
                className="group inline-flex items-center gap-[12px] font-sans text-[16px] font-medium text-black transition-opacity duration-200 hover:opacity-80"
              >
                <span>{siteData.faq.ctaCard.buttonLabel}</span>
                <span className="w-[34px] h-[34px] rounded-full bg-[#000137] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-[2px]">
                  <ChevronRight size={17} />
                </span>
              </Link>
            </InvertedNotch>
          </motion.div>

          {/* Right FAQ Accordion */}
          <div className="flex flex-col gap-[24px] sm:gap-[32px]">
            <div className="flex flex-col gap-[8px] sm:gap-[10px]">
              <span className="font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
                {data.faqEyebrow}
              </span>
              <h2 className="font-serif text-[25px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.2] tracking-[-0.02em] text-black [text-wrap:balance]">
                {data.faqHeading}
              </h2>
            </div>

            <div className="flex flex-col divide-y divide-black/10 border-t border-b border-black/10">
              {data.faqs.map((item, idx) => {
                const isOpen = !!openIndices[idx];
                return (
                  <div key={item.question} className="py-[20px]">
                    <button
                      type="button"
                      onClick={() => toggleIndex(idx)}
                      className="w-full flex items-center justify-between gap-[16px] text-left cursor-pointer"
                    >
                      <span className="font-serif text-[19px] sm:text-[21px] font-normal leading-[1.35] text-black">
                        {item.question}
                      </span>
                      <span
                        className={`shrink-0 w-[30px] h-[30px] rounded-full bg-[#EFFCFF] text-[#0077B6] flex items-center justify-center transition-transform duration-200 ${isOpen ? "rotate-45" : ""
                          }`}
                      >
                        <Plus size={18} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-[12px] font-sans text-[15.5px] leading-[1.65] text-black/75">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
