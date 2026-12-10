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

const PLACES = [
  { name: "Kashmir", img: "/hero/08-kashmir.webp", line: "Family, college and group holidays", focus: "center 70%" },
  { name: "Himachal", img: "/hero/06-himachal.webp", line: "Triund · Sar Pass · Hampta Pass", focus: "70% center" },
  { name: "Uttarakhand", img: "/hero/03-uttarakhand.webp", line: "Kedarkantha · Kuari Pass · Chandrashila", focus: "center" },
];

export default function Destinations() {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(0);

  // Open the window shades when the section comes into view.
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.35 }
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  // Which card is in the middle of the swipe row.
  const onSwipe = () => {
    const ul = list.current!;
    const mid = ul.getBoundingClientRect().left + ul.clientWidth / 2;
    const gaps = Array.from(ul.children, (li) => {
      const r = li.getBoundingClientRect();
      return Math.abs(r.left + r.width / 2 - mid);
    });
    setActive(gaps.indexOf(Math.min(...gaps)));
  };

  const goTo = (i: number) => {
    const ul = list.current!;
    const li = ul.children[i] as HTMLElement;
    ul.scrollTo({ left: li.offsetLeft - (ul.clientWidth - li.clientWidth) / 2, behavior: "smooth" });
  };

  return (
    <section ref={section} id="destinations" className={`ds ${seen ? "in" : ""} ${adventor.className}`}>
      <style>{css}</style>

      <div className="ds-head">
        <h2>Pick a destination<i>.</i></h2>
        <p>Where would you like to wake up?</p>
      </div>

      <ul ref={list} onScroll={onSwipe}>
        {PLACES.map((p, i) => (
          <li key={p.name} className={i === active ? "on" : ""}>
            <a href={wa(`Hi do travell, I'm interested in a ${p.name} trip.`)}>
              <div className="ds-stage">
                <div className="ds-window">
                  <div className="ds-view">
                    <Image src={p.img} alt={`${p.name}, from our travels`} fill sizes="(min-width: 860px) 26vw, 55vw" style={{ objectFit: "cover", objectPosition: p.focus }} />
                    <span className="ds-shade" style={{ transitionDelay: `${i * 0.18}s` }} />
                  </div>
                  <Image className="ds-frame" src="/window/frame.png" alt="" fill sizes="(min-width: 860px) 33vw, 72vw" />
                </div>
              </div>
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              <span className="ds-go">Enquire →</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="ds-dots">
        {PLACES.map((p, i) => (
          <button key={p.name} type="button" aria-label={`Show ${p.name}`} className={i === active ? "on" : ""} onClick={() => goTo(i)} />
        ))}
      </div>
    </section>
  );
}

const css = `
.ds { position: relative; isolation: isolate; overflow: hidden; height: 100vh; height: 100svh; min-height: 600px;
  display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr) auto; gap: 2svh; padding: 86px 0 18px; background: #fdf7ea; color: #032a1c; }
.ds-head { position: relative; text-align: center; padding: 0 28px; }
.ds h2 { font-family: inherit; font-weight: 700; font-size: clamp(1.5rem, 6.6vw, 3rem); letter-spacing: -.015em; line-height: 1.15; }
.ds h2 i { font-style: normal; color: #f0a63a; }
.ds-head p { margin-top: 8px; font-size: .82rem; letter-spacing: .08em; }
.ds ul { position: relative; list-style: none; display: flex; min-height: 0; padding: 0 14%; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; scrollbar-width: none; }
.ds ul::-webkit-scrollbar { display: none; }
.ds li { flex: 0 0 100%; min-height: 0; scroll-snap-align: center; opacity: .5; transform: scale(.9); transition: opacity .4s, transform .4s; }
.ds li.on { opacity: 1; transform: none; }
.ds li a { display: flex; flex-direction: column; align-items: center; height: 100%; text-align: center; }
.ds-stage { flex: 1; width: 100%; min-height: 0; container-type: size; display: grid; place-items: center; }
.ds-window { position: relative; width: min(100cqw, 66.6cqh); aspect-ratio: 2 / 3; transition: transform .5s; }
.ds-view { position: absolute; inset: 16.8% 13.8% 14.8%; overflow: hidden; border-radius: 40% / 27%; background: #022013; }
.ds-view img { transition: transform 1.2s cubic-bezier(.2,.7,.2,1); transform: scale(1.18); }
.ds.in .ds-view img { transform: scale(1); }
.ds-shade { position: absolute; inset: 0; background: linear-gradient(#e9dfcc, #fbf5e8); box-shadow: 0 6px 16px #0004; transition: transform 1.1s cubic-bezier(.76,0,.24,1); }
.ds-shade::after { content: ""; position: absolute; left: 35%; right: 35%; bottom: 10%; height: 6px; border-radius: 9px; background: #b9ab8f; }
.ds.in .ds-shade { transform: translateY(-104%); }
.ds .ds-frame { object-fit: contain; pointer-events: none; filter: drop-shadow(0 14px 20px #4a3b2433); }
.ds h3 { font-size: clamp(1.25rem, 5.6vw, 1.8rem); font-weight: 700; line-height: 1.2; }
.ds li p { margin: 4px 0 8px; font-size: .74rem; opacity: .75; }
.ds-go { font-size: .8rem; background: #032a1c; color: #fdf7ea; padding: .55rem 1.2rem; border-radius: 99px; }
.ds a:focus-visible, .ds button:focus-visible { outline: 2px solid #f0a63a; outline-offset: -2px; }
.ds-dots { position: relative; display: flex; justify-content: center; gap: 4px; }
.ds-dots button { width: 28px; height: 20px; border: 0; background: none; cursor: pointer; display: grid; place-items: center; }
.ds-dots button::before { content: ""; width: 8px; height: 8px; border-radius: 9px; background: #032a1c33; transition: width .3s, background .3s; }
.ds-dots button.on::before { width: 24px; background: #032a1c; }

@media (max-width: 859px) {
  .ds li:not(.on) :is(h3, p, .ds-go) { opacity: 0; }
}
@media (min-width: 860px) {
  .ds { grid-template-rows: auto minmax(0, 1fr); gap: 3svh; padding: 106px 9vw 5svh; }
  .ds ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: minmax(0, 1fr); gap: 2vw; padding: 0; overflow: visible; }
  .ds li, .ds li.on { opacity: 1; transform: none; }
  .ds li a:hover .ds-window { transform: translateY(-8px); }
  .ds li a:hover .ds-view img { transform: scale(1.08); }
  .ds li p { font-size: .85rem; }
  .ds-dots { display: none; }
}
@media (prefers-reduced-motion: reduce) { .ds * { transition: none !important; } .ds-shade { display: none; } }
`;