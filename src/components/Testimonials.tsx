import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      quote: "Supercut completely transformed our ad performance. The creative was stunning, but more importantly, it dropped our CPA by 40% within the first month.",
      author: "Sarah Jenkins",
      role: "VP of Marketing, FinTech Flow",
      image: "/images/testimonial-1.png"
    },
    {
      quote: "Fastest turnaround we've ever seen from an agency without sacrificing an ounce of quality. They understand the speed of modern social media.",
      author: "David Chen",
      role: "Founder, Zenith Audio",
      image: "/images/testimonial-2.png"
    },
    {
      quote: "They didn't just give us a brand video; they gave us a scalable content engine. The AI-assisted cutdowns have been performing incredibly well on TikTok.",
      author: "Elena Rodriguez",
      role: "CMO, Bloom Cosmetics",
      image: "/images/testimonial-3.png"
    }
  ];

  return (
    <section className="py-24 md:py-36 bg-background border-t border-foreground overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="max-w-5xl mb-16 md:mb-24">
          <h2 className="text-[clamp(2.4rem,5.6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">Trusted by Growth Leaders</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background border border-border p-8 rounded-none relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10" />
              <div className="space-y-6">
                <p className="text-lg text-foreground italic leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center gap-4 pt-6 border-t border-border">
                  <img src={t.image} alt={t.author} className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" />
                  <div>
                    <div className="font-bold text-foreground">{t.author}</div>
                    <div className="text-sm text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
