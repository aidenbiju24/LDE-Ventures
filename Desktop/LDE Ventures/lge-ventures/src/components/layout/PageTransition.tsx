"use client";

import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    // When the path changes, trigger a quick curtain wipe
    setAnimating(true);
    const timer = setTimeout(() => {
      setDisplayChildren(children);
      setAnimating(false);
    }, 600); // Swap children halfway through the transition

    return () => clearTimeout(timer);
  }, [pathname, children]);

  return (
    <>
      <AnimatePresence mode="wait">
        {animating && (
          <>
            {/* Dark Curtain */}
            <motion.div
              key="curtain-main"
              className="page-transition-curtain"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: [0, 1, 1, 0] }}
              transition={{
                times: [0, 0.45, 0.55, 1],
                duration: 1.1,
                ease: [0.76, 0, 0.24, 1],
              }}
            />
            {/* Accent Gold Curtain */}
            <motion.div
              key="curtain-accent"
              className="page-transition-curtain-accent"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: [0, 1, 1, 0] }}
              transition={{
                times: [0, 0.4, 0.6, 1],
                duration: 1.1,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.05,
              }}
            />
          </>
        )}
      </AnimatePresence>
      <motion.div
        key={pathname}
        initial={{ opacity: 0.8, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {displayChildren}
      </motion.div>
    </>
  );
}
