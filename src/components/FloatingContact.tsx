import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

export function FloatingContact({ formId }: { formId: string }) {
  const contactRef = useRef<HTMLElement>(null);
  const [formVisible, setFormVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const form = document.getElementById(formId);
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting));
    if (form) observer.observe(form);
    const onFocus = () => {
      const element = document.activeElement;
      setEditing(element instanceof HTMLElement && element.matches("input, textarea, select, [contenteditable=true]"));
    };
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onFocus);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onFocus);
    };
  }, [formId]);

  useEffect(() => {
    const contact = contactRef.current;
    if (!contact) return;
    const root = document.documentElement;
    const previousPadding = root.style.scrollPaddingBottom;
    // Reserve the actual floating controls, including the safe-area offset.
    // WhatsApp remains absolutely positioned when the concept banner is hidden.
    const controls = Array.from(contact.children);
    const updateClearance = () => {
      const top = Math.min(...controls.map((control) => control.getBoundingClientRect().top));
      root.style.scrollPaddingBottom = `${Math.max(0, window.innerHeight - top) + 16}px`;
    };
    const observer = new ResizeObserver(updateClearance);
    observer.observe(contact);
    controls.forEach((control) => observer.observe(control));
    window.addEventListener("resize", updateClearance);
    updateClearance();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateClearance);
      root.style.scrollPaddingBottom = previousPadding;
    };
  }, [editing, formVisible, dismissed]);

  if (editing) return null;

  return (
    <aside ref={contactRef} aria-label="Quick contact" className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 px-3 md:px-6">
      {!formVisible && !dismissed && (
        <div className="pointer-events-auto relative mr-[68px] flex min-h-16 max-w-[640px] items-center justify-between gap-3 rounded-[2rem] border border-white/15 bg-primary py-3 pl-5 pr-10 text-primary-foreground shadow-[0_8px_35px_#0003] md:mx-auto md:gap-6 md:pl-7">
          <div className="hidden min-w-0 min-[360px]:block">
            <p className="text-xs font-semibold leading-snug sm:text-sm">Bring your story to life.</p>
            <p className="mt-1 hidden text-xs text-primary-foreground/75 sm:block">Share your brief. Let’s create something compelling.</p>
          </div>
          <a href={`#${formId}`} className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full bg-[hsl(var(--signal))] px-3 text-xs font-semibold text-foreground transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:gap-3 sm:px-5 sm:text-sm">
            Get Free Concept <ArrowUpRight aria-hidden="true" className="hidden h-4 w-4 sm:block" />
          </a>
          <button type="button" aria-label="Dismiss concept banner" onClick={() => setDismissed(true)} className="absolute right-0 top-1/2 flex h-10 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white/70 hover:text-white focus-visible:outline-2 focus-visible:outline-white">
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      )}
      <a
        href="https://wa.me/919987442535?text=Hi%20Supercut%20Studios%2C%20I%27d%20like%20to%20discuss%20a%20video%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Supercut Studios on WhatsApp (opens in a new tab)"
        title="Chat on WhatsApp"
        className="pointer-events-auto absolute bottom-1 right-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#062e16] shadow-[0_6px_24px_#0003] transition-colors hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground md:right-6"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8 fill-current">
          <path d="M20.5 3.5A11.9 11.9 0 0 0 1.8 17.8L.1 24l6.4-1.7A12 12 0 0 0 24 11.9c0-3.2-1.2-6.2-3.5-8.4ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.3-.4A9.9 9.9 0 1 1 12 21.8Zm5.4-7.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2.1-.4 0-.6L8.8 6.9c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.1.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.8.6.8.3 1.5.2 2 .1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z" />
        </svg>
      </a>
    </aside>
  );
}
