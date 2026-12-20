"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useIntro } from "./IntroProvider";

/* Opening animation: ribbon ties in, splits open, logo appears, curtain lifts. Plays once per visit. */
const RIBBON = { w: 1200, h: 443 };
const half = {
  hidden: { opacity: 0, scale: 0.82 },
  tied: { opacity: 1, scale: 1, x: 0, rotate: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  open: (d) => ({ x: d * 70 + "vw", rotate: d * 7, opacity: 0, transition: { duration: 1.1, ease: [0.65, 0, 0.35, 1] } }),
};

export default function Intro() {
  const { setReady } = useIntro();
  const [show, setShow] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("tga-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) { setShow(false); return; }
    sessionStorage.setItem("tga-intro", "1");
    const t1 = setTimeout(() => setOpen(true), 1400);
    const t2 = setTimeout(() => setShow(false), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";
    if (!show) setReady(true);
    return () => { document.body.style.overflow = ""; };
  }, [show, setReady]);

  const img = (d, clip) => (
    <motion.img
      src="/images/ribbon.webp" alt="" width={RIBBON.w} height={RIBBON.h}
      variants={half} custom={d} initial="hidden" animate={open ? "open" : "tied"}
      style={{ clipPath: clip }} className="absolute inset-0 h-full w-full select-none" draggable={false}
    />
  );

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro" role="dialog" aria-label="Welcome to The Gifting Affair"
          className="fixed inset-0 z-[100] grid cursor-pointer place-items-center bg-[#FBF5EC]"
          exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setShow(false)}
        >
          {/* Logo, revealed once the ribbon opens */}
          <motion.div
            className="absolute flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.85 }} animate={open ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
          >
            <div className="relative h-56 w-56 mix-blend-multiply sm:h-72 sm:w-72">
              <Image src="/images/logo.jpg" alt="The Gifting Affair" fill priority sizes="288px" className="object-contain" />
            </div>
          </motion.div>

          {/* Ribbon: two halves of the same image, split down the bow */}
          <div className="relative z-10 w-[min(94vw,980px)]" style={{ aspectRatio: `${RIBBON.w} / ${RIBBON.h}` }}>
            {img(-1, "inset(0 49.7% 0 0)")}
            {img(1, "inset(0 0 0 49.7%)")}
          </div>

          <p className="absolute bottom-6 text-xs tracking-wide text-[#5E0B15]/50">Tap to skip</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
