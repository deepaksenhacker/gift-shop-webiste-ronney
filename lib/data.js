export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "91XXXXXXXXXX";
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
export const INSTAGRAM = "https://www.instagram.com/the_gifting_aff.air/";
export const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const pLink = (id, option) => (SITE ? `\n${SITE}/p/${id}?c=${encodeURIComponent(option)}` : "");
export const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8475F]";

export const PRODUCTS = [
  {
    id: "evil-eye", name: "Evil Eye Bouquet", label: "Colour",
    blurb: "Chenille flowers and a hand-made evil eye, wrapped in printed paper with a sheer ribbon.",
    options: [
      { label: "Blue", img: "/images/bouquet-blue.jpg" },
      { label: "Pink", img: "/images/bouquet-pink.jpg" },
      { label: "Purple", img: "/images/bouquet-purple.jpg" },
      { label: "Red", img: "/images/bouquet-red.jpg" },
      { label: "Yellow", img: "/images/bouquet-yellow.jpg" },
    ],
  },
  {
    id: "tulip", name: "Tulip Bouquet", label: "Colours", img: "/images/tulip-bouquet.jpg",
    blurb: "Soft chenille tulips with a pearl-edged wrap and an organza bow.",
    options: [{ label: "Mixed" }, { label: "One colour" }, { label: "Red and pink" }],
  },
  {
    id: "bow", name: "Bow Keychain", label: "Colour", img: "/images/bow-keychain.jpg",
    blurb: "A small chenille bow with a pearl, made to carry or to gift along with a bouquet.",
    options: [{ label: "Purple" }, { label: "Pink" }, { label: "Red and white" }],
  },
  {
    id: "hamper", name: "Custom Hamper", label: "Occasion", img: "/images/logo.jpg", contain: true,
    blurb: "A curated hamper put together for one person and one occasion.",
    options: [{ label: "Birthday" }, { label: "Anniversary" }, { label: "Wedding" }, { label: "Other" }],
  },
];

/* Hero carousel slides: product, option, image and background tint */
export const SLIDES = [
  { id: "evil-eye", name: "Evil Eye Bouquet", label: "Colour", option: "Blue", img: "/images/bouquet-blue.jpg", tint: "#DDE8F4", note: "Chenille flowers around a hand-made evil eye." },
  { id: "evil-eye", name: "Evil Eye Bouquet", label: "Colour", option: "Pink", img: "/images/bouquet-pink.jpg", tint: "#F8DDE3", note: "Soft pink petals, tied with a sheer ribbon." },
  { id: "tulip", name: "Tulip Bouquet", label: "Colours", option: "Mixed", img: "/images/tulip-bouquet.jpg", tint: "#F7E2DC", note: "Tulips that never wilt, wrapped with pearls." },
  { id: "evil-eye", name: "Evil Eye Bouquet", label: "Colour", option: "Purple", img: "/images/bouquet-purple.jpg", tint: "#E8DFF4", note: "Lavender and violet, made to last." },
  { id: "bow", name: "Bow Keychain", label: "Colour", option: "Red and white", img: "/images/bow-keychain.jpg", tint: "#F4DCE0", note: "A small bow to carry every day." },
];

export const OCCASIONS = [
  { name: "Birthday", bg: "#F8DDE3" },
  { name: "Anniversary", bg: "#F1D3D8" },
  { name: "Wedding", bg: "#F6E6E3" },
  { name: "Thank you", bg: "#E8DFF4" },
  { name: "Get well soon", bg: "#DDE8F4" },
  { name: "Festive", bg: "#F7E8C9" },
];

export const FAQ = [
  ["Can I choose the colours?", "Yes. Pick a colour on the product, or tell us your own colours on WhatsApp and we will make it that way."],
  ["How do I order?", "Press Order on WhatsApp on any product. The message arrives with the product, quantity and option already filled in."],
  ["Do you make custom hampers?", "Yes. Send the occasion, your budget and the colours you like, and we will suggest what goes inside."],
  ["How long does an order take?", "It depends on the item and how many you need. Tell us your date on WhatsApp and we will confirm if it works."],
  ["Can I order in bulk or for an event?", "Yes. Message us the quantity and the occasion, and we will discuss it with you."],
];

export const IG_HANDLE = "@the_gifting_aff.air";
export const NAV = [
  ["Collection", "#collection"],
  ["Occasions", "#occasions"],
  ["How to order", "#how"],
  ["Our craft", "#craft"],
  ["FAQ", "#faq"],
];
export const MARQUEE = ["Handmade with love", "Personalised gifts", "Curated hampers", "Evil eye bouquets", "Chenille flowers", "Custom orders", "Order via WhatsApp", "Gifts, love, smiles"];
