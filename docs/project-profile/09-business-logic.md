# 09 — Business Logic

This is a marketing website, not a transactional application, so "business logic" here means **the business claims, policies, and workflows the site states about FSC Software itself**, plus the few conditional behaviors that actually exist in code. Everything under "Business rules" is `Confirmed` only in the sense that it is literally what the published site says — it has not been verified against FSC Software's actual internal operations, contracts, or capabilities, and should not be treated as ground truth about the real company without checking with the business owner.

## Confirmed business rules (as published on the site)

From [faq.html](../../faq.html):

- **Pricing**: individual developers quoted from $25/hour; dedicated teams (5–10 engineers) $15,000–$50,000/month; fixed-price projects quoted after a free technical assessment. Claimed savings vs. US/UK/AU local hiring: 40–60%.
- **Company size/locations are inconsistent**: FAQ says Hanoi teams with a 200+ engineer pool; `service-software-development.html` says 300+ developers across India, Vietnam and Romania — see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md) item 19.
- **Team sizing**: from a single specialist up to 10–30 engineer squads; a "typical mid-size engagement" is described as 1 Tech Lead + 3–5 senior devs + 1–2 QA + part-time PM.
- **Engagement models** (three, explicitly named): Dedicated Team (monthly retainer, full team extension), Staff Augmentation (time-and-materials, individual specialists), Fixed-Price Project (scoped deliverables, fixed cost). Stated typical client path: start with Staff Augmentation → graduate to Dedicated Team.
- **Quality process claims**: mandatory PR review, ≥80% unit test coverage requirement on "critical paths", CI blocking merges on failing tests, bi-weekly external code audits for enterprise clients, OWASP guideline adherence, dependency vulnerability scanning, milestone architecture reviews.
- **Time zone / working model**: Hanoi, Vietnam (UTC+7) teams; stated overlap window 8 AM–12 PM EST for US clients; async updates via Slack/Jira/video standups; 24/7 on-call offered as part of maintenance agreements.
- **Onboarding timeline**: 2–4 weeks from first contact to a coding team (Week 1 assessment, Week 2 hiring/contracts, Weeks 3–4 ramp-up); Staff Augmentation placement claimed in 5–7 business days from a "200+ engineer" internal talent pool.
- **Tech stack claims**: React/Vue/Angular/Node.js/Java Spring Boot/Python-FastAPI/.NET Core (web); iOS-Swift/Android-Kotlin/React Native/Flutter (mobile); AWS/Azure/GCP (cloud); Kubernetes/Docker/Terraform/GitHub Actions (DevOps); Python/TensorFlow/PyTorch/Spark/Snowflake/BigQuery (data/AI); Shopify Plus/BigCommerce/WooCommerce (e-commerce).
- **Compliance claims**: HIPAA-compliant healthcare platforms + BAAs, SOC2 Type II readiness, GDPR/CCPA architectures, PCI-DSS Level 1 payment systems.
- **IP/security claims**: client-exclusive code ownership, universal NDAs, client-controlled repos (GitHub/GitLab/Bitbucket), background checks, VPN-only prod access, TLS 1.3, ISO 27001-aligned practices, third-party pentesting.
- **Offshore vs. nearshore positioning**: offshore (e.g. Vietnam) framed as 40–70% savings with larger time-zone gaps; nearshore (e.g. Eastern Europe for EU) framed as 20–40% savings with easier overlap; FSC positions itself as bridging the offshore time-zone gap via overlap hours + senior PMs.

From [case-studies.html](../../case-studies.html) — three case studies, presented without a named client company (generic labels like "FinTech Platform", "E-commerce Platform", "Healthcare Provider" — `Unverified` whether these are real, anonymized, or illustrative/composite engagements):

