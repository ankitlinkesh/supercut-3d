import { useEffect } from "react";
import { useLocation } from "wouter";

/** Reset route navigation and resolve homepage fragments after React mounts. */
export function RouteEffects() {
  const [location] = useLocation();

  useEffect(() => {
    const scrollToDestination = () => {
      const id = window.location.hash.slice(1);
      if (id) {
        const target = document.getElementById(id);
        if (target) {
          const headerHeight = document.querySelector("header.fixed")?.getBoundingClientRect().height ?? 0;
          window.scrollTo({
            top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerHeight - 16),
            behavior: "instant",
          });
        }
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    };

    const frame = requestAnimationFrame(scrollToDestination);
    window.addEventListener("hashchange", scrollToDestination);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scrollToDestination);
    };
  }, [location]);

  return null;
}
