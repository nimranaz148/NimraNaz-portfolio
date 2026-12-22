"use client";

import { useState, useEffect } from "react";

/**
 * Track which section is currently in view for the navbar active state.
 *
 * The active section is the last one whose top has passed a line 40% down the
 * viewport. Sections are looked up on every check rather than once on mount,
 * because they only mount after the preloader finishes. This also works for
 * sections taller than the viewport, which a visibility-ratio threshold never
 * reports. Returns "" while the hero (above the first section) is in view.
 */
export function useSectionInView(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Sections mount after the preloader; check again once they are in the DOM.
    const timer = window.setInterval(update, 1000);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearInterval(timer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sectionIds]);

  return activeSection;
}
