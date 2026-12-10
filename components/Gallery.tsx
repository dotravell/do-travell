"use client";

import Image from "next/image";
import localFont from "next/font/local";
import { useCallback, useEffect, useRef, useState } from "react";

const adventor = localFont({
  src: [
    { path: "../app/fonts/adventor-regular.otf", weight: "400" },
    { path: "../app/fonts/adventor-bold.otf", weight: "700" },
  ],
  display: "swap",
});

type Moment = { src: string; place: string; focus?: string; video?: string };

// The first 5 (phones) or 6 (desktop) show on the page, in this order.
// Everything else appears in the full-screen viewer.
// To add a video: { video: "/gallery/clip.mp4", src: "/gallery/clip-poster.webp", place: "Ladakh" }
const MOMENTS: Moment[] = [
  { src: "/hero/05-sar-pass.webp", place: "Sar Pass", focus: "center 70%" },
  { src: "/hero/04-ladakh.webp", place: "Ladakh", focus: "center 60%" },
  { src: "/hero/03-uttarakhand.webp", place: "Uttarakhand", focus: "center" },
  { src: "/hero/07-sar-pass.webp", place: "Sar Pass", focus: "center 62%" },
  { src: "/hero/06-himachal.webp", place: "Himachal", focus: "center" },
  { src: "/hero/02-sar-pass.webp", place: "Sar Pass", focus: "center 60%" },
  { src: "/hero/08-kashmir.webp", place: "Kashmir" },
  { src: "/hero/01-kashmir.webp", place: "Kashmir" },
];

