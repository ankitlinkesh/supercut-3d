import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-36 bg-background border-t border-foreground">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="mb-12 md:mb-16">
          <h2 className="text-[clamp(2.4rem,5.6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.045em]">Frequently Asked Questions</h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1" className="border-border">
            <AccordionTrigger className="text-left font-bold text-lg hover:text-primary transition-colors">
              How long does a typical production take?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Standard ad campaigns and social content engines typically take 2-3 weeks from concept to delivery. Larger brand films may take 4-6 weeks depending on scale, locations, and talent requirements. Our AI-assisted workflow allows us to deliver cutdowns and variations rapidly once the master edit is locked.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2" className="border-border">
            <AccordionTrigger className="text-left font-bold text-lg hover:text-primary transition-colors">
              Do you handle scriptwriting and concepts?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Yes, absolutely. We are a full-service production house. Our creative strategists work with your team to understand your goals, target audience, and messaging, and then we pitch fully developed concepts and scripts before moving into production.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3" className="border-border">
            <AccordionTrigger className="text-left font-bold text-lg hover:text-primary transition-colors">
              How do you ensure the videos perform well?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              We start with data. We analyze what's working in your industry and on specific platforms. We build in clear hooks within the first 3 seconds, structure the narrative to maintain retention, and deliver multiple A/B test variations (different hooks, CTAs, pacing) so you can find the winning formula.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="border-border">
            <AccordionTrigger className="text-left font-bold text-lg hover:text-primary transition-colors">
              What does pricing look like?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Every project is custom, but our engagements typically start at $5,000 for standard performance ad packages and scale up for comprehensive brand films or monthly social content retainer engines. We provide transparent line-item estimates after the initial discovery call.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="border-border">
            <AccordionTrigger className="text-left font-bold text-lg hover:text-primary transition-colors">
              Can we use the raw footage?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Yes. While we pride ourselves on our post-production, we understand you might want raw assets for internal use. Raw footage handoffs can be included as an add-on to any production package.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
