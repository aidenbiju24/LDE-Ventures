"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, CONTACT } from "@/lib/constants";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleDropdownEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => setServicesOpen(false), 150);
  };

  const servicesLink = NAV_LINKS.find((l) => l.label === "Services");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-panel-strong border-b border-surface-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <nav
          className="flex items-center justify-between h-20"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="relative z-10 flex items-center gap-3 group"
            aria-label="LGE Ventures — Home"
          >
            <Image
              src="/logo.png"
              alt="LGE Ventures logo"
              width={44}
              height={44}
              priority
              className="w-11 h-11 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="hidden sm:block font-[family-name:var(--font-display)] text-lg text-warm-white transition-colors duration-300 group-hover:text-primary-gold">
              LGE Ventures
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) =>
              "children" in link ? (
                <div
                  key={link.label}
                  className="relative"
                  ref={dropdownRef}
                  onMouseEnter={handleDropdownEnter}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    className="flex items-center gap-1.5 text-sm font-[family-name:var(--font-body)] font-medium text-warm-white/70 hover:text-primary-gold transition-colors duration-300"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((s) => !s)}
                  >
                    {link.label}
                    <svg
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                      fill="none"
                      className={`transition-transform duration-300 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        d="M1 1L5 5L9 1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-0 mt-3 w-72 glass-panel-strong rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
                      >
                        {link.children.map((child, i) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="group/item block px-5 py-4 text-sm text-warm-white/70 hover:text-primary-gold hover:bg-primary-gold/5 transition-all duration-300 border-b border-white/[0.04] last:border-b-0"
                            onClick={() => setServicesOpen(false)}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] text-primary-gold/40 font-mono">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span>{child.label}</span>
                            </div>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="relative text-sm font-[family-name:var(--font-body)] font-medium text-warm-white/70 hover:text-primary-gold transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-primary-gold to-bright-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400" />
                </Link>
              )
            )}
          </div>

          {/* CTA button */}
          <div className="hidden lg:flex items-center gap-5">
            {/* TODO: replace with real phone number */}
            <a
              href={CONTACT.phoneHref}
              className="group relative inline-flex items-center gap-2.5 px-6 py-2.5 text-[0.8125rem] font-semibold tracking-[0.04em] uppercase bg-primary-gold text-deep-black border border-primary-gold hover:bg-bright-gold hover:border-bright-gold transition-all duration-300"
              id="header-phone-cta"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="relative z-10">{CONTACT.phone}</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden relative z-10 w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-px bg-warm-white transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-[3.5px]" : ""
                }`}
              />
              <span
                className={`block h-px bg-warm-white transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
                }`}
              />
            </div>
          </button>
        </nav>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-20 z-40 lg:hidden overflow-y-auto"
            style={{
              background: "rgba(10, 10, 10, 0.97)",
              backdropFilter: "blur(40px)",
            }}
          >
            <div className="px-6 py-10 flex flex-col gap-2">
              {NAV_LINKS.map((link) =>
                "children" in link ? (
                  <div key={link.label} className="flex flex-col">
                    <button
                      className="flex items-center justify-between py-5 text-2xl font-[family-name:var(--font-display)] text-warm-white border-b border-surface-border/50"
                      onClick={() => setServicesOpen((s) => !s)}
                      aria-expanded={servicesOpen}
                    >
                      {link.label}
                      <svg
                        width="12"
                        height="7"
                        viewBox="0 0 10 6"
                        fill="none"
                        className={`transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      >
                        <path
                          d="M1 1L5 5L9 1"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-5 py-3 flex flex-col gap-1">
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="py-3 text-lg text-warm-white/60 hover:text-primary-gold transition-colors"
                                onClick={() => setMobileOpen(false)}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="py-5 text-2xl font-[family-name:var(--font-display)] text-warm-white border-b border-surface-border/50 hover:text-primary-gold transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              )}

              <div className="mt-10 pt-6 border-t border-surface-border/50">
                {/* TODO: replace with real phone number */}
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-primary-gold text-deep-black font-semibold text-[0.8125rem] tracking-[0.04em] uppercase w-full border border-primary-gold hover:bg-bright-gold transition-all duration-300"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Call {CONTACT.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
