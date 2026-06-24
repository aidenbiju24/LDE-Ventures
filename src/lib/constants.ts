export const BRAND = {
  name: "LGE Ventures",
  tagline: "Built for family. Designed for hustle.",
  description:
    "A family-run, multi-service company that handles sourcing, ventures, benefits consulting, and handyman services — all under one roof.",
} as const;

export const PALETTE = {
  deepBlack: "#0A0A0A",
  charcoal: "#1A1A1A",
  primaryGold: "#C9A84C",
  brightGold: "#F2C94C",
  warmWhite: "#F5F5F0",
  mutedGold: "#A8893A",
  darkGold: "#8B7332",
} as const;

/* TODO: replace with real phone number */
export const CONTACT = {
  phone: "- (708) - 263 - 7386",
  phoneHref: "tel:+17082637386",
  /* TODO: confirm real email */
  email: "hello@lgeventures.com",
  emailHref: "mailto:hello@lgeventures.com",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Sourcing / Finds", href: "/services/sourcing" },
      { label: "Ventures / Buying", href: "/services/ventures" },
      { label: "Benefits Consulting", href: "/services/benefits-consulting" },
      { label: "Handyman Services", href: "/services/handyman" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
