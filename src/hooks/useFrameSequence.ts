"use client";

import { useEffect, useState } from "react";

export interface UseFramePreloaderOptions {
  count?: number;
  path?: string;
}

export function useFramePreloader({ count = 125, path = "/frames" }: UseFramePreloaderOptions) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  useEffect(() => {
    let mounted = true;
    const imgs: HTMLImageElement[] = [];

    // Preload images (simple, decode where available)
    for (let i = 1; i <= count; i++) {
      const img = new Image();
      img.src = `${path}/${i}.webp`;
      // Best-effort decode to warm the browser cache
      img.decode?.().catch(() => {});
      imgs.push(img);
    }

    if (mounted) setImages(imgs);

    return () => {
      mounted = false;
    };
  }, [count, path]);

  return images;
}
