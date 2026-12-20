"use client";
import Image from "next/image";
import { wa, ring } from "@/lib/data";

const links = [["Collection", "#collection"], ["Occasions", "#occasions"], ["How to order", "#how"], ["FAQ", "#faq"]];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#5E0B15]/10 bg-[#FBF5EC]/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 sm:px-8">
        <a href="#top" className={`flex items-center gap-2 ${ring}`} aria-label="The Gifting Affair, home">
          <span className="relative h-12 w-12 mix-blend-multiply">
            <Image src="/images/logo-mark.jpg" alt="" fill sizes="48px" className="object-contain" priority />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[22px] font-semibold leading-none text-[#5E0B15]">
            The Gifting Affair
          </span>
        </a>
        <ul className="hidden items-center gap-8 text-[15px] text-[#2B1B1D]/80 md:flex">
          {links.map(([t, h]) => (
            <li key={t}><a href={h} className={`transition-colors hover:text-[#5E0B15] ${ring}`}>{t}</a></li>
          ))}
        </ul>
        <a href={wa("Hi! I'd like to order a gift.")} target="_blank" rel="noopener noreferrer"
          className={`rounded-full bg-[#5E0B15] px-4 py-2 text-sm text-[#FBF5EC] transition-colors hover:bg-[#7A1422] ${ring}`}>
          WhatsApp
        </a>
      </nav>
    </header>
  );
}
