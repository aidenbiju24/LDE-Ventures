"use client";

import { motion, Variants } from "framer-motion";
import FoundersBio from "@/components/about/FoundersBio";
import SunburstAccent from "@/components/brand/SunburstAccent";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const lineMaskVariants: Variants = {
  hidden: { y: "100%", opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] },
  },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AboutPage() {
  return (
    <article className="pt-36 pb-20 lg:pt-44 overflow-hidden bg-deep-black relative">
      <SunburstAccent position="top-left" size={600} opacity={0.02} />

      {/* Radial glow */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 100% 0%, rgba(201,168,76,0.03) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.header
          className="max-w-3xl mb-20 lg:mb-24"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.span
            className="label-caps mb-7 block text-primary-gold"
            variants={fadeVariants}
          >
            Our Story
          </motion.span>

          <h1 className="text-4xl lg:text-6xl text-warm-white mb-10">
            <div className="overflow-hidden py-1">
              <motion.span className="block" variants={lineMaskVariants}>
                Built for family.
              </motion.span>
            </div>
            <div className="overflow-hidden py-1">
              <motion.span className="block text-primary-gold italic" variants={lineMaskVariants}>
                Designed for hustle.
              </motion.span>
            </div>
          </h1>
        </motion.header>

        <FoundersBio />
      </div>
    </article>
  );
}
