"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { SERVICES } from "@/lib/services";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import React from "react";

const serviceIcons: Record<string, React.ReactNode> = {
  sourcing: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
      <path d="M11 8v6M8 11h6" />
    </svg>
  ),
  ventures: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 20h.01" />
      <path d="M7 20v-4" />
      <path d="M12 20v-8" />
      <path d="M17 20V8" />
      <path d="M22 4v16" />
    </svg>
  ),
  "benefits-consulting": (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  handyman: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function ServiceCard({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  return (
    <motion.div variants={itemVariants}>
      <Link
        href={`/services/${service.slug}`}
        className="group relative block rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 lg:p-10 transition-all duration-300 hover:border-primary-gold/18 hover:bg-white/[0.035] hover:shadow-[0_20px_50px_rgba(0,0,0,0.22)]"
        id={`service-card-${service.slug}`}
      >
        <div className="flex items-start justify-between gap-4 mb-10">
          <div className="w-12 h-12 rounded-xl bg-primary-gold/10 border border-primary-gold/10 flex items-center justify-center text-primary-gold transition-colors duration-300 group-hover:bg-primary-gold group-hover:text-deep-black">
            {serviceIcons[service.slug]}
          </div>
          <span className="text-[2.25rem] lg:text-[3rem] leading-none text-warm-white/[0.05] font-[family-name:var(--font-display)] select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="text-warm-white mb-3 transition-colors duration-300 group-hover:text-primary-gold">
          {service.title}
        </h3>
        <p className="text-warm-white/48 text-[0.97rem] leading-relaxed max-w-prose mb-8">
          {service.description}
        </p>

        <div className="flex items-center justify-between gap-3 pt-6 border-t border-white/[0.06]">
          <span className="text-xs tracking-[0.16em] uppercase text-primary-gold/70 font-semibold">
            Learn more
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary-gold/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary-gold"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ServicesOverview() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="relative py-28 lg:py-40 overflow-hidden section-gradient-radial"
      aria-labelledby="services-heading"
    >
      {/* Decorative radial glow */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 100% 0%, rgba(201,168,76,0.04) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 mb-20"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div className="lg:col-span-5" variants={itemVariants}>
            <span className="label-caps mb-5 block">What We Do</span>
            <h2 id="services-heading" className="text-warm-white">
              Four lines of work.
              <br />
              <span className="text-primary-gold italic">One phone call.</span>
            </h2>
          </motion.div>
          <motion.div className="lg:col-span-5 lg:col-start-8 flex items-end" variants={itemVariants}>
            <p className="text-warm-white/50 text-base lg:text-lg leading-relaxed">
              Four service lines, one relationship. We keep the offer tight,
              the process simple, and the handoff clear.
            </p>
          </motion.div>
        </motion.div>

        {/* Service cards grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={i}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
