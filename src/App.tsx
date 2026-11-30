import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import { IndustryLandingPage } from "@/pages/IndustryLandingPage";
import { landingPages } from "@/data/landing-pages";
import { PageMeta } from "@/components/PageMeta";
import { RouteEffects } from "@/components/RouteEffects";
import { FloatingContact } from "@/components/FloatingContact";
import { articles } from "@/data/insight-articles";
import { InsightArticlePage } from "@/pages/InsightArticlePage";
import { InsightsPage } from "@/pages/InsightsPage";

const queryClient = new QueryClient();

function Router() {
  const [location] = useLocation();
  const page = landingPages.find((entry) => `/${entry.slug}` === location);
  const article = articles.find((entry) => `/insights/${entry.slug}` === location);
  const isInsights = location === "/insights";

  return (
    <>
      <RouteEffects />
      <PageMeta
        title={article?.title ?? page?.title ?? (isInsights ? "Insights & Creative Thinking" : location === "/" ? "Corporate Video & Visual Communication" : "Page Not Found")}
        description={article?.desc ?? page?.description ?? (isInsights ? "Practical guides to video strategy, creative production and performance testing for enterprise marketing and communication teams." : "Corporate films, explainer videos, industrial videos, training content and animation for enterprises. Clear visual stories for complex business messages.")}
        path={location}
        type={article ? "article" : "website"}
      />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/insights" component={InsightsPage} />
        <Route path="/insights/:slug">
          {(params) => {
            const selected = articles.find(entry => entry.slug === params.slug);
            return selected ? <InsightArticlePage key={selected.slug} article={selected} /> : <NotFound />;
          }}
        </Route>
        {landingPages.map((entry) => (
          <Route key={entry.slug} path={`/${entry.slug}`}>
            <IndustryLandingPage key={entry.slug} page={entry} />
          </Route>
        ))}
        <Route component={NotFound} />
      </Switch>
      {(location === "/" || page) && (
        <>
          <div aria-hidden="true" className="h-24" />
          <FloatingContact key={location} formId={page ? "lead-form" : "contact"} />
        </>
      )}
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
