import { motion } from "framer-motion";
import { AlertCircle, TrendingUp, Clock, CheckCircle2 } from "lucide-react";

export function ProblemSolution() {
  return (
    <section className="py-24 md:py-36 bg-background border-t border-foreground relative overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-[clamp(2.4rem,5.6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">
              Struggling to Create Content That <span className="text-destructive">Performs?</span>
            </h2>
            
            <div className="space-y-6">
              {[
                { icon: AlertCircle, text: "Low engagement on expensive ad campaigns", color: "text-destructive" },
                { icon: AlertCircle, text: "Beautiful content that doesn't convert to sales", color: "text-destructive" },
                { icon: Clock, text: "Traditional production is too slow and expensive", color: "text-destructive" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-none bg-muted/60/50 border border-border">
                  <item.icon className={`w-6 h-6 shrink-0 ${item.color}`} />
                  <p className="text-lg text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-none blur-2xl" />
            <div className="relative bg-muted/60 border border-border p-8 rounded-none space-y-8 shadow-2xl">
              <h3 className="text-2xl md:text-3xl font-bold">
                The <span className="text-primary">Supercut</span> Solution
              </h3>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We combine creativity, strategy, and AI to create content that doesn't just look good—it performs.
              </p>
              
              <div className="space-y-4">
                {[
                  "Data-backed creative concepts",
                  "Cinematic quality production",
                  "AI-assisted rapid editing",
                  "Platform-native optimization"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-foreground font-medium">{text}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-border flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-foreground">10M+</p>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">Views Generated</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">40+</p>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">Happy Brands</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
