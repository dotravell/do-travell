import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Journey />
    </main>
  );
}