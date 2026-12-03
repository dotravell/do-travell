"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { journey } from "@/content/journey";
import { AboutCard } from "./AboutCard";
import { Card } from "./Card";
import { ContactCard } from "./ContactCard";
import { LocationCards } from "./LocationCards";
import { LogoCard } from "./LogoCard";
import { ShowcaseCard } from "./ShowcaseCard";
import { TestimonialCard } from "./TestimonialCard";

export function Bento() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.15 });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  // Auto-play through the trips until someone taps a location.
  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const id = setInterval(
      () => setActive((a) => (a + 1) % journey.length),
      5000
    );
    return () => clearInterval(id);
  }, [auto, inView, reduce]);

  function select(i: number) {
    setAuto(false);
    setActive(i);
  }

  return (
    <div
      ref={ref}
      className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-3 pb-20 sm:gap-4 sm:px-6 lg:grid-cols-12 lg:grid-rows-[17rem_16rem_16rem] lg:px-8"
    >
      <Card className="bg-[#d9e5d6] lg:col-span-8">
        <AboutCard />
      </Card>

      <Card className="h-44 bg-[#0b3b26] lg:col-span-4 lg:h-auto" delay={0.08}>
        <LogoCard />
      </Card>

      <Card
        className="h-56 bg-transparent lg:col-span-3 lg:col-start-1 lg:row-start-2 lg:h-auto"
        delay={0.05}
      >
        <LocationCards active={active} onSelect={select} />
      </Card>

      <Card
        className="h-[34rem] bg-[#0b3b26] lg:col-span-6 lg:col-start-4 lg:row-span-2 lg:row-start-2 lg:h-auto"
        delay={0.1}
      >
        <ShowcaseCard active={active} />
      </Card>

      <Card
        className="min-h-[15rem] bg-white lg:col-span-3 lg:col-start-1 lg:row-start-3 lg:min-h-0"
        delay={0.05}
      >
        <TestimonialCard />
      </Card>

      <Card
        className="min-h-[26rem] bg-white lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-2 lg:min-h-0"
        delay={0.1}
      >
        <ContactCard />
      </Card>
    </div>
  );
}