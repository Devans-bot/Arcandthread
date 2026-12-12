/**
 * Ensures all background/hero <video> elements autoplay reliably on mobile
 * browsers (iOS Safari, iOS Chrome, Android Chrome) without showing a play button.
 */
export function initMobileVideoAutoplay() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  const prepareAndPlay = (video) => {
    if (!video || video.dataset.noAutoplay === "true") return;

    // Force muted + inline attributes at DOM level before browser checks autoplay
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "true");
    video.removeAttribute("controls");

    const shouldAutoplay =
      video.hasAttribute("autoplay") || video.dataset.autoplay === "true";

    if (shouldAutoplay && video.paused) {
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    }
  };

  const scanAll = () => {
    document.querySelectorAll("video").forEach(prepareAndPlay);
  };

  scanAll();

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        if (node.tagName === "VIDEO") {
          prepareAndPlay(node);
        } else if (node.querySelectorAll) {
          node.querySelectorAll("video").forEach(prepareAndPlay);
        }
      });
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // Unlock playback on first touch/scroll/visibility restore if iOS paused it
  const onCanPlay = (e) => {
    if (e.target && e.target.tagName === "VIDEO") {
      prepareAndPlay(e.target);
    }
  };
  const onGesture = () => scanAll();
  const onVisibility = () => {
    if (document.visibilityState === "visible") scanAll();
  };

  document.addEventListener("canplay", onCanPlay, true);
  document.addEventListener("loadeddata", onCanPlay, true);
  window.addEventListener("touchstart", onGesture, { passive: true });
  window.addEventListener("pointerdown", onGesture, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    observer.disconnect();
    document.removeEventListener("canplay", onCanPlay, true);
    document.removeEventListener("loadeddata", onCanPlay, true);
    window.removeEventListener("touchstart", onGesture);
    window.removeEventListener("pointerdown", onGesture);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
