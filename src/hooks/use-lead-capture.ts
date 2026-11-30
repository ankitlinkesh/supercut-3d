import { useRef, useState } from "react";
import {
  useCreateLead,
  type LeadInput,
  type LeadAttribution,
  type LeadInputSourcePage,
  type LeadReceipt,
} from "@workspace/api-client-react";

export type LeadFields = Omit<LeadInput, "requestId" | "attribution" | "sourcePage" | "consent"> & {
  consent: boolean;
};

function collectAttribution(): LeadAttribution {
  const params = new URLSearchParams(window.location.search);
  const attribution: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid"]) {
    const value = params.get(key);
    if (value) attribution[key] = value.slice(0, key.startsWith("utm_") ? 200 : 512);
  }
  if (document.referrer) {
    try {
      const referrer = new URL(document.referrer);
      attribution.referrer = `${referrer.origin}${referrer.pathname}`.slice(0, 500);
    } catch {
      // An invalid browser referrer is not usable attribution.
    }
  }
  return attribution;
}

export function useLeadCapture(sourcePage: LeadInputSourcePage) {
  const mutation = useCreateLead({ mutation: { retry: false } });
  const [attribution] = useState(collectAttribution);
  const [receipt, setReceipt] = useState<LeadReceipt | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const attempt = useRef<{ fingerprint: string; requestId: string } | null>(null);
  const locked = useRef(false);

  async function submit(fields: LeadFields): Promise<boolean> {
    if (locked.current || receipt) return false;
    if (!fields.consent) {
      setErrorMessage("Please agree to be contacted about your enquiry.");
      return false;
    }

    const payload = { ...fields, consent: true as const, sourcePage, attribution };
    const fingerprint = JSON.stringify(payload);
    if (attempt.current?.fingerprint !== fingerprint) {
      attempt.current = { fingerprint, requestId: crypto.randomUUID() };
    }
    locked.current = true;
    setErrorMessage(null);
    try {
      const saved = await mutation.mutateAsync({
        data: { ...payload, requestId: attempt.current.requestId },
      });
      if (!saved.id || !saved.receivedAt) throw new Error("Missing submission receipt");
      setReceipt(saved);
      // GTM-ready, non-PII event. No Google tag or external tracking is installed here.
      const trackingWindow = window as Window & { dataLayer?: unknown[] };
      if (!trackingWindow.dataLayer) trackingWindow.dataLayer = [];
      if (Array.isArray(trackingWindow.dataLayer)) {
        trackingWindow.dataLayer.push({
          event: "generate_lead",
          event_id: saved.id,
          lead_source: sourcePage,
        });
      }
      return true;
    } catch (error) {
      const status = error && typeof error === "object" && "status" in error ? error.status : null;
      setErrorMessage(status === 429
        ? "Too many enquiries were submitted recently. Please wait before trying again."
        : "We couldn't save your enquiry. Your details are still here—please try again.");
      return false;
    } finally {
      locked.current = false;
    }
  }

  return { submit, isSubmitting: mutation.isPending, errorMessage, receipt };
}
