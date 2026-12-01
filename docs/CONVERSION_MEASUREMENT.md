# Conversion measurement – Hyttimotors

Nothing is tracked in the demo: no analytics, pixels or cookies. The `track()` calls in the code are
no-ops until an approved analytics tool is configured in production (`site.config.ts →
integrations.analytics`, `ANALYTICS_ID`, consent UI). No personal data is ever sent in events.

## Metrics

| Level | Metric | Note |
|---|---|---|
| Primary | Qualified service requests per month = form submissions + calls, minus spam/irrelevant | Calls are counted by the workshop (call log); the site only sees `phone_click` |
| Secondary | Parts and item-for-sale inquiries | Form topic `varaosa` |
| Secondary | ECU programming requests | Form topic `ecu` |
| Engagement | Service-page views, item-catalogue filter use, map loads, directions clicks | Micro-conversions only |
| Business | Jobs booked and parts sold attributed to the website | From the owner's records – never inferred from clicks |

Micro-conversions (clicks, form starts) are **not** sales or bookings.

## Events already wired in the code

| Event | Fires when | Parameters |
|---|---|---|
| `page_view` | route change | path (production only) |
| `cta_click` | a primary CTA ("Jätä huoltopyyntö") is clicked | `location`, `target` |
| `phone_click` | a `tel:` link is clicked | `location` (header, hero, form, contact_facts, …) |
| `email_click` | a `mailto:` link is clicked | `location` |
| `service_interest` | a service panel or index row is clicked | `service`, `location` |
| `directions_click` | "Katso reittiohjeet" | `location` |
| `form_start` | first interaction with the form | `form` |
| `form_validation_error` | submit blocked by validation | `form` |
| `form_submit_success` | the backend confirms delivery (production) | `form` |

Recommended additions in production: the form `topic` on `form_submit_success`, and
`listing_inquiry` (item id) when "Kysy tuotteesta" is clicked.

## Implementation requirements (production)

1. Choose the tool with the owner (GA4 or a privacy-friendly alternative such as Plausible).
2. Consent banner that does not mislead and loads nothing before consent (GA4); a cookieless tool may
   not need one – confirm with the privacy notice.
3. Privacy notice covering the contact form (Google Apps Script delivery, reCAPTCHA) and analytics.
4. Mark `form_submit_success` and `phone_click` as key events.

## Baseline

No data from the current site is available (no analytics visible on www.hyttimotors.com). Ask the
owner for a rough baseline before launch: calls and emails per month in spring, autumn and winter.

## Later optimisation (test with real data)

- Hero wording: "huolto" vs. "huolto ja varaosat".
- Form completion rate per topic; whether the email field should stay optional.
- Mobile call vs. form ratio by season.
- Whether showing more prices increases requests.
