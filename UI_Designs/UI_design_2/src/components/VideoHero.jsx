import React, { useEffect, useRef, useState } from "react";

const HERO_VIDEOS = [
  {
    id: "original",
    src: "/Videos/Sweatshirt video/Model_wearing_sweatshirt_in_video_1095a5f5_1080p.mp4",
    mobileSrc:
      "/Videos/Sweatshirt video/4c17dfcca8776063b21372af37ae4c80_720w_f092b673_1080p.mp4",
  },
  {
    id: "shoe",
    src: "/Videos/Shoe video/ba78c209386f12ef656bce1d51badcfa_720w.mov",
    mobileSrc:
      "/Videos/Sweatshirt video/Untitled_Scene_12-12_09_48_07_94529eb7_t0-5.7.mp4",
  },
  {
    id: "watch",
    src: "/Videos/Watch video/c44dc32833354fc7b536734ae82c7ed4_t4_0718cb81_1080p.mp4",
    mobileSrc:
      "/Videos/Watch video/cinematic_motion_zoom_cut_video_bac48c3a.mp4",
  },
];

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeInOut = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function VideoHero({ reducedMotion, onVideoPhaseChange }) {
  const sectionRef = useRef(null);
  const videoRefs = useRef([]);
  const lastScrollRef = useRef({ y: 0, time: performance.now() });
  const decayTimerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const setAllPlaybackRates = (rate) => {
      videoRefs.current.forEach((vid) => {
        if (vid && Math.abs(vid.playbackRate - rate) > 0.05) {
          vid.playbackRate = rate;
        }
      });
    };

    const update = () => {
      rafId = null;
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const inHero = rect.bottom > 76;
      onVideoPhaseChange?.(inHero);

      if (reducedMotion) return;
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      setProgress(clamp01(-rect.top / scrollable));
    };

    const onScroll = () => {
      if (!reducedMotion) {
        const now = performance.now();
        const currentY = window.scrollY;
        const dt = Math.max(8, now - lastScrollRef.current.time);
        const dy = Math.abs(currentY - lastScrollRef.current.y);
        const velocity = dy / dt; // px per ms

        // Fast scroll -> faster video playback (1.0x up to 4.0x)
        const targetRate = Math.min(4.0, Math.max(1.0, 1.0 + velocity * 1.4));
        setAllPlaybackRates(targetRate);

        lastScrollRef.current = { y: currentY, time: now };

        clearTimeout(decayTimerRef.current);
        decayTimerRef.current = setTimeout(() => {
          setAllPlaybackRates(1.0);
        }, 180);
      }

      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    lastScrollRef.current = { y: window.scrollY, time: performance.now() };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(decayTimerRef.current);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, onVideoPhaseChange]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (reducedMotion) {
    return (
      <section
        id="top"
        ref={sectionRef}
        className="h-[70vh] w-full overflow-hidden bg-[#14120F] md:h-screen"
      >
        <video
          src={isMobile ? HERO_VIDEOS[0].mobileSrc : HERO_VIDEOS[0].src}
          muted
          playsInline
          webkit-playsinline="true"
          preload="auto"
          disablePictureInPicture
          className="h-full w-full object-cover"
        />
      </section>
    );
  }

  // Slow, eased transitions spread over 380vh
  const t1 = easeInOut(clamp01((progress - 0.08) / 0.4));
  const t2 = easeInOut(clamp01((progress - 0.54) / 0.4));

  const layerStyles = [
    {
      zIndex: 10,
      opacity: 1 - t1,
      transform: `translate3d(0, ${-3 * t1}%, 0) scale(${1 - 0.1 * t1})`,
    },
    {
      zIndex: 20,
      opacity: t1 * (1 - t2),
      transform: `translate3d(0, ${(1 - t1) * 45 - 3 * t2}%, 0) scale(${
        0.92 + 0.08 * t1 - 0.1 * t2
      })`,
    },
    {
      zIndex: 30,
      opacity: t2,
      transform: `translate3d(0, ${(1 - t2) * 45}%, 0) scale(${
        0.92 + 0.08 * t2
      })`,
    },
  ];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[380vh] w-full bg-[#F5F0E6] md:bg-[#14120F]"
    >
      {/* Mobile: 70vh portrait video + 30vh editorial band | Desktop: 100vh full-screen */}
      <div className="sticky top-0 flex h-screen w-full flex-col overflow-hidden bg-[#F5F0E6] md:block md:bg-[#14120F]">
        <div className="relative h-[70vh] w-full shrink-0 overflow-hidden bg-[#14120F] md:h-screen">
          {HERO_VIDEOS.map((vid, idx) => (
            <div
              key={vid.id}
              style={{
                zIndex: layerStyles[idx].zIndex,
                opacity: layerStyles[idx].opacity,
                transform: layerStyles[idx].transform,
                willChange: "transform, opacity",
              }}
              className="absolute inset-0 h-full w-full overflow-hidden bg-[#14120F]"
            >
              <video
                ref={(el) => (videoRefs.current[idx] = el)}
                src={isMobile ? vid.mobileSrc : vid.src}
                autoPlay
                muted
                loop
                playsInline
                webkit-playsinline="true"
                preload="auto"
                disablePictureInPicture
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Mobile bottom 30vh editorial band (fills space below 70vh video) */}
        <div className="flex flex-1 flex-col items-center justify-center border-t border-[#14120F]/15 bg-[#F5F0E6] px-6 text-center text-[#14120F] md:hidden">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#A67C3D]">
            Archive 2026 · 0{progress < 0.35 ? 1 : progress < 0.72 ? 2 : 3} / 03
          </p>
          <p className="at2-serif mt-1.5 text-3xl font-light text-[#14120F]">
            Stitched with <span className="italic">intention</span>
          </p>
          <p className="mt-1.5 text-[11px] uppercase tracking-[0.22em] text-[#14120F]/60">
            Scroll to continue ↓
          </p>
        </div>
      </div>
    </section>
  );
}
