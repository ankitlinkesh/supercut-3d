import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function UseCases() {
  const reduce = useReducedMotion();
  const cases = [
    { target: "Marketing Teams", href: "#corporate-marketing-promotional", solution: "Performance ads that lower CPA.", image: "marketing-teams", imageAlt: "Marketing team discussing customer research and campaign strategy." },
    { target: "Startups", href: "#corporate-marketing-promotional", solution: "Brand launch videos that attract investors & early adopters.", image: "startups", imageAlt: "Startup colleagues preparing a presentation at a whiteboard." },
    { target: "D2C Brands", href: "#corporate-marketing-promotional", solution: "Social media content engines that drive sales.", image: "d2c-brands", imageAlt: "Online seller photographing a sneaker with a smartphone." },
    { target: "Enterprises", href: "#training-learning", solution: "Internal communication & employer branding videos.", image: "enterprises", imageAlt: "Colleagues sharing ideas in a corporate meeting room." }
  ];

  const spans = ["lg:col-span-7", "lg:col-span-5 lg:mt-32", "lg:col-span-5", "lg:col-span-7 lg:-mt-24"];
  const ratios = ["aspect-[16/10]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[16/10]"];

  return (
    <section id="teams" className="scroll-mt-32 border-t border-foreground bg-background py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="mb-16 grid gap-6 md:mb-24 lg:grid-cols-12">
          <h2 className="text-[clamp(2.6rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.05em] lg:col-span-9">Built for Teams Like Yours</h2>
          <p className="self-end font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground lg:col-span-3">Illustrative photography of the teams and work we support.</p>
        </div>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
          {cases.map((item, i) => (
            <motion.div
              key={item.image}
              initial={reduce ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`group flex min-w-0 flex-col ${spans[i]}`}
              data-testid={`card-audience-${item.image}`}
            >
              <div className={`overflow-hidden bg-foreground ${ratios[i]}`}>
                <img
                  src={`${import.meta.env.BASE_URL}images/audiences/${item.image}.webp`}
                  alt={item.imageAlt}
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  data-testid={`img-audience-${item.image}`}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-foreground pb-4">
                <div>
                  <h3 className="text-3xl font-medium tracking-[-0.035em] md:text-4xl">{item.target}</h3>
                  <p className="mt-2 max-w-md text-[15px] text-muted-foreground">{item.solution}</p>
                </div>
                <a
                  href={item.href}
                  aria-label={`See solutions for ${item.target}`}
                  className="inline-flex h-10 items-center bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-[hsl(var(--signal))] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  See solutions <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
