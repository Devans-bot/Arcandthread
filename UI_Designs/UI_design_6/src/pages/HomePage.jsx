import React, { useEffect, useRef, useState } from "react";
import { CATEGORIES, PRODUCTS } from "../data/inventory";
import ScrollRow from "../components/ScrollRow";
import ProductCard from "../components/ProductCard";

const DIAL_ITEMS = [
  { key: "home", label: "HOME", angle: -42 },
  { key: "Sweatshirts", label: "SWEATSHIRTS", angle: -18 },
  { key: "Shoes", label: "SHOES", angle: 0 },
  { key: "Watches", label: "WATCHES", angle: 18 },
  { key: "Sale", label: "SALE", angle: 42 },
];

const HERO_TILT_CARDS = [
  {
    product: PRODUCTS[4],
    videoSrc:
      "/Videos/Sweatshirt video/4c17dfcca8776063b21372af37ae4c80_720w_f092b673_1080p.mp4",
    tilt: -3.5,
    offset: "translate-y-4",
  },
  {
    product: PRODUCTS[1],
    videoSrc: "/Videos/Shoe video/ba78c209386f12ef656bce1d51badcfa_720w.mov",
    tilt: -2,
    offset: "-translate-y-2",
  },
  {
    product: PRODUCTS[3],
    videoSrc:
      "/Videos/Sweatshirt video/Untitled_Scene_12-12_09_48_07_94529eb7_t0-5.7.mp4",
    tilt: -0.8,
    offset: "translate-y-2",
  },
  {
    product: PRODUCTS[8],
    videoSrc: "/Videos/Watch video/cinematic_motion_zoom_cut_video_bac48c3a.mp4",
    tilt: 0.8,
    offset: "-translate-y-3",
  },
  {
    product: PRODUCTS[5],
    videoSrc:
      "/Videos/Sweatshirt video/Model_wearing_sweatshirt_in_video_1095a5f5_1080p.mp4",
    tilt: 2,
    offset: "translate-y-1",
  },
  {
    product: PRODUCTS[7],
    videoSrc: "/Videos/Watch video/c44dc32833354fc7b536734ae82c7ed4_t4_0718cb81_1080p.mp4",
    tilt: 3.5,
    offset: "-translate-y-2",
  },
];

