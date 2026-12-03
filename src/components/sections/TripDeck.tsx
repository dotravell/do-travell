"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { journey, type JourneyTrip } from "@/content/journey";
import { whatsappLink } from "@/lib/whatsapp";

const n = journey.length;
const STEP = 0.75; // rem: how much of each earlier card peeks out above the next
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export function TripDeck() {
  const ref = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // s = how many screens we have scrolled into the deck (0 to n - 1)
  const s = useTransform(scrollYProgress, (p) => p * (n - 1));

  return (
    <ol
      ref={ref}
      className="relative [--deck-top:5rem] lg:[--deck-top:7rem]"
      style={{ height: `${n * 100}svh` }}
    >
      {journey.map((trip, i) => (
        <TripCard key={trip.slug} trip={trip} index={i} s={s} />
      ))}
    </ol>
  );
}

function TripCard({
  trip,
  index,
  s,
}: {
  trip: JourneyTrip;
  index: number;
  s: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const [covered, setCovered] = useState(false);

  // 0 to 1 while the next card slides over this one
  const cover = useTransform(s, (v) => clamp(v - index));
  // 0 to 1 while this card slides in
  const enter = useTransform(s, (v) => clamp(v - (index - 1)));
  // 0 to 1 once the card is nearly in place
  const reveal = useTransform(s, (v) => clamp((v - (index - 0.75)) / 0.45));

  const scale = useTransform(cover, (c) => 1 - 0.06 * c);
  const dim = useTransform(cover, (c) => 0.45 * c);
  const imageY = useTransform(
    [enter, cover],
    ([e, c]) => `${(1 - e) * 7 - c * 7}%`
  );
  const revealY = useTransform(reveal, (r) => (1 - r) * 28);

  useMotionValueEvent(cover, "change", (c) => setCovered(c >= 0.98));

  const chips = [
    trip.group,
    trip.highlight
      ? `${trip.highlight.label}: ${trip.highlight.value}`
      : undefined,
  ].filter(Boolean) as string[];

  return (
    <li
      className="sticky top-0 h-svh px-3 sm:px-6 lg:px-8"
      style={{
        paddingTop: `calc(var(--deck-top) + ${index * STEP}rem)`,
        paddingBottom: `calc(0.75rem + ${(n - 1 - index) * STEP}rem)`,
      }}
    >
      <motion.article
        style={{
          scale: reduce ? 1 : scale,
          transformOrigin: "top center",
        }}
        className="relative mx-auto h-full max-h-[52rem] w-full max-w-6xl overflow-hidden rounded-[1.75rem] bg-[#0b3b26] shadow-[0_30px_60px_-20px_rgb(11_59_38/0.5)] lg:rounded-[2.25rem]"
      >
        {/* photo with parallax */}
        <motion.div
          style={{ y: reduce ? 0 : imageY }}
          className="absolute inset-x-0 top-[-8%] bottom-[-8%] will-change-transform"
        >
          <Image
            src={trip.image}
            alt={trip.alt}
            fill
            sizes="(min-width: 1024px) 1152px, 100vw"
            quality={75}
            className="object-cover"
            style={{ objectPosition: trip.focus ?? "50% 50%" }}
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#04140c]/90 via-[#04140c]/25 to-transparent" />
        <motion.div
          aria-hidden
          style={{ opacity: reduce ? 0 : dim }}
          className="absolute inset-0 bg-[#04140c]"
        />

        {/* content */}
        <motion.div
          inert={covered}
          style={{
            opacity: reduce ? 1 : reveal,
            y: reduce ? 0 : revealY,
          }}
          className="relative flex h-full flex-col justify-between p-4 text-white sm:p-6 lg:p-10"
        >
          <div className="flex items-start justify-between gap-4">
            <p className="rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] tracking-[0.2em] uppercase backdrop-blur-md lg:text-xs">
              {trip.when} · {trip.days} days
            </p>
            <span
              aria-hidden
              className="text-5xl leading-none font-semibold text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.7)] sm:text-6xl lg:text-8xl"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0">
              <h3 className="text-4xl leading-[1.02] font-semibold tracking-tight sm:text-5xl lg:text-7xl">
                {trip.title}
              </h3>
              <p className="mt-2 text-[11px] tracking-[0.15em] text-white/75 uppercase max-lg:truncate lg:text-sm">
                {trip.route}
              </p>
            </div>

            <div className="rounded-2xl bg-[#0b3b26]/55 p-4 backdrop-blur-md lg:w-[26rem] lg:shrink-0 lg:p-6">
              <p className="text-sm leading-relaxed text-white/90 lg:text-base">
                {trip.story}
              </p>

              {chips.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2 text-xs">
                  {chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              )}

              {trip.credit && (
                <p className="mt-3 text-xs text-white/65">{trip.credit}</p>
              )}

              <a
                href={whatsappLink(
                  `Hi do.travell, I saw your ${trip.title} trip and I'd like to plan something similar.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-full bg-[#F5A524] px-5 py-2.5 text-sm font-semibold text-[#0b3b26] transition hover:brightness-105 lg:px-6 lg:py-3"
              >
                Plan a trip like this
              </a>
            </div>
          </div>
        </motion.div>
      </motion.article>
    </li>
  );
}