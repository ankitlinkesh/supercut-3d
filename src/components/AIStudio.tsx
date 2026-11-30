import { motion } from "framer-motion";
import { Cpu, Zap, Layers, Scissors } from "lucide-react";

export function AIStudio() {
  return (
    <section className="py-24 md:py-36 bg-background border-t border-foreground relative overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-foreground/500/20 blur-2xl rounded-3xl" />
            <img 
              src="/images/ai-studio.png" 
              alt="AI Video Editing Interface" 
              className="relative w-full rounded-none border border-border shadow-2xl"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8 order-1 lg:order-2"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border border-foreground bg-[hsl(var(--cut))] px-3 py-1 text-sm font-medium text-foreground backdrop-blur-sm">
                <Cpu className="w-4 h-4 mr-2" />
                Supercut AI
              </div>
              <h2 className="text-[clamp(2.4rem,5.6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">
                Next-Gen Content, <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-primary">Powered by AI</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                We combine human creativity with artificial intelligence to produce faster, smarter, and highly scalable content.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: Zap, title: "Script to Video Automation", desc: "Rapid concept generation and previz." },
                { icon: Layers, title: "Multi-Format Creation", desc: "1 shoot = 50+ optimized assets." },
                { icon: Target, title: "Personalized Messaging", desc: "Dynamic video variations at scale." },
                { icon: Scissors, title: "AI-Assisted Editing", desc: "40% faster turnaround times." }
              ].map((feature, i) => (
                <div key={i} className="space-y-2">
                  <div className="w-10 h-10 rounded-none bg-foreground/10 flex items-center justify-center text-foreground">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-foreground">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>

            <button className="h-12 inline-flex items-center justify-center rounded-sm border border-border bg-muted/60 px-8 text-sm font-medium text-foreground hover:bg-muted transition-colors hover:text-primary">
              See How It Works
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { Target } from "lucide-react";
