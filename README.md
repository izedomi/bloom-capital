# Bloom Capital website

Marketing site for Bloom Capital, a renewable energy crowdfunding platform for Nigeria. Built from the "Bloom Capital redesign mockup" design canvas.

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- No Tailwind; styles live in `src/app/globals.css`
- Every page is prerendered as static HTML, so hosting on Vercel's free tier is fine

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, stats, returns calculator, how it works, open projects, business band, testimonials, FAQ teaser |
| `/invest` | For investors |
| `/business` | For businesses, with the funding application form |
| `/projects` | All projects, with sector filter and sort |
| `/projects/[slug]` | Project detail with photo gallery and lightbox (6 projects, prerendered) |
| `/faq` | Questions by topic |
| `/sitemap.xml`, `/robots.txt` | Generated. Preview deployments are set to `Disallow: /` |

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test the production build instead, run `npm run build` and then `npm start`.

## Deploy to Vercel

**Option A: from GitHub (recommended)**

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. Vercel detects Next.js; keep the default settings.
3. Click **Deploy**. Each later push to the main branch redeploys, and each pull request gets a preview URL.

**Option B: from your computer**

```bash
npx vercel        # first run links the project and makes a preview deployment
npx vercel --prod # production deployment
```

### Environment variables

None are required. Optional:

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your custom domain, e.g. `https://bloomcapital.ng`. Used for the sitemap, robots.txt and social-share links. If it isn't set, Vercel's production URL is used. |

## Where to change content

- Projects, FAQ answers and contact details: `src/lib/data.ts`
- Testimonials: passed as props to `<TestimonialsSection>` on each page in `src/app/**/page.tsx`. The card itself is `src/components/Testimonials.tsx`. Set `photo` on an item to show a picture in place of the initials.
- Photos: `public/images/`

## Before going live

1. **Placeholders.** Text in square brackets is placeholder content from the mockup and needs real values. Examples: `[X]%`, `[Name]`, `[City]`, `[hello@bloomcapital.ng]`, `[Licence / regulator…]`, `[CONFIRM]`. Find them all with `grep -rn "\[" src/app src/lib`.
2. **Forms aren't connected.** The newsletter and business application forms check what's typed, then tell the visitor that nothing was sent (`src/components/NotConnectedForm.tsx`). Connect them to a Server Action, an email service or a CRM before launch.
3. **Placeholder links.** "Log in", the app-store buttons, the legal links and the project documents point to `#…` anchors.
4. **Testimonials.** Use only real, consented quotes.
5. **Regulatory wording.** The risk wording is a placeholder. Have it checked against SEC Nigeria crowdfunding rules.
