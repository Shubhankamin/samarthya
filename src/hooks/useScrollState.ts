"use client";

import { useEffect, useState } from "react";

type ScrollState = {
  /** Page has scrolled past the top threshold. */
  scrolled: boolean;
  /** User is scrolling down past the reveal zone — header may hide. */
  hidden: boolean;
};

/**
 * rAF-throttled scroll tracking for header behaviour.
 * Only updates state when a value actually changes, avoiding re-renders on
 * every scroll frame.
 */
export function useScrollState(threshold = 24, hideAfter = 480): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrolled: false,
    hidden: false,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      // Ignore tiny jitters (trackpads, mobile bounce).
      if (Math.abs(delta) < 4 && y > threshold) return;
      const scrolled = y > threshold;
      const hidden = y > hideAfter && delta > 0;
      lastY = y;
      setState((prev) =>
        prev.scrolled === scrolled && prev.hidden === hidden
          ? prev
          : { scrolled, hidden },
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [threshold, hideAfter]);

  return state;
}
