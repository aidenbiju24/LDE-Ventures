"use client";

import MasterpieceHero from "@/components/home/MasterpieceHero";
import ServicesOverview from "@/components/home/ServicesOverview";
import ValueProposition from "@/components/home/ValueProposition";
import AboutTeaser from "@/components/home/AboutTeaser";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <MasterpieceHero />
      <ServicesOverview />
      <ValueProposition />
      <AboutTeaser />
      <ContactCTA />
    </>
  );
}
