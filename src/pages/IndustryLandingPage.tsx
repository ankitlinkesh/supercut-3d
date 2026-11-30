import { motion, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info, Plus } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { LandingPage } from "@/data/landing-pages";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import type { LeadInputSourcePage } from "@workspace/api-client-react";

const contactHref = "#lead-form";

const heroImages: Record<string, string> = {
  "video-production-banking-financial-services": "/images/case-studies/loan-application.webp",
  "video-production-manufacturing": "/images/case-studies/plant-maintenance.webp",
  "corporate-training-videos": "/images/behind-scenes.png",
  "corporate-marketing-videos": "/images/case-studies/beverage-launch.webp",
};

function CtaLink({ label, testId, variant = "solid" }: { label: string; testId: string; variant?: "solid" | "ghost" }) {
  const base =
    "group inline-flex h-12 items-center justify-center gap-3 px-7 text-sm font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none";
  const styles =
    variant === "solid"
      ? "bg-foreground text-background hover:bg-[hsl(var(--signal))] hover:text-foreground motion-reduce:hover:translate-y-0"
      : "border border-primary/40 text-foreground hover:border-primary hover:bg-primary/10";
  return (
    <a href={contactHref} data-testid={testId} className={`${base} ${styles}`}>
      {label}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
    </a>
  );
}

