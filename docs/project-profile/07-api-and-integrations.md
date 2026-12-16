# 07 — API and Integrations

## APIs

There is exactly one "API endpoint" in the entire FSC site: the contact form handler.

### `POST /process.php` (as deployed) / `POST php/process.php` (as called) — contact form

- **Source**: [process.php](../../process.php).
- **Method**: POST only (others get HTTP 405).
- **Request body** (form-encoded, from [contact.html](../../contact.html)'s `#contact` form): `name`, `email`, `subject`, `message`.
- **Validation**: all four fields required; `email` must pass `FILTER_VALIDATE_EMAIL`; `message` must be 10–5000 characters. Failures return HTTP 400 with `{"success": false, "errors": ["..."]}`.
- **Rate limiting**: one submission per client IP per 5 minutes, tracked in `logs/rate_limit_<md5(ip)>.txt`. Over-limit requests get HTTP 429.
- **Success response**: HTTP 200, `{"success": true, "message": "Thank you! Your message has been sent successfully."}`.
- **Side effect**: sends a plaintext email to `sales@fsc-software.com` via PHP's `mail()`, `From: noreply@fsc-software.com`, `Reply-To:` the submitter's email.
- **Error logging**: PHP errors go to `logs/php-errors.log` (directory created on first use if missing).

**Status: broken end-to-end in the current deployment (`Confirmed`)**:
1. The client-side caller, [js/contact.form.min.js](../../js/contact.form.min.js), POSTs to the literal path `"php/process.php"`, but the file lives at the repo root (`/process.php`), not under a `php/` subfolder. That request 404s regardless of hosting.
2. Even with the path fixed, **GitHub Pages serves static files only and cannot execute PHP**, so `process.php` would never run on the current host (`fsc-software.com` via GitHub Pages, per [CNAME](../../CNAME) and [.github/workflows/](../../.github/workflows/)).

To make the contact form work, either (a) fix the client path *and* move hosting to a PHP-capable server (consistent with the Apache-oriented [.htaccess](../../.htaccess) already in the repo, which would otherwise be dead weight), or (b) replace the form's backend with a static-friendly third-party form service (Formspree, Netlify Forms, etc.) — this is a decision for the user/team, not something to assume.

## External integrations

| Integration | Where | Purpose | Auth/keys | Status |
|---|---|---|---|---|
| GitHub Pages | [.github/workflows/](../../.github/workflows/), [CNAME](../../CNAME) | Hosting | GitHub Actions default `GITHUB_TOKEN` (no secrets committed) | Active |
| Google Maps (embed iframes) | [our-offices.html](../../our-offices.html) — 6 `data-src="https://www.google.com/maps/embed?..."` iframes | Office location maps | None needed (public embed URL, no key) | **Active but wrong content** — all 6 embeds point to the same unedited template coordinates (`Hard Rock Cafe`, New York, `lat≈40.757, lng≈-73.987`), not an actual FSC office. See [09-business-logic.md](09-business-logic.md) and [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md) |
| Google Maps JavaScript API | [js/google-maps.js](../../js/google-maps.js) (`google.maps.LatLng`, custom map styling, a hardcoded marker at `lat 21.0278, lng 105.8342` — Hanoi) | Intended interactive map widget | Requires a `<script src="https://maps.googleapis.com/maps/api/js?key=...">` include with a billable API key — **no such include was found** in any inspected page, so this script has no API loaded and likely never actually renders (`Unverified` without checking every page's `<head>`, but not found on `index.html`/`our-offices.html`) |
| Google Fonts | `Unverified` — not found via a direct grep for `fonts.googleapis`/`fonts.gstatic` on `index.html`/`about-us.html`; may be self-hosted via [fonts/](../../fonts/) instead, or used on other pages not checked | Typography | N/A | `Unverified` |
| Social platforms (Facebook, Instagram, LinkedIn) | nav/footer links on most pages | Outbound brand links only | None (no OAuth/SDK integration, just `<a href>`) | Active, but these are not integrations in the API sense |
| PHP `mail()` | `process.php` | Contact form email delivery | Relies on host-level MTA config | Non-functional on current host (see above) |

No payment gateway, no analytics SDK, no CRM/marketing-automation integration, and no authentication provider were found anywhere in the FSC site's HTML/JS (`Confirmed` by absence — no `gtag`, `analytics`, `stripe`, `oauth`, etc. observed in the files inspected; a repo-wide grep would be needed to assert this with full confidence for every page, so treat "no analytics" specifically as `Unverified` rather than fully confirmed).

## Authentication / authorization

**None.** The entire FSC site is public, unauthenticated static content. There is no login, no user accounts, no role-based access anywhere in scope.

## Webhooks and event handling

None on the FSC site. (The unrelated embedded wedding-invitation project does have a server-side integration — a Google Apps Script at [wedding-invitation/apps-script/Code.gs](../../wedding-invitation/apps-script/Code.gs) that receives RSVP form submissions and writes them to a Google Sheet — but that is a separate project; see [00-project-overview.md](00-project-overview.md).)

## Error handling and retry behavior

- `process.php` is the only place with explicit error handling (see [04-code-conventions.md](04-code-conventions.md) and above) — structured JSON errors, HTTP status codes, and a basic rate limiter in lieu of retry logic.
- No client-side retry logic was found for the contact form's AJAX call (`Unverified` beyond what's visible in the minified `js/contact.form.min.js`).
- No other network calls exist in the codebase to have error/retry behavior.
