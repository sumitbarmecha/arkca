# ARKCA: assumptions made and information needed from the client

Part 1 lists content or data I decided myself because the live site (arkcacorporate.com) did not provide it. Part 2 lists what the client must supply. Part 3 is the redirect map. Mark each line "approved" or "changed" before launch.

## Part 1. Assumed or generated (not on the live site)

### Content written by us
| Area | What was assumed | Where |
| --- | --- | --- |
| 19 certification pages, 8 business setup pages, 8 customs and freight pages | Text is reworded from the live pages. Where the live page was thin, steps, document lists and FAQs were written from general Indian compliance knowledge. Fees, timelines and eligibility rules were kept generic. **Needs a subject-expert check.** | `lib/licences*.ts`, `lib/business-setup.ts`, `lib/customs-services.ts` |
| FAQs on every service | Generated from the page data. Not approved legal or regulatory advice. | `licenceFaqs()` in `lib/licences.ts` |
| Home page and hub page body copy | Intro paragraphs, section headings and CTAs were rewritten. | `components/home/*`, `components/service/HubPage.tsx` |
| FAQ page, Privacy policy, Terms and conditions | Structured and reworded from the live pages. Legal text should be reviewed by the client's lawyer. | `lib/faq-page.ts`, `app/privacy-policy-of-arkca-corporate`, `app/terms-and-conditions` |
| A to Z EPR series page | Video labels are "Video N". Real titles were not fetched. | `app/a-to-z-epr-series/page.tsx` |
| 404 page | Wording is ours. | `app/not-found.tsx` |
| Contact form success and error messages, "We reply within 24 hours" | Promise of a 24 hour reply is taken from the form text. **Confirm it is a real SLA.** | `components/contact/ContactForm.tsx` |

### SEO and schema assumptions
| Item | Assumed value |
| --- | --- |
| Schema slogan | "Regulatory compliance made simple" (invented) |
| `availableLanguage` | English and Hindi |
| `areaServed` | India (whole country) for every service |
| Organisation type | `Organization` plus `ProfessionalService` |
| Founders as `Person` nodes | Names and titles as on the live About page. No `sameAs` profiles were assumed. |
| Sitemap priority and change frequency | Chosen by us (home 1.0, hubs 0.8, services 0.7, blogs 0.6, legal 0.3) |
| `lastModified` dates | Build date, not real edit dates |
| Titles and meta descriptions | Written by us. They are not the live Yoast values. |
| llms.txt and llms-full.txt | Generated from site data. Descriptions are ours. |
| Canonical host | `NEXT_PUBLIC_SITE_URL`. Assumed to be `https://arkcacorporate.com` (no `www`). |
| Robots | All crawlers allowed, including AI crawlers (GPTBot, ClaudeBot, PerplexityBot and so on). **Confirm the client is happy to be used by AI engines.** `/admin/` and `/api/` are disallowed. |

### Design and media assumptions
| Item | Assumed |
| --- | --- |
| Service page photos | None exist. A branded panel shows. Drop `/public/images/licences/<slug>.jpg` to override. |
| Open Graph / social share image | Not supplied. |
| Testimonials and ratings shown on the site | Copied from the live site. Any aggregate rating shown in schema must match real data. |
| Colours, fonts, spacing | Approximated from the live site. |

### Technical assumptions
| Item | Assumed |
| --- | --- |
| Hosting | Cloudflare Workers via OpenNext. D1 database `arkca-db`. |
| Enquiry notifications | Email to `certificate@arkcacorporate.com` through Resend, from `noreply@arkcacorporate.com`. Both addresses are assumptions. |
| Spam control | Cloudflare Turnstile, honeypot field, max 5 enquiries per IP hash per hour. |
| Admin | One super admin: sumitbarmecha12@gmail.com. Sessions last 7 days. |
| Analytics | GA4 through GTM. The GTM id is not set yet. Event names are ours (see `ARKCA_ANALYTICS_GTM.md`). |
| Redirects | See Part 3. All are unapproved hypotheses. |

## Part 2. Information needed from the client

### Business facts
- [ ] Exact legal name, CIN, GST number, registered address (for footer, schema, legal pages).
- [ ] **Latitude and longitude of each office** (for the map and `geo` in schema), plus the Google Maps link and Google Business Profile URL for each.
- [ ] Opening hours for each office.
- [ ] Final phone numbers, WhatsApp number and email addresses (which one receives enquiries).
- [ ] Year founded and any headline numbers used on the site (clients served, years, certificates issued). Each needs to be true and provable.
- [ ] Founder and team bios, photos, and LinkedIn links.
- [ ] Social profile URLs (LinkedIn, X, Facebook, Instagram, YouTube) for `sameAs`.
- [ ] Languages actually supported.

### Reviews and proof
- [ ] **A few more real reviews**: name, company, service, date, rating, and permission to publish. The current set is thin.
- [ ] Google reviews link, and the true review count and rating if an aggregate is to be shown.
- [ ] Client logos with permission to display.
- [ ] Case studies if available.

