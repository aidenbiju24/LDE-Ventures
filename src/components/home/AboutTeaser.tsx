"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Button from "@/components/ui/Button";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 25, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AboutTeaser() {
  return (
    <section
      className="relative py-28 lg:py-40 overflow-hidden"
      aria-labelledby="about-teaser-heading"
      style={{
        background:
          "linear-gradient(to bottom, #0A0A0A 0%, #151515 20%, #1A1A1A 50%, #151515 80%, #0A0A0A 100%)",
      }}
    >
      <div
        className="absolute top-0 left-0 w-[800px] h-[800px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 0% 0%, rgba(201,168,76,0.03) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          <motion.div className="lg:col-span-5 lg:order-2" variants={itemVariants}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] max-w-md mx-auto lg:mx-0 lg:ml-auto shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
                <div className="w-full h-[115%] absolute -top-[7.5%] left-0">
                  <Image
                    src="/founders.png"
                    alt="Gheevar Jacob and Anita Zacharia, founders of LGE Ventures"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 90vw, 40vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/60 via-transparent to-deep-black/10 pointer-events-none" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary-gold/15 pointer-events-none" />
              </div>

              <motion.div
                className="absolute -bottom-6 -right-6 w-36 h-36 pointer-events-none opacity-20 hidden lg:block"
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                <svg viewBox="0 0 100 100" fill="none" width="100%" height="100%">
                  <circle cx="50" cy="50" r="46" stroke="var(--lge-gold)" strokeWidth="0.7" strokeDasharray="6 4" />
                  <circle cx="50" cy="50" r="30" stroke="var(--lge-gold)" strokeWidth="0.4" />
                </svg>
              </motion.div>
            </div>
          </motion.div>

          <motion.div className="lg:col-span-6 lg:order-1" variants={itemVariants}>
            <span className="label-caps mb-5 block">The People Behind It</span>
            <h2 id="about-teaser-heading" className="text-warm-white mb-8">
              Gheevar & Anita.
              <br />
              <span className="text-primary-gold italic">Husband and wife.</span>
              <br />
              Business partners.
            </h2>
            <p className="text-warm-white/50 mb-7 leading-relaxed text-[0.975rem] font-[family-name:var(--font-body)] max-w-xl">
              LGE Ventures started with a simple idea: if you are good at figuring things out and you care about doing right by people, you can build something real. Gheevar Jacob and Anita Zacharia did not wait for a perfect plan. They started by showing up and solving problems.
            </p>
            <p className="text-warm-white/42 mb-14 leading-relaxed text-[0.975rem] font-[family-name:var(--font-body)] max-w-xl">
              Today, that same energy runs through everything we do, from sourcing hard-to-find products to consulting on employee benefits. Different work, same principle: do it well, do it honestly, and stand behind it.
            </p>
            <Button href="/about" variant="outline">
              Read Their Story
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
