import { useEffect } from "react";
import Lenis from "lenis";
import { story, clamp01, type Chapter } from "./store";

const SECTIONS: Record<Chapter, string> = {
  hero: "story-hero",
  services: "story-services",
  process: "process",
  offer: "free-offer",
};

function readScroll(velocity: number) {
  const vh = window.innerHeight;
  for (const key of Object.keys(SECTIONS) as Chapter[]) {
    const el = document.getElementById(SECTIONS[key]);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    story.active[key] = r.bottom > 0 && r.top < vh;
    if (key === "hero") story.hero = clamp01(-r.top / Math.max(1, r.height - vh));
    else if (key !== "services") story[key] = clamp01((vh - r.top) / (r.height + vh));
  }

  // The service index follows whichever service section is centred, holding still while it is read.
  const parts = document.querySelectorAll<HTMLElement>("[data-service]");
  if (parts.length) {
    const mid = vh / 2;
    const centres = Array.from(parts, (p) => {
      const r = p.getBoundingClientRect();
      return r.top + r.height / 2;
    });
    let index = 0;
    if (mid >= centres[centres.length - 1]) index = centres.length - 1;
    else if (mid > centres[0]) {
      const i = centres.findIndex((c, n) => mid >= c && mid < centres[n + 1]);
      const t = (mid - centres[i]) / (centres[i + 1] - centres[i]);
      const held = clamp01((t - 0.25) / 0.5);
      index = i + held * held * (3 - 2 * held);
    }
    story.service = index;
  }
  story.velocity += (Math.max(-1, Math.min(1, velocity / 60)) - story.velocity) * 0.12;
}

/** Smooth scrolling plus per-chapter progress. Disabled entirely in static (reduced motion) mode. */
export function useScrollStory(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({
      lerp: 0.1,
      // Dialogs, menus and horizontally scrolling rows keep native scrolling.
      prevent: (node) => !!node.closest?.("[role='dialog'], [role='listbox'], textarea, .no-scrollbar"),
    });
    let frame = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      readScroll(lenis.velocity);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [enabled]);
}

/** True when the visitor wants reduced motion or the device cannot run WebGL2. */
export function prefersStatic() {
  if (new URLSearchParams(window.location.search).has("static")) return true; // preview the still layout
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !gl;
  } catch {
    return true;
  }
}
