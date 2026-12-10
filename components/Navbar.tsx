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

const LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Destinations", href: "/#destinations" },
  { label: "Gallery", href: "/#moments" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

// Everything visitors can search. Add new trips here.
const TRIPS = [
  { name: "Kashmir", type: "Destination", words: "family college strangers" },
  { name: "Himachal Pradesh", type: "Destination", words: "family college strangers manali" },
  { name: "Uttarakhand", type: "Destination", words: "family college strangers" },
  { name: "Kedarkantha", type: "Trek · Uttarakhand", words: "kedarkanta snow" },
  { name: "Kuari Pass", type: "Trek · Uttarakhand", words: "" },
  { name: "Pangarchulla", type: "Trek · Uttarakhand", words: "peak" },
  { name: "Chandrashila", type: "Trek · Uttarakhand", words: "tungnath" },
  { name: "Triund", type: "Trek · Himachal", words: "dharamshala" },
  { name: "Sar Pass", type: "Trek · Himachal", words: "kasol snow" },
  { name: "Hampta Pass", type: "Trek · Himachal", words: "manali" },
  { name: "Family trips", type: "Travel style", words: "holiday package" },
  { name: "College trips", type: "Travel style", words: "students group" },
  { name: "Strangers trips", type: "Travel style", words: "solo group" },
  { name: "Ladakh", type: "Coming soon", words: "leh bike" },
  { name: "Kerala luxury", type: "Coming soon", words: "houseboat package" },
];

export default function Navbar() {
  const [open, setOpen] = useState<"menu" | "search" | null>(null);
  const [mode, setMode] = useState<"top" | "away" | "float">("top");
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  // At the top: see-through. Leaving the hero: hidden. Past it: floating.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setMode(y < 20 ? "top" : y < window.innerHeight * 0.75 ? "away" : "float");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    const timer = open === "search" ? setTimeout(() => input.current?.focus(), 150) : undefined;
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, [open]);

  const q = query.trim().toLowerCase();
  const results = TRIPS.filter((t) => `${t.name} ${t.type} ${t.words}`.toLowerCase().includes(q));
  const close = () => setOpen(null);

  return (
    <div className={adventor.className}>
      <style>{css}</style>

      <header className={`nv ${open ? "top lit" : mode} ${open === "menu" ? "dark" : ""}`}>
        <a href="/#home" aria-label="do travell home" onClick={close}>
          <Image
            className="nv-logo"
            src={open === "menu" ? "/brand/logo-cream.png" : "/brand/logo-green.png"}
            alt="do travell"
            width={800}
            height={497}
            sizes="160px"
            loading="eager"
          />
        </a>

        <div className="nv-right">
          <nav className="nv-links" aria-label="Main">
            {LINKS.slice(1, 4).map((l) => (
              <a key={l.label} href={l.href} onClick={close}>{l.label}</a>
            ))}
          </nav>

          <button
            type="button"
            className="nv-icon nv-search-btn"
            aria-label={open === "search" ? "Close search" : "Search trips"}
            aria-expanded={open === "search"}
            onClick={() => setOpen(open === "search" ? null : "search")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 21 21" />
            </svg>
          </button>

          <button
            type="button"
            className={`nv-icon nv-burger ${open === "menu" ? "x" : ""}`}
            aria-label={open === "menu" ? "Close menu" : "Open menu"}
            aria-expanded={open === "menu"}
            onClick={() => setOpen(open === "menu" ? null : "menu")}
          >
            <span /><span />
          </button>
        </div>
      </header>

      {/* Mobile menu: a window shade that pulls down, with a flight route */}
      <div className={`nv-shade ${open === "menu" ? "show" : ""}`}>
        <nav aria-label="Mobile">
          <svg className="nv-route" viewBox="0 0 40 400" preserveAspectRatio="none" aria-hidden="true">
            <path d="M20 0 C34 33 34 67 20 100 C6 133 6 167 20 200 C34 233 34 267 20 300 C6 333 6 367 20 400" />
          </svg>
          <span className="nv-plane" aria-hidden="true">{"\u2708\uFE0E"}</span>
          {LINKS.map((l, i) => (
            <a key={l.label} href={l.href} onClick={close} style={{ transitionDelay: open ? `${0.25 + i * 0.08}s` : "0s" }}>
              <i />
              {l.label}
            </a>
          ))}
        </nav>
        <a className="nv-cta" href={wa("Hi do travell, I want to plan a trip.")}>Chat on WhatsApp</a>
        <span className="nv-handle" aria-hidden="true" />
      </div>

      {/* Search */}
      <div className={`nv-search ${open === "search" ? "show" : ""}`} onClick={close}>
        <div className="nv-panel" role="dialog" aria-label="Search trips" onClick={(e) => e.stopPropagation()}>
          <input
            ref={input}
            type="search"
            value={query}
            maxLength={40}
            placeholder="Where do you want to go?"
            aria-label="Search trips or destinations"
            onChange={(e) => setQuery(e.target.value)}
          />
          <ul>
            {results.map((t) => (
              <li key={t.name}>
                <a href={wa(`Hi do travell, I'm interested in ${t.name}.`)} onClick={close}>
                  <b>{t.name}</b>
                  <small>{t.type}</small>
                </a>
              </li>
            ))}
            {results.length === 0 && (
              <li>
                <a href={wa(`Hi do travell, can you arrange a trip to ${query.trim()}?`)} onClick={close}>
                  <b>Ask us about it</b>
                  <small>We can arrange almost anything</small>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

const css = `
.nv { position: fixed; z-index: 50; top: 0; left: 0; right: 0; display: flex; justify-content: space-between; align-items: center;
  padding: 12px 20px; color: #032a1c; border: 1px solid transparent; transition: transform .45s cubic-bezier(.2,.7,.2,1), opacity .3s, visibility .45s; }
.nv.away { transform: translateY(-130%); opacity: 0; visibility: hidden; }
.nv.float { top: 10px; left: 10px; right: 10px; max-width: 1100px; margin: 0 auto; padding: 6px 10px 6px 20px; border-radius: 99px;
  background: #fdf7eae8; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-color: #032a1c18; box-shadow: 0 10px 30px #0003; animation: nv-drop .5s cubic-bezier(.2,.7,.2,1); }
.nv.lit { background: #fdf7ea; }
.nv.dark { color: #f5eedc; background: transparent; }
.nv-logo { display: block; width: 76px; height: auto; transition: width .3s; }
.nv.float .nv-logo { width: 62px; }
.nv-right { display: flex; align-items: center; gap: 4px; }
.nv-links { display: none; }
.nv-icon { width: 44px; height: 44px; display: grid; place-content: center; background: none; border: 0; color: inherit; cursor: pointer; border-radius: 50%; }
.nv-icon svg { width: 21px; height: 21px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }
.nv-burger { gap: 6px; justify-items: end; }
.nv-burger span { display: block; width: 24px; height: 2px; background: currentColor; border-radius: 2px; transition: transform .35s, width .35s; }
.nv-burger span + span { width: 15px; }
.nv-burger.x span { transform: translateY(4px) rotate(45deg); }
.nv-burger.x span + span { width: 24px; transform: translateY(-4px) rotate(-45deg); }
.nv a:focus-visible, .nv button:focus-visible { outline: 2px solid #f0a63a; outline-offset: 2px; }

.nv-shade { position: fixed; z-index: 40; inset: 0 0 auto; height: 100vh; height: 100dvh; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 4vh;
  padding: 90px 24px 56px; color: #f5eedc; background: linear-gradient(#022013e6, #022013b3 55%, #022013e6), url(/window/sky.png) center bottom / cover;
  border-radius: 0 0 36px 36px; transform: translateY(-102%); visibility: hidden; transition: transform .65s cubic-bezier(.76,0,.24,1), visibility .65s; overflow-y: auto; }
.nv-shade.show { transform: none; visibility: visible; }
.nv-shade nav { position: relative; display: flex; flex-direction: column; justify-content: space-between; height: min(52vh, 400px); width: min(260px, 100%); }
.nv-route { position: absolute; left: 0; top: 20px; width: 40px; height: calc(100% - 40px); overflow: visible; fill: none; stroke: #f0a63a; stroke-width: 1.5; stroke-dasharray: 5 6; }
.nv-plane { position: absolute; z-index: 2; left: 20px; top: 20px; width: 22px; height: 22px; margin: -11px; display: grid; place-items: center; font-size: 20px; line-height: 1; color: #f0a63a; transform: rotate(90deg); opacity: 0; }
.nv-shade.show .nv-plane { animation: nv-fly 1.6s .35s cubic-bezier(.45,0,.3,1) both; }
.nv-shade nav a { display: flex; align-items: center; gap: 22px; height: 40px; line-height: 1; font-size: clamp(1.5rem, 7.5vw, 2rem); font-weight: 700; opacity: 0; transform: translateX(30px); transition: opacity .4s, transform .5s; }
.nv-shade.show nav a { opacity: 1; transform: none; }
.nv-shade nav i { position: relative; z-index: 1; flex: none; width: 12px; height: 12px; margin: 0 14px; border-radius: 50%; border: 2px solid #f0a63a; background: #022013; }
.nv-cta { background: #f5eedc; color: #022013; padding: .8rem 1.6rem; border-radius: 99px; font-weight: 700; font-size: .9rem; }
.nv-handle { position: absolute; bottom: 16px; width: 70px; height: 7px; border-radius: 9px; background: #f5eedc99; }

.nv-search { position: fixed; z-index: 45; inset: 0; background: #02201399; padding: 88px 14px 20px; opacity: 0; visibility: hidden; transition: opacity .3s, visibility .3s; }
.nv-search.show { opacity: 1; visibility: visible; }
.nv-panel { max-width: 620px; margin: 0 auto; max-height: 100%; display: flex; flex-direction: column; background: #fdf7ea; color: #032a1c; border-radius: 26px; padding: 14px; box-shadow: 0 24px 60px #0006; transform: translateY(-14px); transition: transform .35s; }
.nv-search.show .nv-panel { transform: none; }
.nv-panel input { width: 100%; font: inherit; font-size: 1rem; color: inherit; background: #fff; border: 1px solid #032a1c33; border-radius: 99px; padding: .85rem 1.2rem; }
.nv-panel input:focus { outline: 2px solid #032a1c; }
.nv-panel ul { list-style: none; margin: 8px 0 0; padding: 0; overflow-y: auto; max-height: 52vh; }
.nv-panel li a { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 13px 12px; border-bottom: 1px solid #032a1c14; }
.nv-panel li a:hover, .nv-panel li a:focus-visible { background: #032a1c0d; border-radius: 12px; }
.nv-panel small { font-size: .72rem; opacity: .65; text-align: right; }

.nv-space { height: 72px; }

@media (min-width: 860px) {
  .nv { padding: 3.5vh 4vw; }
  .nv-logo { width: clamp(110px, 10vw, 165px); }
  .nv:not(.float) { align-items: flex-start; }
  .nv.float { top: 14px; padding: 8px 18px 8px 30px; }
  .nv.float .nv-logo { width: 78px; }
  .nv.lit:not(.float) { align-items: center; padding: 8px 4vw; }
  .nv.lit .nv-logo { width: 74px; }
  .nv-links { display: flex; gap: 44px; margin-right: 24px; padding-right: 28px; border-right: 1px solid currentColor; }
  .nv-links a { position: relative; padding: 6px 0; }
  .nv-links a::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: #f0a63a; transform: scaleX(0); transition: transform .3s; }
  .nv-links a:hover::after { transform: scaleX(1); }
  .nv-burger, .nv-shade { display: none; }
  .nv-space { height: clamp(100px, 15vh, 140px); }
}
@keyframes nv-drop { from { transform: translateY(-130%); } }
@keyframes nv-fly {
  0% { top: 20px; left: 20px; opacity: 0; }
  12.5% { top: calc(12.5% + 15px); left: 30px; opacity: 1; }
  25% { top: calc(25% + 10px); left: 20px; }
  37.5% { top: calc(37.5% + 5px); left: 10px; }
  50% { top: 50%; left: 20px; }
  62.5% { top: calc(62.5% - 5px); left: 30px; }
  75% { top: calc(75% - 10px); left: 20px; }
  87.5% { top: calc(87.5% - 15px); left: 10px; }
  100% { top: calc(100% - 20px); left: 20px; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .nv, .nv *, .nv-shade, .nv-shade *, .nv-search, .nv-search * { animation: none !important; transition: none !important; } }
`;