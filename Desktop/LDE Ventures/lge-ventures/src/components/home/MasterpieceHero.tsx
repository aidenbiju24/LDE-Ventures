"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { BRAND } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function MasterpieceHero() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const lineMaskVariants: Variants = {
    hidden: { y: "100%", rotate: 2 },
    visible: {
      y: 0,
      rotate: 0,
      transition: { duration: 0.9, ease: [0.215, 0.61, 0.355, 1] },
    },
  };

  const fadeInVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative overflow-hidden bg-deep-black pt-36 pb-20 lg:pt-40 lg:pb-28">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 78% 18%, rgba(201,168,76,0.08) 0%, transparent 28%), radial-gradient(circle at 10% 82%, rgba(201,168,76,0.04) 0%, transparent 32%), linear-gradient(to bottom, rgba(255,255,255,0.02), transparent 30%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 max-w-3xl"
        >
          <motion.div variants={fadeInVariants} className="flex items-center gap-4 mb-9 lg:mb-10">
            <Image
              src="/logo.png"
              alt="LGE Ventures Logo"
              width={52}
              height={52}
              priority
              className="w-12 h-12 object-contain"
            />
            <div>
              <div className="label-caps">Est. 2024</div>
              <p className="mt-1 text-[0.875rem] text-warm-white/45">
                Family-run service partner for work that needs to get done.
              </p>
            </div>
          </motion.div>

          <h1 className="text-warm-white leading-[0.92] tracking-tight mb-6 text-[clamp(2.9rem,4.8vw+0.9rem,5.9rem)] max-w-4xl">
            <div className="overflow-hidden block py-1">
              <motion.span variants={lineMaskVariants} className="block">
                One team.
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1">
              <motion.span variants={lineMaskVariants} className="block text-primary-gold italic">
                Four disciplines.
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1">
              <motion.span variants={lineMaskVariants} className="block">
                Clear outcomes.
              </motion.span>
            </div>
          </h1>

          <motion.p
            variants={fadeInVariants}
            className="text-lg lg:text-xl text-warm-white/62 mb-10 max-w-2xl font-[family-name:var(--font-body)] leading-relaxed"
          >
            {BRAND.description}
          </motion.p>

          <motion.div variants={fadeInVariants} className="flex flex-wrap gap-4">
            <Button href="/services" variant="primary" size="large">
              Explore Services
            </Button>
            <Button href="/contact" variant="outline" size="large">
              Talk to Us
            </Button>
          </motion.div>
        </motion.div>

        <motion.aside
          variants={fadeInVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 lg:justify-self-end w-full max-w-xl"
        >
          <div className="glass-panel-strong rounded-3xl border border-primary-gold/12 p-7 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
            <div className="flex items-center justify-between mb-8">
              <span className="label-caps">What You Get</span>
              <span className="text-[0.6875rem] tracking-[0.18em] uppercase text-warm-white/30">
                one relationship
              </span>
            </div>

            <div className="grid gap-5">
              {[
                "A single point of contact",
                "Fast response and clear next steps",
                "Service lines that work together",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl border border-white/[0.05] bg-white/[0.02] px-5 py-5"
                >
                  <div className="h-2.5 w-2.5 rounded-full bg-primary-gold shadow-[0_0_14px_rgba(201,168,76,0.45)]" />
                  <p className="text-warm-white/78 text-[0.95rem] leading-relaxed">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-primary-gold/12 bg-primary-gold/[0.06] p-6">
              <p className="text-[0.6875rem] tracking-[0.18em] uppercase text-primary-gold mb-2">
                Direct line
              </p>
              <p className="text-warm-white/70 leading-relaxed text-[0.95rem]">
                Call, message, or email. We keep the process simple and the handoff clean.
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
