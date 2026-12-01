export const siteConfig = {
  name: "do.travell",
  tagline: "Do travel. Do it right.",
  description:
    "Himalayan treks and holiday packages, planned from Kerala. Do travel. Do it right.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsapp: { number: "919400242883", display: "+91 94002 42883" },
  email: "dotravelholidays@gmail.com",
  instagram: {
    handle: "do.travell",
    url: "https://www.instagram.com/do.travell",
  },
} as const;
