import Image from "next/image";
import type { CSSProperties } from "react";
import heroBg from "@/assets/images/hero/hero-bg.png";
import { HeroSlider } from "./HeroSlider";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden px-6 pb-28 pt-24 sm:px-10 lg:px-16 lg:pb-10 lg:pt-28">
      <Image
        src={heroBg}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-left-bottom"
      />

      <div className="mx-auto grid w-full max-w-[1800px] items-center gap-10 lg:grid-cols-[1.2fr_1fr_0.55fr]">
        <div className="order-2 lg:order-1">
          <h1
            className="fade-up text-[clamp(2.75rem,5vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-pine"
            style={delay(0)}
          >
            Do travel.
            <br />
            Do it right<span className="text-pine/25">.</span>
          </h1>

          <p
            className="fade-up mt-8 text-sm tracking-[0.2em] text-pine/80 sm:text-base"
            style={delay(200)}
          >
            Trek. Explore. Discover.
          </p>
        </div>

        <HeroSlider />
      </div>
    </section>
  );
}