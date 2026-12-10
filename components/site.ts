export const WHATSAPP = "919400242883";

export const wa = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

// Hero slideshow: reorder, rename or swap photos here.
export const SLIDES = [
  { src: "/hero/01-kashmir.webp", place: "Kashmir" },
  { src: "/hero/02-sar-pass.webp", place: "Sar Pass" },
  { src: "/hero/03-uttarakhand.webp", place: "Uttarakhand" },
  { src: "/hero/04-ladakh.webp", place: "Ladakh" },
  { src: "/hero/05-sar-pass.webp", place: "Sar Pass" },
  { src: "/hero/06-himachal.webp", place: "Himachal" },
  { src: "/hero/07-sar-pass.webp", place: "Sar Pass" },
  { src: "/hero/08-kashmir.webp", place: "Kashmir" },
];

export const SLIDE_MS = 1500;
