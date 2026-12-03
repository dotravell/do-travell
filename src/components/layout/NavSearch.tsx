"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { trips } from "@/content/trips";
import { whatsappLink } from "@/lib/whatsapp";

function SearchIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function NavSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return trips;
    return trips.filter((t) =>
      `${t.name} ${t.region} ${t.kind}`.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const reset = () => {
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={wrapperRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? reset() : setOpen(true))}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close search" : "Search destinations and trips"}
        className="grid size-10 place-items-center rounded-full text-pine transition hover:bg-pine/10"
      >
        {open ? <CloseIcon /> : <SearchIcon />}
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full border-t border-pine/10 bg-cream/95 shadow-[0_30px_60px_-30px_rgb(11_46_28/0.35)] backdrop-blur-xl"
        >
          <div className="mx-auto max-w-3xl px-6 py-6 sm:px-10">
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                const first = results[0];
                if (first) {
                  router.push(`/trips/${first.slug}`);
                  reset();
                }
              }}
            >
              <label htmlFor={`${panelId}-input`} className="sr-only">
                Search destinations and trips
              </label>
              <div className="flex items-center gap-3 border-b border-pine/20 pb-3 text-pine">
                <SearchIcon />
                <input
                  id={`${panelId}-input`}
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search destinations or trips…"
                  autoComplete="off"
                  className="w-full bg-transparent text-lg outline-none placeholder:text-pine/40"
                />
              </div>
            </form>

            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-pine/50">
              {query.trim() ? "Results" : "Popular"}
            </p>

            {results.length > 0 ? (
              <ul className="mt-2 divide-y divide-pine/10">
                {results.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/trips/${t.slug}`}
                      onClick={reset}
                      className="flex items-center justify-between py-3 transition-colors hover:text-pine/60"
                    >
                      <span className="font-medium">{t.name}</span>
                      <span className="text-sm text-pine/50">
                        {t.kind} · {t.region}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-pine/70">
                No match yet.{" "}
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4"
                >
                  Ask us on WhatsApp
                </a>{" "}
                and we&rsquo;ll plan it for you.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}