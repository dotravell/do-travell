"use client";

import localFont from "next/font/local";
import { useEffect, useState } from "react";
import { wa } from "./site";

const adventor = localFont({
  src: [
    { path: "../app/fonts/adventor-regular.otf", weight: "400" },
    { path: "../app/fonts/adventor-bold.otf", weight: "700" },
  ],
  display: "swap",
});

// Names shown after "Next:". The key is each section's id.
const NAMES: Record<string, string> = {
  destinations: "Destinations",
  styles: "Travel styles",
  treks: "Treks",
  about: "Why us",
  moments: "Moments",
  soon: "Coming soon",
  contact: "Contact",
};

export default function FlightProgress() {
  const [state, setState] = useState({ progress: 0, current: 0, total: 1, next: "" });

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      let current = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= window.innerHeight * 0.5) current = i;
      });
      if (progress > 0.99) current = sections.length - 1;
      const after = sections[current + 1];
      const next = after ? NAMES[after.id] ?? (current + 2 === sections.length ? "Contact" : "More") : "";
      setState({ progress, current, total: sections.length, next });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  const { progress, current, total, next } = state;

  const goNext = () => {
    const sections = document.querySelectorAll("main > section");
    sections[current + 1]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside className={`fp ${current > 0 ? "show" : ""} ${adventor.className}`} aria-label="Page progress">
      <style>{css}</style>

      <div className="fp-track" aria-hidden="true" style={{ "--p": progress } as React.CSSProperties}>
        <span className="fp-fill" />
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i <= current ? "done" : ""} style={{ "--at": total > 1 ? i / (total - 1) : 0 } as React.CSSProperties} />
        ))}
        <span className="fp-plane">{"\u2708\uFE0E"}</span>
      </div>

      {next ? (
        <button type="button" className="fp-next" onClick={goNext}>Next: {next} ↓</button>
      ) : (
        <a className="fp-next" href={wa("Hi do travell, I want to plan a trip.")}>Landed. Say hello</a>
      )}
    </aside>
  );
}

const css = `
.fp { position: fixed; z-index: 30; left: 50%; bottom: calc(10px + env(safe-area-inset-bottom)); display: flex; align-items: center; gap: 14px;
  width: min(360px, calc(100% - 24px)); height: 48px; padding: 0 6px 0 20px; border-radius: 99px; background: #032a1cf2; color: #fdf7ea; border: 1px solid #fdf7ea26; box-shadow: 0 10px 28px #0004;
  transform: translate(-50%, 160%); visibility: hidden; transition: transform .45s cubic-bezier(.2,.7,.2,1), visibility .45s; }
.fp.show { transform: translate(-50%, 0); visibility: visible; }
.fp-track { position: relative; flex: 1; height: 2px; background: #fdf7ea33; }
.fp-fill { position: absolute; left: 0; top: 0; height: 100%; width: calc(var(--p) * 100%); background: #f0a63a; }
.fp-track i { position: absolute; top: -2px; left: calc(var(--at) * 100%); width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: #7d9187; }
.fp-track i.done { background: #f0a63a; }
.fp-plane { position: absolute; z-index: 1; top: 1px; left: calc(var(--p) * 100%); width: 22px; height: 22px; margin: -11px; display: grid; place-items: center; font-size: 21px; line-height: 1; color: #fdf7ea; }
.fp-next { flex: none; height: 36px; display: flex; align-items: center; padding: 0 14px; border: 0; border-radius: 99px; background: #fdf7ea; color: #032a1c; font: inherit; font-size: .76rem; font-weight: 700; white-space: nowrap; cursor: pointer; }
.fp-next:focus-visible { outline: 2px solid #f0a63a; outline-offset: 2px; }

/* Reserve room on phones so the bar never covers a section's content */
@media (max-width: 859px) {
  main > section:not(#home) { padding-bottom: 70px !important; }
}
@media (min-width: 860px) {
  .fp { left: auto; right: 1.6vw; bottom: auto; top: 50%; flex-direction: column; gap: 22px; width: 40px; height: auto; padding: 20px 0 14px; transform: translate(200%, -50%); }
  .fp.show { transform: translate(0, -50%); }
  .fp-track { flex: none; width: 2px; height: 34vh; }
  .fp-fill { width: 100%; height: calc(var(--p) * 100%); }
  .fp-track i { top: calc(var(--at) * 100%); left: -2px; margin: -3px 0 0; }
  .fp-plane { top: calc(var(--p) * 100%); left: 1px; transform: rotate(90deg); }
  .fp-next { writing-mode: vertical-rl; width: 30px; height: auto; padding: 14px 0; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) { .fp { transition: none; } }
`;