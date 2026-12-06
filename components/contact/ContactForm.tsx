"use client";

import { useState, type FormEvent } from "react";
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

/**
 * Enquiry form. There is no server endpoint in this project yet, so submitting opens the
 * visitor's email app with the details filled in, addressed to the team.
 * Swap `onSubmit` for a real POST when a form service is chosen.
 */
export function ContactForm({ initialService = "" }: { initialService?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const subject = `Enquiry: ${get("service") || "ARKCA Corporate"}`;
    const body = [
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Service: ${get("service")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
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
        className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-8 text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
      >
        Send enquiry
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </button>

      <p className="text-xs leading-5 text-ink-4" aria-live="polite">
        {sent ? (
          <span className="inline-flex items-start gap-2 text-brand">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />
            Your email app should open with the details filled in. If it did not, write to {contactDetails.email}.
          </span>
        ) : (
          "We reply to every enquiry within 24 hours."
        )}
      </p>
    </form>
  );
}
