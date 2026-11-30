import { useState, useEffect, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "wouter";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "@assets/Supercut_studios_LOGO_vermilion.png";
import { homeAnchor } from "@/lib/navigation";
import { caseStudyServiceLinks as serviceLinks } from "@/lib/case-study-navigation";
import "@/components/navbar.css";

const linkCls =
  "nav-label shrink-0 whitespace-nowrap text-[15px] text-foreground transition-colors";

export function Navbar({
  contactHref = homeAnchor("#contact"),
  showIndustryInHorizontalMenu = true,
  showOurWorkInHorizontalMenu = true,
}: {
  contactHref?: string;
  showIndustryInHorizontalMenu?: boolean;
  showOurWorkInHorizontalMenu?: boolean;
} = {}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileNavigationRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const industries = [
    "Healthcare", "Finance", "Real Estate", "FMCG",
    "Education", "Technology", "Retail", "Manufacturing",
    "Hospitality", "Automotive"
  ];

  return (
    <Dialog.Root open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <header
        className={`navbar studio-header fixed top-0 left-0 right-0 z-50 transition-[border-color] duration-300 border-b ${
          isScrolled || mobileMenuOpen ? "border-foreground/15" : "border-transparent"
        }`}
      >
        <div className="flex h-6 items-center justify-center bg-[#BED817] px-3 text-center text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#352354] md:h-7 md:text-[10px] md:tracking-[0.16em]">
          Corporate Videos · Communicate. Engage. Influence.
        </div>
        <div className="mx-auto max-w-[1600px] px-4 md:px-8">
          <div className="relative flex h-10 items-center justify-center md:h-11">
            <Link href="/" className="brand-mark min-w-0 px-5">
              <div className="relative z-50 flex cursor-pointer items-center gap-3">
                <span aria-hidden="true" className="absolute inset-0 bg-[#BED817]" style={{ maskImage: `url("${logo}")`, WebkitMaskImage: `url("${logo}")`, maskSize: "contain", WebkitMaskSize: "contain", maskPosition: "center", WebkitMaskPosition: "center", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat" }} />
                <img src={logo} alt="Supercut Studios" className="h-10 w-auto max-w-full object-contain opacity-0 md:h-11" />
              </div>
            </Link>

            <div className="absolute right-0 z-50 flex shrink-0 items-center gap-2">
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  className="p-2 text-foreground xl:hidden"
                  aria-label="Open navigation"
                  data-testid="button-open-navigation"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </Dialog.Trigger>
            </div>
          </div>

          <nav
            aria-label="Main navigation"
            onFocus={(event) => event.target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" })}
            className="no-scrollbar -mx-1 flex h-10 w-auto items-center gap-5 overflow-x-auto px-1 xl:justify-center"
          >
            {serviceLinks.map((service) => (
              <a key={service.href} href={homeAnchor(service.href)} className={linkCls}>
                {service.label}
              </a>
            ))}
            <span aria-hidden="true" className="h-4 w-px shrink-0 bg-foreground/20" />
            {showIndustryInHorizontalMenu && (
            <DropdownMenu>
              <DropdownMenuTrigger className={`${linkCls} flex items-center gap-1 text-muted-foreground hover:text-foreground`}>
                Industry <ChevronDown className="h-4 w-4 shrink-0" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="z-50 min-w-[220px] rounded-none border-foreground/15 bg-background p-1 shadow-none">
                {industries.map((ind, i) => (
                  <DropdownMenuItem key={i} className="cursor-pointer rounded-none py-2 text-[15px] focus:bg-[hsl(var(--signal))] focus:text-foreground" asChild>
                    <a href={homeAnchor("#free-offer")}>{ind}</a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            )}

            {showOurWorkInHorizontalMenu && (
              <a href={homeAnchor("#work")} className={`${linkCls} text-muted-foreground hover:text-foreground`}>Our Work</a>
            )}
            <a href={homeAnchor("#about")} className={`${linkCls} text-muted-foreground hover:text-foreground`}>Why Us</a>
            <a href={contactHref} className={`${linkCls} text-muted-foreground hover:text-foreground`}>Get In Touch</a>
          </nav>
        </div>
      </header>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-background" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            // Dialog's default autofocus skips links; start with the first service.
            event.preventDefault();
            mobileNavigationRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
          }}
          onCloseAutoFocus={(event) => {
            // The trigger disappears when crossing the desktop breakpoint.
            if (window.matchMedia("(min-width: 1280px)").matches) {
              event.preventDefault();
              document.querySelector<HTMLAnchorElement>('nav[aria-label="Main navigation"] a')?.focus();
            }
          }}
          className="navbar studio-navigation-dialog fixed inset-0 z-[60] flex flex-col overflow-y-auto px-5 pb-8 pt-20"
        >
          <Dialog.Title className="sr-only">Site navigation</Dialog.Title>
          <nav ref={mobileNavigationRef} aria-label="Mobile navigation" className="flex flex-col">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Services</p>
            {serviceLinks.map((service) => (
              <a
                key={service.href}
                href={homeAnchor(service.href)}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-foreground/10 py-3 text-[clamp(1.6rem,6vw,2.4rem)] font-medium leading-tight tracking-[-0.03em] text-foreground hover:bg-[hsl(var(--signal))]"
              >
                {service.label}
              </a>
            ))}
            <details className="border-b border-foreground/10 py-4">
              <summary className="cursor-pointer text-xl text-foreground">Industry</summary>
              <div className="mt-4 grid grid-cols-2 gap-3 text-base text-muted-foreground">
                {industries.map((industry) => (
                  <a key={industry} href={homeAnchor("#free-offer")} onClick={() => setMobileMenuOpen(false)} className="hover:text-foreground hover:underline">
                    {industry}
                  </a>
                ))}
              </div>
            </details>
            <a href={homeAnchor("#work")} onClick={() => setMobileMenuOpen(false)} className="border-b border-foreground/10 py-4 text-xl text-foreground">Our Work</a>
            <a href={homeAnchor("#about")} onClick={() => setMobileMenuOpen(false)} className="border-b border-foreground/10 py-4 text-xl text-foreground">Why Us</a>

            <a
              href={contactHref}
              onClick={() => setMobileMenuOpen(false)}
              className="studio-navigation-contact mt-8 inline-flex h-14 w-full items-center justify-center bg-[hsl(var(--signal))] px-6 text-base font-medium text-foreground"
            >
              Get Free Concept
            </a>
          </nav>
          <Dialog.Close
            className="absolute right-4 top-3 p-2 text-foreground"
            aria-label="Close navigation"
            data-testid="button-close-navigation"
          >
            <X className="h-6 w-6" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
