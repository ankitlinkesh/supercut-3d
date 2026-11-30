import { useEffect } from "react";

/** Pointer-driven 3D tilt on case-study cards. Fine pointers only. */
export function useTilt(enabled: boolean) {
  useEffect(() => {
    if (!enabled || !window.matchMedia("(pointer: fine)").matches) return;
    let current: HTMLElement | null = null;
    const reset = () => {
      current?.style.removeProperty("transform");
      current = null;
    };
    const move = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>("[data-testid^='card-case-study-']") ?? null;
      if (card !== current) reset();
      if (!card) return;
      current = card;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      reset();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [enabled]);
}
