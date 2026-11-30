import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, Check, Loader2, Lock } from "lucide-react";
import type { LeadInputSourcePage } from "@workspace/api-client-react";
import { useLeadCapture } from "@/hooks/use-lead-capture";
import { z } from "zod";

type Values = {
  name: string;
  company: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  consent: boolean;
  website: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const emailSchema = z.string().email().max(254);

function validate(v: Values): Errors {
  const e: Errors = {};
  const name = v.name.trim();
  if (name.length < 2) e.name = "Please enter your name (at least 2 characters).";
  else if (name.length > 120) e.name = "Name must be 120 characters or fewer.";
  const company = v.company.trim();
  if (company.length < 2) e.company = "Please enter your company or organisation.";
  else if (company.length > 160) e.company = "Company must be 160 characters or fewer.";
  const email = v.email.trim();
  if (!email) e.email = "Please enter your work email.";
  else if (!emailSchema.safeParse(email).success) e.email = "Please enter a valid email address, like name@company.com.";
  if (v.phone.trim().length > 40) e.phone = "Phone must be 40 characters or fewer.";
  else if (v.phone.trim() && (
    !/^\+?[\d\s().-]+$/.test(v.phone.trim()) ||
    v.phone.replace(/\D/g, "").length < 7 ||
    v.phone.replace(/\D/g, "").length > 20
  )) e.phone = "Please enter 7–20 digits, with an optional +, spaces, brackets or dashes.";
  if (v.projectType.trim().length < 2) e.projectType = "Please choose what you need.";
  if (v.message.length > 2000) e.message = "Brief must be 2000 characters or fewer.";
  if (!v.consent) e.consent = "Please agree to be contacted about this enquiry.";
  return e;
}

const fieldBase =
  "peer block w-full rounded-sm border bg-background px-4 text-[15px] text-foreground placeholder:text-muted-foreground/60 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none";

function FieldError({ name, message }: { name: keyof Values; message?: string }) {
  return (
    <p id={`${name}-error`} hidden={!message} className={`mt-1.5 items-start gap-1.5 text-xs text-destructive ${message ? "flex" : "hidden"}`} data-testid={`error-${name}`}>
      <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{message ?? ""}</span>
    </p>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-xs font-semibold uppercase tracking-[0.14em] text-foreground/80">
      <span>{children}{!optional && <span className="text-primary" aria-hidden="true"> *</span>}</span>
      {optional && <span className="font-normal normal-case tracking-normal text-muted-foreground">Optional</span>}
    </label>
  );
}

export function LeadCaptureForm({
  sourcePage,
  defaultProjectType,
  projectOptions,
  briefPlaceholder,
  submitLabel,
}: {
  sourcePage: LeadInputSourcePage;
  defaultProjectType: string;
  projectOptions: string[];
  briefPlaceholder: string;
  submitLabel: string;
}) {
  const { submit, isSubmitting, errorMessage, receipt } = useLeadCapture(sourcePage);
  const [values, setValues] = useState<Values>({
    name: "", company: "", email: "", phone: "", projectType: defaultProjectType, message: "", consent: false, website: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [showSummary, setShowSummary] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const busy = useRef(false);

  const set = <K extends keyof Values>(key: K, val: Values[K]) => {
    setValues((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  };

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (busy.current || isSubmitting || receipt) return;
    const found = validate(values);
    setErrors(found);
    const keys = Object.keys(found).filter((k) => found[k as keyof Values]) as (keyof Values)[];
    if (keys.length) {
      setShowSummary(true);
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>(`[name="${keys[0]}"]`);
        first?.focus();
      });
      return;
    }
    setShowSummary(false);
    busy.current = true;
    try {
      const ok = await submit({
        name: values.name.trim(),
        company: values.company.trim(),
        email: values.email.trim(),
        phone: values.phone.trim() || undefined,
        projectType: values.projectType.trim().slice(0, 160),
        message: values.message.trim() || undefined,
        consent: values.consent,
        website: values.website,
      });
      if (ok) requestAnimationFrame(() => successRef.current?.focus());
      else requestAnimationFrame(() => summaryRef.current?.focus());
    } finally {
      busy.current = false;
    }
  }

  if (receipt) {
    const when = new Date(receipt.receivedAt);
    return (
      <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" data-testid="status-lead-success" className="p-7 focus:outline-none md:p-9">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-primary bg-primary/15">
          <Check className="h-6 w-6 text-primary" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-3xl leading-tight md:text-4xl">Your enquiry has been saved.</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          We have stored your brief securely. No confirmation email is sent from this form, so keep the reference below if you need to follow up.
        </p>
        <dl className="mt-6 grid gap-px overflow-hidden rounded-sm border border-border bg-border text-sm">
          <div className="bg-background px-4 py-3">
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Reference</dt>
            <dd data-testid="text-lead-reference" className="mt-1 break-all font-mono text-primary">{receipt.id}</dd>
          </div>
          {!Number.isNaN(when.getTime()) && (
            <div className="bg-background px-4 py-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Saved at</dt>
              <dd className="mt-1">{when.toLocaleString()}</dd>
            </div>
          )}
        </dl>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-primary">What happens next</p>
        <ol className="mt-3 space-y-2 text-sm text-foreground/85">
          <li>1. The team reviews your brief and project type.</li>
          <li>2. We contact you at the email or phone you provided to discuss it.</li>
          <li>3. If it is a fit, we follow up with a concept direction to react to.</li>
        </ol>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;
  const describe = (k: keyof Values, hint?: string) =>
    [hint, errors[k] ? `${k}-error` : undefined].filter(Boolean).join(" ") || undefined;
  const ring = (k: keyof Values) => (errors[k] ? "border-destructive" : "border-border");
  const options = Array.from(new Set([defaultProjectType, ...projectOptions, "Not sure yet"]));

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-busy={isSubmitting} aria-describedby="lead-required-note" className="p-6 md:p-8" data-testid="form-lead">
      <p id="lead-required-note" className="mb-5 text-xs text-muted-foreground">Fields marked <span className="text-primary">*</span> are required.</p>

      <div ref={summaryRef} tabIndex={-1} aria-live="assertive" className="focus:outline-none">
          <div role="alert" hidden={!errorMessage} data-testid="status-lead-error" className={`mb-5 gap-3 rounded-sm border border-destructive/50 bg-destructive/10 p-4 text-sm ${errorMessage ? "flex" : "hidden"}`}>
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
            <span>{errorMessage ?? ""}</span>
          </div>
          <p role="alert" hidden={!showSummary || errorCount === 0} className="mb-5 rounded-sm border border-destructive/50 bg-destructive/10 p-3 text-sm">
            {errorCount > 0 ? `Please fix ${errorCount} ${errorCount === 1 ? "field" : "fields"} below before sending.` : ""}
          </p>
      </div>

      <fieldset disabled={isSubmitting} className="grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">Your enquiry</legend>
        <div>
          <Label htmlFor="lead-name">Name</Label>
          <input id="lead-name" name="name" data-testid="input-name" autoComplete="name" maxLength={120} required aria-required="true" aria-invalid={!!errors.name} aria-describedby={describe("name")} value={values.name} onChange={(e) => set("name", e.target.value)} className={`${fieldBase} h-12 ${ring("name")}`} />
          <FieldError name="name" message={errors.name} />
        </div>
        <div>
          <Label htmlFor="lead-company">Company</Label>
          <input id="lead-company" name="company" data-testid="input-company" autoComplete="organization" maxLength={160} required aria-required="true" aria-invalid={!!errors.company} aria-describedby={describe("company")} value={values.company} onChange={(e) => set("company", e.target.value)} className={`${fieldBase} h-12 ${ring("company")}`} />
          <FieldError name="company" message={errors.company} />
        </div>
        <div>
          <Label htmlFor="lead-email">Work email</Label>
          <input id="lead-email" name="email" type="email" inputMode="email" data-testid="input-email" autoComplete="email" maxLength={254} required aria-required="true" aria-invalid={!!errors.email} aria-describedby={describe("email")} value={values.email} onChange={(e) => set("email", e.target.value)} className={`${fieldBase} h-12 ${ring("email")}`} />
          <FieldError name="email" message={errors.email} />
        </div>
        <div>
          <Label htmlFor="lead-phone" optional>Phone</Label>
          <input id="lead-phone" name="phone" type="tel" inputMode="tel" data-testid="input-phone" autoComplete="tel" maxLength={40} aria-invalid={!!errors.phone} aria-describedby={describe("phone")} value={values.phone} onChange={(e) => set("phone", e.target.value)} className={`${fieldBase} h-12 ${ring("phone")}`} />
          <FieldError name="phone" message={errors.phone} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="lead-project">What do you need?</Label>
          <select id="lead-project" name="projectType" data-testid="select-project-type" required aria-required="true" aria-invalid={!!errors.projectType} aria-describedby={describe("projectType")} value={values.projectType} onChange={(e) => set("projectType", e.target.value)} className={`${fieldBase} h-12 appearance-none bg-[linear-gradient(45deg,transparent_50%,hsl(var(--primary))_50%),linear-gradient(135deg,hsl(var(--primary))_50%,transparent_50%)] bg-[length:5px_5px,5px_5px] bg-[position:calc(100%-20px)_50%,calc(100%-15px)_50%] bg-no-repeat pr-10 ${ring("projectType")}`}>
            {options.map((o) => <option key={o} value={o} className="bg-card">{o}</option>)}
          </select>
          <FieldError name="projectType" message={errors.projectType} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="lead-message" optional>Brief</Label>
          <textarea id="lead-message" name="message" data-testid="input-message" rows={4} maxLength={2000} placeholder={briefPlaceholder} aria-invalid={!!errors.message} aria-describedby={describe("message", "lead-message-hint")} value={values.message} onChange={(e) => set("message", e.target.value)} className={`${fieldBase} min-h-[112px] resize-y py-3 ${ring("message")}`} />
          <p id="lead-message-hint" className="mt-1.5 flex justify-between gap-3 text-xs text-muted-foreground">
            <span>Audience, channels and timing help. Please don't include passwords, financial account, health or other sensitive personal data.</span>
            <span className="shrink-0 font-mono" aria-hidden="true">{values.message.length}/2000</span>
          </p>
          <FieldError name="message" message={errors.message} />
        </div>

        {/* Honeypot: hidden from people and assistive tech */}
        <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="lead-website">Leave this field empty</label>
          <input id="lead-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="lead-consent" className={`flex cursor-pointer gap-3 rounded-sm border p-4 transition-colors ${errors.consent ? "border-destructive bg-destructive/5" : "border-border hover:border-primary/50"}`}>
            <input id="lead-consent" name="consent" type="checkbox" data-testid="checkbox-consent" required aria-required="true" aria-invalid={!!errors.consent} aria-describedby={describe("consent", "lead-privacy")} checked={values.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[hsl(60_4%_8%)]" />
            <span className="text-sm leading-relaxed text-foreground/90">
              I agree to Supercut Studios contacting me about this enquiry.<span className="text-primary" aria-hidden="true"> *</span>
              <span className="block text-xs text-muted-foreground">This does not subscribe you to marketing emails.</span>
            </span>
          </label>
          <FieldError name="consent" message={errors.consent} />
        </div>
      </fieldset>

      <button type="submit" disabled={isSubmitting} data-testid="button-submit-lead" className="group mt-6 inline-flex h-14 w-full items-center justify-center gap-3 rounded-sm bg-foreground px-7 text-base font-medium text-background hover:bg-[hsl(var(--signal))] hover:text-foreground transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-wait disabled:opacity-80 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            Saving your enquiry...
          </>
        ) : (
          <>
            {submitLabel}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
          </>
        )}
      </button>

      <p id="lead-privacy" className="mt-5 flex gap-2.5 text-xs leading-relaxed text-muted-foreground">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/80" aria-hidden="true" />
        <span>
          We store your contact details, project brief and the campaign identifiers in this page's link (such as ad click and UTM tags) to respond to your enquiry and understand which campaign brought you here.
        </span>
      </p>
    </form>
  );
}