1. **FinTech platform modernization**: monolith → microservices migration (payment, auth, reporting, notifications, risk scoring, KYC, audit logging) over 3 phases / 14 months, onto AWS ECS → EKS. Claimed results: deployment frequency quarterly→daily, time-to-market 6 months→2 weeks, 68% fewer production incidents, 32% lower infra cost, 4x sprint throughput. Claimed engagement cost $680,000, claimed ROI 350% within 18 months.
2. **E-commerce platform growth**: Shopify Plus migration + multichannel expansion (Amazon, Instagram Shopping, TikTok Shop, Pinterest) + personalization, over 18 months. Claimed results: revenue $5M→$50M, conversion 1.2%→3.1%, AOV +22%, inventory accuracy 87%→99.7%, 99.96% uptime through peak sales. Claimed engagement cost $520,000, claimed ROI 400%+.
3. **Healthcare provider compliance + analytics**: HIPAA remediation (23 control gaps resolved), HL7 FHIR R4 integration across 4 legacy systems, AWS GovCloud migration, population-health analytics, over 3 phases / 22 months. Claimed result (partial, from heading grep): 35% infrastructure cost reduction and clinician administrative time cut from 45 to 18 minutes/patient/day (60% reduction).

## Validation rules (actual code behavior — these are real, not marketing copy)

From [process.php](../../process.php) (the contact form handler — currently unreachable in production, see [07-api-and-integrations.md](07-api-and-integrations.md), but this is the only real validation logic in the codebase):
- `name`, `email`, `subject`, `message` are all required.
- `email` must pass PHP's `FILTER_VALIDATE_EMAIL`.
- `message` length must be between 10 and 5000 characters.
- One submission allowed per client IP per rolling 5-minute window.
- Only `POST` is accepted; anything else is rejected with HTTP 405.

## User journeys (Inferred from site structure, not instrumented/measured)

- **Prospective client journey**: Homepage → a service or solution page (Software Development / E-commerce / IT Consulting, or a vertical page in `solutions/`) → Case Studies and/or FAQ (objection handling: pricing, timezones, compliance) → Contact. This matches the FAQ's framing ("Common questions from enterprise clients about IT outsourcing, pricing, engagement models") and the fact that FAQ/Case Studies/service pages are among the only pages with fully custom, intent-matched SEO titles (see [05-components-and-modules.md](05-components-and-modules.md)).
- **Candidate journey**: Homepage/nav → Careers (`career.html`) → (presumably) an external application channel or Contact — `Unverified` whether `career.html` lists an application form, an email, or an ATS link; not inspected in depth.
- **Returning blog reader**: arrives via search engine at a specific `blog/blog-*.html` post (SEO-optimized with JSON-LD `Article` schema), or via the blog index at [blog/blogs.html](../../blog/blogs.html).

## Conditional behavior / edge cases found in code

- **Old blog URLs**: visiting a legacy root-level `blog-*.html` URL instantly client-side-redirects (`meta http-equiv="refresh" content="0;..."`) to the equivalent `/blog/blog-*.html` URL — preserves old inbound links/SEO rather than 404ing.
- **Rate-limited contact attempts**: a second contact-form submission from the same IP within 5 minutes is rejected with HTTP 429 (would apply *if* the form's backend were reachable — see known issues).
- **"Our Offices" map content bug** (`Confirmed`): all 6 Google Maps embeds on [our-offices.html](../../our-offices.html) point to the same unedited template location — "Hard Rock Cafe", New York (`lat≈40.757, lng≈-73.987`) — rather than any actual FSC Software office. This is a real, user-visible defect worth fixing before treating the Offices page as production-accurate; see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md).

## What's explicitly out of scope / not business logic here

The embedded wedding-invitation project ([wedding-invitation/](../../wedding-invitation/), `wedding.html`) has its own, unrelated business rules (RSVP deadlines, event details, lunar-calendar dates) documented in its own [README.md](../../wedding-invitation/README.md) — not covered here since it is a separate project from FSC Software. See [00-project-overview.md](00-project-overview.md).
