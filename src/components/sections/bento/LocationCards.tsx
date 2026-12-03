import { journey } from "@/content/journey";

export function LocationCards({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Choose a trip"
      className="flex h-full w-full items-stretch"
    >
      {journey.map((trip, i) => {
        const on = i === active;
        return (
          <button
            key={trip.slug}
            type="button"
            aria-pressed={on}
            aria-label={trip.title}
            onClick={() => onSelect(i)}
            style={{ zIndex: on ? 20 : i }}
            className={`relative min-w-0 rounded-[1.75rem] border border-(--ink)/10 transition-[flex-grow,background-color,color] duration-500 ease-out motion-reduce:transition-none ${
              i > 0 ? "-ml-3" : ""
            } ${
              on
                ? "flex-[2.2] bg-(--ink) text-[#f4edda]"
                : "flex-1 bg-white text-(--ink) hover:bg-[#fbf7ec]"
            }`}
          >
            <span
              aria-hidden
              className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] tracking-widest opacity-60"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="absolute inset-0 flex rotate-180 items-center justify-center text-sm font-medium tracking-wide [writing-mode:vertical-rl]">
              {trip.short}
            </span>
          </button>
        );
      })}
    </div>
  );
}