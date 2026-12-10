"use client";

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

type Review = { quote: string; name: string; trip: string; rating?: 1 | 2 | 3 | 4 | 5 };

const REVIEWS: Review[] = [
  { quote: "Great and supportive team. Expert guides and good food.", name: "Razik", trip: "Sar Pass" },
  { quote: "Well planned and executed. Was able to see many dream destinations in a single trip, that too budget friendly.", name: "Farhan", trip: "Himachal" },
  { quote: "Responsible and great team. They replanned the whole trip safely due to natural calamities in the same place.", name: "Vishnu", trip: "Ladakh" },
  { quote: "A great team with great guides, accommodation and food. A team who listens to our needs and plans accordingly.", name: "Agra", trip: "Kashmir" },
];

export default function Testimonials() {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: true });

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  const read = () => {
    const ul = list.current;
    if (!ul) return;
    const mid = ul.getBoundingClientRect().left + ul.clientWidth / 2;
    const gaps = Array.from(ul.children, (li) => {
      const r = li.getBoundingClientRect();
      return Math.abs(r.left + r.width / 2 - mid);
    });
    setActive(gaps.indexOf(Math.min(...gaps)));
    setEdge({ start: ul.scrollLeft < 4, end: ul.scrollLeft + ul.clientWidth > ul.scrollWidth - 4 });
  };

  useEffect(() => {
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);

  const move = (dir: number) => {
    const ul = list.current!;
    const card = ul.children[0] as HTMLElement;
    ul.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };
  const goTo = (i: number) => {
    const ul = list.current!;
    const li = ul.children[i] as HTMLElement;
    ul.scrollTo({ left: li.offsetLeft - (ul.clientWidth - li.clientWidth) / 2, behavior: "smooth" });
  };

  const hasReviews = REVIEWS.length > 0;

  return (
    <section ref={section} id="reviews" className={`tm ${seen ? "in" : ""} ${adventor.className}`}>
      <style>{css}</style>

      <div className="tm-head">
        <h2>Words from the road<i>.</i></h2>
        <p>{hasReviews ? "What our travellers say." : "Our travellers' stories are on the way."}</p>
      </div>

      {hasReviews ? (
        <>
          <ul ref={list} className="tm-list" onScroll={read} tabIndex={0} aria-label="Traveller reviews">
            {REVIEWS.map((r, i) => (
              <li key={r.name + i} className={i === active ? "on" : ""} style={{ transitionDelay: `${i * 0.12}s` }}>
                <figure>
                  <span className="tm-mark" aria-hidden="true">“</span>
                  {r.rating && (
                    <p className="tm-stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
                      {"★".repeat(r.rating)}<span>{"★".repeat(5 - r.rating)}</span>
                    </p>
                  )}
                  <blockquote className={r.quote.length > 240 ? "long" : ""}>{r.quote}</blockquote>
                  <figcaption>
                    <span className="tm-avatar" aria-hidden="true">{r.name.trim().charAt(0).toUpperCase()}</span>
                    <span><b>{r.name}</b><small>{r.trip}</small></span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <div className="tm-ctrl">
            <button type="button" className="tm-arrow" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous review">‹</button>
            <div className="tm-dots">
              {REVIEWS.map((r, i) => (
                <button key={r.name + i} type="button" aria-label={`Show review ${i + 1}`} className={i === active ? "on" : ""} onClick={() => goTo(i)} />
              ))}
            </div>
            <button type="button" className="tm-arrow" onClick={() => move(1)} disabled={edge.end} aria-label="Next review">›</button>
          </div>
        </>
      ) : (
        <div className="tm-empty">
          <span className="tm-mark" aria-hidden="true">“</span>
          <h3>Be part of our first stories.</h3>
          <p>Join an upcoming trip and tell the next traveller how it went.</p>
          <a className="tm-go" href={wa("Hi do travell, I'd like to join an upcoming trip.")}>Ask about upcoming trips →</a>
        </div>
      )}
    </section>
  );
}

const css = `
.tm { position: relative; overflow: hidden; height: 100vh; height: 100svh; min-height: 600px; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 2svh; padding: 86px 0 18px; background: #fdf7ea; color: #032a1c; }
.tm-head { text-align: center; padding: 0 24px; }
.tm h2 { font-family: inherit; font-weight: 700; font-size: clamp(1.5rem, 6.6vw, 3rem); letter-spacing: -.015em; line-height: 1.15; }
.tm h2 i { font-style: normal; color: #f0a63a; }
.tm-head p { margin-top: 6px; font-size: .82rem; letter-spacing: .08em; opacity: .75; }
.tm button:focus-visible, .tm a:focus-visible, .tm-list:focus-visible { outline: 2px solid #f0a63a; outline-offset: 3px; }

.tm-list { list-style: none; display: flex; align-items: center; gap: 14px; min-height: 0; padding: 0 8%; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; scrollbar-width: none; }
.tm-list::-webkit-scrollbar { display: none; }
.tm-list li { flex: 0 0 100%; max-height: 100%; scroll-snap-align: center; opacity: 0; transform: translateY(40px) scale(.96); transition: opacity .8s, transform .9s cubic-bezier(.2,.7,.2,1); }
.tm.in .tm-list li { opacity: .5; transform: scale(.96); }
.tm.in .tm-list li.on { opacity: 1; transform: none; }
.tm figure { position: relative; display: grid; gap: 14px; max-height: 100%; overflow-y: auto; padding: 34px 24px 24px; background: #032a1c; color: #fdf7ea; border-radius: 26px; box-shadow: 0 20px 44px #032a1c40; }
.tm-mark { position: absolute; top: 14px; left: 22px; font-family: Georgia, 'Times New Roman', serif; font-size: 4.2rem; line-height: .8; height: 34px; color: #f0a63a; }
.tm-stars { margin-top: 6px; color: #f0a63a; letter-spacing: .15em; font-size: .95rem; text-align: right; }
.tm-stars span { color: #fdf7ea33; }
.tm blockquote { margin-top: 26px; font-size: clamp(1.05rem, 4.6vw, 1.35rem); line-height: 1.5; }
.tm blockquote.long { font-size: clamp(.92rem, 3.9vw, 1.1rem); }
.tm figcaption { display: flex; align-items: center; gap: 12px; padding-top: 14px; border-top: 1px dashed #fdf7ea40; }
.tm-avatar { flex: none; width: 42px; height: 42px; display: grid; place-items: center; border-radius: 50%; background: #fdf7ea; color: #032a1c; font-weight: 700; }
.tm figcaption b { display: block; }
.tm figcaption small { font-size: .74rem; opacity: .75; }

.tm-ctrl { display: flex; justify-content: center; align-items: center; gap: 10px; }
.tm-dots { display: flex; }
.tm-dots button { width: 28px; height: 28px; border: 0; background: none; cursor: pointer; display: grid; place-items: center; }
.tm-dots button::before { content: ""; width: 8px; height: 8px; border-radius: 9px; background: #032a1c33; transition: width .3s, background .3s; }
.tm-dots button.on::before { width: 24px; background: #032a1c; }
.tm-arrow { width: 42px; height: 42px; display: none; place-items: center; border-radius: 50%; border: 1px solid #032a1c44; background: none; color: inherit; font: inherit; font-size: 1.5rem; line-height: 1; padding-bottom: 3px; cursor: pointer; transition: background .25s, opacity .25s; }
.tm-arrow:hover:not(:disabled) { background: #032a1c; color: #fdf7ea; }
.tm-arrow:disabled { opacity: .3; cursor: default; }

.tm-empty { position: relative; align-self: center; justify-self: center; width: min(520px, calc(100% - 40px)); display: grid; justify-items: center; gap: 12px; text-align: center; padding: 46px 26px 32px; background: #032a1c; color: #fdf7ea; border-radius: 26px; box-shadow: 0 20px 44px #032a1c40;
  opacity: 0; transform: translateY(40px); transition: opacity .8s .1s, transform .9s .1s cubic-bezier(.2,.7,.2,1); }
.tm.in .tm-empty { opacity: 1; transform: none; }
.tm-empty .tm-mark { position: static; }
.tm-empty h3 { margin-top: 4px; font-size: clamp(1.3rem, 5.6vw, 1.8rem); line-height: 1.2; }
.tm-empty p { font-size: .88rem; line-height: 1.5; opacity: .8; max-width: 32ch; }
.tm-go { margin-top: 6px; background: #f0a63a; color: #032a1c; font-weight: 700; font-size: .85rem; padding: .75rem 1.4rem; border-radius: 99px; }
.tm:has(.tm-empty) { grid-template-rows: auto minmax(0, 1fr); }

/* Phones: every card is as tall as the tallest one */
@media (max-width: 859px) {
  /* Compact size */
  .tm { height: auto; min-height: 0; gap: 14px; padding: 64px 0 20px; }
  .tm h2 { font-size: clamp(1.3rem, 5.6vw, 2rem); }
  .tm-head p { margin-top: 4px; font-size: .76rem; }
  .tm-list { gap: 10px; padding: 0 11% 22px; }
  .tm figure { gap: 10px; padding: 22px 18px 16px; border-radius: 20px; box-shadow: 0 8px 18px #032a1c33; }
  .tm-mark { top: 10px; left: 16px; font-size: 3rem; height: 24px; }
  .tm blockquote { margin-top: 18px; font-size: .92rem; line-height: 1.45; }
  .tm blockquote.long { font-size: .84rem; }
  .tm figcaption { gap: 10px; padding-top: 10px; }
  .tm-avatar { width: 32px; height: 32px; font-size: .85rem; }
  .tm figcaption b { font-size: .88rem; }
  .tm figcaption small { font-size: .7rem; }
  .tm-empty { padding: 28px 20px 22px; border-radius: 20px; }
  .tm-list { display: grid; grid-auto-flow: column; grid-auto-columns: 100%; align-content: center; align-items: stretch; }
  .tm-list li { display: flex; flex-direction: column; }
  .tm figure { display: flex; flex-direction: column; flex: 1; }
  .tm figcaption { margin-top: auto; }
}

@media (min-width: 860px) {
  .tm { padding: 110px 0 5svh; gap: 3svh; }
  .tm h2 { font-size: min(3.6vw, 6.4svh); }
  .tm-head p { font-size: .95rem; }
  .tm-list { gap: 20px; padding: 0 9vw; scroll-padding: 0 9vw; scroll-snap-type: x proximity; }
  .tm-list li { flex: 0 0 calc((100% - 18vw - 40px) / 3); scroll-snap-align: start; }
  .tm.in .tm-list li { opacity: 1; transform: none; }
  .tm figure { padding: 40px 30px 28px; }
  .tm blockquote { font-size: clamp(1rem, 1.25vw, 1.2rem); }
  .tm blockquote.long { font-size: clamp(.9rem, 1.05vw, 1rem); }
  .tm-dots { display: none; }
  .tm-arrow { display: grid; }
  .tm-ctrl { gap: 16px; }
}
@media (prefers-reduced-motion: reduce) { .tm *, .tm-empty { transition: none !important; } .tm-list li, .tm-empty { opacity: 1; transform: none; } }
`;