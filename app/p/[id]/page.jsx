import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, wa, ring } from "@/lib/data";

async function load(params, searchParams) {
  const { id } = await params;
  const { c } = await searchParams;
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return {};
  const o = p.options.find((x) => x.label === c) || p.options[0];
  return { p, o, img: o.img || p.img };
}

export async function generateMetadata({ params, searchParams }) {
  const { p, o, img } = await load(params, searchParams);
  if (!p) return { title: "The Gifting Affair" };
  const title = `${p.name}, ${o.label} | The Gifting Affair`;
  return {
    title,
    description: p.blurb,
    openGraph: { title, description: p.blurb, siteName: "The Gifting Affair", type: "website", images: [{ url: img, alt: `${p.name}, ${o.label}` }] },
    twitter: { card: "summary_large_image", title, description: p.blurb, images: [img] },
  };
}

export default async function ProductPage({ params, searchParams }) {
  const { p, o, img } = await load(params, searchParams);
  if (!p) notFound();
  const href = wa(`I want this - ${p.name}\nQuantity: 1\n${p.label}: ${o.label}`);
  return (
    <main className="mx-auto grid min-h-screen max-w-5xl items-center gap-10 px-5 py-10 sm:px-8 md:grid-cols-2">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-[#F4E4E1]">
        <Image src={img} alt={`${p.name}, ${o.label}`} fill priority sizes="(min-width:768px) 420px, 90vw" className={p.contain ? "object-contain p-8" : "object-cover"} />
      </div>
      <div>
        <Link href="/#collection" className={`text-sm text-[#5E0B15] underline underline-offset-4 ${ring}`}>The Gifting Affair</Link>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-medium text-[#5E0B15]">{p.name}</h1>
        <p className="mt-2 font-[family-name:var(--font-display)] text-2xl italic text-[#B8475F]">{p.label}: {o.label}</p>
        <p className="mt-4 max-w-[40ch] text-lg text-[#2B1B1D]/75">{p.blurb}</p>
        <a href={href} target="_blank" rel="noopener noreferrer"
          className={`mt-8 inline-block rounded-full bg-[#5E0B15] px-7 py-3.5 font-medium text-[#FBF5EC] transition-colors hover:bg-[#7A1422] ${ring}`}>
          Order on WhatsApp
        </a>
      </div>
    </main>
  );
}
