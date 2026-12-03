"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/config/site";
import { journey } from "@/content/journey";
import { whatsappLink } from "@/lib/whatsapp";

const bubbles = [
  { trip: 2, size: 44, x: "8%", y: "40%" },
  { trip: 4, size: 52, x: "68%", y: "4%" },
  { trip: 0, size: 84, x: "36%", y: "26%" },
  { trip: 3, size: 62, x: "6%", y: "68%" },
  { trip: 5, size: 50, x: "60%", y: "64%" },
];

export function ContactCard() {
  const reduce = useReducedMotion();
  return (
    <div className="relative flex h-full flex-col p-6 lg:p-7">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#f5c978]/70 via-[#fbe9c2]/40 to-transparent" />

      <div className="relative">
        <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">
          Plan your trip
        </h3>
        <p className="mt-2 max-w-[16rem] text-sm text-(--ink)/60">
          Tell us where and when. We reply on WhatsApp.
        </p>
      </div>

      <div className="relative mt-4 h-44 lg:h-auto lg:flex-1">
        {bubbles.map((b, k) => (
          <motion.div
            key={b.trip}
            animate={reduce ? undefined : { y: [0, -7, 0] }}
            transition={{
              duration: 5 + k * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: k * 0.5,
            }}
            className="absolute"
            style={{ left: b.x, top: b.y }}
          >
            <Image
              src={journey[b.trip].image}
              alt=""
              width={b.size}
              height={b.size}
              className="rounded-full object-cover shadow-lg ring-4 ring-white"
              style={{ width: b.size, height: b.size }}
            />
          </motion.div>
        ))}
      </div>

      <div className="relative mt-4">
        <a
          href={whatsappLink("Hi do.travell, I'd like to plan a trip.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-[#F5A524] px-6 py-4 font-semibold text-[#0b3b26] shadow-[0_12px_30px_-12px_rgb(245_165_36/0.9)] transition hover:brightness-105"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z" />
          </svg>
          Chat on WhatsApp
        </a>
        <a
          href={`mailto:${siteConfig.email}`}
          className="mt-3 block text-center text-xs text-(--ink)/65 underline-offset-4 hover:underline"
        >
          {siteConfig.email}
        </a>
      </div>
    </div>
  );
}