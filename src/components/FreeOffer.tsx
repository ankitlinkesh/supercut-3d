import { ArrowRight } from "lucide-react";

export function FreeOffer() {
  return (
    <section id="free-offer" className="fx-clear fx-offer">
      <div className="fx-wrap">
        <div className="max-w-3xl">
          <h2 className="fx-display">Ready to scale your <em>content engine?</em></h2>
          <p className="mt-8 max-w-xl text-xl text-muted-foreground md:text-2xl">
            Get a free, custom video concept for your brand in 24 hours. No commitment. Just high-quality creative.
          </p>
          <a href="#contact" className="fx-btn fx-btn--solid mt-10"><span>Get Free Concept</span> <ArrowRight className="h-5 w-5" /></a>
        </div>
      </div>
    </section>
  );
}
