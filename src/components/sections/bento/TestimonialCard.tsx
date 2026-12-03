"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { highlights, testimonials } from "@/content/testimonials";

const real = testimonials.length > 0;
const items = real
  ? testimonials.map((t) => ({ text: t.quote, by: `${t.name} · ${t.trip}` }))
  : highlights.map((h) => ({ text: h.text, by: h.note }));

export function TestimonialCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce || !inView) return;
    const id = setInterval(() => setI((v) => (v + 1) % items.length), 3800);
    return () => clearInterval(id);
  }, [paused, reduce, inView, i]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      className="flex h-full flex-col justify-between p-6 lg:p-7"
    >
      <div className="flex items-start justify-between">
        <span
          aria-hidden
          className="bg-gradient-to-b from-[#6f9a86] to-transparent bg-clip-text text-7xl leading-[0.75] font-semibold text-transparent"
        >
          “
        </span>
        <p className="text-[11px] tracking-[0.25em] text-(--ink)/50 uppercase">
          {real ? "From our travellers" : "Track record"}
        </p>
      </div>

      <div className="min-h-[6.5rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={i}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-lg leading-snug font-medium lg:text-xl">
              {items[i].text}
            </p>
            <footer className="mt-2 text-xs text-(--ink)/55">
              {items[i].by}
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="-mx-2 flex">
        {items.map((_, k) => (
          <button
            key={k}
            type="button"
            aria-label={`Show item ${k + 1}`}
            onClick={() => setI(k)}
            className="p-2"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                k === i ? "w-6 bg-(--ink)" : "w-1.5 bg-(--ink)/25"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}