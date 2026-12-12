import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  PRODUCTS,
  HERO_VIDEOS,
  CRAFT_STEPS,
  JOURNAL_ARTICLES,
} from "../data/inventory";
import MagneticButton from "../components/MagneticButton";

const MANIFESTO_WORDS =
  "True couture whispers. Clean lines. Natural fibers. Built to last.".split(
    " "
  );

export default function HomePage({
  navigate,
  openProduct,
  reducedMotion,
}) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manifestoProgress, setManifestoProgress] = useState(0);
  const [activeCraftIdx, setActiveCraftIdx] = useState(0);
  const [journalVisible, setJournalVisible] = useState(false);

  const manifestoRef = useRef(null);
  const craftRef = useRef(null);
  const journalRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) {
      setScrollProgress(1);
      setManifestoProgress(1);
      setJournalVisible(true);
      return;
    }

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const overall = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(overall);

      // Manifesto word brighten progress
      if (manifestoRef.current) {
        const rect = manifestoRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.min(
          1,
          Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35))
        );
        setManifestoProgress(p);
      }

      // Pinned Craft Process step calculation
      if (craftRef.current) {
        const rect = craftRef.current.getBoundingClientRect();
        const totalScrollable = rect.height - window.innerHeight;
        if (totalScrollable > 0) {
          const passed = Math.min(
            1,
            Math.max(0, -rect.top / totalScrollable)
          );
          const idx = Math.min(
            CRAFT_STEPS.length - 1,
            Math.floor(passed * CRAFT_STEPS.length)
          );
          setActiveCraftIdx(idx);
        }
      }

      // Journal staggered reveal
      if (journalRef.current) {
        const rect = journalRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) {
          setJournalVisible(true);
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  const activeCraft = CRAFT_STEPS[activeCraftIdx];

  return (
    <div>
      {/* Right-side gold thread growing on scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-5 top-24 z-30 hidden h-[65vh] w-px bg-[#9C7A3F]/20 lg:block"
      >
        <div
          className="w-full bg-[#D4B478] transition-[height] duration-300 ease-out"
          style={{ height: `${Math.round(scrollProgress * 100)}%` }}
        />
        {/* Needle tip */}
        <div
          className="absolute -left-[3px] h-2 w-2 rotate-45 bg-[#D4B478] transition-[top] duration-300 ease-out"
          style={{ top: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* 1. HERO (Portrait video in true portrait frame, zero overlays) */}
      <section className="border-b border-[#9C7A3F]/25 bg-[#14120F]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 pb-8 pt-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-6">
            <p
              className="at-line-reveal text-[10px] uppercase tracking-[0.3em] text-[#D4B478] sm:text-[11px] sm:tracking-[0.34em]"
              style={{ animationDelay: "150ms" }}
            >
              Atelier Archive · 2026
            </p>
            <h1 className="at-serif mt-2 text-4xl font-light leading-[1.05] text-[#EFE8DA] sm:mt-4 sm:text-5xl lg:text-7xl">
              <span
                className="at-line-reveal block"
                style={{ animationDelay: "300ms" }}
              >
                Couture Sculpted{" "}
                <span className="italic text-[#D4B478]">In Quiet Gold.</span>
              </span>
            </h1>

            <p
              className="at-line-reveal mt-3 max-w-md text-xs text-[#EFE8DA]/75 sm:mt-5 sm:text-sm"
              style={{ animationDelay: "420ms" }}
            >
              Small-batch footwear, heavyweight fleece, and precision watches.
            </p>

            <div
              className="at-line-reveal mt-5 flex flex-wrap items-center gap-5 sm:mt-8 sm:gap-6"
              style={{ animationDelay: "520ms" }}
            >
              <MagneticButton
                reducedMotion={reducedMotion}
                onClick={() => navigate("collections")}
              >
                Enter Collections
              </MagneticButton>
              <button
                onClick={() => navigate("atelier")}
                className="text-xs uppercase tracking-[0.24em] text-[#EFE8DA]/75 underline decoration-[#9C7A3F] underline-offset-8 transition hover:text-[#D4B478]"
              >
                Our Story
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="w-full max-w-[280px] overflow-hidden rounded-[24px] border border-[#9C7A3F]/30 bg-[#181511] sm:max-w-[380px] sm:rounded-[28px]">
              <video
                src={HERO_VIDEOS[1].video_url}
                autoPlay={!reducedMotion}
                muted
                loop={!reducedMotion}
                playsInline
                webkit-playsinline="true"
                preload="auto"
                disablePictureInPicture
                poster="/Images/Sweatshirt images /Black_sweathsirt.png"
                className="aspect-[9/16] max-h-[54vh] w-full object-cover sm:max-h-none sm:object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Recurring Needle & Thread Divider */}
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 pt-16">
        <span className="h-2 w-2 rotate-45 bg-[#D4B478]" />
        <div className="h-px flex-1 bg-gradient-to-r from-[#D4B478] via-[#9C7A3F]/50 to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#9C7A3F]">
          01 / Manifesto
        </span>
      </div>

      {/* 2. MANIFESTO PARAGRAPH (Words brighten on scroll) */}
      <section ref={manifestoRef} className="mx-auto max-w-5xl px-6 py-24 lg:py-32">
        <p className="at-serif text-3xl font-light leading-[1.35] sm:text-5xl">
          {MANIFESTO_WORDS.map((word, idx) => {
            const threshold = idx / MANIFESTO_WORDS.length;
            const lit = manifestoProgress >= threshold;
            return (
              <span
                key={idx}
                className="transition-colors duration-700 ease-out"
                style={{
                  color: lit ? "#EFE8DA" : "rgba(239, 232, 218, 0.22)",
                }}
              >
                {word}{" "}
              </span>
            );
          })}
        </p>
      </section>

      {/* 3. FEATURED COLLECTION (Horizontal Scrolling Strip) */}
      <section className="border-y border-[#9C7A3F]/20 bg-[#181511] py-20">
        <div className="mx-auto flex max-w-7xl items-end justify-between px-6 pb-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#9C7A3F]">
              02 / Featured Collection
            </p>
            <h2 className="at-serif mt-2 text-4xl font-light text-[#D4B478] sm:text-5xl">
              The Curated Strip
            </h2>
          </div>
          <button
            onClick={() => navigate("collections")}
            className="hidden items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#EFE8DA]/80 transition hover:text-[#D4B478] sm:inline-flex"
          >
            View All ({PRODUCTS.length}) <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto px-6 pb-6">
          {PRODUCTS.slice(0, 7).map((item) => (
            <button
              key={item.id}
              onClick={() => openProduct(item)}
              data-cursor="grow"
              className="group flex w-[290px] flex-shrink-0 flex-col overflow-hidden rounded-[24px] border border-[#9C7A3F]/25 bg-[#14120F] text-left sm:w-[330px]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={item.image_url}
                  alt={item.product_name}
                  className="at-img-luxury h-full w-full object-cover"
                />
              </div>

              {/* Name & price cleanly below the image (no overlay) */}
              <div className="p-5">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#9C7A3F]">
                  {item.category}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <h3 className="at-serif text-2xl font-light text-[#EFE8DA]">
                    {item.product_name}
                  </h3>
                  <span className="text-sm font-medium text-[#D4B478]">
                    ₹{item.discounted_price.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3B. NEW ARRIVALS, BESTSELLERS, SALE & SHOP ALL */}
      <section className="mx-auto max-w-7xl space-y-16 px-6 py-20">
        {[
          { title: "New Arrivals", tag: "Fresh Drops", items: PRODUCTS.slice(0, 4) },
          { title: "Bestsellers", tag: "Most Requested", items: PRODUCTS.slice(2, 6) },
          { title: "Sale", tag: "Flat ₹2,000 Off", items: PRODUCTS.slice(6, 10) },
        ].map((group) => (
          <div key={group.title}>
            <div className="flex items-end justify-between border-b border-[#9C7A3F]/20 pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#9C7A3F]">
                  {group.tag}
                </p>
                <h2 className="at-serif mt-1 text-3xl font-light text-[#D4B478] sm:text-4xl">
                  {group.title}
                </h2>
              </div>
              <button
                onClick={() => navigate("collections")}
                className="text-xs uppercase tracking-[0.22em] text-[#EFE8DA]/75 hover:text-[#D4B478]"
              >
                Shop All →
              </button>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {group.items.map((item) => (
                <button
                  key={`${group.title}-${item.id}`}
                  onClick={() => openProduct(item)}
                  className="group overflow-hidden rounded-[20px] border border-[#9C7A3F]/20 bg-[#181511] text-left transition hover:border-[#D4B478]/60"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.product_name}
                      className="at-img-luxury h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="at-serif text-xl text-[#EFE8DA]">
                      {item.product_name}
                    </h3>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-sm text-[#D4B478]">
                        ₹{item.discounted_price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs text-[#EFE8DA]/40 line-through">
                        ₹{item.original_price.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center">
          <MagneticButton
            reducedMotion={reducedMotion}
            onClick={() => navigate("collections")}
          >
            Shop All Pieces
          </MagneticButton>
        </div>
      </section>

      {/* 4. CRAFT PROCESS (Pinned 4 steps: Sketch, Cut, Stitch, Finish) */}
      <section
        ref={craftRef}
        className={
          reducedMotion
            ? "mx-auto max-w-7xl px-6 py-24"
            : "relative lg:h-[260vh]"
        }
      >
        <div
          className={
            reducedMotion
              ? "space-y-12"
              : "mx-auto flex max-w-7xl flex-col justify-center px-6 py-20 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]"
          }
        >
          <div className="mb-10 flex items-center justify-between border-b border-[#9C7A3F]/25 pb-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#9C7A3F]">
                03 / Craft Process
              </p>
              <h2 className="at-serif mt-1 text-4xl font-light text-[#D4B478]">
                Four Quiet Stages
              </h2>
            </div>

            {/* Step indicators with moving needle */}
            <div className="hidden items-center gap-6 sm:flex">
              {CRAFT_STEPS.map((s, idx) => (
                <button
                  key={s.step}
                  onClick={() => setActiveCraftIdx(idx)}
                  className={`relative pb-2 text-xs uppercase tracking-[0.22em] transition-colors duration-700 ${
                    activeCraftIdx === idx
                      ? "text-[#D4B478]"
                      : "text-[#EFE8DA]/40 hover:text-[#EFE8DA]/70"
                  }`}
                >
                  {s.step} · {s.title}
                  {activeCraftIdx === idx && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D4B478]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {reducedMotion ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {CRAFT_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="flex flex-col gap-4 rounded-[24px] border border-[#9C7A3F]/25 bg-[#181511] p-6"
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-56 w-full rounded-[18px] object-cover"
                  />
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#9C7A3F]">
                    {s.step} — {s.subtitle}
                  </span>
                  <h3 className="at-serif text-3xl text-[#D4B478]">{s.title}</h3>
                  <p className="text-sm text-[#EFE8DA]/75">{s.copy}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="text-xs uppercase tracking-[0.3em] text-[#9C7A3F]">
                  Step {activeCraft.step} — {activeCraft.subtitle}
                </span>
                <h3 className="at-serif mt-3 text-5xl font-light text-[#D4B478] transition-all duration-700 sm:text-6xl">
                  {activeCraft.title}
                </h3>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-[#EFE8DA]/80">
                  {activeCraft.copy}
                </p>

                {/* Mobile step switcher */}
                <div className="mt-8 flex flex-wrap gap-2 sm:hidden">
                  {CRAFT_STEPS.map((s, idx) => (
                    <button
                      key={s.step}
                      onClick={() => setActiveCraftIdx(idx)}
                      className={`rounded-full border px-3 py-1 text-[11px] uppercase ${
                        activeCraftIdx === idx
                          ? "border-[#D4B478] text-[#D4B478]"
                          : "border-[#9C7A3F]/30 text-[#EFE8DA]/50"
                      }`}
                    >
                      {s.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[28px] border border-[#9C7A3F]/30 bg-[#181511]">
                  <img
                    key={activeCraft.image}
                    src={activeCraft.image}
                    alt={activeCraft.title}
                    className="at-img-luxury aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. BESPOKE INVITATION (Split layout + Magnetic button) */}
      <section className="border-y border-[#9C7A3F]/20 bg-[#181511] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] border border-[#9C7A3F]/30">
              <img
                src="/Images/Sweatshirt images /Burgundy_sweathsirt.png"
                alt="Arch & Thread Bespoke Atelier Fitting"
                className="at-img-luxury aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-[10px] uppercase tracking-[0.32em] text-[#9C7A3F]">
              04 / Private Commission
            </p>
            <h2 className="at-serif mt-4 text-4xl font-light leading-tight text-[#D4B478] sm:text-6xl">
              Tailored to your exact measure.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#EFE8DA]/75">
              Custom fits. Hand-finished details. Made to order.
            </p>
            <div className="mt-9">
              <MagneticButton
                reducedMotion={reducedMotion}
                onClick={() => navigate("bespoke")}
              >
                Request Bespoke Fitting
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* 6. JOURNAL TEASERS (3 editorial cards with staggered reveals) */}
      <section ref={journalRef} className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[#9C7A3F]/25 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-[#9C7A3F]">
              05 / Stories
            </p>
            <h2 className="at-serif mt-2 text-4xl font-light text-[#D4B478] sm:text-5xl">
              From the Journal
            </h2>
          </div>
          <button
            onClick={() => navigate("journal")}
            className="text-xs uppercase tracking-[0.22em] text-[#EFE8DA]/75 transition hover:text-[#D4B478]"
          >
            Read All Stories →
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {JOURNAL_ARTICLES.map((article, idx) => (
            <button
              key={article.id}
              onClick={() => navigate("journal")}
              style={{
                transitionDelay: reducedMotion ? "0ms" : `${idx * 160}ms`,
              }}
              className={`group flex flex-col overflow-hidden rounded-[24px] border border-[#9C7A3F]/25 bg-[#181511] text-left transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                journalVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="at-img-luxury h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#9C7A3F]">
                    {article.category} · {article.date}
                  </p>
                  <h3 className="at-serif mt-2 text-2xl font-light text-[#EFE8DA] transition-colors group-hover:text-[#D4B478]">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#EFE8DA]/70">
                    {article.excerpt}
                  </p>
                </div>
                <span className="mt-5 text-[10px] uppercase tracking-[0.22em] text-[#D4B478]">
                  {article.readTime} →
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
