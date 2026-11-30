import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ChevronRight, X } from "lucide-react";
import { caseStudyFilterFromHash, caseStudyServiceLinks } from "@/lib/case-study-navigation";
import { additionalCaseStudies, type CaseStudy } from "@/data/additional-case-studies";
import { caseStudyBenefits } from "@/data/case-study-benefits";

const imgSrc = (s: CaseStudy) => `${import.meta.env.BASE_URL}images/${s.imageFile ?? `case-studies/${s.image}.webp`}`;
const pad = (n: number) => String(n).padStart(2, "0");
const purpleBtn =
  "inline-flex items-center justify-center gap-1 bg-[hsl(var(--brand-purple))] text-[hsl(var(--primary-foreground))] transition-colors hover:bg-[hsl(var(--signal))] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--brand-purple))] disabled:cursor-not-allowed disabled:bg-foreground/15 disabled:text-foreground/40 disabled:hover:bg-foreground/15";

const allStudies: CaseStudy[] = [
    {
      industry: "Banking & Insurance",
      service: "Corporate Video Production",
      title: "New Insurance Policy Launch",
      challenge: "Introduce a bank's new insurance policy with clear, consistent customer communication.",
      approach: "A corporate launch film explaining the policy, its key features and the customer journey through concise messaging and engaging visuals.",
      result: "Build policy awareness and help customers understand the offering.",
      brief: true,
      image: "policy-launch",
      imageAlt: "Adviser presenting a home insurance policy document.",
    },
    {
      industry: "Fintech",
      service: "Explainer Videos",
      title: "Understanding the Loan Process",
      challenge: "Make a fintech company's loan application process easier for customers to understand.",
      approach: "An explainer following the customer journey from eligibility checks and required documents to application, verification and the lending decision.",
      result: "Clarify each step without implying guaranteed eligibility or approval.",
      brief: true,
      image: "loan-application",
      imageAlt: "Hands completing a consumer loan application form.",
    },
    {
      industry: "Manufacturing",
      service: "Industrial Videos",
      title: "Safe Maintenance in the Plant",
      challenge: "Explain how to carry out maintenance safely in a manufacturing plant.",
      approach: "A plant-specific video covering maintenance preparation, approved equipment-isolation procedures, protective equipment and safety checks, with review by the company's safety team.",
      result: "Reinforce approved maintenance procedures and workplace safety awareness.",
      brief: true,
      image: "plant-maintenance",
      imageAlt: "Technician in a hard hat reviewing a checklist beside industrial equipment.",
    },
    {
      industry: "Healthcare",
      service: "Training Videos",
      title: "Hands-Only CPR: A Step-by-Step Guide",
      challenge: "Help bystanders respond to suspected cardiac arrest, including cardiac arrest that can follow a heart attack.",
      approach: "A clinician-reviewed training video explaining emergency-service activation, hands-only cardiopulmonary resuscitation (CPR) and AED awareness for an unresponsive adult who is not breathing normally.",
      result: "Build emergency-response awareness while distinguishing cardiac arrest from a heart attack; CPR is not appropriate for every heart attack.",
      brief: true,
      image: "hands-only-cpr",
      imageAlt: "CPR practice with chest compressions on an adult training mannequin.",
    },
    {
      industry: "Telecom",
      service: "Infographics & Animated Videos",
      title: "How to Create a Yearly Budget",
      challenge: "Help a telecom company's teams understand how to prepare an annual budget.",
      approach: "Animated infographics explaining business goals, revenue forecasts, operating costs, departmental allocations and budget review through a clear visual sequence.",
      result: "Make the yearly budgeting process easier to understand and discuss across teams.",
      brief: true,
      image: "yearly-budget",
      imageAlt: "Calculator beside a financial spreadsheet for budget planning.",
    },
    {
      industry: "Fintech",
      service: "Video Campaigns",
      title: "Building Trust in an Investing App",
      challenge: "High CAC and low trust for a new investing app.",
      approach: "Produced a series of educational, high-production-value ad creatives featuring trusted financial voices.",
      result: "3X engagement, 45% reduction in CPA.",
      image: "investing-app",
      imageAlt: "Person viewing investing charts on a smartphone beside a laptop.",
    },
    {
      industry: "D2C Beverage",
      service: "Brand Films",
      title: "Launching a New Beverage Line",
      challenge: "Needed to launch a new product line with a splash.",
      approach: "Created a high-energy hero brand film with 30+ cutdowns for TikTok and Meta.",
      result: "2M+ views in week 1, sold out inventory.",
      image: "beverage-launch",
      imageAlt: "Colorful bottled beverages arranged on a wooden display shelf.",
    },
    {
      industry: "Logistics",
      service: "Explainer Videos",
      title: "From Shipment Tracking to Delivery",
      challenge: "Help customers and operations teams understand shipment tracking and the delivery process.",
      approach: "A proposed explainer combining animated tracking milestones with illustrative delivery sequences, covering booking, dispatch, in-transit updates, last-mile delivery and exception handling.",
      result: "Make shipment statuses and delivery responsibilities easier to understand, including what to do when a shipment is delayed.",
      brief: true,
      image: "logistics-tracking",
      imageAlt: "Warehouse worker using a scanner and tablet to track inventory.",
    },
    {
      industry: "Insurance",
      service: "Explainer Videos",
      title: "Understanding the Insurance Claims Journey",
      challenge: "Help policyholders understand how to report a claim and what happens at each stage.",
      approach: "A proposed step-by-step video following claim notification, supporting documents, assessment, status updates and the insurer's decision, with policy-specific details to be reviewed by the insurer before production.",
      result: "Clarify the claims journey and required next steps without promising coverage, approval, payout amounts or settlement timelines.",
      brief: true,
      image: "insurance-claims",
      imageAlt: "Damaged car beside a road, illustrating an incident that may lead to an insurance claim.",
    },
    ...additionalCaseStudies,
  ];

