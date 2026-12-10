"use client";
import { useEffect, useState } from "react";
import { SLIDES, SLIDE_MS } from "./site";

export default function Slideshow() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, playing]);

  return (
    <div className="stage">
      <figure className="arch">
        {SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={i === active ? `Trip photo from ${s.place}` : ""}
            className={i === active ? "on" : ""}
            fetchPriority={i === 0 ? "high" : "auto"}
          />
        ))}
        <figcaption>
          <span key={active} className="place">{SLIDES[active].place}</span>
          <button type="button" onClick={() => setPlaying((p) => !p)}>
            {playing ? "Pause" : "Play"}
          </button>
          <span className="steps" aria-hidden="true">
            {SLIDES.map((s, i) => (
              <i key={s.src} className={i <= active ? "done" : ""} />
            ))}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