export default function HomePage({
  navigate,
  openProduct,
  quickAdd,
  reducedMotion,
}) {
  const [dialAngle, setDialAngle] = useState(0);
  const [hoveredCardIdx, setHoveredCardIdx] = useState(null);
  const trackRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    let rafId = null;
    let offset = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!pausedRef.current && trackRef.current) {
        const halfWidth = trackRef.current.scrollWidth / 2;
        if (halfWidth > 0) {
          offset = (offset + dt * 60) % halfWidth;
          trackRef.current.style.transform = `translate3d(${-offset}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const row1Products = PRODUCTS.slice(0, 5);
  const row2Products = PRODUCTS.slice(5, 10);

  return (
    <div>
      {/* 1. HERO BANNER — Arc Gallery & Interactive Radial Dial (from screenshots) */}
      <section className="relative overflow-hidden border-b border-[#14120F]/10 bg-[#F7F6F3] pb-16 pt-12">
        {/* Infinite Right-to-Left Auto-Scrolling Portrait Videos (Shows ~4 large cards) */}
        <div
          className="w-full overflow-hidden py-6"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
        >
          <div
            ref={trackRef}
            style={{ willChange: "transform" }}
            className="flex w-max gap-8"
          >
            {[...HERO_TILT_CARDS, ...HERO_TILT_CARDS].map(
              ({ product, videoSrc, tilt }, idx) => {
                const isHovered = hoveredCardIdx === idx;
                const anyHovered = hoveredCardIdx !== null;
                const cardScale = isHovered ? 1.2 : anyHovered ? 0.9 : 1;

                return (
                  <button
                    key={`${product.id}-${idx}`}
                    onClick={() => openProduct(product)}
                    onMouseEnter={() => setHoveredCardIdx(idx)}
                    onMouseLeave={() => setHoveredCardIdx(null)}
                    style={{
                      zIndex: isHovered ? 20 : 1,
                      transform: `translateY(${
                        idx % 2 === 0 ? "-12px" : "12px"
                      }) rotate(${tilt}deg) scale(${cardScale})`,
                    }}
                    className="group relative w-[260px] flex-shrink-0 overflow-hidden bg-white p-2 shadow-sm transition-transform duration-500 ease-out sm:w-[300px] lg:w-[22vw] lg:max-w-[330px]"
                    aria-label={`View ${product.name}`}
                  >
                    <video
                      src={videoSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      webkit-playsinline="true"
                      preload="auto"
                      disablePictureInPicture
                      className="aspect-[9/16] w-full object-cover"
                    />
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Headline, Subline & CTA */}
        <div className="mx-auto mt-14 max-w-2xl text-center">
          <h1 className="text-4xl font-light tracking-tight text-[#14120F] sm:text-5xl">
            Everyday Essentials
          </h1>
          <p className="mt-3 text-sm text-[#6E6C66]">
            Heavyweight sweatshirts, sculpted shoes, and minimal watches.
          </p>
          <div className="mt-6">
            <button
              onClick={() => navigate("Sweatshirts")}
              className="bg-[#14120F] px-8 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#F7F6F3] transition hover:bg-neutral-800"
            >
              Shop Archive
            </button>
          </div>
        </div>

        {/* Interactive Semi-Circular Dial Navigation (from screenshots) */}
        <div className="mx-auto mt-12 flex max-w-xl flex-col items-center">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {DIAL_ITEMS.map((item) => (
              <button
                key={item.key}
                onMouseEnter={() => setDialAngle(item.angle)}
                onFocus={() => setDialAngle(item.angle)}
                onClick={() => navigate(item.key)}
                className={`text-xs tracking-[0.22em] uppercase transition ${
                  dialAngle === item.angle
                    ? "font-semibold text-[#14120F]"
                    : "text-[#9A9892] hover:text-[#14120F]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Hairline Dial Needle */}
          <div
            aria-hidden="true"
            className="relative mt-4 flex h-10 w-10 items-end justify-center"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-[#14120F]" />
            <div
              className="absolute bottom-0.5 h-10 w-px origin-bottom bg-[#14120F]/70 transition-transform duration-500 ease-out"
              style={{ transform: `rotate(${dialAngle}deg)` }}
            />
          </div>
        </div>
      </section>

      {/* 2. CATEGORY ROW — Moves Right-to-Left on Scroll Down */}
      <section className="border-b border-[#14120F]/10 py-16">
        <div className="mx-auto max-w-7xl px-6 pb-8">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#76746E]">
            01 / Categories
          </p>
          <h2 className="mt-1 text-2xl font-light text-[#14120F] sm:text-3xl">
            Browse by Discipline
          </h2>
        </div>

        <ScrollRow direction={-1} reducedMotion={reducedMotion}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => navigate(cat.key)}
              className="group flex w-[280px] flex-shrink-0 flex-col bg-white p-3 text-left shadow-sm transition hover:shadow-md sm:w-[340px]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECEAE4]">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <h3 className="text-base font-medium text-[#14120F]">
                  {cat.label}
                </h3>
                <span className="text-[11px] text-[#76746E]">
                  {cat.subtitle}
                </span>
              </div>
            </button>
          ))}
        </ScrollRow>
      </section>

      {/* 3. NEW ARRIVALS — Moves Left-to-Right on Scroll Down (Opposite Direction) */}
      <section className="border-b border-[#14120F]/10 py-16">
        <div className="mx-auto flex max-w-7xl items-end justify-between px-6 pb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#76746E]">
              02 / New Arrivals
            </p>
            <h2 className="mt-1 text-2xl font-light text-[#14120F] sm:text-3xl">
              New Arrivals
            </h2>
          </div>
          <button
            onClick={() => navigate("Sweatshirts")}
            className="text-xs uppercase tracking-widest text-[#14120F] underline underline-offset-4"
          >
            Shop All
          </button>
        </div>

        <ScrollRow direction={1} reducedMotion={reducedMotion}>
          {row1Products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenProduct={openProduct}
              onQuickAdd={quickAdd}
            />
          ))}
        </ScrollRow>
      </section>

      {/* 4. BESTSELLERS — Moves Right-to-Left on Scroll Down (Opposite Direction) */}
      <section className="border-b border-[#14120F]/10 py-16">
        <div className="mx-auto flex max-w-7xl items-end justify-between px-6 pb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#76746E]">
              03 / Bestsellers
            </p>
            <h2 className="mt-1 text-2xl font-light text-[#14120F] sm:text-3xl">
              Bestsellers
            </h2>
          </div>
          <button
            onClick={() => navigate("Shoes")}
            className="text-xs uppercase tracking-widest text-[#14120F] underline underline-offset-4"
          >
            Shop All
          </button>
        </div>

        <ScrollRow direction={-1} reducedMotion={reducedMotion}>
          {row2Products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenProduct={openProduct}
              onQuickAdd={quickAdd}
            />
          ))}
        </ScrollRow>
      </section>

      {/* 5. SALE & SHOP ALL */}
      <section className="py-16">
        <div className="mx-auto flex max-w-7xl items-end justify-between px-6 pb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#76746E]">
              04 / Sale · Flat ₹2,000 Off
            </p>
            <h2 className="mt-1 text-2xl font-light text-[#14120F] sm:text-3xl">
              Sale
            </h2>
          </div>
          <button
            onClick={() => navigate("Sale")}
            className="bg-[#14120F] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#F7F6F3] hover:bg-neutral-800"
          >
            Shop All
          </button>
        </div>

        <ScrollRow direction={1} reducedMotion={reducedMotion}>
          {PRODUCTS.filter((p) => p.compareAtPrice > p.price)
            .slice(0, 5)
            .map((product) => (
              <ProductCard
                key={`sale-${product.id}`}
                product={product}
                onOpenProduct={openProduct}
                onQuickAdd={quickAdd}
              />
            ))}
        </ScrollRow>
      </section>
    </div>
  );
}
