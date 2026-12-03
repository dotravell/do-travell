export type Trip = {
  slug: string;
  name: string;
  region: string;
  kind: "Trek" | "Holiday";
};

export const trips: Trip[] = [
  { slug: "kedarkantha", name: "Kedarkantha Trek", region: "Uttarakhand", kind: "Trek" },
  { slug: "hampta-pass", name: "Hampta Pass Trek", region: "Himachal Pradesh", kind: "Trek" },
  { slug: "kashmir-great-lakes", name: "Kashmir Great Lakes", region: "Kashmir", kind: "Trek" },
  { slug: "manali", name: "Manali Holiday", region: "Himachal Pradesh", kind: "Holiday" },
  { slug: "kashmir-holiday", name: "Kashmir Holiday", region: "Kashmir", kind: "Holiday" },
];