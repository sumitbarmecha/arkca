"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { pageMeta, track } from "@/lib/analytics";

/** Where on the page a click happened. */
function locationOf(el: Element): string {
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  if (el.closest("main")) return "main";
  return "other";
}

function textOf(el: Element): string {
  return (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100);
}

/** Sends a virtual page view on first load and on every client-side navigation. */
function RouteTracker() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    // Wait a tick so document.title and the 404 marker reflect the new route.
    const t = window.setTimeout(() => {
      const notFound = !!document.querySelector('[data-page-type="not_found"]');
      const meta = notFound ? { page_type: "not_found", content_group: "Error" } : pageMeta(pathname);
      track("spa_page_view", {
        page_location: window.location.href,
        page_path: pathname,
        page_title: document.title,
        page_referrer: first.current ? document.referrer : undefined,
        ...meta,
      });
      if (notFound) track("page_not_found", { page_path: pathname, page_referrer: document.referrer });
      first.current = false;
    }, 60);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}

/**
 * Site-wide interaction tracking through delegated listeners, so no component needs wiring:
 * contact clicks (consultation, phone, email, WhatsApp), outbound links, file downloads,
 * FAQ opens and form starts. Events carry no personal data.
 */
function InteractionTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;

      const a = target.closest("a[href]") as HTMLAnchorElement | null;
      if (a) {
        const href = a.getAttribute("href") ?? "";
        const base = { link_url: href, link_text: textOf(a), link_location: locationOf(a), page_path: window.location.pathname };
        if (href.startsWith("tel:")) return track("phone_click", base);
        if (href.startsWith("mailto:")) return track("email_click", base);
        if (/wa\.me|whatsapp\.com/i.test(href)) return track("whatsapp_click", base);
        if (/calendly\.com/i.test(href)) return track("book_consultation_click", base);
        if (/\.(pdf|docx?|xlsx?|zip)(\?|$)/i.test(href)) return track("file_download", { ...base, file_extension: href.split(".").pop()?.split("?")[0] });
        if (/^https?:\/\//i.test(href)) {
          const url = new URL(href);
          if (url.hostname !== window.location.hostname) {
            return track("outbound_click", { ...base, link_domain: url.hostname });
          }
        }
      }

      // FAQ question buttons (custom accordion). The <details> accordion is handled below.
      const btn = target.closest('section[id*="faq"] button[aria-expanded="false"]');
      if (btn) track("faq_open", { question: textOf(btn), page_path: window.location.pathname });
    };

    const onToggle = (e: Event) => {
      const d = e.target;
      if (!(d instanceof HTMLDetailsElement) || !d.open || !d.closest('section[id*="faq"]')) return;
      const q = d.querySelector("summary");
      if (q) track("faq_open", { question: textOf(q), page_path: window.location.pathname });
    };

    let formStarted = false;
    const onFocusIn = (e: FocusEvent) => {
      const form = (e.target as Element | null)?.closest("form");
      if (!form || formStarted) return;
      formStarted = true;
      track("form_start", { form_id: form.getAttribute("id") ?? "contact_enquiry", page_path: window.location.pathname });
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("toggle", onToggle, true);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return null;
}

export function AnalyticsEvents() {
  return (
    <Suspense fallback={null}>
      <RouteTracker />
      <InteractionTracker />
    </Suspense>
  );
}
