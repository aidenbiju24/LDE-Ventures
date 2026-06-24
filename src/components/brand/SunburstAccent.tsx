"use client";

interface SunburstAccentProps {
  rays?: number;
  size?: number;
  opacity?: number;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  className?: string;
}

export default function SunburstAccent({
  rays = 12,
  size = 300,
  opacity = 0.06,
  position = "top-right",
  className = "",
}: SunburstAccentProps) {
  const positionClasses: Record<string, string> = {
    "top-right": "top-0 right-0 -translate-y-1/3 translate-x-1/3",
    "top-left": "top-0 left-0 -translate-y-1/3 -translate-x-1/3",
    "bottom-right": "bottom-0 right-0 translate-y-1/3 translate-x-1/3",
    "bottom-left": "bottom-0 left-0 translate-y-1/3 -translate-x-1/3",
  };

  const rayLines = Array.from({ length: rays }, (_, i) => {
    const angle = (360 / rays) * i;
    const x2 = 50 + 48 * Math.cos((angle * Math.PI) / 180);
    const y2 = 50 + 48 * Math.sin((angle * Math.PI) / 180);
    return (
      <line
        key={i}
        x1="50"
        y1="50"
        x2={x2.toFixed(2)}
        y2={y2.toFixed(2)}
        stroke="var(--lge-gold)"
        strokeWidth="0.5"
      />
    );
  });

  return (
    <div
      className={`absolute pointer-events-none ${positionClasses[position]} ${className}`}
      aria-hidden="true"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
        style={{ opacity }}
      >
        {rayLines}
      </svg>
    </div>
  );
}
