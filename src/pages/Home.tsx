import { Component, lazy, Suspense, useState, type ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Stats } from "@/components/Stats";
import { VideoCreation } from "@/components/VideoCreation";
import { Process } from "@/components/Process";
import { UseCases } from "@/components/UseCases";
import { CaseStudies } from "@/components/CaseStudies";
import { FreeOffer } from "@/components/FreeOffer";
import { Testimonials } from "@/components/Testimonials";
import { Insights } from "@/components/Insights";
import { AboutUs } from "@/components/AboutUs";
import { FAQ } from "@/components/FAQ";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { HeroStory } from "@/experience/sections/HeroStory";
import { useScrollStory, prefersStatic } from "@/experience/useScrollStory";
import { useTilt } from "@/experience/useTilt";
import "@/experience/experience.css";

const Stage = lazy(() => import("@/experience/Stage"));

/** If WebGL or an asset fails, fall back to the still-image layout instead of a blank page. */
class StageBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Home() {
  const [isStatic, setStatic] = useState(prefersStatic);
  useScrollStory(!isStatic);
  useTilt(!isStatic);

  return (
    <div key={isStatic ? "static" : "live"} className={`sc-home ${isStatic ? "fx-static" : "fx-live"} min-h-screen text-foreground font-sans`}>
      {!isStatic && (
        <StageBoundary onFail={() => setStatic(true)}>
          <Suspense fallback={null}><Stage /></Suspense>
        </StageBoundary>
      )}
      <Navbar showIndustryInHorizontalMenu={false} showOurWorkInHorizontalMenu={false} />
      <main className="relative z-10">
        <HeroStory isStatic={isStatic} />
        <VideoCreation />
        <Stats />
        <Process />
        <UseCases />
        <CaseStudies />
        <Testimonials />
        <Insights />
        <FreeOffer />
        <AboutUs />
        <FAQ />
        <ContactForm />
      </main>
      <div className="relative z-10"><Footer /></div>
    </div>
  );
}
