# 03 — Directory Structure

Paths are relative to the repo root. "Entry point" means a URL a visitor or crawler actually loads; everything else is a supporting asset.

```
.
├── index.html                   # Homepage (main entry point, served at "/")
├── about-us.html, mission-vision.html, team-members.html,
│   prices.html, our-offices.html, press-releases.html,
│   clients.html, career.html, faq.html, case-studies.html,
│   contact.html, services.html, showcases.html,
│   adrien.html, wedding.html, 404.html  # Standalone corporate pages (entry points)
├── service-ecommerce-solutions.html,
│   service-it-consulting.html,
│   service-software-development.html          # Flagship service landing pages
├── solutions01.html … solutions09.html         # Legacy Envato demo "solutions" pages (still linked from main nav)
├── news-sidebar-left.html, news-sidebar-right.html,
│   news-sidebar-nosidebar.html, news-single-*.html  # Legacy Envato demo "news" pages (still linked from main nav)
├── blog-*.html                  # 301-style meta-refresh stubs → /blog/blog-*.html (SEO redirect shims)
├── blogs.html                   # Also a redirect/stub to the real blog listing
├── blogs-sitemap.xml, sitemap.xml, robots.txt, llms.txt   # SEO / AI-crawler files
├── CNAME                        # GitHub Pages custom domain: fsc-software.com
├── .htaccess                    # Apache config — inert on GitHub Pages (see known issues)
├── google-verification.html     # Search-console-style verification stub
├── process.php                  # Contact-form mailer backend (unreachable in production)
├── config.js                    # ⚠ Belongs to the WEDDING invitation, not the FSC site (see 00-project-overview.md)
├── package.json, package-lock.json  # Declares only `handlebars`; `main`/`scripts.build` point at a non-existent root build.js
│
├── blog/                        # The 39 real blog posts + blog/blogs.html listing page (true entry points for blog content)
├── authors/                     # Author bio page(s); only nguyen-minh-duc.html exists/used
├── solutions/                   # 3 vertical landing pages (fintech, healthcare, retail) — linked from homepage, not nav
│
├── css/                         # Compiled/vendored stylesheets (bootstrap, font-awesome, swiper, fancybox, odometer,
│                                 #   animate, flipbox, timeline, style.css + style.css.map)
├── scss/                        # style.scss — Sass source of style.css; no build tool in-repo compiles it
├── js/                          # Vendored JS libraries + scripts.js (site behavior), contact.form.min.js (AJAX submit),
│                                 #   google-maps.js, timeline.js
├── fonts/                       # Font Awesome webfont files
├── images/                      # ~108 image assets used across pages
├── ico/                         # Favicons (multiple sizes) + social preview image
├── videos/                      # Hero/background video assets
│
├── templates/                   # Handlebars partials/layout for the (currently broken) blog build pipeline:
│                                 #   layout.hbs, _header.hbs, _footer.hbs, _page-header.hbs, _blog-content.hbs
├── scripts/                     # Build + one-off content-migration tooling (Node + Python + shell), see 10-build-and-run.md:
│                                 #   build.js, build-smart.js, build_blogs_final.py, sync_*.py, fix_*.py, standardize_blogs.py,
│                                 #   restore_blogs.py, restore_content_from_git.py, run_build.sh, check_blogs.sh, count_blogs.sh
│
├── docs/                        # Legacy, session-specific status/handoff reports from prior blog-fixing work (historical)
│   └── claude/tasks/            # Empty directory (no files)
├── docs/project-profile/        # ← THIS profile (current source of truth for architecture/conventions)
│
├── .github/workflows/           # static.yml — the only deploy workflow (filtered rsync → GitHub Pages)
├── .claude/                     # launch.json (local dev server configs), settings.local.json (permissions)
├── .vscode/                     # Editor config (Unverified contents beyond presence)
├── .venv/                       # Local Python virtualenv, stdlib-only (not a project dependency manifest)
│
├── wedding.html, config.js (wedding content), assets/ (wedding music/images/js)
│                                 # Root-level copy of the wedding invitation site (separate project)
├── wedding-invitation/           # Full, independent wedding invitation project (own README, own config.js, apps-script/)
└── wedding/                      # Illustrated invitation page (index.html); standalone, own config.js, assets/ and invitation-assets/
```

## Entry points

- **Homepage**: [index.html](../../index.html).
- **Blog index**: [blog/blogs.html](../../blog/blogs.html) (root-level `blogs.html` just redirects here — `Unverified` exact redirect mechanism without re-reading it, but it follows the same pattern as the `blog-*.html` stubs).
- **Individual blog posts**: `blog/blog-<slug>.html` (37 real posts; `blog-cloud-computing-new`, `blog-devops-new`, `blog-microservices-new` are redirect stubs to their originals).
- **Wedding invitation**: [wedding.html](../../wedding.html) at the repo root, and [wedding-invitation/index.html](../../wedding-invitation/index.html) as the standalone project's own entry point.
- **404 page**: [404.html](../../404.html) — GitHub Pages custom 404; uses `<base href="/">` so it renders at any URL depth.

## Configuration locations

- [CNAME](../../CNAME) — custom domain for GitHub Pages.
- [.github/workflows/*.yml](../../.github/workflows/) — CI/CD.
- [package.json](../../package.json) — npm metadata (minimal, and partly inaccurate — see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md)).
- [.htaccess](../../.htaccess) — Apache-only config, inert on the current host.
- [robots.txt](../../robots.txt), [sitemap.xml](../../sitemap.xml), [blogs-sitemap.xml](../../blogs-sitemap.xml), [llms.txt](../../llms.txt) — SEO/crawler configuration. Sitemaps list only pages with real content (template/filler pages are left out), with `lastmod` taken from the last git commit of each file. `robots.txt` explicitly allows AI search crawlers (OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended, GPTBot, …).
- [.claude/launch.json](../../.claude/launch.json), [.claude/settings.local.json](../../.claude/settings.local.json) — local dev/tooling config for this workspace.
- `config.js` at the repo root — **this is the wedding invitation's content config, not the FSC site's**. There is no equivalent app-level config for the FSC corporate site; all its content is inline in each HTML file.

## Generated files / build artifacts

- [css/style.css.map](../../css/style.css.map) — source map pointing at `scss/style.scss`, generated by a Sass compiler that is not part of this repo's toolchain.
- The 39 `blog/blog-*.html` files were originally intended to be *generated* from `templates/*.hbs` but are now hand-maintained static output (the generator is broken — see [10-build-and-run.md](10-build-and-run.md)).
- No `_site/`, `dist/`, or `build/` output directory exists or is expected for the main site (confirmed by `.gitignore`, which does list `_site/` defensively for the Jekyll workflow but no such directory is present in the working tree).
