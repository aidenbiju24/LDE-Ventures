"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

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

const milestones = [
  {
    year: "The Beginning",
    title: "Figured it out ourselves",
    text: "LGE Ventures wasn't born in a boardroom. It started the way most real businesses do: out of necessity, frustration, and the realization that if you want something done right, you often have to figure it out yourself.",
  },
  {
    year: "The Network",
    title: "The people others call",
    text: "As a family, we've always been the people our friends call when they're stuck. Need to track down a rare part? Ask Gheevar. Need to sort out a complicated contract or make a property improvement happen on schedule? We were already doing it.",
  },
  {
    year: "The Philosophy",
    title: "Range as a strength",
    text: "Somewhere along the line, the business world decided that doing one thing was a virtue, and doing many things was a weakness. We completely disagree. Our breadth is our strength.",
  },
  {
    year: "Today",
    title: "One relationship, four disciplines",
    text: "Because we source hard-to-find items, we know supply chains. Because we handle property maintenance, we understand operational realities. Because we consult on benefits, we know how to structure teams. And because we invest in ventures, we know how the math needs to work across all of it.",
  },
];

function TimelineItem({ milestone, index, total }: { milestone: typeof milestones[0]; index: number; total: number }) {
  return (
    <motion.div
      className="relative pl-10 lg:pl-14 pb-16 last:pb-0 group"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {index < total - 1 && (
        <motion.div
          className="absolute left-[17px] lg:left-[25px] top-6 w-px bg-gradient-to-b from-primary-gold/30 to-primary-gold/5"
          initial={{ height: 0 }}
          animate={{ height: "100%" }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      <div className="absolute left-[11px] lg:left-[19px] top-1.5 z-10">
        <motion.div
          className="w-3 h-3 rounded-full border-2 border-primary-gold bg-deep-black group-hover:bg-primary-gold transition-colors duration-500"
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 0.5, delay: index * 0.15 }}
        />
        <div className="absolute inset-0 rounded-full bg-primary-gold/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-150" />
      </div>

      <div>
        <span className="label-caps text-[0.625rem] opacity-70 block mb-2">{milestone.year}</span>
        <h3 className="text-xl lg:text-2xl text-warm-white mb-3 transition-colors duration-300 group-hover:text-primary-gold font-[family-name:var(--font-display)]">
          {milestone.title}
        </h3>
        <p className="text-warm-white/50 leading-relaxed text-[0.9375rem] max-w-lg">
          {milestone.text}
        </p>
      </div>
    </motion.div>
  );
}

export default function FoundersBio() {
  return (
    <motion.div className="py-16 lg:py-24" initial="hidden" animate="visible" variants={containerVariants}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-16 items-start">
        <motion.div className="lg:col-span-5 lg:sticky lg:top-32" variants={itemVariants}>
          <div className="relative overflow-hidden rounded-2xl aspect-[4/5] w-full group shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
            <div className="w-full h-[115%] absolute -top-[7.5%] left-0">
              <Image
                src="/founders.png"
                alt="Gheevar Jacob and Anita Zacharia"
                fill
                className="object-cover object-top transition-transform duration-[2s] group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-deep-black/80 via-transparent to-deep-black/10 pointer-events-none" />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary-gold/15 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-gold/60 to-transparent opacity-50" />
          </div>
          <div className="mt-6 flex items-center justify-between px-2">
            <span className="font-[family-name:var(--font-display)] text-2xl text-primary-gold">Gheevar & Anita</span>
            <span className="label-caps opacity-60">Founders</span>
          </div>
        </motion.div>

        <motion.div className="lg:col-span-7 lg:col-start-6 pt-4" variants={itemVariants}>
          <h2 className="text-3xl lg:text-5xl mb-12 leading-tight">
            We built what we <br className="hidden lg:block" />
            <span className="text-primary-gold italic">couldn&apos;t find.</span>
          </h2>

          <div className="mb-12">
            {milestones.map((milestone, i) => (
              <TimelineItem key={milestone.year} milestone={milestone} index={i} total={milestones.length} />
            ))}
          </div>

          <motion.div className="glass-panel mt-4 p-8 rounded-xl border-l-4 border-l-primary-gold relative overflow-hidden group" whileHover={{ x: 4 }} transition={{ duration: 0.3 }}>
            <div className="absolute inset-0 bg-primary-gold/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <p className="text-warm-white/80 font-medium m-0 relative z-10 text-lg leading-relaxed">
              LGE Ventures is built for people who want one reliable relationship, rather than managing a dozen scattered vendors. We&apos;re built for family, and designed for hustle.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
