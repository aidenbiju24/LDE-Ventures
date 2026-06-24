"use client";

import { motion } from "framer-motion";
import { TRANSITION_SPRING } from "@/lib/animations";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  size?: "default" | "large";
  type?: "button" | "submit";
  className?: string;
  id?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "default",
  type = "button",
  className = "",
  id,
  ariaLabel,
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "relative inline-flex items-center justify-center gap-2.5 font-[family-name:var(--font-body)] font-semibold tracking-[0.06em] uppercase text-[0.8125rem] rounded-[3px] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:translate-y-px";

  const sizeStyles = {
    default: "px-7 py-3.5",
    large: "px-9 py-[1.0625rem]",
  };

  const variantStyles = {
    primary:
      "bg-primary-gold text-deep-black border border-primary-gold hover:bg-bright-gold hover:border-bright-gold shadow-[0_12px_30px_-18px_rgba(194,163,107,0.8)]",
    outline:
      "bg-transparent text-primary-gold border border-primary-gold/35 hover:border-primary-gold hover:bg-primary-gold/[0.06]",
    ghost:
      "bg-transparent text-warm-white/80 border border-transparent hover:text-primary-gold hover:border-surface-border",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const motionProps = {
    whileHover: { y: -1, transition: TRANSITION_SPRING },
    whileTap: { scale: 0.985 },
  };

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link href={href} className={combinedClasses} id={id} aria-label={ariaLabel}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      onClick={onClick}
      type={type}
      className={combinedClasses}
      id={id}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}
