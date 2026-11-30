import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { articles, getReadingTime } from "@/data/insight-articles";

export function Insights({ hideExplore = false }: { hideExplore?: boolean } = {}) {
  return (
    <section id="insights" className="scroll-mt-28 py-24 md:py-36 bg-background border-t border-foreground">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-[clamp(2.4rem,5.6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">Insights & Creative Thinking</h2>
            <p className="text-lg text-muted-foreground">Our thoughts on video marketing, performance creative, and the future of production.</p>
          </div>
          {!hideExplore && <Link href="/insights" className="h-12 inline-flex items-center justify-center rounded-sm border border-border bg-muted/60 px-8 text-sm font-medium text-foreground hover:bg-muted transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            Explore Insights
          </Link>}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <Link href={`/insights/${post.slug}`} className="block space-y-4 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary" data-testid={`link-insight-${post.slug}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">{post.category}</span>
                  <span className="text-xs text-muted-foreground">{getReadingTime(post)} min read</span>
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {post.desc}
                </p>
                <div className="pt-2 flex items-center text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  Read article <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
