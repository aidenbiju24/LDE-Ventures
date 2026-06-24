"use client";

import { motion, Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ServiceData } from "@/lib/services";
import Button from "@/components/ui/Button";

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

interface ServiceTemplateProps {
  service: ServiceData;
}

export default function ServiceTemplate({ service }: ServiceTemplateProps) {
  const reducedMotion = useReducedMotion();

  return (
    <article className="pt-36 pb-0 lg:pt-44 overflow-hidden relative bg-deep-black">
      {/* Background glow for the header */}
      <div
        className="absolute top-0 right-0 w-[800px] h-[800px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 100% 0%, rgba(201,168,76,0.04) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.header
          className="max-w-4xl mb-28 lg:mb-32 relative z-10"
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
          variants={containerVariants}
        >
          <motion.span className="label-caps mb-6 block" variants={itemVariants}>
            {service.title}
          </motion.span>

          <motion.h1 className="text-4xl lg:text-6xl text-warm-white mb-10 leading-tight max-w-4xl" variants={itemVariants}>
            {service.headline.split('.').map((part, i, arr) => (
              <span key={i}>
                {i === arr.length - 2 ? <span className="text-primary-gold italic">{part}.</span> : part + (i < arr.length - 1 ? '.' : '')}
              </span>
            ))}
          </motion.h1>

          <motion.p className="text-xl lg:text-2xl text-warm-white/60 max-w-3xl leading-relaxed font-[family-name:var(--font-body)]">
            {service.description}
          </motion.p>
        </motion.header>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-16 mb-36 relative z-10"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Main content column */}
          <motion.div className="lg:col-span-7" variants={itemVariants}>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-px bg-primary-gold/40" />
              <h2 className="text-2xl lg:text-3xl text-warm-white m-0">The Approach</h2>
            </div>
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-warm-white/60 leading-relaxed">
                {service.longDescription}
              </p>
            </div>
          </motion.div>

          {/* Features sidebar — Interactive Process Stepper */}
          <motion.div className="lg:col-span-5" variants={itemVariants}>
            <div className="glass-panel-strong rounded-2xl p-8 lg:p-11 border border-primary-gold/10 relative overflow-hidden group hover:border-primary-gold/20 transition-colors duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
              {/* Subtle hover glow inside the card */}
              <div className="absolute top-0 right-0 w-full h-full bg-primary-gold/5 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

              <h3 className="text-xl mb-10 text-primary-gold font-[family-name:var(--font-display)]">What&apos;s Included</h3>

              {/* Stepper layout */}
              <div className="relative z-10">
                {service.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    className="relative pl-10 pb-8 last:pb-0 group/step"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                  >
                    {/* Vertical connector */}
                    {i < service.features.length - 1 && (
                      <motion.div
                        className="absolute left-[13px] top-6 w-px bg-gradient-to-b from-primary-gold/25 to-primary-gold/5"
                        initial={{ height: 0 }}
                        whileInView={{ height: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }}
                      />
                    )}

                    {/* Step number node */}
                    <div className="absolute left-0 top-0.5 w-7 h-7 rounded-full bg-primary-gold/10 border border-primary-gold/25 flex items-center justify-center group-hover/step:bg-primary-gold/20 group-hover/step:border-primary-gold/40 transition-all duration-300">
                      <span className="text-[0.5625rem] font-bold text-primary-gold tracking-wider">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Feature text */}
                    <span className="text-[0.9375rem] text-warm-white/80 leading-relaxed font-[family-name:var(--font-body)] group-hover/step:text-warm-white transition-colors duration-300">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.section
        className="relative py-28 px-6 lg:px-10 text-center border-t border-surface-border/50 overflow-hidden"
        style={{
          background: "radial-gradient(ellipse 100% 80% at 50% 100%, rgba(26,26,26,0.8) 0%, rgba(10,10,10,1) 70%)",
        }}
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={containerVariants}
      >
        <div className="absolute inset-0 hex-grid-bg opacity-40" aria-hidden="true" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-primary-gold/50 to-transparent" />

        <motion.div className="relative z-10 max-w-2xl mx-auto" variants={itemVariants}>
          <h2 className="text-3xl lg:text-4xl mb-7 text-warm-white">{service.cta}</h2>
          <p className="text-warm-white/40 mb-12 max-w-md mx-auto leading-relaxed">
            No commitment, no pressure. Let&apos;s have a conversation about what you need and how we can help.
          </p>
          <Button href="/contact" size="large">
            Start the Conversation
          </Button>

          {/* Trust signals */}
          <div className="mt-12 flex items-center justify-center gap-6 text-[0.625rem] tracking-[0.12em] uppercase text-warm-white/20 font-medium">
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/70 shadow-[0_0_4px_rgba(34,197,94,0.3)]" />
              Available now
            </span>
            <span>·</span>
            <span>Free consultation</span>
          </div>
        </motion.div>
      </motion.section>
    </article>
  );
}
