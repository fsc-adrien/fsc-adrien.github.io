# 12 — Deployment

## Deployment architecture

Static hosting on **GitHub Pages**, with a custom domain:

- [CNAME](../../CNAME) → `fsc-software.com`.
- No build output directory is produced for the "static" path — the repository's own files, as committed, are the deployed artifact.

## Build output

- **For the `static.yml` workflow**: none — it uploads the entire repository (`path: '.'`) as the Pages artifact, unmodified.
- **For the `jekyll-gh-pages.yml` workflow**: runs `actions/jekyll-build-pages@v1` with `source: ./`, `destination: ./_site`, then uploads `./_site`. There is **no `_config.yml`** in the repo (`Confirmed` absence), so Jekyll runs with its default settings — meaning it will still apply its default include/exclude rules (e.g. excluding files/folders that start with `_`, processing Liquid-ish front matter if any file happens to have it, etc.) even though this is not intentionally a Jekyll site. `Unverified` whether this has silently altered any output file versus the raw source — worth a direct diff between `_site/` output and the raw repo if this is ever investigated.

## Hosting platform

GitHub Pages, under the `github-pages` deployment environment (see `environment: {name: github-pages, ...}` in both workflow files).

## Environment requirements

None beyond what GitHub Actions' hosted runners (`ubuntu-latest`) and GitHub Pages provide. No secrets are referenced in either workflow beyond the default `GITHUB_TOKEN`-based permissions (`contents: read`, `pages: write`, `id-token: write`).

## Deployment process

Both [.github/workflows/jekyll-gh-pages.yml](../../.github/workflows/jekyll-gh-pages.yml) and [.github/workflows/static.yml](../../.github/workflows/static.yml):

- Trigger on **every push to `main`**, and are also manually runnable (`workflow_dispatch`).
- Target the same concurrency group (`"pages"`), with `cancel-in-progress: false`.
- Both end by calling `actions/deploy-pages@v2` to publish to the same `github-pages` environment.

**This means a single push to `main` currently kicks off two independent deployments to the same destination** — one serving the raw repository tree, one serving a Jekyll-processed copy of it. Per GitHub's own Pages model, only one deployment is "active" at a time; with `cancel-in-progress: false` and a shared concurrency group, both runs will queue and run to completion, and **whichever of the two finishes its `deploy-pages` step last wins** and determines what visitors actually see — non-deterministic from commit to commit depending on relative job timing. This is a real deployment risk, not a hypothetical one — see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md) for the recommended direction (keep one workflow, remove the other; the static one is the better fit since this is not an authored Jekyll site).

```mermaid
flowchart TD
    A[git push to main] --> B[jekyll-gh-pages.yml]
    A --> C[static.yml]
    B --> D["actions/jekyll-build-pages → ./_site"]
    C --> E["raw repo tree (path: '.')"]
    D --> F["deploy-pages (environment: github-pages)"]
    E --> F
    F --> G["https://fsc-software.com"]
```

## Rollback considerations

- GitHub Pages deployments are tied to Actions run history; a rollback today means **reverting the offending commit(s) on `main` and letting the workflow(s) redeploy**, or manually re-running a prior successful Actions run from the Actions tab (`Unverified` whether GitHub's current Pages UI exposes a one-click "redeploy this run" affordance — treat as something to check at the time, not assume).
- There is no blue/green or staged-rollout mechanism — every push to `main` goes straight to production for all visitors.
- Given the dual-workflow issue above, a "rollback" could appear to partially fail if only one of the two workflows is reverted/fixed — both should be addressed together.

## What is NOT part of the current deployment

- **`.htaccess` is inert.** GitHub Pages does not read or honor Apache configuration files. The caching, gzip, HTTPS-redirect, legacy-URL-rewrite, and security-header rules in [.htaccess](../../.htaccess) only take effect if this site is ever rehosted on an Apache server. Do not assume any of its `RewriteRule`s (e.g. the `blog-(.+)\.html` → `/blog/blog-$1.html` rewrite) are doing anything on the live site today — that's precisely why the hand-authored meta-refresh redirect stub files (`blog-*.html` at the root) exist as a GitHub-Pages-compatible substitute.
- **`process.php` cannot run.** GitHub Pages serves static files only; see [07-api-and-integrations.md](07-api-and-integrations.md).
- **The wedding-invitation side project's actual deployment target is ambiguous.** [wedding.html](../../wedding.html)'s own Open Graph tags reference `https://phi-linh.xyz/`, a domain different from `fsc-software.com` (this repo's `CNAME`), while `wedding-invitation/README.md` describes it as deployable to "GitHub Pages, Netlify or Vercel as is." `Unverified`: whether `wedding.html` is actually reachable/intended to be reachable at `fsc-software.com/wedding.html`, or whether it's meant to be deployed separately to `phi-linh.xyz` and its presence in this repo's root is just convenient co-location during development. Confirm with whoever owns the wedding domain before assuming either behavior is intentional.