### Content approval
- [ ] Subject-expert review of all service pages, fees, timelines and document lists.
- [ ] Approved FAQ answers (especially anything about penalties, fees and timelines).
- [ ] Lawyer-approved Privacy policy and Terms.
- [ ] Real titles for the A to Z EPR videos.
- [ ] Which blog posts to keep, merge, or drop.
- [ ] Real publish and update dates for blog posts and service pages.

### Media
- [ ] Open Graph image (1200x630) and logo files (SVG and PNG).
- [ ] Photos for services if wanted (office, team, process).
- [ ] Favicon and app icons.

### Technical and accounts
- [ ] Domain registrar access, and who manages DNS. Move DNS to Cloudflare.
- [ ] Final domain, with or without `www`.
- [ ] Cloudflare account access.
- [ ] Resend account, and the right to add its DNS records (SPF, DKIM) to the domain.
- [ ] Turnstile site key and secret (we can create them in Cloudflare).
- [ ] **GTM container ID** and GA4 measurement ID.
- [ ] Google Search Console and Bing Webmaster access (to submit the sitemap and to pull URL clicks for the redirect map).
- [ ] The password for the super admin account (set it yourself, do not share it in chat).
- [ ] Any other people who need dashboard logins.
- [ ] Who is responsible for responding to enquiries, and the response time to publish.
- [ ] Data retention: how long enquiries are kept (the privacy policy should say).

### SEO inputs
- [ ] Search Console export (last 16 months) with clicks and impressions per URL.
- [ ] GA4 sessions per URL on the old site.
- [ ] List of the 41 legacy URLs with their real HTTP status (only 4 were sampled).
- [ ] Decision on the old spam URLs: 404 or 410 (never redirect to a service page).
- [ ] Target keyword per page, if the SEO specialist has one.

## Part 3. Redirect map

Implemented in `lib/redirects.ts` and served as permanent redirects from `next.config.ts`. They come from section 6 of `ARKCA_URL_SEO_MIGRATION.md`. **None are approved.** The only legacy URL actually verified live is the FSSAI one (it returns 301 to the new path). Every destination was checked to exist in the new sitemap.

| Old pattern | New location | Status |
| --- | --- | --- |
| `/epr-certification-and-compliance/epr-for-plastic-waste/` | `/service/epr/plastic-waste/` | Sampled, returns 200. Hypothesis. |
| `/epr-certification-and-compliance/epr-for-used-oil/` | `/service/epr/used-oil/` | Hypothesis |
| `/epr-certification-and-compliance/epr-for-e-waste/` | `/service/epr/e-waste/` | Hypothesis |
| `/epr-certification-and-compliance/epr-for-battery-waste/` | `/service/epr/battery-waste/` | Hypothesis |
| `/epr-certification-and-compliance/epr-for-tyre-waste/` | `/service/epr/tyre-waste/` | Hypothesis |
| `/epr-certification-and-compliance/epr-for-elv/` | `/service/epr/end-of-life-vehicle/` | Hypothesis |
| `/epr-certification-and-compliance/epr-for-solid-waste-management/` | `/service/epr/solid-waste-management/` | Hypothesis |
| `/epr-certification-and-compliance/epr-for-non-ferrous-metal/` | `/service/epr/non-ferrous-metal/` | Hypothesis |
| `/epr-certification-and-compliance/epr-for-packaging-and-sanitary-waste/` | `/service/epr/packaging-and-sanitary-waste/` | Hypothesis |
| `/epr-certification-and-compliance/epr-for-construction-and-demolition/` | `/service/epr/construction-and-demolition/` | Hypothesis |
| `/certificate-and-compliance/{slug}/` (18 slugs) | `/service/certification-and-compliances/{slug}/` | FSSAI confirmed 301. The other 17 not checked. |
| `/business-setup/{slug}/` (rcmc, company-formation, one-person-company, llp-formation, iec-registration-and-compliance, roc-compliance, gst-registration-and-compliance, dpiit-startup-registration) | `/service/business-setup-certifications/{slug}/` | company-formation sampled 200. Others not checked. |
| `/business-setup/iec-modification/` | `/service/other-certification-services/iec-modification/` | **Unconfirmed**: the migration doc says to confirm before redirecting. |
| `/other-service/{ice-gate, ice-gate-modification, iec-renewal, adcode, noc-for-dgft-steel-import-moefcc}/` | `/service/other-certification-services/{slug}/` | adcode sampled 200. Others not checked. |

### Not covered, needs a decision
- The `/service/epr/*` hub names and the live menu URLs that differ in slug, such as `/compliance/` versus `/compliances/`. The migration doc says plastic and battery use `compliance`, while used oil, e-waste and tyre use `compliances`. Check that the new site's paths for those match the live ones, or add redirects.
- Old EPR child pages (registration, compliance, credit, legal, surrender). No legacy URLs were found, but confirm.
- Blog slugs are kept as they are on the live site, including awkward ones (`epr-filling`, `plasticwaste`). Any merge or rename needs a redirect and approval.
- Spam URLs left in Search Console: return 404 or 410. Do not redirect them.
- Pagination, tag, category, author, `?replytocom=`, `/feed/` and `/wp-*` URLs. Decide whether to redirect or let them 404.
- Trailing-slash and `www` to non-`www` redirects (the trailing slash is handled by the app. `www` should be a Cloudflare redirect rule).
