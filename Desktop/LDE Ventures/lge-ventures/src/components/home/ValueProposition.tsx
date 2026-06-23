"use client";

import { motion, Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const pillars = [
  {
    label: "One Relationship",
    text: "You don't need four vendors, four contracts, four invoices. You need one team that shows up and handles it. That's the pitch — and it's not a pitch, it's how we actually work.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Family-Run Accountability",
    text: "When a family puts their name on something, they mean it. We're not a faceless corporation. If something goes wrong, you know exactly who to call — and we'll pick up.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="9 22 9 12 15 12 15 22" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Range as a Strength",
    text: "People say 'jack of all trades' like it's a bad thing. We disagree. The breadth of what we do means we see connections others miss. A sourcing client becomes a consulting client. A handyman job turns into a venture opportunity.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const stats = [
  { value: "4", label: "Service lines" },
  { value: "1", label: "Relationship" },
  { value: "24h", label: "Response target" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ValueProposition() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="relative py-36 lg:py-48 overflow-hidden"
      aria-labelledby="value-heading"
      style={{
        background:
          "linear-gradient(to bottom, #0A0A0A 0%, #101010 35%, #101010 65%, #0A0A0A 100%)",
      }}
    >
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 0% 100%, rgba(201,168,76,0.035) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10"
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.div className="grid grid-cols-3 gap-6 lg:gap-8 mb-20 max-w-2xl" variants={itemVariants}>
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center rounded-2xl border border-white/[0.05] bg-white/[0.02] px-5 py-6">
              <div className="font-[family-name:var(--font-display)] text-4xl lg:text-5xl text-primary-gold mb-2">
                {stat.value}
              </div>
              <div className="text-[0.6875rem] tracking-[0.14em] uppercase text-warm-white/40 font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-16">
          <motion.div className="lg:col-span-4" variants={itemVariants}>
            <span className="label-caps mb-5 block">Why LGE</span>
            <h2 id="value-heading" className="text-warm-white mb-6">
              Why one partner
              <br />
              <span className="text-primary-gold italic">beats four vendors.</span>
            </h2>
            <motion.div className="w-24 h-px bg-gradient-to-r from-primary-gold/50 to-transparent origin-left" variants={lineVariants} />
            <p className="mt-6 text-warm-white/45 leading-relaxed text-[0.95rem] max-w-md">
              Less coordination, less noise, more follow-through.
            </p>
          </motion.div>

          {/* Pillars */}
          <div className="lg:col-span-7 lg:col-start-6 grid gap-7">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.label}
                variants={itemVariants}
                className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 lg:p-11 transition-all duration-300 hover:border-primary-gold/16 hover:bg-white/[0.035]"
              >
                <div className="flex items-start gap-8">
                  <div className="flex-shrink-0 relative">
                    <div className="w-14 h-14 rounded-full bg-primary-gold/10 border border-primary-gold/12 flex items-center justify-center text-primary-gold transition-all duration-300 group-hover:bg-primary-gold/18">
                      {pillar.icon}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-4 mb-3">
                      <h3 className="text-warm-white transition-colors duration-300 group-hover:text-primary-gold">
                        {pillar.label}
                      </h3>
                      <span className="text-[0.6875rem] tracking-[0.1em] text-warm-white/15 font-[family-name:var(--font-body)] font-semibold uppercase">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-warm-white/48 leading-relaxed text-[0.97rem]">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
