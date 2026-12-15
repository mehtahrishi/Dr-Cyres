"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteData } from "@/data/siteData";

export function MobileStickyCta() {
  const pathname = usePathname();

  // Hide on the booking page itself
  if (pathname === "/visit-us") {
    return null;
  }

  return (
    <div className="fixed bottom-[14px] left-0 right-0 z-40 md:hidden px-[16px] pb-[env(safe-area-inset-bottom)] pointer-events-none flex justify-center">
      <div className="pointer-events-auto w-full max-w-[360px] flex items-center h-[54px] bg-black/65 backdrop-blur-[6px] rounded-[12px] p-[6px] shadow-[0_10px_28px_rgba(0,0,0,0.3)]">
        <Link
          href={siteData.nav.cta.href}
          className="flex items-center justify-center w-full h-full bg-white text-black font-sans text-[15px] font-medium px-[20px] rounded-[8px] transition-all duration-200 hover:bg-white/90 active:scale-[0.98] whitespace-nowrap"
        >
          {siteData.nav.cta.label}
        </Link>
      </div>
    </div>
  );
}
