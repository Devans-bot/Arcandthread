import React, { useEffect, useRef, useState } from "react";

const HEADLINE_WORDS = ["Stitched", "with", "intention"];

const STITCH_ITEMS = [
  {
    src: "/Images/Sweatshirt images /Black_sweathsirt.png",
    alt: "Arch & Thread Black Sweatshirt",
    label: "Fleece",
    start: 0.22,
    yOffset: "lg:translate-y-4",
  },
  {
    src: "/Images/Shoe IMages/Court_air.jpeg",
    alt: "Arch & Thread Court Air Shoe",
    label: "Footwear",
    start: 0.45,
    yOffset: "lg:-translate-y-6",
  },
  {
    src: "/Images/Wacth images/Phantom_1.jpeg",
    alt: "Arch & Thread Phantom 1 Watch",
    label: "Timepiece",
    start: 0.68,
    yOffset: "lg:translate-y-2",
  },
];

export default function Hero({ reducedMotion, onShopNow }) {
  const heroRef = useRef(null);
  const pathRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [pathLen, setPathLen] = useState(1040);
  const [needlePt, setNeedlePt] = useState({ x: 0, y: 340, angle: 0 });
  const [mouseDriftX, setMouseDriftX] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      setPathLen(pathRef.current.getTotalLength());
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    const onScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const startOffset = vh * 0.75;
      const totalTravel = rect.height - vh + startOffset;
      if (totalTravel <= 0) return;
      const p = Math.min(1, Math.max(0, (startOffset - rect.top) / totalTravel));
      setProgress(p);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  // Needle travels along full-width curve
  const needleT = Math.min(1, Math.max(0, (progress - 0.1) / 0.65));
  useEffect(() => {
    if (!pathRef.current || pathLen <= 0) return;
    const dist = pathLen * needleT;
    const pt = pathRef.current.getPointAtLength(dist);
    const ahead = pathRef.current.getPointAtLength(
      Math.min(pathLen, dist + 2)
    );
    const angle =
      (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
    setNeedlePt({ x: pt.x, y: pt.y, angle });
  }, [needleT, pathLen]);

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const norm = (e.clientX / window.innerWidth - 0.5) * 2;
    setMouseDriftX(norm * 10);
  };

  if (reducedMotion) {
    return (
      <section className="flex min-h-[82vh] items-center border-b border-[#14120F]/15 bg-[#F5F0E6] px-6 py-20 lg:px-12">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="grid grid-cols-3 gap-4 lg:col-span-7">
            {STITCH_ITEMS.map((item) => (
              <div
                key={item.label}
                className={`overflow-hidden rounded-[22px] border border-[#14120F]/20 bg-[#EDE6D8] ${item.yOffset}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="lg:col-span-5 lg:pl-6">
            <h1 className="at2-serif text-5xl font-light leading-[1.05] text-[#14120F] sm:text-7xl">
              Stitched with <span className="italic">intention</span>
            </h1>
            <p className="mt-5 max-w-md text-base font-light text-[#14120F]/80">
              Small-batch footwear, fleece, and watches.
            </p>
            <div className="mt-8">
              <button
                onClick={onShopNow}
                className="at2-btn-fill rounded-[18px] border border-[#14120F] px-9 py-3.5 text-[11px] uppercase tracking-[0.26em] text-[#14120F]"
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const threadDraw = Math.min(1, Math.max(0, progress / 0.25));
  const ctaFade = Math.min(1, Math.max(0, (progress - 0.85) / 0.15));

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative h-[400vh] border-b border-[#14120F]/15 bg-[#F5F0E6]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-6 lg:px-12">
        {/* Full-width Curved Thread Draw + Needle Pass SVG */}
        <svg
          viewBox="0 0 1000 560"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            d="M 0 340 Q 480 180 1000 300"
            fill="none"
            stroke="#14120F"
            strokeWidth="1.4"
            strokeDasharray={pathLen}
            strokeDashoffset={pathLen * (1 - threadDraw)}
          />

          {needleT > 0.01 && (
            <path
              d="M 0 340 Q 480 180 1000 300"
              fill="none"
              stroke="#14120F"
              strokeWidth="1.2"
              strokeDasharray="4 8"
              opacity={Math.min(0.6, needleT)}
            />
          )}

          {needleT > 0 && needleT < 0.99 && (
            <g
              transform={`translate(${needlePt.x}, ${needlePt.y}) rotate(${needlePt.angle})`}
            >
              <line
                x1="-22"
                y1="0"
                x2="18"
                y2="0"
                stroke="#14120F"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <ellipse
                cx="-14"
                cy="0"
                rx="3.5"
                ry="1.2"
                fill="#F5F0E6"
                stroke="#14120F"
                strokeWidth="1"
              />
            </g>
          )}
        </svg>

        {/* Full-width Content Grid: 3 Sequential Cards on Curve + Headline */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* 3 Stitched Cards arriving one-by-one along the curve */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-7">
            {STITCH_ITEMS.map((item) => {
              const itemProg = Math.min(
                1,
                Math.max(0, (progress - item.start) / 0.18)
              );
              return (
                <div
                  key={item.label}
                  className={`overflow-hidden rounded-[22px] border border-[#14120F]/20 bg-[#EDE6D8] shadow-sm ${item.yOffset}`}
                  style={{
                    opacity: itemProg,
                    transform: `translate3d(${mouseDriftX}px, 0, 0) scale(${
                      0.25 + 0.75 * itemProg
                    })`,
                    filter: `blur(${(1 - itemProg) * 8}px)`,
                    transition: "transform 0.25s ease-out",
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
              );
            })}
          </div>

          {/* Headline + Subline + CTA */}
          <div className="text-center lg:col-span-5 lg:pl-6 lg:text-left">
            <h1 className="at2-serif text-4xl font-light leading-[1.06] text-[#14120F] sm:text-6xl xl:text-7xl">
              {HEADLINE_WORDS.map((word, idx) => {
                const start = 0.74 + idx * 0.05;
                const wProg = Math.min(
                  1,
                  Math.max(0, (progress - start) / 0.09)
                );
                return (
                  <span
                    key={word}
                    className="mr-3 inline-block overflow-hidden align-bottom"
                  >
                    <span
                      className={`inline-block ${
                        word === "intention" ? "italic" : ""
                      }`}
                      style={{
                        transform: `translateY(${(1 - wProg) * 110}%)`,
                        opacity: wProg,
                      }}
                    >
                      {word}
                    </span>
                  </span>
                );
              })}
            </h1>

            <p
              className="mx-auto mt-4 max-w-md text-base font-light text-[#14120F]/80 lg:mx-0"
              style={{
                opacity: ctaFade,
                transform: `translateY(${(1 - ctaFade) * 14}px)`,
              }}
            >
              Small-batch footwear, fleece, and watches.
            </p>

            <div
              className="mt-7"
              style={{
                opacity: ctaFade,
                transform: `translateY(${(1 - ctaFade) * 16}px)`,
              }}
            >
              <button
                onClick={onShopNow}
                className="at2-btn-fill rounded-[18px] border border-[#14120F] px-9 py-3.5 text-[11px] uppercase tracking-[0.26em] text-[#14120F]"
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.28em] text-[#14120F]/55"
          style={{ opacity: Math.max(0, 1 - progress * 8) }}
        >
          Scroll to stitch
        </div>
      </div>
    </section>
  );
}
