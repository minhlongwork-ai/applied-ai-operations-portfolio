# Applied AI & Operations Product Builder

A bilingual, recruiter-focused portfolio for Applied AI, AI Automation, AI Solutions, and AI Product Engineering roles.

The site presents practical AI products, automation workflows, and full-stack systems through four evidence-led case studies. English is the default locale and every public page has a Vietnamese equivalent.

## Stack

- Next.js App Router with TypeScript
- Tailwind CSS v4 and semantic CSS tokens
- Motion for focused entrance, reveal, and hover interactions
- `next/image` and static generation
- Playwright and axe-core for end-to-end accessibility checks

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route redirects to `/en`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run test:e2e
npm run build
npm run check:links
python3 scripts/verify-cv.py
```

## Content and routes

- Typed bilingual content: `src/content/site-content.ts`
- Public project evidence: `public/images/projects`
- Editorial hero asset: `public/images/editorial`
- Home routes: `/en` and `/vi`
- Case studies: `/en/work/[slug]` and `/vi/work/[slug]`

The Manufacturing Resource Audit evidence is published under the anonymized EcoLedger identity. The source PDF is intentionally not exposed in v1.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the final public origin when deploying outside Vercel. On Vercel, the application can derive its preview origin from `VERCEL_URL`.

```bash
npx vercel
```

Version 1 intentionally has no analytics, custom domain, or contact backend. Locale-matched English and Vietnamese CVs are available from the site.
