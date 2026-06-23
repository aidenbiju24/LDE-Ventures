"use client";

import { motion, Variants } from "framer-motion";
import ContactForm from "@/components/ui/ContactForm";
import { CONTACT } from "@/lib/constants";
import SunburstAccent from "@/components/brand/SunburstAccent";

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

export default function ContactPage() {
  return (
    <div className="pt-36 pb-28 lg:pt-44 lg:pb-40 overflow-hidden relative bg-deep-black">
      <SunburstAccent position="top-right" size={500} opacity={0.03} />

      {/* Radial glow */}
      <div
        className="absolute top-20 left-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 0% 30%, rgba(201,168,76,0.03) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        className="mx-auto max-w-[1400px] px-6 lg:px-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-16">
          <motion.div className="lg:col-span-5" variants={itemVariants}>
            <span className="label-caps mb-7 block text-primary-gold">
              Get in Touch
            </span>

            <h1 className="text-4xl lg:text-6xl text-warm-white mb-10">
              Let&apos;s get<br />
              <span className="text-primary-gold italic">to work.</span>
            </h1>

            <motion.p
              className="text-lg text-warm-white/70 mb-14 max-w-md leading-relaxed"
              variants={itemVariants}
            >
              Fill out the form to give us an idea of what you need, or just give us a call. We operate across four disciplines, but you only ever need one relationship.
            </motion.p>

            <motion.div
              className="glass-panel-strong rounded-2xl p-8 lg:p-10 border border-primary-gold/10 relative overflow-hidden"
              variants={itemVariants}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-gold/5 rounded-full blur-[60px] pointer-events-none" />

              <h3 className="text-lg text-primary-gold mb-8 font-[family-name:var(--font-body)] tracking-wide">
                Direct Contact
              </h3>
              <div className="flex flex-col gap-6 relative z-10">
                <div>
                  <span className="block text-xs uppercase tracking-wider text-warm-white/40 mb-1.5">Call Us</span>
                  {/* TODO: replace with real phone number */}
                  <a
                    href={CONTACT.phoneHref}
                    className="group text-xl text-warm-white hover:text-primary-gold transition-colors flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary-gold/10 flex items-center justify-center group-hover:bg-primary-gold/20 transition-colors duration-300">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    {CONTACT.phone}
                  </a>
                </div>
                <div className="w-full h-px bg-gradient-to-r from-primary-gold/10 via-primary-gold/5 to-transparent" />
                <div>
                  <span className="block text-xs uppercase tracking-wider text-warm-white/40 mb-1.5">Email Us</span>
                  {/* TODO: confirm real email */}
                  <a
                    href={CONTACT.emailHref}
                    className="group text-xl text-warm-white hover:text-primary-gold transition-colors flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary-gold/10 flex items-center justify-center group-hover:bg-primary-gold/20 transition-colors duration-300">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              {/* Trust signal */}
              <div className="mt-10 pt-6 border-t border-surface-border/50 flex items-center gap-2 text-[0.625rem] tracking-[0.12em] uppercase text-warm-white/25 font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500/70 shadow-[0_0_6px_rgba(34,197,94,0.4)]" />
                Typically respond within 24 hours
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="lg:col-span-6 lg:col-start-7" variants={itemVariants}>
            <div className="lg:mt-6">
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
