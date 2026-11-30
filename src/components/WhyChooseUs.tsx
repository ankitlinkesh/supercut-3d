import { motion } from "framer-motion";
import { TrendingUp, Zap, Cpu, Settings } from "lucide-react";

export function WhyChooseUsContent() {
  const pillars = [
    {
      icon: TrendingUp,
      title: "Performance-Driven Content",
      desc: "We don't just optimize for views; we optimize for conversions, lowering your CPA and driving real growth."
    },
    {
      icon: Zap,
      title: "Fast Turnaround",
      desc: "Our streamlined workflows mean you get your assets in weeks, not months. Speed is a competitive advantage."
    },
    {
      icon: Cpu,
      title: "AI-Powered Production",
      desc: "We leverage AI to generate variations, script concepts, and accelerate editing without compromising quality."
    },
    {
      icon: Settings,
      title: "End-to-End Execution",
      desc: "From initial concept to final delivery, we handle everything. You just tell us your goals."
    }
  ];

  return (
    <div>
        <div className="max-w-5xl mb-8 space-y-4">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl"
          >
            Why Brands Choose <span className="text-primary">Supercut</span>
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-muted/60 border border-border p-8 rounded-none flex gap-6 hover:border-primary/30 transition-colors group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:scale-110 transition-transform">
                <pillar.icon className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-foreground">{pillar.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{pillar.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
    </div>
  );
}
