import React, { useEffect, useRef, useState } from "react";

/**
 * Wraps an active UI design so all of its images and videos load in the
 * background behind a themed loader, then reveals the design instantaneously.
 */
export default function DesignLoader({ design, children }) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(8);
  const [ready, setReady] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    setProgress(8);
    setReady(false);
    setUnmounted(false);

    let cancelled = false;
    let maxTimer = null;
    let settleTimer = null;
    const cleanups = [];

    const finish = () => {
      if (cancelled) return;
      setProgress(100);
      settleTimer = setTimeout(() => {
        if (!cancelled) {
          setReady(true);
          setTimeout(() => {
            if (!cancelled) setUnmounted(true);
          }, 450);
        }
      }, 180);
    };

    // Give React one animation frame to mount the design's DOM nodes
    const rafId = requestAnimationFrame(() => {
      if (cancelled || !containerRef.current) return;

      const root = containerRef.current;
      const imgs = Array.from(root.querySelectorAll("img"));
      const videos = Array.from(root.querySelectorAll("video"));

      // Deduplicate by src so identical repeated media only counts once
      const seen = new Set();
      const targets = [];

      imgs.forEach((img) => {
        const key = `img:${img.currentSrc || img.getAttribute("src") || ""}`;
        if (!seen.has(key)) {
          seen.add(key);
          targets.push({ type: "img", el: img });
        }
      });

      videos.forEach((vid) => {
        const key = `vid:${vid.currentSrc || vid.getAttribute("src") || ""}`;
        if (!seen.has(key)) {
          seen.add(key);
          targets.push({ type: "video", el: vid });
        }
      });

      if (targets.length === 0) {
        finish();
        return;
      }

      let doneCount = 0;
      const resolved = new Set();

      const markDone = (idx) => {
        if (cancelled || resolved.has(idx)) return;
        resolved.add(idx);
        doneCount += 1;
        const pct = Math.min(98, Math.round(10 + (doneCount / targets.length) * 88));
        setProgress((prev) => Math.max(prev, pct));
        if (doneCount >= targets.length) {
          finish();
        }
      };

      targets.forEach((item, idx) => {
        if (item.type === "img") {
          const img = item.el;
          if (img.complete) {
            markDone(idx);
          } else {
            const onDone = () => markDone(idx);
            img.addEventListener("load", onDone, { once: true });
            img.addEventListener("error", onDone, { once: true });
            cleanups.push(() => {
              img.removeEventListener("load", onDone);
              img.removeEventListener("error", onDone);
            });
          }
        } else {
          const vid = item.el;
          // Ensure mobile-ready buffering starts immediately
          vid.muted = true;
          vid.defaultMuted = true;
          vid.playsInline = true;
          vid.setAttribute("muted", "");
          vid.setAttribute("playsinline", "");
          vid.setAttribute("webkit-playsinline", "true");
          if (vid.preload !== "auto") {
            vid.preload = "auto";
          }

          if (vid.readyState >= 2) {
            markDone(idx);
          } else {
            const onDone = () => markDone(idx);
            vid.addEventListener("loadeddata", onDone, { once: true });
            vid.addEventListener("canplay", onDone, { once: true });
            vid.addEventListener("error", onDone, { once: true });
            cleanups.push(() => {
              vid.removeEventListener("loadeddata", onDone);
              vid.removeEventListener("canplay", onDone);
              vid.removeEventListener("error", onDone);
            });
            try {
              if (vid.networkState === 0) vid.load();
            } catch {
              // ignore
            }
          }
        }
      });
    });

    // Safety cap so slow mobile connections never get stuck on loader
    maxTimer = setTimeout(() => {
      finish();
    }, 7500);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(maxTimer);
      clearTimeout(settleTimer);
      cleanups.forEach((fn) => fn());
    };
  }, [design.id]);

  return (
    <div className="relative min-h-screen">
      {/* Underlying design mounts immediately so all media loads in background */}
      <div
        ref={containerRef}
        className={ready ? "opacity-100 transition-opacity duration-300" : "opacity-0 pointer-events-none"}
      >
        {children}
      </div>

      {/* Per-design themed loader overlay */}
      {!unmounted && (
        <div
          style={{
            backgroundColor: design.cardBg,
            color: design.cardText,
          }}
          className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center px-6 transition-opacity duration-500 ${
            ready ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
          aria-busy={!ready}
          aria-label={`Loading ${design.title}`}
        >
          <span
            style={{ color: design.cardAccent }}
            className="text-[11px] font-semibold uppercase tracking-[0.3em]"
          >
            {design.label} · {design.theme}
          </span>
          <h2 className="mt-3 text-center text-2xl font-light tracking-tight sm:text-3xl">
            {design.title}
          </h2>

          {/* Minimal progress bar */}
          <div className="mt-8 w-56 sm:w-64">
            <div
              style={{ backgroundColor: design.cardBorder }}
              className="h-[2px] w-full overflow-hidden rounded-full"
            >
              <div
                style={{
                  width: `${progress}%`,
                  backgroundColor: design.cardAccent,
                }}
                className="h-full transition-all duration-200 ease-out"
              />
            </div>
            <div
              style={{ color: design.cardMuted }}
              className="mt-2.5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em]"
            >
              <span>Loading Media</span>
              <span>{progress}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
