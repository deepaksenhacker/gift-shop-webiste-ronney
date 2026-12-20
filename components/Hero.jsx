"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SLIDES, MARQUEE, INSTAGRAM, IG_HANDLE, wa, pLink, ring } from "@/lib/data";
import { InstaIcon } from "./Icons";
import { useIntro } from "./IntroProvider";

const DURATION = 5.5;
const L = SLIDES.length;
const lineV = {
  hidden: { y: "105%" },
  show: (i) => ({ y: 0, transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] } }),
};
const chips = [
  { t: "Handmade", cls: "left-0 top-6", d: 0 },
  { t: "Personalised", cls: "right-0 top-[42%]", d: 1.2 },
  { t: "Unique", cls: "bottom-14 left-2", d: 2.1 },
];

export default function Hero() {
  const { ready } = useIntro();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const s = SLIDES[i];
  const go = (n) => setI(((n % L) + L) % L);
  const off = (k) => { let d = (k - i + L) % L; if (d > L / 2) d -= L; return d; };

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(i + 1), DURATION * 1000);
    return () => clearTimeout(t);
  }, [i, paused, reduce]);

  const order = wa(`I want this - ${s.name}\nQuantity: 1\n${s.label}: ${s.option}${pLink(s.id, s.option)}`);
  const arrow = `grid h-11 w-11 place-items-center rounded-full border border-[#5E0B15]/30 text-[#5E0B15] transition-colors hover:bg-[#5E0B15] hover:text-[#FBF5EC] ${ring}`;

  return (
    <motion.section id="top" animate={{ backgroundColor: s.tint }} transition={{ duration: 0.9 }}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative overflow-hidden">
      {[["6%", "16%", 0], ["48%", "74%", 1.2]].map(([l, t, d], k) => (
        <motion.span key={k} aria-hidden className="pointer-events-none absolute text-2xl text-[#B8475F]/50" style={{ left: l, top: t }}
          animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, delay: d, ease: "easeInOut" }}>♡</motion.span>
      ))}

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:py-16">
        {/* Left */}
        <div className="lg:col-span-6">
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(3rem,6.6vw,5.8rem)] font-medium leading-[0.97] tracking-tight text-[#5E0B15]">
            <span className="block overflow-hidden pb-2">
              <motion.span className="block" variants={lineV} custom={0} initial="hidden" animate={ready ? "show" : "hidden"}>Where every gift</motion.span>
            </span>
            <span className="block overflow-hidden pb-3">
              <motion.span className="block italic" variants={lineV} custom={1} initial="hidden" animate={ready ? "show" : "hidden"}>tells a story ♡</motion.span>
            </span>
          </h1>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-[#2B1B1D]/75">
            Curated hampers and custom gifts. Handmade, personalised and unique, crafted by Himanshi Manorani.
          </p>

          <div className="mt-7 min-h-[128px]">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                <p className="font-[family-name:var(--font-display)] text-3xl text-[#5E0B15]">{s.name}, <span className="italic">{s.option}</span></p>
                <p className="mt-1 text-[#2B1B1D]/70">{s.note}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <motion.a href={order} target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.97 }}
                    className={`rounded-full bg-[#5E0B15] px-6 py-3 text-[15px] font-medium text-[#FBF5EC] transition-colors hover:bg-[#7A1422] ${ring}`}>Order this on WhatsApp</motion.a>
                  <a href="#collection" className={`rounded-full border border-[#5E0B15]/35 px-6 py-3 text-[15px] text-[#5E0B15] transition-colors hover:border-[#5E0B15] ${ring}`}>See all gifts</a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Instagram */}
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
            className={`group mt-6 inline-flex items-center gap-3 rounded-full bg-white/70 py-2 pl-2 pr-5 ring-1 ring-[#5E0B15]/15 transition-colors hover:bg-white ${ring}`}>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#5E0B15] text-[#FBF5EC]"><InstaIcon className="h-5 w-5" /></span>
            <span className="leading-tight">
              <span className="block text-xs text-[#2B1B1D]/60">Follow our work on Instagram</span>
              <span className="block text-[15px] font-medium text-[#5E0B15]">{IG_HANDLE}</span>
            </span>
          </a>

          <div className="mt-7 flex items-center gap-4">
            <button type="button" aria-label="Previous gift" className={arrow} onClick={() => go(i - 1)}>←</button>
            <button type="button" aria-label="Next gift" className={arrow} onClick={() => go(i + 1)}>→</button>
            <div className="ml-2 flex flex-1 items-center gap-2" role="tablist" aria-label="Choose slide">
              {SLIDES.map((_, k) => (
                <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1}`} onClick={() => go(k)}
                  className={`relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#5E0B15]/20 ${ring}`}>
                  {k === i && (
                    <motion.span key={`${i}-${paused}`} className="absolute inset-0 origin-left bg-[#5E0B15]"
                      initial={{ scaleX: paused || reduce ? 1 : 0 }} animate={{ scaleX: 1 }}
                      transition={{ duration: paused || reduce ? 0 : DURATION, ease: "linear" }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: coverflow carousel */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto h-[420px] w-full max-w-[640px] sm:h-[520px]" style={{ perspective: 1200 }}>
            {SLIDES.map((sl, k) => {
              const d = off(k), a = Math.abs(d);
              return (
                <motion.div key={k} initial={false} aria-hidden={d !== 0}
                  animate={{ x: `${-50 + d * 60}%`, scale: 1 - a * 0.17, rotateY: -d * 18, opacity: a > 1 ? 0.45 : 1 }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  style={{ zIndex: 10 - a }}
                  drag={d === 0 ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2}
                  onDragEnd={(_, info) => { if (info.offset.x < -60) go(i + 1); else if (info.offset.x > 60) go(i - 1); }}
                  onClick={() => d !== 0 && go(k)}
                  className={`absolute left-1/2 top-0 w-[58%] max-w-[300px] ${d === 0 ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}>
                  <div className={`relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[24px] bg-white ${d === 0 ? "shadow-[0_30px_60px_-24px_rgba(94,11,21,0.55)]" : "shadow-lg"}`}>
                    <Image src={sl.img} alt={d === 0 ? `${sl.name}, ${sl.option}` : ""} fill priority={a < 2} sizes="300px" className="pointer-events-none object-cover" />
                  </div>
                </motion.div>
              );
            })}
            {chips.map((c) => (
              <motion.span key={c.t} aria-hidden animate={reduce ? {} : { y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: c.d, ease: "easeInOut" }}
                className={`absolute z-20 hidden rounded-full bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-lg text-[#5E0B15] shadow-md sm:block ${c.cls}`}>{c.t}</motion.span>
            ))}
          </div>
          <p className="mt-2 text-center text-sm text-[#2B1B1D]/55">Swipe, tap a side gift or use the arrows</p>
        </div>
      </div>

      {/* Scrolling feature ribbon */}
      <div className="overflow-hidden bg-[#5E0B15] py-3 text-[#FBF5EC]" aria-hidden>
        <motion.div className="flex w-max whitespace-nowrap font-[family-name:var(--font-display)] text-xl italic"
          animate={reduce ? {} : { x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
          {[...MARQUEE, ...MARQUEE].map((t, k) => (
            <span key={k} className="flex items-center">
              <span className="px-8">{t}</span><span className="text-[#E8A5B3]">♡</span>
            </span>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
