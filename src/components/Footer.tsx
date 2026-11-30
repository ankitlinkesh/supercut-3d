import { landingPages } from "@/data/landing-pages";
import { homeAnchor } from "@/lib/navigation";
import logo from "@assets/Supercut_studios_LOGO_1794151736481.avif";

const services = [
  { label: "Corporate Video Production", href: "#corporate-marketing-promotional" },
  { label: "Explainer Videos", href: "#product-service-explainer" },
  { label: "Industrial Videos", href: "#industrial-safety" },
  { label: "Training Videos", href: "#training-learning" },
  { label: "Infographics & Animated Videos", href: "#infographics-animated" },
] as const;

const link = "underline-offset-4 decoration-[1.5px] hover:underline";

export function Footer() {
  return (
    <footer className="bg-[hsl(var(--signal))] text-foreground">
      <div className="mx-auto max-w-[1600px] px-4 pb-8 pt-16 md:px-8 md:pt-24">
        <a href={homeAnchor("#contact")} className="group block border-b border-foreground pb-10">
          <span className="block font-mono text-[12px] uppercase tracking-[0.18em]">Have a hard message to explain?</span>
          <span className="mt-4 block text-[clamp(2.6rem,9vw,9rem)] font-medium leading-[0.9] tracking-[-0.05em] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-8">
            Let's make it clear.
          </span>
        </a>

        <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <a href={import.meta.env.BASE_URL} aria-label="Supercut Studios home" className="inline-block">
              <img src={logo} alt="Supercut Studios" className="w-56 max-w-full h-auto invert mix-blend-multiply" />
            </a>
            <p className="mt-3 max-w-xs text-sm">Corporate films, explainers, industrial and training video, and animation for enterprises.</p>
          </div>
          <div>
            <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em]">Video Solutions</h4>
            <ul className="space-y-2 text-sm">
              {landingPages.map((page) => (
                <li key={page.slug}>
                  <a href={`${import.meta.env.BASE_URL}${page.slug}`} target="_blank" rel="noopener noreferrer" className={link}>
                    {page.footerLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em]">Services</h4>
            <ul className="space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.href}><a href={homeAnchor(s.href)} className={link}>{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em]">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href={homeAnchor("#about")} className={link}>About Us</a></li>
              <li><a href={homeAnchor("#work")} className={link}>Our Work</a></li>
              <li><a href={homeAnchor("#process")} className={link}>Process</a></li>
              <li><a href={homeAnchor("#faq")} className={link}>FAQ</a></li>
              <li className="pt-3 [overflow-wrap:anywhere]">hello@supercutstudios.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Los Angeles, CA</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-foreground/30 pt-6 text-xs md:flex-row">
          <div>© {new Date().getFullYear()} Supercut Studios LLP. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className={link}>Privacy Policy</a>
            <a href="#" className={link}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
