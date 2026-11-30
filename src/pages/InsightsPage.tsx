import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { homeAnchor } from "@/lib/navigation";
import { articles, getReadingTime } from "@/data/insight-articles";

export function InsightsPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <Navbar showIndustryInHorizontalMenu={false} showOurWorkInHorizontalMenu={false} />
      <main id="main" className="bg-background pt-28 md:pt-32">
        <header className="bg-[hsl(var(--brand-purple))] text-[hsl(var(--primary-foreground))]">
          <div className="mx-auto max-w-[1600px] px-4 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
            <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-80">
              <a href={homeAnchor("#insights")} className="underline-offset-4 hover:underline" data-testid="link-home-insights">Home</a>
              <span aria-hidden="true" className="mx-2">/</span>
              <span aria-current="page">Insights</span>
            </nav>
            <h1 className="mt-8 max-w-5xl text-[clamp(2.8rem,8vw,8rem)] font-medium leading-[0.9] tracking-[-0.05em]">
              Field notes on making hard things <span className="bg-[hsl(var(--signal))] px-2 text-foreground [box-decoration-break:clone]">clear.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg opacity-85">
              Practical advice for teams explaining complex products, processes and change. Written for the people who have to brief, approve and ship the video.
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
          {lead && (
            <Link href={`/insights/${lead.slug}`} data-testid={`card-article-${lead.slug}`}
              className="group grid gap-8 border-y-2 border-foreground py-10 md:grid-cols-[1fr_1.3fr] md:py-14">
              <div className="flex items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="bg-[hsl(var(--cut))] px-2 py-1">{lead.category}</span>
                <span className="text-muted-foreground">{getReadingTime(lead)} min read</span>
              </div>
              <div>
                <h2 className="text-[clamp(2rem,4.4vw,4rem)] font-medium leading-[0.95] tracking-[-0.045em]">
                  <span className="bg-[linear-gradient(hsl(var(--signal)),hsl(var(--signal)))] bg-[length:0%_40%] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_40%] motion-reduce:transition-none [box-decoration-break:clone]">{lead.title}</span>
                </h2>
                <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{lead.desc}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">Read the article <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
              </div>
            </Link>
          )}
          <ol className="grid md:grid-cols-2">
            {rest.map((a, i) => (
              <li key={a.slug} className="border-b border-foreground/20 md:odd:border-r md:odd:pr-10 md:even:pl-10">
                <Link href={`/insights/${a.slug}`} data-testid={`card-article-${a.slug}`} className="group flex h-full flex-col gap-4 py-10 transition-colors hover:bg-muted/60 motion-reduce:transition-none">
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    <span><span className="text-foreground">{String(i + 2).padStart(2, "0")}</span> &nbsp;{a.category}</span>
                    <span>{getReadingTime(a)} min</span>
                  </div>
                  <h2 className="text-[clamp(1.5rem,2.4vw,2.2rem)] font-medium leading-[1.02] tracking-[-0.035em] group-hover:text-[hsl(var(--brand-purple))]">{a.title}</h2>
                  <p className="text-muted-foreground">{a.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium">Read <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 bg-[hsl(var(--cut))] p-8 md:flex-row md:items-center md:p-12">
            <p className="max-w-2xl text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.035em]">Got a process nobody can explain in one breath? Bring it to us.</p>
            <a href={homeAnchor("#contact")} data-testid="link-contact" className="inline-flex h-12 shrink-0 items-center bg-foreground px-8 text-sm font-medium text-background transition-colors hover:bg-[hsl(var(--brand-purple))] motion-reduce:transition-none">Start a conversation</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default InsightsPage;
