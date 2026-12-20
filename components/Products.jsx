"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS, wa, pLink, ring } from "@/lib/data";
import { WaIcon } from "./Icons";

function Stepper({ qty, setQty }) {
  const btn = `grid h-9 w-9 place-items-center rounded-full border border-[#5E0B15]/25 text-lg leading-none text-[#5E0B15] transition-colors hover:bg-[#5E0B15] hover:text-[#FBF5EC] ${ring}`;
  return (
    <div className="flex items-center gap-3" role="group" aria-label="Quantity">
      <button type="button" className={btn} aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
      <span className="w-6 text-center tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" className={btn} aria-label="Increase quantity" onClick={() => setQty(Math.min(99, qty + 1))}>+</button>
    </div>
  );
}

function Card({ p, index }) {
  const [oi, setOi] = useState(0);
  const [qty, setQty] = useState(1);
  const opt = p.options[oi];
  const img = opt.img || p.img;
  const href = wa(`I want this - ${p.name}\nQuantity: ${qty}\n${p.label}: ${opt.label}${pLink(p.id, opt.label)}`);

  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: index * 0.08 }}
      className="flex h-full flex-col rounded-[28px] bg-white/70 p-4 ring-1 ring-[#5E0B15]/10">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl bg-[#F4E4E1]">
        <AnimatePresence initial={false}>
          <motion.div key={img} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55 }}>
            <Image src={img} alt={`${p.name}, ${opt.label}`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className={p.contain ? "object-contain p-6" : "object-cover"} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <h3 className="font-[family-name:var(--font-display)] text-[26px] font-medium leading-tight text-[#5E0B15]">{p.name}</h3>
        <p className="mt-2 line-clamp-3 min-h-[4.75rem] text-[15px] leading-relaxed text-[#2B1B1D]/70">{p.blurb}</p>
        <div className="mt-4 min-h-[7rem]">
          <p className="text-sm text-[#2B1B1D]/60" id={`${p.id}-l`}>{p.label}</p>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby={`${p.id}-l`}>
            {p.options.map((o, i) => {
              const on = i === oi;
              return (
                <button key={o.label} type="button" aria-pressed={on} onClick={() => setOi(i)}
                  className={`relative rounded-full border px-3.5 py-1.5 text-sm transition-colors ${ring} ${on ? "border-transparent text-[#FBF5EC]" : "border-[#5E0B15]/25 text-[#5E0B15] hover:border-[#5E0B15]"}`}>
                  {on && <motion.span layoutId={`pill-${p.id}`} className="absolute inset-0 rounded-full bg-[#5E0B15]" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
                  <span className="relative">{o.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-auto border-t border-[#5E0B15]/10 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#2B1B1D]/60">Quantity</span>
            <Stepper qty={qty} setQty={setQty} />
          </div>
          <motion.a href={href} target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.97 }}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#5E0B15] px-5 py-3 text-[15px] font-medium text-[#FBF5EC] transition-colors hover:bg-[#7A1422] ${ring}`}>
            <WaIcon className="h-5 w-5" /> Order on WhatsApp
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Products() {
  return (
    <section id="collection" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8">
      <div className="mb-12 flex flex-col justify-between gap-3 border-b border-[#5E0B15]/15 pb-6 sm:flex-row sm:items-end">
        <h2 className="font-[family-name:var(--font-display)] text-5xl font-medium text-[#5E0B15] sm:text-6xl">The collection</h2>
        <p className="max-w-[38ch] text-[#2B1B1D]/70">Pick a colour and quantity. Your order opens in WhatsApp, ready to send.</p>
      </div>
      <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((p, i) => <Card key={p.id} p={p} index={i} />)}
      </div>
    </section>
  );
}
