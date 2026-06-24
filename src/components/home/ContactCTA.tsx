"use client";

import { motion, Variants } from "framer-motion";
import Button from "@/components/ui/Button";
import { CONTACT } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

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

export default function ContactCTA() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="relative py-32 lg:py-48 overflow-hidden"
      aria-labelledby="contact-cta-heading"
      style={{
        background: "radial-gradient(ellipse 120% 80% at 50% 60%, rgba(26,26,26,1) 0%, rgba(10,10,10,1) 70%)",
      }}
    >

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,168,76,0.045) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10 text-center"
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="max-w-2xl mx-auto">
          <motion.span className="label-caps mb-5 block" variants={itemVariants}>
            Let&apos;s Talk
          </motion.span>

          <motion.h2
            id="contact-cta-heading"
            className="text-warm-white mb-6"
            variants={itemVariants}
          >
            Got something on
            <br />
            <span className="text-primary-gold italic">your list?</span>
          </motion.h2>

          <motion.p
            className="text-warm-white/50 text-lg mb-14 max-w-lg leading-relaxed mx-auto"
            variants={itemVariants}
          >
            Whether you need something found, something fixed, or something figured out, we keep the next step simple.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
            variants={itemVariants}
          >
            {/* TODO: replace with real phone number */}
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-3 px-10 py-5 bg-primary-gold text-deep-black font-semibold tracking-[0.04em] uppercase text-[0.875rem] transition-all duration-300 hover:bg-bright-gold rounded-sm"
              id="cta-phone-button"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Call {CONTACT.phone}</span>
            </a>
            <Button href="/contact" variant="outline" size="large">
              Send a Message
            </Button>
          </motion.div>

          <motion.div
            className="mt-16 flex flex-wrap items-center justify-center gap-4 text-[0.6875rem] tracking-[0.1em] uppercase text-warm-white/28 font-medium"
            variants={itemVariants}
          >
            <span className="flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.02] px-4 py-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/70 shadow-[0_0_6px_rgba(34,197,94,0.4)]" />
              Available now
            </span>
            <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-4 py-2">Free consultation</span>
            <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-4 py-2">No commitment</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
