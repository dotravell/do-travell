"use client";

import localFont from "next/font/local";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { wa } from "./site";

const adventor = localFont({
  src: [
    { path: "../app/fonts/adventor-regular.otf", weight: "400" },
    { path: "../app/fonts/adventor-bold.otf", weight: "700" },
  ],
  display: "swap",
});

export default function Cta() {
  const section = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  // Glow follows the finger or cursor; the card tilts for a mouse only
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--x", `${x * 100}%`);
    el.style.setProperty("--y", `${y * 100}%`);
    if (e.pointerType === "mouse") {
      el.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 5}deg`);
    }
  };
  const reset = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <section ref={section} id="plan" className={`ct ${seen ? "in" : ""} ${adventor.className}`}>
      <style>{css}</style>
      <div className="ct-card" onPointerMove={follow} onPointerDown={follow} onPointerLeave={reset}>
        <h2>Your story is next<i>.</i></h2>
        <p>Tell us where you want to go and we’ll help you plan the trip.</p>
        <a className="ct-go" href={wa("Hi do travell, I'd like to plan a trip.")}>Plan my trip on WhatsApp</a>
      </div>
    </section>
  );
}

const css = `
.ct { padding: 40px 20px; background: #fdf7ea; color: #fdf7ea; }
.ct-card { max-width: 960px; margin: 0 auto; display: grid; justify-items: center; gap: 12px; text-align: center; padding: 32px 22px; background: #032a1c; border-radius: 20px; box-shadow: 0 8px 18px #032a1c33; }
.ct h2 { font-family: inherit; font-weight: 700; font-size: clamp(1.3rem, 5.6vw, 3rem); letter-spacing: -.015em; line-height: 1.15; }
.ct h2 i { font-style: normal; color: #f0a63a; }
.ct p { max-width: 36ch; font-size: .85rem; line-height: 1.5; opacity: .8; }
.ct-go { margin-top: 6px; background: #f0a63a; color: #032a1c; font-weight: 700; font-size: .85rem; padding: .75rem 1.4rem; border-radius: 99px; }
.ct-go:focus-visible { outline: 2px solid #f0a63a; outline-offset: 3px; }

/* Animations */
.ct-card { position: relative; overflow: hidden; isolation: isolate; opacity: 0; translate: 0 40px; transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: opacity .8s, translate .8s cubic-bezier(.2,.7,.2,1), transform .2s; }
.ct.in .ct-card { opacity: 1; translate: 0 0; }
.ct-card::before { content: ""; position: absolute; inset: 0; z-index: -1; background: radial-gradient(220px circle at var(--x, 50%) var(--y, 50%), #f0a63a40, transparent 70%); opacity: 0; transition: opacity .4s; }
.ct-card:hover::before, .ct-card:active::before { opacity: 1; }
.ct-card > * { opacity: 0; }
.ct.in .ct-card > * { animation: ct-up .6s both; }
.ct.in .ct-card > h2 { animation-delay: .2s; }
.ct.in .ct-card > p { animation-name: ct-fade; animation-delay: .35s; }
.ct.in .ct-card > a { animation-delay: .5s; }
.ct h2 i { display: inline-block; }
.ct.in h2 i { animation: ct-hop .7s .9s 2; }
.ct-go { position: relative; overflow: hidden; transition: scale .2s, box-shadow .2s; }
.ct-go::after { content: ""; position: absolute; inset: 0; background: linear-gradient(110deg, transparent 35%, #ffffff80 50%, transparent 65%); transform: translateX(-100%); animation: ct-shine 3.5s 1.5s infinite; }
.ct-go:hover { scale: 1.05; box-shadow: 0 8px 22px #f0a63a66; }
.ct-go:active { scale: .95; }
@keyframes ct-up { from { opacity: 0; translate: 0 18px; } to { opacity: 1; translate: 0 0; } }
@keyframes ct-fade { from { opacity: 0; translate: 0 18px; } to { opacity: .8; translate: 0 0; } }
@keyframes ct-hop { 50% { translate: 0 -.3em; } }
@keyframes ct-shine { 30%, 100% { transform: translateX(100%); } }

@media (min-width: 860px) {
  .ct { padding: 80px 9vw; }
  .ct-card { gap: 16px; padding: 64px 40px; border-radius: 26px; box-shadow: 0 20px 44px #032a1c40; }
  .ct p { font-size: 1rem; }
  .ct-go { font-size: .95rem; padding: .9rem 1.8rem; }
}
@media (prefers-reduced-motion: reduce) {
  .ct *, .ct *::after { animation: none !important; transition: none !important; }
  .ct-card { opacity: 1; translate: none; transform: none; }
  .ct-card > * { opacity: 1; }
  .ct p { opacity: .8; }
  .ct-go::after { display: none; }
}
`;