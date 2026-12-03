import { journey, totalDays } from "@/content/journey";
import { Bento } from "./bento/Bento";

export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative bg-(--paper) text-(--ink) [--ink:#0b3b26] [--paper:#f4edda]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-8 sm:px-8 sm:pt-24 sm:pb-10">
        <p className="text-xs tracking-[0.3em] text-(--ink)/60 uppercase">
          The journey so far
        </p>
        <h2
          id="journey-title"
          className="mt-4 max-w-3xl text-4xl leading-[1.05] font-medium tracking-tight sm:text-6xl"
        >
          {journey.length} trips.{" "}
          <span className="text-(--ink)/45">{totalDays} days on the road.</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg text-(--ink)/70">
          Real trips, planned and coordinated by our founder, from the beaches
          of Goa to a 5,360 m pass in Ladakh.
        </p>
      </div>

      <Bento />
    </section>
  );
}