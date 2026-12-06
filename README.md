# Prem Gore — portfolio

Personal site of Prem Gore: security researcher at Consistent System, former full-stack developer, freelance web developer.

**Design idea: "the builder's drawing, marked up by a breaker."** The page is white engineering paper with a violet grid and black ink linework, and the orange markup is the pentester's annotations on top of it. That's the developer-to-security story told visually. Palette: white `#FFFFFF`, ink `#17141F`, violet `#6B3FF5`, orange `#FF5B14`, lilac `#F4F0FF`.

- **Hero:** a live Three.js lattice. An orange scan plane sweeps through it and flags hidden "findings". The globe follows the cursor.
- **About:** story, timeline (education, SunRayz, Consistent System), what I work on now, toolkit.
- **Projects:** one list for everything. InfoSec Bank and the Consistent System website are featured, then SensAI/PATH360, FinEd, Real Estate, School Management and the XSS cheat sheet, each tagged Security, Client work or Web app.
- **Cyber Track:** a fixed blog panel that links to the blog, with no post titles, so it never needs updating when a new post goes out.
- **Services:** freelance offer.
- **Contact:** a form (via Resend) plus a working terminal easter egg (`help`, `whoami`, `ls`, `hire`…).

Stack: Next.js 15 (App Router), TypeScript, Tailwind CSS 3, React Three Fiber, Framer Motion. Fonts are self-hosted (Archivo variable, IBM Plex Mono), so there are no Google Fonts requests.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a new GitHub repo, for example `codeprem10/portfolio`.
2. On vercel.com, choose **Add New → Project** and import the repo. Vercel detects Next.js, so no settings need changing.
3. (Optional, for the contact form.) Under **Settings → Environment Variables**, add:
   - `RESEND_API_KEY`: from resend.com (the free tier is enough)
   - `CONTACT_TO`: `prem.explore@gmail.com`
   - `CONTACT_FROM`: only needed after you verify your own domain in Resend
   Without these, the form tells visitors to email you directly. Nothing breaks.
4. Deploy. To reuse your old address, open the old `prem-portfolio` project in Vercel and connect this repo to it, or move the domain across.

If your final URL isn't `prem-portfolio-phi.vercel.app`, update it in `app/layout.tsx`, `app/robots.ts` and `app/sitemap.ts`.

## Updating content

Everything text-based lives in **`lib/content.ts`**: timeline, projects, services, skills and links. Edit it and redeploy.

- **Add a project:** add an object to `projects` in `lib/content.ts` (kind: "Security", "Client work" or "Web app").
- **Your portrait:** `public/prem.jpg` (shown as the original photo).
- **Social share image:** `public/og.png` (1200×630).
- **Blog link:** `profile.blog` in `lib/content.ts`.

## Built-in quality

- Security headers: HSTS, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy, set in `next.config.mjs`.
- Contact API validates input, escapes HTML in emails, and has a bot honeypot.
- `prefers-reduced-motion` is respected: the 3D scene renders still and the entrance animation is skipped.
- A static SVG fallback appears when WebGL isn't available.
- The 3D bundle is lazy-loaded on the client only.
- Includes a skip link, visible focus states, a sitemap, robots.txt and Open Graph tags.
