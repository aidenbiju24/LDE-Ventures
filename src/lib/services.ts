export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  longDescription: string;
  features: string[];
  cta: string;
  metaTitle: string;
  metaDescription: string;
}

export const SERVICES: ServiceData[] = [
  {
    slug: "sourcing",
    title: "Sourcing / Finds",
    shortTitle: "Sourcing",
    headline: "We find what others can't.",
    description:
      "You've looked everywhere. Searched every site, called every supplier, hit dead end after dead end. That's where we start. LGE Ventures specializes in tracking down hard-to-find items and getting them into your hands.",
    longDescription:
      "Whether it's a discontinued part, a rare collectible, or a bulk order that nobody else will touch — we've got the connections and the patience to make it happen. We don't just search; we dig. Our network runs deep, and we treat every find like it's personal.",
    features: [
      "Hard-to-find product sourcing across industries",
      "Discontinued and rare item location",
      "Bulk and specialty order fulfillment",
      "Direct supplier relationship management",
      "End-to-end procurement handling",
    ],
    cta: "Got something you can't find? Let's talk.",
    metaTitle: "Sourcing & Finds — LGE Ventures",
    metaDescription:
      "LGE Ventures tracks down hard-to-find items, discontinued products, and rare finds that other sources can't locate.",
  },
  {
    slug: "ventures",
    title: "Ventures / Buying",
    shortTitle: "Ventures",
    headline: "Smart money. Real opportunities.",
    description:
      "LGE Ventures identifies, acquires, and invests in businesses with real potential. We're not chasing trends — we're looking for solid operations that make sense, run well, and have room to grow.",
    longDescription:
      "Every acquisition starts with a conversation. We sit down, look at the numbers, understand the people, and figure out if there's a fit. No corporate jargon, no complicated pitch decks. Just honest evaluation and a handshake when the numbers work.",
    features: [
      "Business acquisition and investment",
      "Operational evaluation and due diligence",
      "Growth-stage venture partnerships",
      "Portfolio diversification across industries",
      "Hands-on ownership transition support",
    ],
    cta: "Have a business worth talking about? Reach out.",
    metaTitle: "Ventures & Business Acquisition — LGE Ventures",
    metaDescription:
      "LGE Ventures acquires and invests in businesses with solid fundamentals and real growth potential.",
  },
  {
    slug: "benefits-consulting",
    title: "Benefits Consulting",
    shortTitle: "Benefits",
    headline: "Benefits that actually work for your team.",
    description:
      "Navigating employee benefits shouldn't feel like a second job. LGE Ventures provides professional B2B benefits consulting — helping companies build packages that attract talent and keep people around.",
    longDescription:
      "We work directly with business owners and HR teams to assess what's working, what's not, and what your employees actually need. No cookie-cutter plans. No one-size-fits-all. Just straightforward guidance that saves you money and keeps your people happy.",
    features: [
      "Comprehensive benefits program assessment",
      "Custom plan design and vendor evaluation",
      "Compliance review and regulatory guidance",
      "Cost optimization and renewal strategy",
      "Ongoing advisory and employee communication support",
    ],
    cta: "Ready to rethink your benefits? Let's start.",
    metaTitle: "Benefits Consulting — LGE Ventures",
    metaDescription:
      "Professional B2B benefits consulting from LGE Ventures. We help companies build employee benefits packages that work.",
  },
  {
    slug: "handyman",
    title: "Handyman Services",
    shortTitle: "Handyman",
    headline: "Fix it right. The first time.",
    description:
      "Leaky faucet. Broken fence. That shelf you've been meaning to hang for six months. LGE Ventures offers hands-on handyman services for homes and properties — done properly, done promptly, and done with care.",
    longDescription:
      "We show up when we say we will, we do the work right, and we clean up after ourselves. No mystery charges, no half-finished jobs. From minor repairs to bigger property projects, we handle it with the same attention whether it's a quick fix or a full weekend job.",
    features: [
      "Home repair and general maintenance",
      "Property improvement projects",
      "Fixture installation and replacement",
      "Drywall, painting, and finish work",
      "Outdoor and structural repair",
    ],
    cta: "Got a job that needs doing? Give us a call.",
    metaTitle: "Handyman Services — LGE Ventures",
    metaDescription:
      "Reliable handyman services from LGE Ventures. Home repairs, property maintenance, and improvement projects done right.",
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
