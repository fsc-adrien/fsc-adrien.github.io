# 00 — Project Overview

## What this repository actually contains

This repository hosts **two unrelated static websites** deployed from the same GitHub Pages repo:

1. **FSC Software corporate website** (the primary project — nearly all files at the repo root: `index.html`, `about-us.html`, `blog/`, `services.html`, etc.). This is what the rest of the Project Profile documents in depth.
2. **A personal wedding invitation site** for "Đức Thiện & Ngọc Trâm" — `wedding.html` + `config.js` + the wedding-specific parts of `assets/` at the repo root, plus a fuller, independent copy/source at [wedding-invitation/](../../wedding-invitation/) (which has its own `README.md`). This is a self-contained, unrelated personal project that happens to live in the same repo/GitHub Pages deployment. See [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md) for the domain/deployment ambiguity this creates. It is documented only briefly here and is **out of scope** for the rest of this profile unless stated otherwise.

## Purpose (FSC Software site)

A marketing / lead-generation website for **FSC Software**, a Vietnam-based IT outsourcing and custom software development company (`fsc-software.com`, per [CNAME](../../CNAME)). Confirmed from on-page copy (e.g. [index.html](../../index.html), [faq.html](../../faq.html)):

- Positions the company as an **offshore/nearshore software development and IT outsourcing partner** for overseas (primarily US/EU-looking) enterprise clients.
- Core service lines advertised: custom software development, e-commerce platform development, and IT consulting ([service-software-development.html](../../service-software-development.html), [service-ecommerce-solutions.html](../../service-ecommerce-solutions.html), [service-it-consulting.html](../../service-it-consulting.html)).
- Vertical-specific landing pages for FinTech, Healthcare, and Retail/E-commerce clients ([solutions/](../../solutions/)).
- A technology/company blog with 39 articles ([blog/blogs.html](../../blog/blogs.html)).
- Supporting corporate pages: About Us, Mission/Vision, Team, Careers, Offices, Press Releases, Clients, Prices, FAQ, Case Studies, Contact.

## Target users (Inferred)

- Prospective enterprise/SMB clients evaluating an outsourcing or nearshore development partner (the FAQ page title is literally "IT Outsourcing FAQ — Pricing, Team Size & Engagement Models").
- Job candidates (Careers page).
- Press/media (Press Releases page).

## Key features

- Multi-page static marketing site (~45 top-level pages + 39 blog posts + 3 solution pages + 1 author page + 3 service pages + 9 legacy "solutions0X" demo pages).
- SEO-oriented markup: per-page meta tags, Open Graph/Twitter cards, JSON-LD structured data on blog posts, `sitemap.xml` + `blogs-sitemap.xml`, `robots.txt`.
- Contact form intended to email `sales@fsc-software.com` via a PHP backend ([process.php](../../process.php)) — **currently non-functional**, see [07-api-and-integrations.md](07-api-and-integrations.md).
- A semi-abandoned Handlebars/Python blog-templating build pipeline in [scripts/](../../scripts/) — **currently broken**, see [10-build-and-run.md](10-build-and-run.md) and [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md).

## Project status

- **Live/active**: deployed via GitHub Pages (two workflows in [.github/workflows/](../../.github/workflows/), see [12-deployment.md](12-deployment.md)).
- Content is actively maintained by hand-editing static HTML (see git log: many "Update ..." commits touching individual pages, and extensive one-off session reports in [docs/](../../docs/) describing manual blog-fixing work).
- No automated tests, no CI beyond the two deploy workflows.
- The original codebase is a customized Envato-style "corporate/business" HTML template (default page `<title>`/`<meta keywords>` on many pages still reads "business, corporate, fscsoftware, corps, template, carousel, parallax, office, team" and `scss/style.scss` credits `@Author: Adrien`), progressively rebranded and extended with FSC-specific content.

## Important limitations (Confirmed from code inspection)

- **Contact form does not work in production.** The client-side AJAX call posts to `php/process.php`, but the actual handler is at the repo root (`process.php`), and GitHub Pages does not execute PHP at all. See [07-api-and-integrations.md](07-api-and-integrations.md).
- **The blog build tooling is broken.** Both the Node/Handlebars pipeline ([scripts/build.js](../../scripts/build.js)) and the Python pipeline ([scripts/build_blogs_final.py](../../scripts/build_blogs_final.py)) resolve their input/template directories relative to `scripts/`, but the actual blog HTML and `templates/` directory live at the repo root — so neither script finds any files to process. [scripts/run_build.sh](../../scripts/run_build.sh) additionally calls a script path that no longer exists. Blog content today is maintained by directly hand-editing the static HTML files in `blog/`. See [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md).
- **Two GitHub Actions workflows both deploy to GitHub Pages on every push to `main`** ([jekyll-gh-pages.yml](../../.github/workflows/jekyll-gh-pages.yml) and [static.yml](../../.github/workflows/static.yml)) — redundant and potentially racing. See [12-deployment.md](12-deployment.md).
- Primary site navigation still links to generic, unbranded Envato demo pages (`news-sidebar-*.html`, `news-single-*.html`, `solutions01.html`–`solutions09.html`) alongside the real, FSC-specific content — see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md).
- No automated test suite of any kind (`Unknown`/absent — confirmed by repo-wide search for test files).
