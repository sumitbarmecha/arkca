# ARKCA analytics: GTM and GA4 setup

The site sends everything to `window.dataLayer`. Google Tag Manager (GTM) decides what goes to GA4.
No GA4 measurement ID is in the code.

## 1. Turn it on

Set `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX` in the build environment (GitHub Actions: add it to the `env:` of the build step in `.github/workflows/pages.yml`, as a repository variable). Empty means no GTM and no tracking. The site also needs `NEXT_PUBLIC_SITE_URL` for canonical URLs, sitemap and schema.

Code: `components/analytics/GoogleTagManager.tsx` (container snippet and noscript), `components/analytics/AnalyticsEvents.tsx` (page views and interactions), `lib/analytics.ts` (`track()` helper and page classification).

## 2. GA4 configuration tag (one-time)

- Tag type: **Google tag** with your GA4 Measurement ID. Trigger: **Initialization - All Pages**.
- Set `send_page_view` to **false** in the configuration settings. The site is a single-page app, so page views come from the `spa_page_view` event below, once per page, including the first load. Do not also use a History Change trigger.

## 3. Page view tag

- Tag type: **GA4 Event**, event name `page_view`.
- Trigger: Custom Event, event name `spa_page_view`.
- Event parameters (Data Layer Variables): `page_location`, `page_title`, `page_referrer`, `page_type`, `content_group`, `service_slug`.

## 4. Events the site pushes

| dataLayer event | When | Parameters | Suggested GA4 use |
| --- | --- | --- | --- |
| `spa_page_view` | First load and every route change | page_location, page_path, page_title, page_referrer, page_type, content_group, service_slug | Fire `page_view` |
| `generate_lead` | Contact form submitted | form_id, lead_service, page_path | **Key event** |
| `form_start` | First focus inside a form | form_id, page_path | Funnel step |
| `book_consultation_click` | Any Calendly link | link_url, link_text, link_location, page_path | **Key event** |
| `phone_click` | `tel:` link | same | **Key event** |
| `email_click` | `mailto:` link | same | Key event |
| `whatsapp_click` | wa.me / whatsapp.com link | same | Key event |
| `outbound_click` | Link to another domain | same + link_domain | Optional |
| `file_download` | pdf, doc, xls, zip links | same + file_extension | Optional |
| `faq_open` | A FAQ question opened | question, page_path | Content insight |
| `video_start` | A to Z EPR video played | video_id, video_title, video_provider | Engagement |
| `page_not_found` | A 404 is shown | page_path, page_referrer | Broken-link report |

`page_type` values: home, service_index, service_hub, epr_stream, epr_task, service_detail, insights_index, article, about, contact, faq, publications, legal, not_found, other.
`content_group` values: Home, Services, EPR, Licences and certifications, Business setup, Import and customs, Freight and authorisations, Insights, Company, Help, Legal, Error.

No personal data is sent. The form event carries the chosen service only, never name, phone or email.

## 5. In GA4

- Register custom dimensions (event scope): `page_type`, `content_group`, `service_slug`, `lead_service`, `link_location`, `form_id`, `question`.
- Mark `generate_lead`, `book_consultation_click`, `phone_click`, `email_click` as key events.
- Turn off GA4 enhanced measurement page-change tracking if the Google tag's own settings turn it on, to avoid double page views.

## 6. Test

GTM Preview mode against the deployed site, or locally with `NEXT_PUBLIC_GTM_ID` set in `.env.local`. Check that one `spa_page_view` fires per page and that GA4 DebugView shows a single `page_view`.

## 7. Still to decide

- **Contact form.** It currently opens the visitor's email app (`mailto:`), so `generate_lead` records the attempt, not a delivered lead. Connect a real form endpoint before relying on that number.
- **Consent.** If a consent banner is added, wire Google Consent Mode v2 in GTM (default denied until accepted).
