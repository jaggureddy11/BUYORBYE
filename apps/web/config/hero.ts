export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  media: {
    desktop: string;
    mobile: string;
    alt: string;
  };
  tone: "dark" | "light";
};

export const heroSlides: HeroSlide[] = [
  {
    id: "sonicwave",
    eyebrow: "Signal Drop",
    title: "SonicWave Pro // Reality Tuned",
    description:
      "Immersive spatial audio and adaptive ANC co-signed by the BuyOrBYE Labs. Rated 4.8/5 by the creator collective.",
    ctaLabel: "Review Pulse",
    ctaHref: "/products/sonicwave-pro",
    secondaryCtaLabel: "Compare offers",
    secondaryCtaHref: "/products/sonicwave-pro#offers",
    media: {
      desktop: "https://images.buyorbye.app/hero/sonicwave-desktop.jpg",
      mobile: "https://images.buyorbye.app/hero/sonicwave-mobile.jpg",
      alt: "Person wearing SonicWave Pro headphones with neon background",
    },
    tone: "dark",
  },
  {
    id: "hyperflex",
    eyebrow: "Field Tested",
    title: "HyperFlex Storm Jacket // Anywhere Ready",
    description:
      "Tested from Mumbai monsoons to Bangalore night rides. Temperature regulating mesh, reflective panelling, zero compromise.",
    ctaLabel: "Read the verdict",
    ctaHref: "/products/hyperflex-storm-jacket",
    secondaryCtaLabel: "Shop capsule",
    secondaryCtaHref: "/collections/hyperflex",
    media: {
      desktop: "https://images.buyorbye.app/hero/hyperflex-desktop.jpg",
      mobile: "https://images.buyorbye.app/hero/hyperflex-mobile.jpg",
      alt: "Athlete wearing HyperFlex Storm Jacket under rain",
    },
    tone: "light",
  },
  {
    id: "airglide",
    eyebrow: "Exclusive",
    title: "AirGlide Tempo // Insider Only",
    description:
      "Limited run colorway with energy return foam, verified traction mapping, and Insider-only launch pricing.",
    ctaLabel: "Unlock access",
    ctaHref: "/products/airglide-tempo-trainers",
    secondaryCtaLabel: "Join Insider",
    secondaryCtaHref: "/insider",
    media: {
      desktop: "https://images.buyorbye.app/hero/airglide-desktop.jpg",
      mobile: "https://images.buyorbye.app/hero/airglide-mobile.jpg",
      alt: "AirGlide Tempo trainers floating in studio lighting",
    },
    tone: "dark",
  },
];

