export type JourneyTrip = {
  slug: string;
  short: string;
  title: string;
  when: string;
  days: number;
  group?: string;
  route: string;
  story: string;
  highlight?: { label: string; value: string };
  credit?: string;
  image: string;
  alt: string;
  focus?: string;
};

export const journey: JourneyTrip[] = [
  {
    slug: "goa",
    short: "Goa",
    title: "Goa",
    when: "2023",
    days: 4,
    group: "6 travellers",
    route: "North & South Goa",
    story:
      "Four days of beaches, old churches, Fontainhas and Bhagwan Mahavir National Park, planned end to end.",
    image: "/images/trips/goa.jpg",
    alt: "Photo from our Goa trip, 2023",
  },
  {
    slug: "uttarakhand",
    short: "Uttarakhand",
    title: "Uttarakhand",
    when: "2024",
    days: 14,
    group: "5 travellers",
    route: "Delhi · Badrinath · Mana · Valley of Flowers · Taj Mahal",
    story:
      "Badrinath, Mana and Vasudhara Falls were added on the spot, and when landslides halted the buses, we found another way through.",
    image: "/images/trips/uttarakhand.jpg",
    alt: "Photo from our Uttarakhand trip, 2024",
  },
  {
    slug: "kashmir",
    short: "Kashmir",
    title: "Kashmir",
    when: "2025",
    days: 12,
    route: "Delhi · Srinagar · Sonamarg · Pahalgam",
    story:
      "A college group tour. A landslide closed the Jammu–Srinagar highway on arrival, so the group was rerouted by flight, with consent from students and parents. Everyone returned safely.",
    credit: "Run together with a tour operator",
    image: "/images/trips/kashmir.jpg",
    alt: "Photo from our Kashmir trip, 2025",
  },
  {
    slug: "himachal",
    short: "Himachal",
    title: "Himachal Backpacking",
    when: "2025",
    days: 20,
    group: "4 travellers",
    route: "Shimla · Sangla · Chitkul · Kalpa · Kasol · Kalga · Manali",
    story:
      "Train, bus, taxi and trek in one 20-day loop, with transport, stays and bookings planned end to end.",
    image: "/images/trips/himachal.jpg",
    alt: "Photo from our Himachal backpacking trip, 2025",
  },
  {
    slug: "sar-pass",
    short: "Sar Pass",
    title: "Sar Pass Trek",
    when: "April 2026",
    days: 12,
    group: "12 travellers from Kerala",
    route: "Himachal Pradesh",
    story:
      "Led a 12-member group from Kerala, coordinating the trek logistics on the ground.",
    credit: "With Star Adventure Trekking Operators",
    image: "/images/trips/sar-pass.jpg",
    alt: "Photo from our Sar Pass trek, April 2026",
  },
  {
    slug: "ladakh",
    short: "Ladakh",
    title: "Ladakh by Bike",
    when: "2026",
    days: 19,
    group: "4 travellers",
    route: "Srinagar · Leh · Pangong · Hanle · Leh",
    story:
      "By bus from Srinagar to Leh, then Leh, Pangong and Hanle by bike, with a two-day village stay in Ganderbal.",
    highlight: { label: "Highest pass", value: "Chang La, about 5,360 m" },
    image: "/images/trips/ladakh.jpg",
    alt: "Photo from our Ladakh bike trip, 2026",
  },
];

export const totalDays = journey.reduce((sum, trip) => sum + trip.days, 0);