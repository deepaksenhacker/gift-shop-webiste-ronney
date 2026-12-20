"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { OCCASIONS, PRODUCTS, FAQ, INSTAGRAM, wa, pLink, ring } from "@/lib/data";
import { WaIcon } from "./Icons";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.7 },
};
const h2 = "font-[family-name:var(--font-display)] text-5xl font-medium leading-[1.05] text-[#5E0B15] sm:text-6xl";

export function Trust() {
  const items = [["Handmade", "Made by hand, one at a time"], ["Personalised", "Your colours, your occasion"], ["Curated hampers", "Put together for one person"], ["Order via WhatsApp", "Or send us a DM on Instagram"]];
  return (
    <section className="border-y border-[#5E0B15]/10 bg-[#FBF5EC]">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {items.map(([t, d]) => (
          <div key={t}>
            <p className="font-[family-name:var(--font-display)] text-2xl text-[#5E0B15]">{t}</p>
            <p className="text-sm text-[#2B1B1D]/65">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Occasions() {
  return (
    <section id="occasions" className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-20 sm:px-8">
      <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <h2 className={h2}>Gifts for every occasion</h2>
        <p className="max-w-[34ch] text-[#2B1B1D]/70">Tell us who it is for and we will suggest what fits.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {OCCASIONS.map((o, i) => (
          <motion.a key={o.name} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.06 }}
            href={wa(`Hi! I'm looking for a gift for: ${o.name}`)} target="_blank" rel="noopener noreferrer"
            whileHover={{ y: -6 }} style={{ backgroundColor: o.bg }}
            className={`flex aspect-square flex-col justify-end rounded-t-[999px] rounded-b-2xl p-4 text-center ${ring}`}>
            <span className="font-[family-name:var(--font-display)] text-2xl leading-tight text-[#5E0B15]">{o.name}</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export function Colours() {
  const eye = PRODUCTS[0];
  return (
    <section className="bg-[#F6E6E3]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <motion.div {...fadeUp} className="mb-10 max-w-xl">
          <h2 className={h2}>One bouquet, five colours</h2>
          <p className="mt-4 text-lg text-[#2B1B1D]/70">The Evil Eye Bouquet comes in every shade below. Choose one and the message is written for you.</p>
        </motion.div>
        <div className="flex gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
          {eye.options.map((o, i) => (
            <motion.a key={o.label} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.07 }}
              href={wa(`I want this - ${eye.name}\nQuantity: 1\nColour: ${o.label}${pLink(eye.id, o.label)}`)} target="_blank" rel="noopener noreferrer"
              whileHover={{ y: -8 }} className={`group w-56 shrink-0 ${ring}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl bg-white/60">
                <Image src={o.img} alt={`${eye.name}, ${o.label}`} fill sizes="224px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-3 text-center font-[family-name:var(--font-display)] text-2xl text-[#5E0B15]">{o.label}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  const steps = [
    ["Choose a gift", "Pick a bouquet, keychain or hamper, then its colour and quantity."],
    ["Send it on WhatsApp", "One tap sends your choice with the product image link."],
    ["We confirm and make it", "We reply with details, then craft your gift by hand."],
  ];
  return (
    <section id="how" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8">
      <motion.h2 {...fadeUp} className={`${h2} mb-12`}>How to order</motion.h2>
      <ol className="grid gap-10 md:grid-cols-3">
        {steps.map(([t, d], i) => (
          <motion.li key={t} {...fadeUp} transition={{ duration: 0.6, delay: i * 0.12 }} className="border-t border-[#5E0B15]/25 pt-5">
            <span className="font-[family-name:var(--font-display)] text-5xl italic text-[#B8475F]">{i + 1}</span>
            <p className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[#5E0B15]">{t}</p>
            <p className="mt-2 max-w-[34ch] text-[#2B1B1D]/70">{d}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

export function Craft() {
  return (
    <section id="craft" className="scroll-mt-20 bg-[#F6E6E3]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 lg:py-28">
        <motion.div {...fadeUp} className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[28px]">
          <Image src="/images/craft-heart.jpg" alt="Chenille stems shaped into a heart on a wooden table" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
        </motion.div>
        <motion.div {...fadeUp}>
          <h2 className={h2}>Made slowly, by hand</h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-[#2B1B1D]/75">
            Every piece starts as a pile of chenille stems, a glue gun and a pair of scissors. Tell us the colours, the occasion or a name, and Himanshi will make it yours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-20 sm:px-8">
      <motion.h2 {...fadeUp} className={`${h2} mb-10`}>Questions</motion.h2>
      <div className="divide-y divide-[#5E0B15]/15 border-y border-[#5E0B15]/15">
        {FAQ.map(([q, a], i) => {
          const on = open === i;
          return (
            <div key={q}>
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}
                className={`flex w-full items-center justify-between gap-6 py-5 text-left ${ring}`}>
                <span className="font-[family-name:var(--font-display)] text-2xl text-[#5E0B15]">{q}</span>
                <motion.span animate={{ rotate: on ? 45 : 0 }} className="text-2xl text-[#B8475F]" aria-hidden>+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                    <p className="max-w-[56ch] pb-5 text-[#2B1B1D]/70">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="bg-[#5E0B15] text-[#FBF5EC]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-medium sm:text-5xl">Have something else in mind?</h2>
          <p className="mt-3 max-w-[48ch] text-[#FBF5EC]/75">Send the occasion, your budget and the colours you like. We will reply with ideas.</p>
        </div>
        <motion.a href={wa("Hi! I'd like to order a custom gift.")} target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 rounded-full bg-[#FBF5EC] px-6 py-3.5 font-medium text-[#5E0B15] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF5EC]">
          <WaIcon className="h-5 w-5" /> Message on WhatsApp
        </motion.a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-14 text-center sm:px-8">
      <div className="relative h-36 w-36 mix-blend-multiply">
        <Image src="/images/logo.jpg" alt="The Gifting Affair logo" fill sizes="144px" className="object-contain" />
      </div>
      <p className="font-[family-name:var(--font-display)] text-xl italic text-[#5E0B15]">Gifts, love, smiles</p>
      <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={`text-[#5E0B15] underline underline-offset-4 ${ring}`}>@the_gifting_aff.air on Instagram</a>
      <p className="text-sm text-[#2B1B1D]/60">Crafted by Himanshi Manorani</p>
    </footer>
  );
}
