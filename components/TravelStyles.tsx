"use client";

import Image from "next/image";
import localFont from "next/font/local";
import { useEffect, useRef, useState } from "react";
import { wa } from "./site";

const adventor = localFont({
  src: [
    { path: "../app/fonts/adventor-regular.otf", weight: "400" },
    { path: "../app/fonts/adventor-bold.otf", weight: "700" },
  ],
  display: "swap",
});

// Edit the wording or swap the photos here.
const STYLES = [
  {
    id: "family",
    name: "Family",
    line: "Slow, safe and made for every age.",
    img: "/hero/08-kashmir.webp",
    focus: "center 60%",
    perks: ["Easy-paced days", "Comfortable stays", "Kids and elders welcome"],
  },
  {
    id: "college",
    name: "College",
    line: "Big groups, big memories, small budgets.",
    img: "/hero/01-kashmir.webp",
    focus: "center 75%",
    perks: ["Group pricing", "Fun-first plans", "One easy booking"],
  },
  {
    id: "strangers",
    name: "Strangers",
    line: "Come alone. Leave with friends.",
    img: "/hero/07-sar-pass.webp",
    focus: "center 62%",
    perks: ["Join a ready group", "Experienced leader", "Fixed dates"],
  },
];

export default function TravelStyles() {
  const section = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.35 }
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  // Arrow keys move between the three options.
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (on + step + STYLES.length) % STYLES.length;
    setOn(next);
    tabs.current[next]?.focus();
  };

  const s = STYLES[on];

  return (
    <section ref={section} id="styles" className={`ts ${seen ? "in" : ""} ${adventor.className}`}>
      <style>{css}</style>

      <div className="ts-head">
        <h2>Travel your way<i>.</i></h2>
        <p>Three ways to go. One right way to do it.</p>
      </div>

      <div className="ts-tabs" role="tablist" aria-label="Travel style" onKeyDown={onKey}>
        {STYLES.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`ts-tab-${t.id}`}
            aria-selected={i === on}
            aria-controls="ts-pass"
            tabIndex={i === on ? 0 : -1}
            className={i === on ? "on" : ""}
            onClick={() => setOn(i)}
          >
            <small>0{i + 1}</small>
            <b>{t.name}</b>
            <span>{t.line}</span>
          </button>
        ))}
      </div>

      <article className="ts-pass" id="ts-pass" role="tabpanel" aria-labelledby={`ts-tab-${s.id}`}>
        <div className="ts-photo">
          {STYLES.map((t, i) => (
            <Image
              key={t.id}
              src={t.img}
              alt={i === on ? `${t.name} trip, from our travels` : ""}
              fill
              sizes="(min-width: 860px) 36vw, 90vw"
              className={i === on ? "on" : ""}
              style={{ objectFit: "cover", objectPosition: t.focus }}
            />
          ))}
          <span className="ts-tag">Boarding pass</span>
        </div>

        <div className="ts-perf" aria-hidden="true" />

        <div className="ts-info" key={s.id}>
          <p className="ts-route">do travell <b>→</b> Himalayas</p>
          <h3>{s.name} trips</h3>
          <p className="ts-line">{s.line}</p>
          <ul>
            {s.perks.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <a className="ts-go" href={wa(`Hi do travell, I'm interested in a ${s.name.toLowerCase()} trip.`)}>Enquire about {s.name.toLowerCase()} trips →</a>
        </div>
      </article>
    </section>
  );
}

