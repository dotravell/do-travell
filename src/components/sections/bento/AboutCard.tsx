export function AboutCard() {
  return (
    <div className="relative flex h-full flex-col justify-between gap-6 p-6 lg:p-7">
      <svg
        aria-hidden
        viewBox="0 0 400 160"
        className="pointer-events-none absolute right-0 bottom-0 w-[70%] text-(--ink) opacity-[0.08]"
      >
        <path
          d="M0 160 L90 60 L130 100 L210 20 L290 110 L330 70 L400 150 L400 160 Z"
          fill="currentColor"
        />
      </svg>

      <p className="relative text-[11px] tracking-[0.3em] text-(--ink)/60 uppercase">
        About do.travell
      </p>

      <div className="relative">
        <h3 className="max-w-2xl text-2xl leading-tight font-semibold tracking-tight sm:text-3xl lg:text-4xl">
          Planned by someone who has done the miles.
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-(--ink)/75 lg:text-base">
          Our founder planned six trips himself, from Goa to Ladakh. Now we
          connect travellers from Kerala with Himalayan trek operators and plan
          the rest: itinerary, bookings and every detail in between.
        </p>
      </div>
    </div>
  );
}