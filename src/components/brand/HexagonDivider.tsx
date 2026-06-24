"use client";

interface HexagonDividerProps {
  size?: number;
  rotation?: number;
  opacity?: number;
  className?: string;
}

export default function HexagonDivider({
  size = 48,
  rotation = 15,
  opacity = 0.35,
  className = "",
}: HexagonDividerProps) {
  return (
    <div
      className={`flex items-center justify-center py-12 ${className}`}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        style={{
          transform: `rotate(${rotation}deg)`,
          opacity,
        }}
      >
        <path
          d="M24 2 L44 14 L44 34 L24 46 L4 34 L4 14 Z"
          stroke="var(--lge-gold)"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </div>
  );
}
