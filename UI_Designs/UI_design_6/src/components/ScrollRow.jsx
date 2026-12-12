import React, { useEffect, useRef, useState } from "react";

/**
 * ScrollRow — Opposing-direction scroll-linked horizontal strip.
 * - direction = -1: moves right-to-left as user scrolls down
 * - direction =  1: moves left-to-right as user scrolls down
 * - Reverses smoothly when scrolling up; stops when user stops scrolling.
 * - Falls back to a swipeable static strip on mobile or when reducedMotion is enabled.
 */
export default function ScrollRow({
  direction = -1,
  reducedMotion = false,
  children,
  className = "",
}) {
  const rowRef = useRef(null);
  const [translateX, setTranslateX] = useState(0);
  const [enterScale, setEnterScale] = useState(1);
  const [enterOpacity, setEnterOpacity] = useState(1);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkWidth = () => setIsDesktop(window.innerWidth >= 768);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  useEffect(() => {
    if (reducedMotion || !isDesktop) {
      setTranslateX(0);
      setEnterScale(1);
      setEnterOpacity(1);
      return;
    }

    let rafId = null;

    const update = () => {
      rafId = null;
      const el = rowRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // 0 when row enters bottom of viewport, 1 when it leaves top
      const total = vh + rect.height;
      const raw = total > 0 ? (vh - rect.top) / total : 0.5;
      const progress = Math.min(1, Math.max(0, raw));

      // Centered around 0 (-140px to +140px travel)
      const travel = (progress - 0.5) * 280 * direction;
      setTranslateX(travel);

      // Subtle fade & scale as row enters viewport
      const enterT = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.45)));
      setEnterScale(0.95 + 0.05 * enterT);
      setEnterOpacity(0.35 + 0.65 * enterT);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [direction, reducedMotion, isDesktop]);

  if (reducedMotion || !isDesktop) {
    return (
      <div
        className={`flex gap-5 overflow-x-auto px-6 pb-4 snap-x snap-mandatory ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div ref={rowRef} className={`overflow-hidden py-2 ${className}`}>
      <div
        style={{
          transform: `translate3d(${translateX}px, 0, 0) scale(${enterScale})`,
          opacity: enterOpacity,
          willChange: "transform, opacity",
        }}
        className="flex justify-center gap-6 px-6 transition-transform duration-100 ease-out"
      >
        {children}
      </div>
    </div>
  );
}
