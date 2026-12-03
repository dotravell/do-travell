export type Testimonial = { quote: string; name: string; trip: string };

// Add REAL quotes here (with the traveller's permission), for example:
// { quote: "…", name: "First name", trip: "Sar Pass Trek, 2026" }
// While this list is empty, the card shows the "highlights" below instead.
export const testimonials: Testimonial[] = [];

export const highlights = [
  { text: "All six trips delivered under budget.", note: "Goa to Ladakh, 2023–2026" },
  {
    text: "Great team and excellent service.",
    note: "Kashmir, 2025",
  },
  { text: "Good vibes and great experiences.", note: "Himachal and Ladakh" },
  {
    text: "Loved the team.",
    note: "Every trip",
  },
];