"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import frame from "@/assets/images/hero/window-frame.png";
import slide1 from "@/assets/images/hero/slide-1.png";
import slide2 from "@/assets/images/hero/slide-2.png";
import slide3 from "@/assets/images/hero/slide-3.png";
import slide4 from "@/assets/images/hero/slide-4.png";

const slides = [slide1, slide2, slide3, slide4];
const INTERVAL = 5500;
const pad = (n: number) => String(n).padStart(2, "0");

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // setTimeout (not setInterval) so a manual dot click restarts the timer
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVAL,
    );
    return () => clearTimeout(id);
  }, [index, paused]);

  return (
    <>
      {/* The window */}
      <div
        className="fade-up relative order-1 aspect-[3/4] w-[min(78vw,22rem)] justify-self-center lg:order-2 lg:h-[min(calc(100svh-10rem),58rem)] lg:w-auto"
        style={{ "--delay": "150ms" } as CSSProperties}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Slides, clipped to the opening (the frame covers the edges) */}
        <div
          className="absolute inset-x-[9%] inset-y-[10%] isolate overflow-hidden bg-forest"
          style={{ borderRadius: "40% / 30%" }}
        >
          {slides.map((src, i) => (
            <Image
              key={i}
              src={src}
              alt=""
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 40vw, 80vw"
              data-active={i === index}
              className="hero-slide object-cover"
            />
          ))}
        </div>

        {/* Fixed cream logo, separate from the slides */}
        <div
          aria-hidden="true"
          className="logo-mask absolute left-1/2 top-[43%] z-10 aspect-[844/524] w-[42%] -translate-x-1/2 -translate-y-1/2"
        />

        {/* Frame on top */}
        <Image
          src={frame}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 80vw"
          className="pointer-events-none z-20 object-fill"
          style={{ filter: "drop-shadow(0 30px 50px rgb(11 46 28 / 0.18))" }}
        />
      </div>

      {/* Dots (right edge) */}
      <div
        role="group"
        aria-label="Choose slide"
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3 sm:right-10 md:flex lg:right-16"
      >
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            className={`size-2.5 rounded-full transition-colors ${
              i === index ? "bg-pine" : "bg-pine/20 hover:bg-pine/40"
            }`}
          />
        ))}
      </div>

      {/* Counter + scroll cue (bottom right) */}
      <div className="absolute bottom-6 right-6 z-10 flex flex-col items-end gap-5 text-pine sm:right-10 lg:bottom-8 lg:right-16">
        <p className="text-lg tabular-nums tracking-[0.2em]" aria-hidden="true">
          {pad(index + 1)} / {pad(slides.length)}
        </p>
        <a
          href="#explore"
          className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.2em] transition-opacity hover:opacity-60"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14m0 0-6-6m6 6 6-6" />
          </svg>
          Scroll to explore
        </a>
      </div>
    </>
  );
}