export function CaseStudies() {
  const [filter, setFilter] = useState(() => caseStudyFilterFromHash(window.location.hash));
  const reduce = useReducedMotion();

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header.navbar");
    if (!header) return;
    const measureHeader = () => {
      document.documentElement.style.setProperty("--case-study-header-offset", `${Math.ceil(header.getBoundingClientRect().height) + 8}px`);
    };
    const observer = new ResizeObserver(measureHeader);
    observer.observe(header);
    measureHeader();
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--case-study-header-offset");
    };
  }, []);

  useEffect(() => {
    const update = () => {
      const next = caseStudyFilterFromHash(window.location.hash);
      setFilter(next);
      if (next) {
        requestAnimationFrame(() => {
          document.getElementById("work-carousel")?.scrollIntoView({
            behavior: reduce ? "instant" : "smooth", block: "start",
          });
        });
      }
    };
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, [reduce]);

  const studies = filter
    ? allStudies.filter((study) => (filter.services as readonly string[]).includes(study.service))
    : allStudies;

  return <CaseStudyCarousel key={filter?.href ?? "all"} studies={studies} filterLabel={filter?.label} />;
}

function CaseStudyCarousel({ studies, filterLabel }: { studies: CaseStudy[]; filterLabel?: string }) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [first, setFirst] = useState(0);
  const [perView, setPerView] = useState(3);
  const [visible, setVisible] = useState<boolean[]>(() => studies.map(() => true));
  const [open, setOpen] = useState<number | null>(null);
  const lastOpened = useRef(0);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const total = studies.length;
  const maxFirst = Math.max(0, total - perView);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;
    const cards = track.children;
    const a = cards[0] as HTMLElement | undefined;
    const b = cards[1] as HTMLElement | undefined;
    if (!a) return null;
    const stride = b ? b.offsetLeft - a.offsetLeft : a.offsetWidth;
    return { track, stride: stride || 1, width: a.offsetWidth };
  }, []);

  const sync = useCallback(() => {
    const m = measure();
    if (!m) return;
    const { track, stride, width } = m;
    const pv = Math.max(1, Math.round((track.clientWidth + (stride - width)) / stride));
    setPerView(pv);
    const idx = Math.max(0, Math.min(Math.max(0, total - pv), Math.round(track.scrollLeft / stride)));
    setFirst(idx);
    const left = track.scrollLeft, right = left + track.clientWidth;
    // Only cards fully outside the viewport are made inert.
    setVisible(studies.map((_, i) => {
      const s = i * stride, e = s + width;
      return e > left + 1 && s < right - 1;
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, total]);

  const goTo = useCallback((idx: number, smooth = true) => {
    const m = measure();
    if (!m) return;
    m.track.scrollTo({ left: idx * m.stride, behavior: smooth && !reduce ? "smooth" : "instant" });
  }, [measure, reduce]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); };
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    sync();
    return () => { track.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [sync]);

  // Deep links: reveal matching card and open its details.
  useEffect(() => {
    const handle = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash.startsWith("case-study-")) return;
      const idx = studies.findIndex((s) => `case-study-${s.image}` === hash);
      if (idx < 0) return;
      requestAnimationFrame(() => {
        document.getElementById("work-carousel")?.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
        goTo(idx, false);
        lastOpened.current = idx;
        lastTrigger.current = null;
        setOpen(idx);
      });
    };
    handle();
    window.addEventListener("hashchange", handle);
    return () => window.removeEventListener("hashchange", handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goTo, reduce]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: first + 1, ArrowLeft: first - 1, Home: 0, End: maxFirst };
    if (e.key in map) { e.preventDefault(); goTo(Math.max(0, Math.min(maxFirst, map[e.key]))); }
  };

  const ctrl = `${purpleBtn} h-11 w-11`;
  const last = Math.min(total, first + perView);
  const range = last > first + 1 ? `${pad(first + 1)}–${pad(last)}` : pad(first + 1);
  const current = open !== null ? studies[open] : null;

  return (
    <section id="work" className="scroll-mt-28 bg-background pt-4 pb-24 md:pt-6 md:pb-36">
      <div className="mx-auto w-full px-2 md:px-3">
        <div className="mb-4 grid gap-8 border-b border-foreground pb-4 lg:grid-cols-12">
          <h2 className="min-w-0 text-[clamp(2.4rem,9vw,9rem)] font-medium leading-[0.88] tracking-[-0.05em] lg:col-span-8">Our Work. <span className="text-muted-foreground">Clear Communication.</span></h2>
          <div className="flex min-w-0 flex-col justify-end gap-6 lg:col-span-4">
            <p className="text-lg leading-snug">Explore {allStudies.filter((study) => study.brief).length} industry-focused case study briefs, alongside two existing portfolio examples. Briefs describe proposed projects and intended outcomes. Photos are illustrative, not client project footage.</p>
            <a href="#contact" className="inline-flex h-12 items-center justify-between gap-6 self-start bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-[hsl(var(--signal))] hover:text-foreground">
              Discuss a Similar Project <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        <div className="relative">
          {caseStudyServiceLinks.map((service) => (
            <span key={service.href} id={service.href.slice(1)} className="absolute top-0 scroll-mt-[var(--case-study-header-offset,7rem)]" aria-hidden="true" />
          ))}
        </div>
        <div id="work-carousel" className="scroll-mt-[var(--case-study-header-offset,7rem)] bg-[hsl(var(--muted))] px-2 py-3 [&_button]:scroll-mt-28" role="region" aria-roledescription="carousel" aria-label="Case studies"
          onFocusCapture={(event) => {
            // Native focus scrolling can leave controls behind the floating CTA.
            // Do not move a pointer target between pointerdown and click.
            if (event.target instanceof HTMLButtonElement && event.target.matches(":focus-visible")) {
              event.target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
            }
          }}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-foreground/15 pb-2 sm:flex-nowrap sm:gap-3">
            <h3 className="w-full min-w-0 text-base font-medium leading-tight sm:w-auto md:text-xl" data-testid="text-case-study-filter">
              {filterLabel ? `${filterLabel} Case Studies` : "All Case Studies"}
            </h3>
          <div className="ml-auto flex shrink-0 items-center gap-3">
            <p className="font-mono text-sm tabular-nums" aria-live="polite" aria-atomic="true" data-testid="text-case-study-count">
              <span className="text-base font-medium tracking-[-0.03em]">{range}</span>
              <span className="text-muted-foreground"> / {pad(total)}</span>
              <span className="sr-only"> case studies shown</span>
            </p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => goTo(first - 1)} disabled={first <= 0} aria-label="Previous case study" data-testid="button-case-study-prev" className={ctrl}>
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => goTo(first + 1)} disabled={first >= maxFirst} aria-label="Next case study" data-testid="button-case-study-next" className={ctrl}>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
          </div>

          <div
            ref={trackRef}
            tabIndex={0}
            onKeyDown={onKeyDown}
            aria-label="Case study cards. Use arrow keys, Home and End to browse."
            className="no-scrollbar -m-1 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--brand-purple))]"
          >
            {studies.map((study, i) => {
              const off = !visible[i];
              return (
                <article
                  key={study.title}
                  id={`case-study-${study.image}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}: ${study.title}`}
                  aria-hidden={off || undefined}
                  inert={off ? true : undefined}
                  data-testid={`card-case-study-${study.image}`}
                  className="group flex w-full min-w-0 shrink-0 snap-start scroll-mt-32 flex-col overflow-hidden bg-background shadow-[0_1px_2px_hsl(var(--foreground)/0.06),0_8px_24px_-12px_hsl(var(--brand-purple)/0.25)] md:w-[calc((100%-0.75rem)/2)] lg:w-[calc((100%-2.25rem)/4)]"
                >
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`View case study: ${study.title}`}
                    data-testid={`button-case-study-image-${study.image}`}
                    onClick={(event) => { lastOpened.current = i; lastTrigger.current = event.currentTarget; setOpen(i); }}
                    className="relative block aspect-video w-full shrink-0 cursor-pointer overflow-hidden bg-black text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[hsl(var(--signal))]"
                  >
                    <img
                      src={imgSrc(study)}
                      alt={study.imageAlt}
                      width={960}
                      height={720}
                      loading={i < 3 ? "eager" : "lazy"}
                      decoding="async"
                      data-testid={`img-case-study-${study.image}`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </button>
                  <div className="flex flex-1 flex-col p-3">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span data-testid={`badge-case-study-${study.image}`} className="bg-[hsl(var(--signal))] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-foreground">{study.industry}</span>
                      <span aria-hidden="true" className="font-mono text-[10px] tabular-nums text-muted-foreground">{pad(i + 1)}</span>
                    </div>
                    <h3 className="text-base font-medium leading-tight tracking-[-0.02em] text-foreground">{study.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground" data-testid={`text-card-description-${study.image}`}>
                      {study.approach}
                    </p>
                    <p className="mt-3 border-t border-foreground/10 pt-3 text-[13px] leading-relaxed text-muted-foreground" data-testid={`text-card-impact-${study.image}`}>
                      <span className="font-semibold text-foreground">Impact: </span>
                      {study.brief
                        ? caseStudyBenefits[study.image]
                        : study.image === "investing-app"
                          ? `${study.result} Educational storytelling makes the app's value easier to understand, while adaptable ad creatives support a consistent message across the customer journey.`
                          : `${study.result} A central brand film and platform-specific cutdowns connect product discovery with a consistent launch story across social channels.`}
                    </p>
                    <div className="mt-auto pt-3">
                      <button
                        type="button"
                        onClick={(event) => { lastOpened.current = i; lastTrigger.current = event.currentTarget; setOpen(i); }}
                        aria-haspopup="dialog"
                        aria-label={`More about ${study.title}`}
                        data-testid={`button-case-study-more-${study.image}`}
                        className={`${purpleBtn} h-8 px-3 font-mono text-[10px] font-medium uppercase tracking-[0.1em]`}
                      >
                        More <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-2 grid gap-1" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }} role="group" aria-label="Jump to case study">
            {studies.map((s, i) => {
              const inView = i >= first && i < last;
              return (
                <button
                  key={s.image}
                  type="button"
                  onClick={() => goTo(Math.min(i, maxFirst))}
                  aria-label={`Show case study ${i + 1}: ${s.title}`}
                  aria-current={inView ? "true" : undefined}
                  className="group relative h-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--brand-purple))]"
                >
                  <span className={`absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 transition-colors motion-reduce:transition-none ${inView ? "bg-[hsl(var(--brand-purple))]" : "bg-foreground/15 group-hover:bg-foreground/40"}`} />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <DialogPrimitive.Root open={open !== null} onOpenChange={(o) => { if (!o) setOpen(null); }}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-[hsl(var(--brand-purple)/0.55)] backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
          <DialogPrimitive.Content
            data-testid="dialog-case-study"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              const card = trackRef.current?.children[lastOpened.current];
              const button = lastTrigger.current && card?.contains(lastTrigger.current)
                ? lastTrigger.current
                : card?.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]');
              const target = button && !card?.hasAttribute("inert") ? button : trackRef.current;
              target?.focus({ preventScroll: true });
              // Respect the measured contact-banner clearance even when focus
              // returns to a pointer-opened More button near the viewport edge.
              target?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
            }}
            className="fixed inset-x-0 bottom-0 z-[60] max-h-[92dvh] overflow-y-auto overscroll-contain bg-background shadow-2xl focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-4 motion-reduce:animate-none sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-[min(960px,calc(100vw-3rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-h-[88dvh]"
          >
            {current && (
              <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div className="relative aspect-[4/3] bg-foreground md:aspect-auto md:min-h-full">
                  <img src={imgSrc(current)} alt={current.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
                  <span data-testid="badge-case-study-dialog" className="absolute left-3 top-3 bg-[hsl(var(--signal))] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground">{current.industry}</span>
                </div>
                <div className="relative p-6 md:p-8">
                  <DialogPrimitive.Close aria-label="Close case study" className={`${purpleBtn} absolute right-4 top-4 h-10 w-10`}>
                    <X className="h-4 w-4" />
                  </DialogPrimitive.Close>
                  <p className="pr-12 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {current.industry} <span aria-hidden="true">/</span> <span className="text-[hsl(var(--brand-purple))]">{current.service}</span>
                  </p>
                  <DialogPrimitive.Title className="mt-3 pr-12 text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-[1] tracking-[-0.04em]">{current.title}</DialogPrimitive.Title>
                  <DialogPrimitive.Description className="sr-only">
                    {current.brief ? "Case study brief" : "Portfolio example"}: {current.industry}, {current.service}.
                  </DialogPrimitive.Description>
                  <div className="mt-6 grid gap-5 border-t border-foreground pt-5 text-[15px] leading-relaxed">
                    <div>
                      <h4 className="mb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{current.brief ? "The Objective" : "The Challenge"}</h4>
                      <p>{current.challenge}</p>
                    </div>
                    <div>
                      <h4 className="mb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{current.brief ? "Proposed Approach" : "Our Approach"}</h4>
                      <p>{current.approach}</p>
                    </div>
                    <div className="border-l-4 border-[hsl(var(--signal))] bg-[hsl(var(--muted))] p-4">
                      <h4 className="mb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{current.brief ? "The Impact" : "The Result"}</h4>
                      {current.brief && (
                        <p className="font-medium" data-testid="text-impact-benefits">{caseStudyBenefits[current.image]}</p>
                      )}
                      <p className={current.brief ? "mt-3 text-sm" : "font-medium"}>{current.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}
