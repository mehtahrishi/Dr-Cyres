"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";
import { siteData } from "@/data/siteData";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-[14px] md:top-[25px] left-0 right-0 z-50 px-[14px] md:px-[40px] lg:px-[60px] pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-[1200px] min-h-[48px] md:min-h-[55px] flex items-center justify-between"
      >
        {/* Left Logo Pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto"
        >
          <Link
            href="/"
            aria-label={siteData.brand.name}
            className="flex items-center justify-center bg-black/60 backdrop-blur-[5px] rounded-[10px] md:rounded-[12px] p-[4px] md:p-[6px] transition-colors duration-200 hover:bg-black/75"
          >
            <div className="flex items-center justify-center bg-white rounded-[7px] md:rounded-[8px] px-[10px] py-[5px] md:px-[18px] md:py-[8px] shadow-[0_3px_6px_rgba(0,0,0,0.25)]">
              <img
                src={siteData.brand.logoSquare}
                alt={`${siteData.brand.name} logo`}
                className="h-[36px] sm:h-[46px] md:h-[60px] w-auto block"
              />
            </div>
          </Link>
        </motion.div>

        {/* Right Desktop Pills: Links Pill + CTA Pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex items-center gap-[10px] pointer-events-auto"
        >
          {/* Links Pill */}
          <div className="flex items-center gap-[22px] h-[55px] bg-black/60 backdrop-blur-[5px] rounded-[12px] px-[18px]">
            {/* Services Dropdown Tab */}
            <div
              ref={dropdownRef}
              className="relative h-full flex items-center"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className="flex items-center gap-[5px] font-sans text-[16px] font-medium text-white/95 hover:text-white/75 transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    role="menu"
                    className="absolute top-[calc(100%+8px)] left-0 w-[340px] bg-black/90 backdrop-blur-md border border-white/15 rounded-[14px] p-[8px] shadow-[0_18px_40px_rgba(0,0,0,0.45)] flex flex-col gap-[4px]"
                  >
                    {siteData.nav.services.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        role="menuitem"
                        onClick={() => setServicesOpen(false)}
                        className="group flex flex-col gap-[2px] rounded-[10px] px-[14px] py-[10px] transition-colors duration-150 hover:bg-white/10"
                      >
                        <span className="font-sans text-[15px] font-semibold text-white group-hover:text-[#90E0EF] transition-colors">
                          {service.label}
                        </span>
                        <span className="font-sans text-[12.5px] leading-[1.35] text-white/70">
                          {service.description}
                        </span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {siteData.nav.links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-sans text-[16px] font-medium text-white/95 hover:text-white/70 transition-colors duration-200 whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Pill */}
          <div className="flex items-center h-[55px] bg-black/60 backdrop-blur-[5px] rounded-[12px] p-[6px]">
            <Link
              href={siteData.nav.cta.href}
              className="flex items-center justify-center h-full bg-white text-black font-sans text-[16px] font-medium px-[20px] rounded-[8px] transition-all duration-200 hover:bg-white/90 active:scale-[0.98] whitespace-nowrap"
            >
              {siteData.nav.cta.label}
            </Link>
          </div>
        </motion.div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center pointer-events-auto">
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex items-center justify-center w-[46px] h-[46px] bg-black/60 backdrop-blur-[5px] rounded-[10px] text-white cursor-pointer"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pointer-events-auto mt-[10px] mx-auto max-w-[1200px] max-h-[calc(100vh-88px)] overflow-y-auto bg-black/90 backdrop-blur-md rounded-[14px] p-[16px] flex flex-col gap-[10px] border border-white/10"
          >
            {/* Mobile Services Expandable Group */}
            <div className="border-b border-white/10 pb-[10px]">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="w-full flex items-center justify-between font-sans text-[16px] font-semibold text-white py-[4px] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {mobileServicesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden flex flex-col gap-[6px] mt-[8px] pl-[10px] border-l border-white/20"
                  >
                    {siteData.nav.services.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-[6px] flex flex-col gap-[2px]"
                      >
                        <span className="font-sans text-[15px] font-medium text-[#90E0EF]">
                          {service.label}
                        </span>
                        <span className="font-sans text-[12px] text-white/65">
                          {service.description}
                        </span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {siteData.nav.links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-sans text-[16px] font-medium text-white py-[6px] border-b border-white/10 last:border-none"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={siteData.nav.cta.href}
              onClick={() => setMobileOpen(false)}
              className="mt-[4px] flex items-center justify-center bg-white text-black font-sans text-[16px] font-medium py-[12px] px-[20px] rounded-[10px]"
            >
              {siteData.nav.cta.label}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