export default function Gallery() {
  const section = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  const show = (i: number) => {
    opener.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const hide = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);

  return (
    <section ref={section} id="moments" className={`gl ${seen ? "in" : ""} ${adventor.className}`}>
      <style>{css}</style>

      <div className="gl-head">
        <h2>Moments from the road<i>.</i></h2>
        <p>Real trips. Real people. Real mountains.</p>
      </div>

      <ul className="gl-grid">
        {MOMENTS.slice(0, 6).map((m, i) => (
          <li key={m.src} style={{ transitionDelay: `${i * 0.1}s` }}>
            <button type="button" onClick={() => show(i)} aria-label={`Open ${m.video ? "video" : "photo"} from ${m.place}`}>
              <Image src={m.src} alt="" fill sizes="(min-width: 860px) 26vw, 48vw" style={{ objectFit: "cover", objectPosition: m.focus ?? "center" }} />
              {m.video && <span className="gl-play" aria-hidden="true" />}
              <span className="gl-tag">{m.place}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="gl-more">
        <button type="button" onClick={() => show(0)}>View all {MOMENTS.length} moments →</button>
      </div>

      {open !== null && <Viewer items={MOMENTS} start={open} onClose={hide} />}
    </section>
  );
}

function Viewer({ items, start, onClose }: { items: Moment[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const box = useRef<HTMLDivElement>(null);
  const touch = useRef(0);
  const go = useCallback((d: number) => setI((n) => (n + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    box.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        // keep keyboard focus inside the viewer
        const b = Array.from(box.current!.querySelectorAll<HTMLElement>("button"));
        const first = b[0], last = b[b.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [go, onClose]);

  const m = items[i];

  return (
    <div
      ref={box}
      className={`gv ${adventor.className}`}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <style>{css}</style>
      <button type="button" className="gv-x" onClick={onClose} aria-label="Close viewer">×</button>
      <div className="gv-stage" onClick={onClose}>
        <div className="gv-media" key={i} onClick={(e) => e.stopPropagation()}>
          {m.video ? (
            <video src={m.video} poster={m.src} controls playsInline />
          ) : (
            <Image src={m.src} alt={`${m.place}, from our travels`} fill sizes="100vw" style={{ objectFit: "contain" }} priority />
          )}
        </div>
      </div>
      <button type="button" className="gv-nav gv-prev" onClick={() => go(-1)} aria-label="Previous">‹</button>
      <button type="button" className="gv-nav gv-next" onClick={() => go(1)} aria-label="Next">›</button>
      <p className="gv-cap"><b>{m.place}</b> <span>{i + 1} / {items.length}</span></p>
    </div>
  );
}

const css = `
.gl { position: relative; overflow: hidden; height: 100vh; height: 100svh; min-height: 600px; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 2svh; padding: 86px 16px 18px; background: #022013; color: #fdf7ea; }
.gl-head { text-align: center; }
.gl h2 { font-family: inherit; font-weight: 700; font-size: clamp(1.5rem, 6.6vw, 3rem); letter-spacing: -.015em; line-height: 1.15; }
.gl h2 i { font-style: normal; color: #f0a63a; }
.gl-head p { margin-top: 6px; font-size: .8rem; letter-spacing: .08em; opacity: .8; }
.gl-grid { list-style: none; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 8px; min-height: 0; }
.gl-grid li { min-height: 0; clip-path: inset(0 0 100% 0); transition: clip-path 1s cubic-bezier(.76,0,.24,1); }
.gl.in .gl-grid li { clip-path: inset(0); }
.gl-grid li:nth-child(1) { grid-row: 1 / 3; }
.gl-grid li:nth-child(6) { display: none; }
.gl-grid button { position: relative; display: block; width: 100%; height: 100%; padding: 0; border: 0; border-radius: 18px; overflow: hidden; background: #0d3a29; cursor: zoom-in; }
.gl-grid img { transition: transform 1s cubic-bezier(.2,.7,.2,1); }
.gl-tag { position: absolute; left: 10px; bottom: 10px; font-size: .68rem; letter-spacing: .06em; padding: 5px 11px; border-radius: 99px; background: #022013b3; color: #fdf7ea; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
.gl-play { position: absolute; top: 10px; right: 10px; width: 34px; height: 34px; border-radius: 50%; background: #fdf7eae6; }
.gl-play::after { content: ""; position: absolute; left: 13px; top: 10px; border-left: 11px solid #032a1c; border-top: 7px solid transparent; border-bottom: 7px solid transparent; }
.gl-more { text-align: center; }
.gl-more button, .gv button { font: inherit; cursor: pointer; }
.gl-more button { color: #022013; background: #fdf7ea; border: 0; border-radius: 99px; padding: .7rem 1.5rem; font-size: .84rem; font-weight: 700; }
.gl button:focus-visible, .gv button:focus-visible { outline: 2px solid #f0a63a; outline-offset: 3px; }

@media (min-width: 860px) {
  .gl { grid-template-rows: auto minmax(0, 1fr); gap: 3svh; padding: 108px 7vw 5svh; }
  .gl-head { grid-row: 1; grid-column: 1; text-align: left; align-self: end; }
  .gl h2 { font-size: min(3.6vw, 6.4svh); }
  .gl-head p { font-size: .95rem; }
  .gl-more { grid-row: 1; grid-column: 1; justify-self: end; align-self: end; }
  .gl-grid { grid-row: 2; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .gl-grid li:nth-child(1) { grid-row: 1 / 3; grid-column: 1; }
  .gl-grid li:nth-child(2) { grid-row: 1; grid-column: 2; }
  .gl-grid li:nth-child(3) { grid-row: 1 / 3; grid-column: 3; }
  .gl-grid li:nth-child(4) { grid-row: 1; grid-column: 4; }
  .gl-grid li:nth-child(5) { grid-row: 2; grid-column: 2; }
  .gl-grid li:nth-child(6) { display: block; grid-row: 2; grid-column: 4; }
  .gl-grid button { border-radius: 22px; }
  .gl-grid button:hover img { transform: scale(1.07); }
  .gl-tag { left: 14px; bottom: 14px; font-size: .78rem; }
}

/* Full-screen viewer */
.gv { position: fixed; z-index: 70; inset: 0; background: #011a10; color: #fdf7ea; animation: gv-in .3s both; }
.gv-stage { position: absolute; inset: 64px 0 70px; display: grid; place-items: center; }
.gv-media { position: relative; width: 100%; height: 100%; animation: gv-pic .45s both; }
.gv-media video { width: 100%; height: 100%; object-fit: contain; }
.gv-x, .gv-nav { position: absolute; z-index: 1; display: grid; place-items: center; border: 1px solid #fdf7ea40; border-radius: 50%; background: #022013cc; color: inherit; }
.gv-x { top: 14px; right: 14px; width: 46px; height: 46px; font-size: 1.8rem; line-height: 1; }
.gv-nav { bottom: 14px; width: 46px; height: 46px; font-size: 1.7rem; line-height: 1; padding-bottom: 3px; }
.gv-prev { left: 14px; }
.gv-next { right: 14px; }
.gv-cap { position: absolute; left: 70px; right: 70px; bottom: 18px; display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: .78rem; text-align: center; }
.gv-cap b { font-size: .95rem; }
.gv-cap span { opacity: .7; letter-spacing: .12em; }
@media (min-width: 860px) {
  .gv-stage { inset: 40px 110px 84px; }
  .gv-nav { bottom: auto; top: 50%; margin-top: -23px; }
  .gv-prev { left: 30px; }
  .gv-next { right: 30px; }
  .gv-cap { left: 0; right: 0; bottom: 14px; }
}
@keyframes gv-in { from { opacity: 0; } }
@keyframes gv-pic { from { opacity: 0; transform: scale(.96); } }
@media (prefers-reduced-motion: reduce) {
  .gl-grid li, .gl-grid img { transition: none !important; }
  .gl-grid li { clip-path: none; }
  .gv, .gv-media { animation: none !important; }
}
`;