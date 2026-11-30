import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

type CounterProps = {
  from: number;
  to: number;
  duration?: number;
  suffix?: string;
};

function Counter({ from, to, duration = 2, suffix = "" }: CounterProps) {
  const [count, setCount] = useState(from);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return undefined;

    let startTimestamp: number | null = null;
    let animationFrameId: number;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);

      // Easing function: easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * (to - from) + from));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(to);
      }
    };
    animationFrameId = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function Stats() {
  const stats = [
    { label: "Views Generated", value: 10, suffix: "M+" },
    { label: "Campaigns Delivered", value: 200, suffix: "+" },
    { label: "Engagement Increase", value: 3, suffix: "X" },
    { label: "Happy Brands", value: 40, suffix: "+" }
  ];

  return (
    <section aria-labelledby="stats-heading" className="relative border-y border-border bg-background py-24 md:py-36">
      <div className="fx-wrap">
        <h2 id="stats-heading" className="fx-display fx-display--sm max-w-4xl">Proven Results That Speak</h2>
        <p className="mt-5 max-w-2xl text-xl text-muted-foreground">We combine creativity with performance to deliver measurable impact.</p>
        <div className="mt-16 grid grid-cols-2 [perspective:1100px] md:mt-24 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, rotateX: -75, y: 50 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="origin-bottom border-t border-foreground/25 pt-5 pr-4 pb-8"
            >
              <div className="text-[clamp(3rem,8vw,8rem)] font-medium leading-none tracking-[-0.06em] tabular-nums">
                <Counter from={0} to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