const css = `
.ts { position: relative; overflow: hidden; height: 100vh; height: 100svh; min-height: 600px; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto minmax(0, 1fr);
  gap: 2svh; padding: 86px 18px 18px; background: #022013; color: #fdf7ea; }
.ts-head { text-align: center; }
.ts h2 { font-family: inherit; font-weight: 700; font-size: clamp(1.5rem, 6.6vw, 3rem); letter-spacing: -.015em; line-height: 1.15; }
.ts h2 i { font-style: normal; color: #f0a63a; }
.ts-head p { margin-top: 6px; font-size: .8rem; letter-spacing: .08em; opacity: .8; }

.ts-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.ts-tabs button { font: inherit; color: inherit; cursor: pointer; text-align: center; padding: 10px 4px; background: transparent; border: 1px solid #fdf7ea40; border-radius: 99px; transition: background .3s, color .3s, border-color .3s; }
.ts-tabs button small, .ts-tabs button span { display: none; }
.ts-tabs button b { font-size: .88rem; }
.ts-tabs button.on { background: #fdf7ea; color: #022013; border-color: #fdf7ea; }
.ts button:focus-visible, .ts a:focus-visible { outline: 2px solid #f0a63a; outline-offset: 3px; }

.ts-pass { position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto auto; min-height: 0; overflow: hidden; background: #fdf7ea; color: #032a1c; border-radius: 24px; box-shadow: 0 24px 50px #0007;
  opacity: 0; transform: translateY(40px); transition: opacity .8s .1s, transform .9s .1s cubic-bezier(.2,.7,.2,1); }
.ts.in .ts-pass { opacity: 1; transform: none; }
.ts-photo { position: relative; min-height: 0; background: #0d3a29; }
.ts-photo img { opacity: 0; transform: scale(1.08); transition: opacity .7s, transform 1.6s cubic-bezier(.2,.7,.2,1); }
.ts-photo img.on { opacity: 1; transform: none; }
.ts-tag { position: absolute; top: 12px; left: 12px; font-size: .62rem; letter-spacing: .2em; text-transform: uppercase; background: #fdf7eae6; color: #032a1c; padding: 6px 12px; border-radius: 99px; }
.ts-perf { position: relative; height: 0; border-top: 2px dashed #032a1c33; margin: 0 18px; }
.ts-perf::before, .ts-perf::after { content: ""; position: absolute; top: -13px; width: 24px; height: 24px; border-radius: 50%; background: #022013; }
.ts-perf::before { left: -30px; }
.ts-perf::after { right: -30px; }
.ts-info { padding: 14px 20px 18px; display: grid; gap: 6px; justify-items: start; animation: ts-in .5s both; }
.ts-route { font-size: .6rem; letter-spacing: .14em; white-space: nowrap; text-transform: uppercase; opacity: .6; }
.ts-route b { color: #f0a63a; }
.ts h3 { font-size: clamp(1.3rem, 5.8vw, 1.9rem); line-height: 1.15; }
.ts-line { font-size: .82rem; opacity: .8; }
.ts-info ul { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 6px; }
.ts-info li { font-size: .7rem; padding: 5px 10px; border-radius: 99px; background: #032a1c12; }
.ts-go { font-size: .82rem; font-weight: 700; background: #032a1c; color: #fdf7ea; padding: .7rem 1.3rem; border-radius: 99px; }
@keyframes ts-in { from { opacity: 0; transform: translateY(10px); } }

/* Short phones: give the photo more room */
@media (max-width: 859px) and (max-height: 680px) {
  .ts { gap: 1.2svh; padding-top: 80px; }
  .ts-head p, .ts-route { display: none; }
  .ts-info { padding: 12px 18px 14px; gap: 4px; }
  .ts-info ul { margin: 2px 0 4px; }
  .ts-info li { font-size: .66rem; padding: 4px 9px; }
  .ts-go { padding: .6rem 1.1rem; }
}

@media (min-width: 860px) {
  .ts { grid-template-columns: minmax(0, .9fr) minmax(0, 1.5fr); grid-template-rows: auto minmax(0, 1fr); column-gap: 5vw; row-gap: 3svh; align-content: center; padding: 110px 9vw 6svh; }
  .ts-head { grid-column: 1; grid-row: 1; text-align: left; align-self: end; }
  .ts h2 { font-size: min(3.6vw, 6.4svh); }
  .ts-head p { font-size: .95rem; }
  .ts-tabs { grid-column: 1; grid-row: 2; grid-template-columns: 1fr; align-content: start; gap: 10px; }
  .ts-tabs button { display: grid; grid-template-columns: auto 1fr; column-gap: 14px; row-gap: 3px; text-align: left; padding: 14px 20px; border-radius: 20px; }
  .ts-tabs button small { display: block; grid-row: span 2; align-self: center; color: #f0a63a; font-size: .8rem; letter-spacing: .1em; }
  .ts-tabs button.on small { color: #032a1c; }
  .ts-tabs button b { font-size: 1.15rem; }
  .ts-tabs button span { display: block; font-size: .78rem; opacity: .75; }
  .ts-tabs button:not(.on):hover { background: #fdf7ea14; }
  .ts-pass { grid-column: 2; grid-row: 1 / 3; grid-template-rows: none; grid-template-columns: minmax(0, 1.15fr) auto minmax(0, 1fr); align-self: center; height: min(100%, 70svh); }
  .ts-perf { height: auto; width: 0; margin: 18px 0; border-top: 0; border-left: 2px dashed #032a1c33; }
  .ts-perf::before, .ts-perf::after { left: -13px; }
  .ts-perf::before { top: -30px; }
  .ts-perf::after { top: auto; bottom: -30px; right: auto; }
  .ts-info { align-content: center; padding: 24px 32px; gap: 10px; }
  .ts h3 { font-size: clamp(1.5rem, 2.4vw, 2.3rem); }
  .ts-line { font-size: 1rem; }
  .ts-info li { font-size: .8rem; }
}
@media (prefers-reduced-motion: reduce) { .ts *, .ts-pass { transition: none !important; animation: none !important; } .ts-pass { opacity: 1; transform: none; } }
`;