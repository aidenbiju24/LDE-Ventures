"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GSAP_DEFAULTS } from "@/lib/animations";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface RevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
}

export function useScrollReveal(
  reducedMotion: boolean,
  options: RevealOptions = {}
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  const setup = useCallback(() => {
    if (reducedMotion || triggered.current) return;
    const container = containerRef.current;
    if (!container) return;

    triggered.current = true;

    const children = container.querySelectorAll("[data-reveal]");
    if (children.length === 0) return;

    const {
      y = GSAP_DEFAULTS.reveal.y,
      duration = GSAP_DEFAULTS.reveal.duration,
      stagger = GSAP_DEFAULTS.reveal.stagger,
      delay = 0,
      start = GSAP_DEFAULTS.triggerDefaults.start,
    } = options;

    gsap.set(children, { y, opacity: 0 });

    gsap.to(children, {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      delay,
      ease: GSAP_DEFAULTS.reveal.ease,
      scrollTrigger: {
        trigger: container,
        start,
        toggleActions: GSAP_DEFAULTS.triggerDefaults.toggleActions,
      },
    });
  }, [reducedMotion, options]);

  useEffect(() => {
    const timeout = setTimeout(setup, 100);
    return () => {
      clearTimeout(timeout);
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === containerRef.current) t.kill();
      });
    };
  }, [setup]);

  return containerRef;
}
