"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SLIDES, wa, pLink, ring } from "@/lib/data";

const DURATION = 5.5;
const L = SLIDES.length;
const slideV = {
  enter: (d) => ({ opacity: 0, x: d * 90, scale: 0.95 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (d) => ({ opacity: 0, x: d * -90, scale: 0.97 }),
};
const lineV = {
  hidden: { y: "105%" },
  show: (i) => ({ y: 0, transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  const [[i, dir], setPage] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const s = SLIDES[i];
  const go = (n, d) => setPage([(n + L) % L, d]);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(i + 1, 1), DURATION * 1000);
    return () => clearTimeout(t);
  }, [i, paused, reduce]);

  const order = wa(`I want this - ${s.name}\nQuantity: 1\n${s.label}: ${s.option}${pLink(s.id, s.option)}`);
  const arrow = `grid h-11 w-11 place-items-center rounded-full border border-[#5E0B15]/30 text-[#5E0B15] transition-colors hover:bg-[#5E0B15] hover:text-[#FBF5EC] ${ring}`;

  return (
    <motion.section
      id="top"
      animate={{ backgroundColor: s.tint }}
      transition={{ duration: 0.9 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden"
    >
      {/* floating hearts */}
      {[["8%", "18%", 0], ["46%", "70%", 1.2]].map(([l, t, d], k) => (
        <motion.span key={k} aria-hidden className="pointer-events-none absolute text-2xl text-[#B8475F]/50"
          style={{ left: l, top: t }} animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: d, ease: "easeInOut" }}>♡</motion.span>
      ))}

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:py-20">
        {/* Left: headline + slide caption + controls */}
        <div className="lg:col-span-6">
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(3rem,7vw,6rem)] font-medium leading-[0.97] tracking-tight text-[#5E0B15]">
            <span className="block overflow-hidden pb-2">
              <motion.span className="block" variants={lineV} custom={0} initial="hidden" animate="show">Where every gift</motion.span>
            </span>
            <span className="block overflow-hidden pb-3">
              <motion.span className="block italic" variants={lineV} custom={1} initial="hidden" animate="show">tells a story ♡</motion.span>
            </span>
          </h1>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-[#2B1B1D]/75">
            Curated hampers and custom gifts. Handmade, personalised and unique, crafted by Himanshi Manorani.
          </p>

          <div className="mt-8 min-h-[132px]">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                <p className="font-[family-name:var(--font-display)] text-3xl text-[#5E0B15]">
                  {s.name}, <span className="italic">{s.option}</span>
                </p>
                <p className="mt-1 text-[#2B1B1D]/70">{s.note}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <motion.a href={order} target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.97 }}
                    className={`rounded-full bg-[#5E0B15] px-6 py-3 text-[15px] font-medium text-[#FBF5EC] transition-colors hover:bg-[#7A1422] ${ring}`}>
                    Order this on WhatsApp
                  </motion.a>
                  <a href="#collection" className={`rounded-full border border-[#5E0B15]/35 px-6 py-3 text-[15px] text-[#5E0B15] transition-colors hover:border-[#5E0B15] ${ring}`}>
                    See all gifts
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <button type="button" aria-label="Previous gift" className={arrow} onClick={() => go(i - 1, -1)}>←</button>
            <button type="button" aria-label="Next gift" className={arrow} onClick={() => go(i + 1, 1)}>→</button>
            <div className="ml-2 flex flex-1 items-center gap-2" role="tablist" aria-label="Choose slide">
              {SLIDES.map((_, k) => (
                <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1}`}
                  onClick={() => go(k, k > i ? 1 : -1)}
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

        {/* Right: arch carousel */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-white/50 shadow-[0_30px_60px_-30px_rgba(94,11,21,0.45)]">
            <AnimatePresence initial={false} custom={dir}>
              <motion.div key={i} custom={dir} variants={slideV} initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
                onDragEnd={(_, info) => { if (info.offset.x < -60) go(i + 1, 1); else if (info.offset.x > 60) go(i - 1, -1); }}
                className="absolute inset-0 cursor-grab active:cursor-grabbing">
                <Image src={s.img} alt={`${s.name}, ${s.option}`} fill priority sizes="(min-width:1024px) 460px, 90vw" className="pointer-events-none object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-3 text-center text-sm text-[#2B1B1D]/55">Swipe or use the arrows</p>
        </div>
      </div>
    </motion.section>
  );
}
