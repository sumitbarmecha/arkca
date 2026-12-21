"use client";

import { useState, type FormEvent } from "react";
import Script from "next/script";
import { track } from "@/lib/analytics";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { contactDetails } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/** Services offered in the enquiry form on the live site, grouped for readability. */
export const enquiryServices: { group: string; options: string[] }[] = [
  {
    group: "EPR",
    options: [
      "EPR for Plastic Waste",
      "EPR for Used Oil",
      "EPR for E-Waste",
      "EPR for Battery Waste",
      "EPR for Tyre Waste",
      "EPR for End-of-life Vehicle",
      "EPR for Non Ferrous Metal",
      "EPR for Construction and Demolition",
      "EPR for Packaging and Sanitary Waste",
      "EPR Credit Transfer",
      "EPR Surrender",
    ],
  },
  {
    group: "Certificates and compliance",
    options: [
      "FSSAI Registration and Compliance",
      "TDS Filing Registration and Compliance",
      "Spice Board Registration",
      "WPC",
      "WPC-ETA",
      "SIMS",
      "MSME",
      "SCOMET",
      "APEDA",
      "MPEDA",
      "CEPA",
      "CDSCO",
      "BIS-CRS",
      "LMPC",
      "DSC - Digital Signature Certificate",
      "Trade License",
      "Trade Mark",
    ],
  },
  {
    group: "Business setup",
    options: [
      "ROC Compliance",
      "Company Formation",
      "LLP Formation",
      "One Person Company",
      "GST Registration and Compliance",
      "IEC Registration and Compliance",
      "RCMC",
    ],
  },
  {
    group: "Import and customs",
    options: [
      "NOC for DGFT / Steel Import / MOEF&CC",
      "ICE Gate",
      "ADCODE",
      "IEC Modification",
      "IEC Renewal",
      "ICE GATE Modification",
    ],
  },
];

const field =
  "peer h-12 w-full rounded-xl border border-line-2 bg-white px-4 text-[15px] text-ink outline-none transition-shadow placeholder:text-ink-5 focus:border-brand focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-primary)_10%,transparent)]";

const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/** Enquiry form. POSTs to /api/enquiry (Cloudflare Worker + D1), protected by a honeypot and Turnstile. */
export function ContactForm({ initialService = "" }: { initialService?: string }) {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          phone: get("phone"),
          email: get("email"),
          service: get("service"),
          message: get("message"),
          website: get("website"),
          turnstile: get("cf-turnstile-response"),
          page_path: window.location.pathname,
        }),
      });
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !j.ok) throw new Error(j.error || "Something went wrong.");
      track("generate_lead", { form_id: "contact_enquiry", lead_service: get("service"), page_path: window.location.pathname });
      setSent(true);
      form.reset();
    } catch (err) {
      setError(`${err instanceof Error ? err.message : "Something went wrong."} You can also email ${contactDetails.email}.`);
      (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-brand">
            Name <span className="text-ink-5">(required)</span>
          </span>
          <input name="name" required autoComplete="name" placeholder="Your full name" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-brand">
            Phone number <span className="text-ink-5">(required)</span>
          </span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91"
            className={field}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-brand">
          Email <span className="text-ink-5">(required)</span>
        </span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className={field}
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-brand">
          Select service <span className="text-ink-5">(required)</span>
        </span>
        <select name="service" required defaultValue={initialService} className={cn(field, "appearance-none bg-[length:1rem] pr-10")}>
          <option value="" disabled>
            Click to select
          </option>
          {enquiryServices.map((g) => (
            <optgroup key={g.group} label={g.group}>
              {g.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-brand">
          Anything we should know? <span className="text-ink-5">(optional)</span>
        </span>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about your product, activity or deadline"
          className="w-full rounded-xl border border-line-2 bg-white px-4 py-3 text-[15px] text-ink outline-none transition-shadow placeholder:text-ink-5 focus:border-brand focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-primary)_10%,transparent)]"
        />
      </label>

      <button
        type="submit"
        className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-brand px-8 text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
      >
        Send enquiry
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </button>

      <p className="text-xs leading-5 text-ink-4" aria-live="polite">
        {sent ? (
          <span className="inline-flex items-start gap-2 text-brand">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />
            Thank you. We have received your enquiry and will reply within 24 hours.
          </span>
        ) : (
          "We reply to every enquiry within 24 hours."
        )}
      </p>
    </form>
  );
}

