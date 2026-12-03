"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { journey } from "@/content/journey";
import { whatsappLink } from "@/lib/whatsapp";

export function ShowcaseCard({ active }: { active: number }) {
  const reduce = useReducedMotion();
  const trip = journey[active];
  const stats = [
    { label: "Days", value: String(trip.days) },
    { label: "When", value: trip.when },
    trip.stat,
  ];

  return (
    <div className="absolute inset-0 text-white">
      {journey.map((t, i) => (
        <Image
          key={t.slug}
          src={t.image}
          alt={t.alt}
          fill
          sizes="(min-width: 1024px) 600px, 100vw"
          quality={75}
          style={{ objectPosition: t.focus ?? "50% 50%" }}
          className={`object-cover transition-[opacity,transform,filter] duration-1000 ease-out motion-reduce:transition-none ${
            i === active
              ? "scale-100 opacity-100 blur-0"
              : "scale-110 opacity-0 blur-sm"
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-[#04140c]/90 via-[#04140c]/35 to-transparent" />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 lg:p-6">
        <p className="rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] tracking-[0.2em] uppercase backdrop-blur-md">
          Trip {String(active + 1).padStart(2, "0")} /{" "}
          {String(journey.length).padStart(2, "0")}
        </p>
        <a
          href={whatsappLink(
            `Hi do.travell, I saw your ${trip.title} trip and I'd like to plan something similar.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#F5A524] px-4 py-2 text-xs font-semibold text-[#0b3b26] transition hover:brightness-105"
        >
          Plan a trip like this
        </a>
      </div>

      <motion.div
        key={trip.slug}
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute inset-x-0 bottom-0 p-5 lg:p-8"
      >
        <p className="text-[11px] tracking-[0.15em] text-white/75 uppercase max-lg:line-clamp-1 lg:text-xs">
          {trip.route}
        </p>
        <h3 className="mt-2 text-3xl font-semibold tracking-tight lg:text-5xl">
          {trip.title}
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 max-lg:line-clamp-4 lg:text-base">
          {trip.story}
        </p>
        {trip.credit && (
          <p className="mt-2 text-xs text-white/65">{trip.credit}</p>
        )}

        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/20 pt-4">
          {stats.map((s) => (
            <div key={s.label} className="min-w-0">
              <dt className="text-[11px] text-white/60">{s.label}</dt>
              <dd className="mt-1 text-base font-medium sm:text-xl lg:text-2xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </div>
  );
}