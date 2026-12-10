import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Destinations from "@/components/Destinations";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import FlightProgress from "@/components/FlightProgress";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Gallery />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
      <FlightProgress />
    </>
  );
}