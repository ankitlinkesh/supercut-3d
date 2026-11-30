import { useEffect, useRef } from "react";
import { story, range } from "@/experience/store";

export function Process() {
  const steps = [
    { num: "01", title: "Discover & Strategize", desc: "We analyze your audience and define the core message." },
    { num: "02", title: "Concept & Script", desc: "Data-backed creative concepts and compelling scripts." },
    { num: "03", title: "Produce & Create", desc: "Cinematic filming with high-end production value." },
    { num: "04", title: "Edit & Optimize", desc: "Precision editing tailored for specific platforms." },
    { num: "05", title: "Launch & Scale", desc: "Deploy content and iterate based on performance data." }
  ];

  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (el.closest(".fx-static")) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".fx-step"));
    let frame = 0;
    const tick = () => {
      cards.forEach((card, i) => card.style.setProperty("--in", range(story.process, 0.2 + i * 0.065, 0.34 + i * 0.065).toFixed(3)));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section ref={root} id="process" aria-labelledby="process-heading" className="fx-clear fx-process">
      <div className="fx-process-pin">
        <div className="fx-wrap">
          <h2 id="process-heading" className="fx-display fx-display--sm">From Idea to Impact — <em>Our Process</em></h2>
          <p className="mt-4 text-xl text-muted-foreground">Simple. Fast. Effective.</p>
        </div>
        <div className="fx-wrap">
          <ol className="fx-steps">
            {steps.map((step) => (
              <li key={step.num} className="fx-step">
                <span className="fx-index">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
          <ol className="fx-quick">
            {["Tell us your goal", "Get a custom video concept", "We create & deliver"].map((text, i) => (
              <li key={text}><span>Step {i + 1}</span>{text}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
