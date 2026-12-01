import { whatsappLink } from "@/lib/whatsapp";

const swatches = [
  { name: "forest", className: "bg-forest border border-cream/20" },
  { name: "pine", className: "bg-pine" },
  { name: "cream", className: "bg-cream" },
  { name: "glacier", className: "bg-glacier" },
  { name: "sunrise", className: "bg-sunrise" },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-10 px-6 py-24 text-center">
      <p className="text-glacier text-xs tracking-[0.3em] uppercase">
        Sar Pass · 4,200 m
      </p>

      <h1 className="font-serif text-6xl leading-tight sm:text-8xl">
        Do travel. <em>Do it right.</em>
      </h1>

      <a
        href={whatsappLink()}
        className="bg-sunrise text-forest rounded-full px-8 py-4 font-semibold transition hover:brightness-110"
      >
        Plan on WhatsApp
      </a>

      <div className="flex gap-3">
        {swatches.map((s) => (
          <div key={s.name} className="flex flex-col items-center gap-2">
            <div className={`h-12 w-12 rounded-full ${s.className}`} />
            <span className="text-glacier text-[10px] tracking-widest uppercase">
              {s.name}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
