"use client";

import React, { useEffect, useRef } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useFramePreloader } from "@/hooks/useFrameSequence";

interface FrameSequenceProps {
  containerRef: React.RefObject<HTMLElement | null>;
  framesCount?: number;
  opacity?: number;
}

export default function FrameSequenceCanvas({
  containerRef,
  framesCount = 125,
  opacity = 0.22,
}: FrameSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const images = useFramePreloader({ count: framesCount, path: "/frames" });

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, Math.max(0, framesCount - 1)]);

  // Draw requested frame to canvas
  const drawFrame = (index: number) => {
    const img = images[Math.max(0, Math.min(images.length - 1, index))];
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const cw = canvas.clientWidth * dpr;
    const ch = canvas.clientHeight * dpr;
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.max(canvas.width / iw, canvas.height / ih);
    const w = iw * scale;
    const h = ih * scale;
    const x = (canvas.width - w) / 2;
    const y = (canvas.height - h) / 2;

    ctx.drawImage(img, x, y, w, h);
  };

  useMotionValueEvent(frameIndex, "change", (v: number) => {
    // Round and draw on next rAF for smoothness
    const idx = Math.round(v);
    requestAnimationFrame(() => drawFrame(idx));
  });

  useEffect(() => {
    const resize = () => {
      // trigger a draw for the current frame after size changes
      const canvas = canvasRef.current;
      if (!canvas) return;
      const current = Math.round(frameIndex.get());
      drawFrame(current);
    };

    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images, frameIndex]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }}
    />
  );
}
