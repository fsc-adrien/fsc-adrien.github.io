# 14 — Glossary

## Business / domain terms (FSC Software)

- **FSC Software** — the IT outsourcing / custom software development company this website markets. Domain: `fsc-software.com`.
- **Dedicated Team** — one of FSC's three advertised engagement models: a full team on monthly retainer, embedded as an extension of the client's own team.
- **Staff Augmentation** — advertised engagement model: individual specialists placed into a client's existing team on a time-and-materials basis.
- **Fixed-Price Project** — advertised engagement model: a scoped deliverable quoted and billed at a fixed cost.
- **Offshore vs. Nearshore** — site's framing of outsourcing geography: Vietnam positioned as "offshore" (larger time-zone gap, higher savings) vs. e.g. Eastern Europe as "nearshore" (smaller gap, somewhat lower savings) relative to US/EU clients.
- **BAA (Business Associate Agreement)** — a HIPAA-required contract FSC claims to sign for healthcare engagements.
- **HL7 FHIR** — a healthcare data interoperability standard referenced in the Healthcare case study/solution content.
- **Strangler-fig pattern** — a software-architecture migration pattern (incrementally replacing a monolith with services) referenced in the FinTech case study copy.
- **GMV** — Gross Merchandise Value, referenced in the E-commerce case study's ROI figure.

## Technical / repo terms

- **"Corps" template** — `Inferred` nickname for the original Envato-style business/corporate HTML theme this site was built from, based on recurring keyword meta tags (`"business, corporate, fscsoftware, corps, template, carousel, parallax, office, team"`) still present on most unmodified pages. Not an officially confirmed product name — treat as a descriptive label, not a verified fact.
- **Redirect stub** — this project's term (used throughout this profile) for the small HTML files (e.g. `blog-ai-revolution.html`, `blogs.html` at the repo root) that exist only to `<meta http-equiv="refresh">` old URLs to their new location under `blog/`.
- **Blog build pipeline** — the (currently broken) Handlebars/Python system in `templates/` + `scripts/` intended to regenerate `blog/blog-*.html` from a shared layout. See [02-architecture.md](02-architecture.md), [10-build-and-run.md](10-build-and-run.md).
- **`.post-content` / `.post-meta` / `.post-tags`** — the CSS class names the blog-build scripts use (via regex) to locate a blog post's body, metadata block, and tag list inside its own rendered HTML — i.e., the HTML itself doubles as the "data format" for these scripts.
- **Sandwich menu** — this codebase's class name (`sandwich-menu`) for the primary off-canvas navigation panel used on every page.
- **Project Profile** — this documentation set, under `docs/project-profile/`, as distinct from the older, session-specific reports in `docs/` (root).

## Abbreviations

- **SEO** — Search Engine Optimization.
- **OG** — Open Graph (social-sharing meta tags).
- **JSON-LD** — JSON for Linking Data; used here for `Article` structured data on blog posts.
- **CNAME** — Canonical Name DNS record; also the literal filename GitHub Pages uses to configure a custom domain ([CNAME](../../CNAME)).
- **HIPAA / SOC2 / GDPR / CCPA / PCI-DSS / ISO 27001** — compliance/security standards referenced in FSC's marketing claims (see [09-business-logic.md](09-business-logic.md)); not independently verified as actually held/achieved by FSC Software.

## Wedding-invitation side project terms (out of scope, for reference only)

- **Thiệp cưới online** — Vietnamese for "online wedding invitation," the self-description used in [wedding-invitation/README.md](../../wedding-invitation/README.md).
- **Nhà trai / Nhà gái** — Vietnamese wedding terminology for the groom's family / bride's family, used in the wedding project's `config.js`.
- **Lịch âm** — Vietnamese lunar calendar, referenced for double-checking lunar dates in the wedding invitation content.