export function IndustryLandingPage({ page }: { page: LandingPage }) {
  const reduce = useReducedMotion();
  const rise = (delay = 0) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <Navbar contactHref="#lead-form" />
      <main id="main" className="pt-[104px] md:pt-[112px]">
        {/* HERO */}
        <section aria-labelledby="page-title" className="relative isolate overflow-hidden border-b border-border">
          <figure className="relative h-[46vh] min-h-[300px] w-full overflow-hidden bg-foreground md:h-[62vh]">
            <motion.img
              src={heroImages[page.slug] ?? "/images/hero-bg.png"}
              alt={`Illustrative scene for ${page.title}`}
              initial={reduce ? false : { scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
            <figcaption className="absolute bottom-4 left-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[hsl(60_14%_98%)] md:left-8">
              {page.eyebrow} / Illustrative image
            </figcaption>
          </figure>
          <div className="container mx-auto px-4 pb-16 pt-8 md:pb-24">
            <Link
              href="/"
              data-testid="link-back-home"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1 motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
              Back to Supercut Studios home
            </Link>

            <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7 lg:pt-6">
                <motion.p {...rise()} className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="h-2 w-2 bg-[hsl(var(--cut))]" aria-hidden="true" />
                  {page.eyebrow}
                </motion.p>
                <motion.h1 {...rise(0.05)} id="page-title" data-testid="text-page-title" className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {page.title}
                </motion.h1>
                <motion.p {...rise(0.1)} className="mt-5 text-[clamp(2.6rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.045em]">
                  {page.headline}
                  <br />
                  <span className="text-gold-shimmer">{page.headlineAccent}</span>
                </motion.p>
                <motion.p {...rise(0.15)} className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  {page.intro}
                </motion.p>
                <motion.div {...rise(0.2)} className="mt-10 flex flex-wrap gap-4">
                  <CtaLink label={page.ctaLabel} testId="link-cta-hero" />
                  <a href="#formats" data-testid="link-see-formats" className="inline-flex h-12 items-center gap-2 px-2 text-sm font-semibold text-foreground/80 underline-offset-8 transition-colors hover:text-primary hover:underline">
                    See the formats
                  </a>
                </motion.div>
                <motion.div {...rise(0.25)} className="mt-12 border-t border-border pt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Made for</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {page.audience.map((a) => (
                      <li key={a} className="border border-border bg-card/60 px-3 py-1.5 text-sm text-foreground/90">{a}</li>
                    ))}
                  </ul>
                </motion.div>
                <motion.dl {...rise(0.3)} className="mt-10 grid gap-6 sm:grid-cols-3">
                  {page.benefits.map((b) => (
                    <div key={b.label} className="border-l border-primary/50 pl-4">
                      <dt className="text-xl leading-tight">{b.label}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</dd>
                    </div>
                  ))}
                </motion.dl>
              </div>

              <motion.aside {...rise(0.15)} id="lead-form" aria-labelledby="lead-form-heading" className="scroll-mt-40 lg:col-span-5 lg:sticky lg:top-40">
                <div className="relative overflow-hidden border border-primary/35 bg-card/95 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur">
                  <div aria-hidden="true" className="h-2 bg-[hsl(var(--signal))]" />
                  <div className="border-b border-border px-6 pb-5 pt-6 md:px-8">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      <span>Scene 01</span>
                      <span>Take: your brief</span>
                    </div>
                    <h2 id="lead-form-heading" className="mt-4 text-3xl leading-tight md:text-[2.1rem]">{page.offerTitle}</h2>
                    <ul className="mt-4 space-y-2">
                      {page.offerPoints.map((o) => (
                        <li key={o} className="flex gap-2.5 text-sm text-foreground/85">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <LeadCaptureForm
                    sourcePage={page.slug as LeadInputSourcePage}
                    defaultProjectType={page.title}
                    projectOptions={page.topics.map((t) => t.name)}
                    briefPlaceholder={page.briefPlaceholder}
                    submitLabel={page.ctaLabel}
                  />
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        {/* CHALLENGES */}
        <section aria-labelledby="challenge-heading" className="container mx-auto px-4 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <motion.h2 {...rise()} id="challenge-heading" className="text-4xl leading-[1.02] tracking-tight md:text-5xl lg:col-span-4">
              {page.challengeTitle}
            </motion.h2>
            <ol className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3 lg:col-span-8">
              {page.challenges.map((c, i) => (
                <motion.li {...rise(i * 0.08)} key={c.label} className="group bg-background p-7 transition-colors duration-300 hover:bg-card">
                  <span className="font-mono text-[10px] text-primary/70">0{i + 1}</span>
                  <h3 className="mt-4 text-2xl transition-colors group-hover:text-primary">{c.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* FORMATS */}
        <section id="formats" aria-labelledby="formats-heading" className="scroll-mt-40 border-y border-border bg-card/40">
          <div className="container mx-auto px-4 py-20 md:py-28">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <motion.div {...rise()}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">What we produce</p>
                <h2 id="formats-heading" className="mt-4 text-4xl tracking-tight md:text-6xl">
                  Four formats, <span className="text-muted-foreground">one clear message.</span>
                </h2>
              </motion.div>
              <p className="max-w-sm text-sm text-muted-foreground">Each format can stand alone or work together as a connected series.</p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {page.topics.map((t, i) => (
                <motion.article
                  {...rise((i % 2) * 0.1)}
                  key={t.name}
                  data-testid={`card-topic-${i}`}
                  className={`group relative overflow-hidden border border-border bg-background p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-10 ${i % 2 === 1 ? "md:translate-y-10 md:hover:translate-y-9" : ""}`}
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none" />
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-6xl font-medium leading-none text-foreground/15 transition-colors duration-500 group-hover:text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:rotate-45 group-hover:text-primary motion-reduce:group-hover:rotate-0" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 text-3xl font-semibold leading-tight md:text-4xl">{t.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{t.summary}</p>
                  <ul className="mt-6 space-y-2 border-t border-border pt-5">
                    {t.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm text-foreground/85">
                        <span className="h-1 w-1 rotate-45 bg-primary" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
            <div className="h-10" aria-hidden="true" />
          </div>
        </section>

        {/* APPROACH */}
        <section aria-labelledby="approach-heading" className="container mx-auto px-4 py-20 md:py-28">
          <motion.h2 {...rise()} id="approach-heading" className="max-w-2xl text-4xl tracking-tight md:text-5xl">
            How a project <span className="text-muted-foreground">moves forward</span>
          </motion.h2>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[11px] hidden h-px bg-gradient-to-r from-primary via-primary/40 to-transparent md:block" />
            {page.approach.map((a, i) => (
              <motion.li {...rise(i * 0.08)} key={a.step} className="group relative">
                <span aria-hidden="true" className="relative z-10 block h-[22px] w-[22px] rounded-full border border-primary bg-background transition-colors duration-300 group-hover:bg-primary" />
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-primary/80">Step {i + 1}</p>
                <h3 className="mt-2 text-2xl">{a.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </motion.li>
            ))}
          </ol>
          {page.note && (
            <p className="mt-14 flex max-w-3xl gap-3 border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {page.note}
            </p>
          )}
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="border-t border-border bg-card/40">
          <div className="container mx-auto grid gap-12 px-4 py-20 md:py-28 lg:grid-cols-12">
            <motion.div {...rise()} className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Before you enquire</p>
              <h2 id="faq-heading" className="mt-4 text-4xl tracking-tight md:text-5xl">Straight <span className="text-muted-foreground">answers.</span></h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">After you send the form, your enquiry is saved with a reference number. The team reviews it and contacts you to talk through scope, format and timing.</p>
            </motion.div>
            <div className="divide-y divide-border border-y border-border lg:col-span-8">
              {page.faqs.map((f, i) => (
                <details key={f.q} className="group py-1" data-testid={`faq-${i}`}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl md:text-2xl focus-visible:outline-none focus-visible:text-primary [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
                  </summary>
                  <p className="pb-6 pr-10 text-sm leading-relaxed text-muted-foreground md:text-base">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden bg-[hsl(var(--signal))]">
          <div className="container mx-auto grid gap-10 px-4 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
            <motion.div {...rise()} className="lg:col-span-8">
              <h2 id="cta-heading" className="text-4xl leading-[1.02] tracking-tight md:text-6xl">{page.ctaTitle}</h2>
              <p className="mt-6 max-w-xl text-base text-muted-foreground">{page.ctaText}</p>
            </motion.div>
            <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
              <CtaLink label={page.ctaLabel} testId="link-cta-footer" />
              <Link href="/" data-testid="link-home-footer" className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline">
                Explore all Supercut services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
