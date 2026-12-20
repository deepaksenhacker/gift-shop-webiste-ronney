"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { NAV, INSTAGRAM, IG_HANDLE, wa, ring } from "@/lib/data";
import { InstaIcon, WaIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = NAV.map(([, h]) => document.querySelector(h)).filter(Boolean);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-[#5E0B15] text-[13px] text-[#FBF5EC]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <p className="truncate">Handmade gifts and custom hampers. Order on WhatsApp or Instagram DM.</p>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 hover:underline sm:flex focus-visible:outline-2 focus-visible:outline-[#FBF5EC]">
            <InstaIcon className="h-4 w-4" /> {IG_HANDLE}
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <header className="sticky top-0 z-50 border-b border-[#5E0B15]/10 bg-[#FBF5EC]/90 backdrop-blur-md">
        <nav className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-6 px-5 py-2 sm:px-8" aria-label="Main">
          <a href="#top" className={`flex items-center gap-2.5 ${ring}`} aria-label="The Gifting Affair, home">
            <span className="relative h-12 w-12 mix-blend-multiply">
              <Image src="/images/logo-mark.jpg" alt="" fill sizes="48px" className="object-contain" priority />
            </span>
            <span className="font-[family-name:var(--font-display)] text-[23px] font-semibold leading-none text-[#5E0B15]">
              The Gifting Affair
            </span>
          </a>

          <ul className="hidden items-center justify-center gap-1 lg:flex">
            {NAV.map(([t, h]) => (
              <li key={t}>
                <a href={h} className={`relative block px-3.5 py-2 text-[15px] transition-colors ${ring} ${active === h ? "text-[#5E0B15]" : "text-[#2B1B1D]/70 hover:text-[#5E0B15]"}`}>
                  {t}
                  {active === h && <motion.span layoutId="nav-ul" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#B8475F]" />}
                </a>
              </li>
            ))}
          </ul>

          <div className="col-start-3 flex items-center justify-end gap-2.5 lg:col-start-auto">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className={`grid h-10 w-10 place-items-center rounded-full border border-[#5E0B15]/25 text-[#5E0B15] transition-colors hover:bg-[#5E0B15] hover:text-[#FBF5EC] ${ring}`}>
              <InstaIcon className="h-5 w-5" />
            </a>
            <a href={wa("Hi! I'd like to order a gift.")} target="_blank" rel="noopener noreferrer"
              className={`hidden items-center gap-2 rounded-full bg-[#5E0B15] px-4 py-2.5 text-sm font-medium text-[#FBF5EC] transition-colors hover:bg-[#7A1422] sm:inline-flex ${ring}`}>
              <WaIcon className="h-4 w-4" /> Order now
            </a>
            <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}
              className={`grid h-10 w-10 place-items-center rounded-full border border-[#5E0B15]/25 text-[#5E0B15] lg:hidden ${ring}`}>
              <span className="grid gap-1.5">
                <motion.span animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} className="block h-0.5 w-5 bg-current" />
                <motion.span animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} className="block h-0.5 w-5 bg-current" />
              </span>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }} className="overflow-hidden border-t border-[#5E0B15]/10 lg:hidden">
              <ul className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
                {NAV.map(([t, h]) => (
                  <li key={t}>
                    <a href={h} onClick={() => setOpen(false)} className={`block border-b border-[#5E0B15]/10 py-3 font-[family-name:var(--font-display)] text-2xl text-[#5E0B15] ${ring}`}>{t}</a>
                  </li>
                ))}
                <li className="flex gap-3 py-4">
                  <a href={wa("Hi! I'd like to order a gift.")} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#5E0B15] py-3 text-[15px] font-medium text-[#FBF5EC]"><WaIcon className="h-5 w-5" /> Order on WhatsApp</a>
                  <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#5E0B15]/30 py-3 text-[15px] text-[#5E0B15]"><InstaIcon className="h-5 w-5" /> Instagram</a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
