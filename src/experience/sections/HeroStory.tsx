import { useEffect, useRef } from "react";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { caseStudyServiceLinks } from "@/lib/case-study-navigation";
import { story, range } from "../store";

/** Pinned opening: the headline, then the lens comes apart, then the camera flies through it. */
export function HeroStory({ isStatic }: { isStatic: boolean }) {
  const beats = useRef<(HTMLDivElement | null)[]>([]);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  const frameNo = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isStatic) return;
    let frame = 0;
    const show = (i: number, amount: number) => {
      const el = beats.current[i];
      if (!el) return;
      el.style.opacity = amount.toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - amount) * 36).toFixed(1)}px, 0)`;
      el.style.visibility = amount < 0.02 ? "hidden" : "visible";
    };
    const tick = () => {
      const p = story.hero;
      show(0, 1 - range(p, 0.06, 0.18));
      show(1, range(p, 0.3, 0.4) * (1 - range(p, 0.68, 0.76)));
      show(2, range(p, 0.79, 0.86) * (1 - range(p, 0.96, 1)));
      const lit = Math.min(4, Math.max(0, Math.floor(range(p, 0.38, 0.68) * 5)));
      rows.current.forEach((r, i) => r?.classList.toggle("is-lit", i === lit));
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
      if (frameNo.current) frameNo.current.textContent = String(Math.round(p * 1440)).padStart(4, "0");
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isStatic]);

  const beat = (i: number) => (el: HTMLDivElement | null) => { beats.current[i] = el; };

  return (
    <section id="story-hero" aria-label="Introduction" className="fx-hero">
      <div className="fx-hero-pin">
        {isStatic && <img src={`${import.meta.env.BASE_URL}images/hero-bg.png`} alt="Film crew lighting a corporate interview set in a studio" className="fx-hero-still" />}

        <div ref={beat(0)} className="fx-beat fx-beat--intro">
          <p className="fx-slate">Corporate Videos That Communicate. Engage. Influence.</p>
          <h1 className="fx-title">
            Corporate Video &amp; <em>Visual Communication</em> Partner for Enterprises
          </h1>
          <p className="fx-lede">
            We help enterprises transform complex products, processes and customer experience into compelling visual experiences through corporate films, animated explainers, product videos, training content and industrial videos
          </p>
          <div className="fx-actions">
            <a href="#contact" data-testid="link-hero-concept" className="fx-btn fx-btn--solid"><span>Get My Free Concept</span> <ArrowRight className="h-5 w-5" /></a>
            <a href="#work" data-testid="link-hero-work" className="fx-btn"><span>See our work</span> <ArrowDownRight className="h-5 w-5" /></a>
          </div>
        </div>

        {!isStatic && (
          <>
            <div ref={beat(1)} className="fx-beat fx-beat--explode">
              <p className="fx-statement">One lens.<br />Five ways to tell it.</p>
              <ol className="fx-elements">
                {caseStudyServiceLinks.map((s, i) => (
                  <li key={s.href} ref={(el) => { rows.current[i] = el; }}>
                    <a href={s.href}><span>{String(i + 1).padStart(2, "0")}</span>{s.label}</a>
                  </li>
                ))}
              </ol>
            </div>
            <div ref={beat(2)} className="fx-beat fx-beat--dive">
              <p className="fx-statement">Complex in.<br />Clear out.</p>
            </div>
            <div className="fx-hud" aria-hidden="true">
              <span>Scroll to roll</span>
              <span className="fx-hud-track"><span ref={bar} /></span>
              <span>FR <span ref={frameNo}>0000</span></span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
