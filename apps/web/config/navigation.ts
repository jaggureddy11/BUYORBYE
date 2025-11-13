import type {
  NavigationMegaItem,
  UtilityNavLink,
} from "../lib/types/navigation";

export const utilityNav: UtilityNavLink[] = [
  { label: "BuyOrBYE Insider", href: "/insider" },
  { label: "Track Orders", href: "/account/orders" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Support", href: "/support" },
];

export const loyaltyPromo = {
  title: "Unlock VIP Drops",
  description: "Join BuyOrBYE Insider and claim early access to limited drops.",
  ctaLabel: "Join Now",
  href: "/insider",
};

export const megaNavigation: NavigationMegaItem[] = [
  {
    id: "tech",
    label: "Tech Pulse",
    href: "/category/tech",
    columns: [
      {
        heading: "Trending Now",
        links: [
          { label: "Noise-Cancelling Headphones", href: "/c/tech/headphones" },
          { label: "Creator Laptops", href: "/c/tech/creator-laptops" },
          { label: "Wearables & Trackers", href: "/c/tech/wearables" },
          { label: "Smart Home Hubs", href: "/c/tech/smart-home" },
        ],
      },
      {
        heading: "Shop by Mission",
        links: [
          { label: "Remote Work", href: "/collections/remote-work" },
          { label: "Mobile Filmmaking", href: "/collections/mobile-filmmaking" },
          { label: "Studio Essentials", href: "/collections/studio" },
          { label: "Travel Tech", href: "/collections/travel-tech" },
        ],
      },
      {
        heading: "Guides & Tools",
        links: [
          {
            label: "Laptop Finder",
            href: "/tools/laptop-finder",
            badge: "new",
          },
          { label: "Camera Gear Index", href: "/guides/cameras" },
          { label: "Gadget Drops Calendar", href: "/calendar/drops" },
        ],
      },
    ],
    featured: [
      {
        label: "Rig the Ultimate Streaming Setup",
        href: "/stories/streaming-setup",
        eyebrow: "Field Tested",
        image: {
          src: "https://assets.buyorbye.app/navigation/streaming.jpg",
          alt: "Creator streaming setup with neon lighting",
        },
      },
      {
        label: "Pulse Report: AI Devices 2025",
        href: "/stories/ai-pulse",
        eyebrow: "New",
        image: {
          src: "https://assets.buyorbye.app/navigation/ai-device.jpg",
          alt: "AI companion device on a desk",
        },
      },
    ],
  },
  {
    id: "style",
    label: "Style Lab",
    href: "/category/style",
    columns: [
      {
        heading: "Shop the Vibe",
        links: [
          { label: "Statement Sneakers", href: "/c/style/sneakers" },
          { label: "Hyperlight Outerwear", href: "/c/style/outerwear" },
          { label: "Technical Streetwear", href: "/c/style/streetwear" },
          { label: "Everyday Essentials", href: "/c/style/essentials" },
        ],
      },
      {
        heading: "Collections",
        links: [
          { label: "Earth-Toned Capsule", href: "/collections/earth-toned" },
          { label: "City Cycling Kit", href: "/collections/city-cycling" },
          { label: "Weekend Reset", href: "/collections/weekend-reset" },
          { label: "After-Hours Sparks", href: "/collections/after-hours" },
        ],
      },
      {
        heading: "Shop with Purpose",
        links: [
          { label: "Planet Positive", href: "/collections/planet-positive" },
          { label: "Verified Women Founders", href: "/collections/women-led" },
          { label: "Adaptive Fit", href: "/collections/adaptive" },
        ],
      },
    ],
    featured: [
      {
        label: "BuyOrBYE Collective Capsule",
        href: "/stories/buyorbye-collective",
        eyebrow: "Limited",
        image: {
          src: "https://assets.buyorbye.app/navigation/collective.jpg",
          alt: "Models wearing BuyOrBYE collective capsule outfits",
        },
      },
      {
        label: "Fit Lab: Finding Your Perfect Sneaker",
        href: "/stories/fit-lab",
        eyebrow: "Essential",
        image: {
          src: "https://assets.buyorbye.app/navigation/fitlab.jpg",
          alt: "Sneaker close-up with measurement tape",
        },
      },
    ],
  },
  {
    id: "active",
    label: "Active Ops",
    href: "/category/active",
    columns: [
      {
        heading: "Disciplines",
        links: [
          { label: "High-Intensity Training", href: "/c/active/hit" },
          { label: "Outdoor Trail", href: "/c/active/trail" },
          { label: "Mind & Mobility", href: "/c/active/mobility" },
          { label: "Recovery Lab", href: "/c/active/recovery" },
        ],
      },
      {
        heading: "Shop by Goal",
        links: [
          { label: "Build Explosive Power", href: "/collections/power" },
          { label: "Endurance Mode", href: "/collections/endurance" },
          { label: "Hybrid Athlete", href: "/collections/hybrid" },
        ],
      },
      {
        heading: "Coaching",
        links: [
          { label: "Performance Programs", href: "/coaching/programs" },
          { label: "Community Challenges", href: "/coaching/challenges" },
          { label: "Athlete Stories", href: "/stories/athletes" },
        ],
      },
    ],
    featured: [
      {
        label: "Recovery Toolkit Essentials",
        href: "/stories/recovery-toolkit",
        eyebrow: "Editor's Pick",
        image: {
          src: "https://assets.buyorbye.app/navigation/recovery.jpg",
          alt: "Recovery tools arranged on a textured surface",
        },
      },
      {
        label: "Trail Tested Footwear Review",
        href: "/stories/trail-tested",
        eyebrow: "Deep Dive",
        image: {
          src: "https://assets.buyorbye.app/navigation/trail.jpg",
          alt: "Trail running shoes in a forest setting",
        },
      },
    ],
  },
];

