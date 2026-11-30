import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services as videoTypes, serviceImageUrl } from "@/experience/services-data";

export function VideoCreation() {
  const reduce = useReducedMotion();
  const rise = reduce
    ? { initial: false as const }
    : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section id="video-creation" aria-labelledby="video-creation-heading" className="fx-clear relative text-foreground">
      <header className="fx-wrap flex min-h-[70vh] flex-col justify-center py-24">
        <p className="fx-slate">Five ways to make your message matter</p>
        <motion.h2 {...rise} id="video-creation-heading" className="fx-display max-w-5xl">
          Corporate stories, <em>made clear.</em>
        </motion.h2>
        <p className="mt-10 max-w-xl text-xl leading-snug text-muted-foreground md:text-2xl">
          From a product launch to the factory floor, each service turns complex business messages into visual stories people understand and remember.
        </p>
      </header>

      <div id="story-services">
        {videoTypes.map((item, index) => (
          <section key={item.id} id={item.id} data-service aria-labelledby={`${item.id}-heading`} className="fx-service scroll-mt-28">
            <div className="fx-wrap fx-service-grid">
              <div className="fx-service-copy">
                <span className="fx-index">{String(index + 1).padStart(2, "0")} / 05</span>
                <h2 id={`${item.id}-heading`} className="fx-service-title">{item.title}</h2>
                <p className="mt-5 text-lg leading-snug text-muted-foreground">{item.description}</p>
                <ul className="fx-formats" aria-label={`${item.title} formats`}>
                  {item.items.map((format) => <li key={format}>{format}</li>)}
                </ul>
                <a href="#contact" className="group mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-[#bed817] decoration-2 underline-offset-[6px]">
                  Brief us on {item.title.toLowerCase()} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                </a>
              </div>
              <figure className="fx-service-still">
                <img src={serviceImageUrl(item.image)} alt={item.alt} loading="lazy" decoding="async" />
                <figcaption>Illustrative image</figcaption>
              </figure>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
