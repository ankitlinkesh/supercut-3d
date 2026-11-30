import { motion } from "framer-motion";
import { Film, Rss, Video, Target } from "lucide-react";

const services = [
  {
    title: "Brand Launch Kit",
    description: "Everything you need to go to market with impact.",
    icon: Film,
    features: ["Hero Brand Film", "Social Media Assets", "Campaign Creatives"]
  },
  {
    title: "Social Content Engine",
    description: "Consistent, high-quality content that builds audience.",
    icon: Rss,
    features: ["Reels & Shorts", "Ad Creatives", "Monthly Pipeline"]
  },
  {
    title: "Campaign Film Production",
    description: "High-end commercials that drive brand awareness.",
    icon: Video,
    features: ["Ad Films", "Promotional Videos", "Performance Creatives"]
  },
  {
    title: "Performance Ads Studio",
    description: "Data-driven creative designed strictly for conversion.",
    icon: Target,
    features: ["A/B Tested Creatives", "Conversion Focus", "Platform Optimization"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-36 bg-background border-t border-foreground relative">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="max-w-5xl mb-16 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[clamp(2.4rem,5.6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.045em]"
          >
            Content Solutions Built for <span className="text-primary">Growth</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            We don't just make videos; we build content ecosystems tailored to your specific business goals.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative bg-muted/60 border border-border p-8 rounded-none hover:border-primary/50 transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-none" />
              
              <div className="relative z-10 space-y-6">
                <div className="w-12 h-12 rounded-none bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
                  <service.icon className="w-6 h-6" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-border">
                  {service.features.map((feature, j) => (
                    <li key={j} className="text-sm text-foreground flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
