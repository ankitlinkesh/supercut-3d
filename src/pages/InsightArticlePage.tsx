import { Link } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { homeAnchor } from "@/lib/navigation";
import { articles, getReadingTime, type InsightArticle } from "@/data/insight-articles";

export function InsightArticlePage({ article }: { article: InsightArticle }) {
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const minutes = getReadingTime(article);

  return (
    <>
      <Navbar showIndustryInHorizontalMenu={false} showOurWorkInHorizontalMenu={false} />
      <main id="main" className="bg-background pt-28 md:pt-32">
        <article aria-labelledby="article-title">
          <header className="bg-[hsl(var(--brand-purple))] text-[hsl(var(--primary-foreground))]">
            <div className="mx-auto max-w-[1600px] px-4 pb-14 pt-12 md:px-8 md:pb-20 md:pt-16">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] opacity-85">
                <a href={homeAnchor("#insights")} className="underline-offset-4 hover:underline" data-testid="link-home-insights">Home</a>
                <span aria-hidden="true">/</span>
                <Link href="/insights" className="underline-offset-4 hover:underline" data-testid="link-insights">Insights</Link>
                <span aria-hidden="true">/</span>
                <span>{article.category}</span>
              </nav>
              <h1 id="article-title" data-testid="text-article-title" className="mt-8 max-w-6xl text-[clamp(2.4rem,6.6vw,6.6rem)] font-medium leading-[0.92] tracking-[-0.05em]">
                {article.title}
              </h1>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/25 pt-6 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="bg-[hsl(var(--signal))] px-2 py-1 text-foreground">{article.category}</span>
                <span>{minutes} min read</span>
                <span>Supercut Studios</span>
              </div>
            </div>
          </header>

          <div className="mx-auto grid max-w-[1600px] gap-12 px-4 py-14 md:px-8 md:py-20 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
            <aside className="lg:sticky lg:top-36 lg:self-start">
              <nav aria-label="In this article" className="border-t-2 border-foreground pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">In this article</p>
                <ol className="mt-4 space-y-3 text-[15px]">
                  {article.sections.map((s, i) => (
                    <li key={s.id} className="flex gap-3">
                      <span className="font-mono text-xs text-muted-foreground pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                      <a href={`#${s.id}`} className="leading-snug underline-offset-4 decoration-[hsl(var(--cut))] decoration-2 hover:underline">{s.title}</a>
                    </li>
                  ))}
                </ol>
                <Link href="/insights" className="mt-8 inline-flex items-center gap-2 text-sm font-medium hover:text-[hsl(var(--brand-purple))]">
                  <ArrowLeft className="h-4 w-4" /> All insights
                </Link>
              </nav>
            </aside>

            <div className="max-w-[44rem] text-[1.125rem] leading-[1.75] text-foreground/90">
              <div className="space-y-6">
                {article.introduction.map((p, i) => (
                  <p key={i} className={i === 0 ? "text-[clamp(1.3rem,2vw,1.6rem)] leading-[1.45] tracking-[-0.015em] text-foreground" : ""}>{p}</p>
                ))}
              </div>

              {article.sections.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mt-16 scroll-mt-36">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[hsl(var(--brand-purple))]">Part {String(i + 1).padStart(2, "0")}</p>
                  <h2 id={`${s.id}-h`} className="mt-3 text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.04em] text-foreground">{s.title}</h2>
                  <div className="mt-6 space-y-5">
                    {s.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
                  </div>
                  {s.bullets && s.bullets.length > 0 && (
                    <ul className="mt-6 space-y-3 border-l-2 border-[hsl(var(--signal))] pl-6">
                      {s.bullets.map((b, j) => (
                        <li key={j} className="relative before:absolute before:-left-[1.95rem] before:top-[0.7em] before:h-2 before:w-2 before:bg-foreground">{b}</li>
                      ))}
                    </ul>
                  )}
                  {s.example && (
                    <figure className="mt-8 bg-muted p-6 md:p-8">
                      <figcaption className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Worked example</figcaption>
                      <p className="mt-3 text-lg font-medium tracking-[-0.02em] text-foreground">{s.example.title}</p>
                      <p className="mt-3 text-base leading-relaxed">{s.example.text}</p>
                    </figure>
                  )}
                </section>
              ))}

              <aside aria-label="Key takeaway" className="mt-20 bg-[hsl(var(--signal))] p-8 text-foreground md:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em]">The takeaway</p>
                <p className="mt-4 text-[clamp(1.4rem,2.4vw,2rem)] font-medium leading-[1.2] tracking-[-0.03em]">{article.takeaway}</p>
                <a href={homeAnchor("#contact")} data-testid="link-article-contact" className="mt-8 inline-flex h-12 items-center bg-foreground px-7 text-sm font-medium text-background transition-colors hover:bg-[hsl(var(--brand-purple))] motion-reduce:transition-none">
                  Talk through your story with us
                </a>
              </aside>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section aria-labelledby="related-h" className="border-t-2 border-foreground">
            <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 id="related-h" className="text-[clamp(2rem,4vw,3.5rem)] leading-[0.95]">Keep reading</h2>
                <Link href="/insights" className="text-sm font-medium underline underline-offset-4 decoration-[hsl(var(--cut))] decoration-2">All insights</Link>
              </div>
              <ul className="mt-10 grid gap-px bg-foreground/15 md:grid-cols-3">
                {related.map((a) => (
                  <li key={a.slug} className="bg-background">
                    <Link href={`/insights/${a.slug}`} data-testid={`link-related-${a.slug}`} className="group flex h-full flex-col gap-4 p-6 transition-colors hover:bg-[hsl(var(--brand-purple))] hover:text-[hsl(var(--primary-foreground))] motion-reduce:transition-none md:p-8">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">{a.category} · {getReadingTime(a)} min</span>
                      <span className="text-xl font-medium leading-tight tracking-[-0.03em]">{a.title}</span>
                      <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm">Read <ArrowUpRight className="h-4 w-4" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

export default InsightArticlePage;
