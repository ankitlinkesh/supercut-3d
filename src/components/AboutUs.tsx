import { motion } from "framer-motion";
import { WhyChooseUsContent } from "@/components/WhyChooseUs";

export function AboutUs() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-28 py-16 md:py-24 bg-background border-t border-foreground">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 id="about-heading" className="text-[clamp(2.4rem,5.6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">
              About <span className="text-primary">Supercut Studios</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                We are a modern video production studio powered by top-tier creative talent and cutting-edge AI. We believe that beautiful cinematography is only half the battle—the other half is data, strategy, and distribution.
              </p>
              <p>
                Born from the frustration of seeing gorgeous ad campaigns fail to convert, we built Supercut to bridge the gap between creative agencies and performance marketing firms.
              </p>
              <p>
                Our mission is simple: to make your brand impossible to ignore.
              </p>
            </div>
            
            <div className="flex gap-4 pt-4">
              <div className="space-y-1">
                <div className="text-3xl font-bold text-foreground">10+</div>
                <div className="text-sm text-primary uppercase tracking-wider font-bold">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-border mx-4" />
              <div className="space-y-1">
                <div className="text-3xl font-bold text-foreground">24/7</div>
                <div className="text-sm text-primary uppercase tracking-wider font-bold">Global Team</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-none overflow-hidden relative">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
              <img 
                src="/images/hero-bg.png" 
                alt="Supercut Studios Team" 
                className="w-full h-full object-cover grayscale-[50%] contrast-125"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-foreground/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
        <div className="mt-12 border-t border-foreground/20 pt-8 md:mt-16 md:pt-10">
          <WhyChooseUsContent />
        </div>
      </div>
    </section>
  );
}
