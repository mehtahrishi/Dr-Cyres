"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

type GlaucomaService = {
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFit: "cover" | "contain";
  bgClass: string;
  href: string;
};

const GLAUCOMA_SERVICES: GlaucomaService[] = [
  {
    badge: "Microstent Implants",
    title: "MIGS Surgery",
    description:
      "Hydrus® Microstent and iStent inject® W micro-implants placed through a 1.5 mm incision to restore natural aqueous outflow and reduce drop burden.",
    image: "/images/migs/service-migs.jpg",
    imageAlt: "Precision titanium and nitinol MIGS glaucoma microstents",
    imageFit: "cover",
    bgClass: "bg-[#F2FAFC]",
    href: "/services/migs-surgery",
  },
  {
    badge: "Implant-Free Goniotomy",
    title: "Kahook Dual Blade Glaucoma Surgery",
    description:
      "Precision ab interno dual-blade excision of blocked trabecular meshwork to open direct flow into Schlemm's canal — with zero permanent hardware left behind.",
    image: "/images/migs/service-kdb.jpg",
    imageAlt: "Kahook Dual Blade ophthalmic dual-blade goniotomy micro-instrument",
    imageFit: "cover",
    bgClass: "bg-[#F2FAFC]",
    href: "/services/kahook-dual-blade",
  },
  {
    badge: "Implant-Free · Cost-Effective",
    title: "Bent Ab Interno Needle Goniectomy",
    description:
      "The BANG procedure uses a precision-angled micro-needle to excise obstructed drainage tissue cleanly, offering bleb-free, implant-free IOP lowering.",
    image: "/images/migs/service-bang.jpg",
    imageAlt:
      "Bent Ab Interno Needle Goniectomy (BANG) angled ophthalmic micro-needle",
    imageFit: "cover",
    bgClass: "bg-[#F2FAFC]",
    href: "/services/bent-ab-interno-needle-goniectomy",
  },
];

export function GlaucomaServicesSection() {
  return (
    <section
      id="services"
      className="w-full bg-white pt-[36px] pb-[24px] sm:pt-[48px] sm:pb-[32px] lg:pt-[72px] lg:pb-[36px] px-[18px] sm:px-[24px] lg:px-[60px]"
    >
      <div className="mx-auto max-w-[1200px] flex flex-col gap-[26px] lg:gap-[48px]">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-[8px] sm:gap-[10px]">
          <span className="font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.04em] text-[#0077B6]">
            OUR GLAUCOMA SURGERIES
          </span>
          <h2 className="font-serif text-[25px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.2] tracking-[-0.02em] text-black max-w-[680px] [text-wrap:balance]">
            Three Minimally Invasive Ways to Lower Eye Pressure
          </h2>
          <p className="font-sans text-[15px] sm:text-[17px] leading-[1.5] text-black/70 max-w-[620px]">
            Explore each procedure below to see how Dr. Cyres K. Mehta tailors
            stent-based and implant-free glaucoma surgery to your eye.
          </p>
        </div>

        {/* 3 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] lg:gap-[26px]">
          {GLAUCOMA_SERVICES.map((service, idx) => (
            <motion.div
              key={service.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col rounded-[20px] border border-black/[0.08] bg-white overflow-hidden transition-all duration-200 hover:border-[#0077B6]/40 hover:shadow-[0_14px_34px_rgba(3,4,94,0.09)]"
            >
              <Link
                href={service.href}
                className="flex flex-col flex-1 h-full"
              >
                <div
                  className={`w-full aspect-[4/3] overflow-hidden ${service.bgClass}`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className={`w-full h-full ${
                      service.imageFit === "contain"
                        ? "object-contain p-[16px]"
                        : "object-cover object-center"
                    } transition-transform duration-500 ease-out group-hover:scale-105`}
                  />
                </div>

                <div className="flex flex-col flex-1 justify-between gap-[14px] p-[18px] sm:p-[22px] lg:p-[26px]">
                  <div className="flex flex-col gap-[6px] sm:gap-[8px]">
                    <span className="font-sans text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.05em] text-[#0077B6]">
                      {service.badge}
                    </span>
                    <h3 className="font-serif text-[20px] sm:text-[22px] lg:text-[24px] font-normal leading-[1.22] text-black group-hover:text-[#0077B6] transition-colors [text-wrap:balance]">
                      {service.title}
                    </h3>
                    <p className="font-sans text-[14.5px] sm:text-[15px] leading-[1.5] text-black/75">
                      {service.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-[6px] font-sans text-[15px] font-semibold text-[#03045E] group-hover:text-[#0077B6] transition-colors">
                    <span>Explore Procedure</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
