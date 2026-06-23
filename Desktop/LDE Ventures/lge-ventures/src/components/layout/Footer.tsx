"use client";

import Link from "next/link";
import Image from "next/image";
import { CONTACT, BRAND } from "@/lib/constants";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="group relative text-[0.9375rem] text-warm-white/60 hover:text-primary-gold transition-colors duration-300 inline-block"
      >
        {children}
        <span className="absolute -bottom-0.5 left-0 w-full h-px bg-gradient-to-r from-primary-gold to-bright-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400" />
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer
      className="relative border-t border-surface-border/50 overflow-hidden bg-deep-black"
      role="contentinfo"
    >
      {/* Decorative radial glow */}
      <div
        className="absolute -right-64 top-0 w-[800px] h-[800px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(201,168,76,0.03) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute -left-32 bottom-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(201,168,76,0.02) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10 py-16 lg:py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={containerVariants}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          <motion.div className="md:col-span-5" variants={itemVariants}>
            <Link
              href="/"
              className="inline-flex items-center gap-4 mb-8 group"
              aria-label="LGE Ventures — Home"
            >
              <div className="relative">
                <Image
                  src="/logo.png"
                  alt="LGE Ventures logo"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 rounded-full bg-primary-gold/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <span className="font-[family-name:var(--font-display)] text-xl text-warm-white transition-colors duration-300 group-hover:text-primary-gold">
                LGE Ventures
              </span>
            </Link>
            <p className="text-warm-white/50 text-[0.9375rem] leading-relaxed max-w-xs mb-8">
              {BRAND.tagline}
            </p>
            <div className="flex flex-col gap-3 text-[0.9375rem]">
              {/* TODO: replace with real phone number */}
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2.5 text-warm-white/70 hover:text-primary-gold transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-primary-gold/10 flex items-center justify-center group-hover:bg-primary-gold/20 transition-colors duration-300">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                {CONTACT.phone}
              </a>
              {/* TODO: confirm real email */}
              <a
                href={CONTACT.emailHref}
                className="inline-flex items-center gap-2.5 text-warm-white/70 hover:text-primary-gold transition-colors group"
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
          </motion.div>

          <motion.div className="md:col-span-3 md:col-start-7" variants={itemVariants}>
            <h4 className="font-[family-name:var(--font-body)] text-xs font-semibold tracking-[0.15em] uppercase text-primary-gold mb-6">
              Services
            </h4>
            <ul className="flex flex-col gap-4">
              <FooterLink href="/services/sourcing">Sourcing / Finds</FooterLink>
              <FooterLink href="/services/ventures">Ventures / Buying</FooterLink>
              <FooterLink href="/services/benefits-consulting">Benefits Consulting</FooterLink>
              <FooterLink href="/services/handyman">Handyman Services</FooterLink>
            </ul>
          </motion.div>

          <motion.div className="md:col-span-2" variants={itemVariants}>
            <h4 className="font-[family-name:var(--font-body)] text-xs font-semibold tracking-[0.15em] uppercase text-primary-gold mb-6">
              Company
            </h4>
            <ul className="flex flex-col gap-4">
              <FooterLink href="/about">About Us</FooterLink>
              <FooterLink href="/contact">Get in Touch</FooterLink>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="mt-20 pt-8 border-t border-surface-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          variants={itemVariants}
        >
          <p className="text-xs text-warm-white/40">
            &copy; {new Date().getFullYear()} LGE Ventures. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary-gold/50 animate-pulse" />
            <p className="text-xs text-warm-white/30 uppercase tracking-widest font-medium">
              {BRAND.tagline}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
