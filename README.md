# VKC Portfolio

Vijay Kumar Chaudhary's developer portfolio. A dark-gold React and Vite site showcasing MERN, secure backend systems, AI workflow automation, real project evidence, and independent development.

**Live portfolio:** [VKC](https://portfolio-seven-omega-mob61802x9.vercel.app/)

## Projects
- **Slack AI Agent:** public demo uses explicitly fictional records; production imagery is cropped and contains no private workspace information.
- **LOGIFORGE:** public Next.js and TypeScript demo with actual project screenshots.
- **Workspace HRMS:** private work; only a descriptive case study is available.
- **EnterpriseOS:** active architecture/development; planned capabilities not claimed as deployed.
- **Beauty Parlour** and all 27 original learning archive entries are preserved. Source buttons are shown only for verified project-specific repositories.

## Run locally
Requires Node 24.x (matched to CI and Vercel).
```bash
npm ci
npm test
npm run dev
npm run build
npm audit
```

## Design and accessibility
Existing black, gold, maroon, Playfair Display and Poppins visual identity. Responsive menus, keyboard focus, reduced-motion support, real work samples, semantic labels and accessible local contact draft flow.

## Deployment and privacy
Vercel builds `dist` from the locked source and rewrites direct application routes, including project detail pages. Local fonts and dependencies avoid unnecessary CDNs; CSP limits executable script origins. The contact form submits directly to the account-owned Formspree endpoint, with provider-hosted spam verification and email notifications. Visitors can instead prepare a local draft and send it through their own email app. The portfolio does not store submissions or claim inbox delivery; Formspree processes and may retain submitted contact information. No sender credentials are embedded in the browser. Do not commit private configuration, personal access tokens, real workspace records, or unreviewed screenshots. Public résumé intentionally omits personal phone/address.

At build time, route-specific title, description, canonical URL and social-preview metadata are emitted as static HTML shells; the UI stays a React SPA. Vercel Web Analytics is available on the existing Hobby plan; production tracking is restricted to known public page views, with no custom events, query strings, hashes or contact data.

GitHub Actions checks the build, tests, dependency audit and pinned Gitleaks scan. `node_modules` and compiled `dist` are not tracked. See [secret prevention](docs/secret-prevention.md).

## Notes
Project statuses are evidence-based and can evolve; private or planned work is explicitly labeled. The public demo does not execute real Slack/provider actions. Keep provider spam filtering enabled, email notifications targeted to the verified owner address, and account limits on the free plan.

### Contact delivery and optional custom backend

Formspree is the default direct-delivery path; the public form identifier is not an API credential. A separate custom backend remains available for future use. To activate the optional Vercel serverless endpoint, configure **server-side only** `CONTACT_MAIL_API_KEY` (Resend), `CONTACT_FROM` (verified sender), `CONTACT_ALLOWED_ORIGIN` (exact production HTTPS origin), `CONTACT_RATE_LIMIT_URL` (Upstash REST endpoint) and `CONTACT_RATE_LIMIT_TOKEN`. The recipient is fixed to the existing professional email. No public browser token is used. The endpoint fails closed on missing config or limiter failure, validates origin/content/size and applies atomic global per-minute/per-day limits. A successful response means provider acceptance, not verified inbox delivery. Verify setup with an authorized test before enabling. Never reuse credentials from another project, and never paste them in chat. No paid plan or provider enrollment was performed.

Optional browser regression tests: install Python Playwright and Chromium, run `npm run build` and `npm run preview -- --port 4199`, then in a second terminal run `python scripts/browser-smoke.py`. The suite exercises route rendering across four viewport sizes, project filtering, the non-sending contact draft, mobile navigation and provider-failure fallback. It does not send email or contact third-party services.
