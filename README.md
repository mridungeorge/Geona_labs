# Geona Labs

Marketing site for Geona Labs — *Applied AI research, proven on the ground.*

A single Next.js 14 App Router project: four public routes, two supporting legal
pages, a facts-only content model, and a motion system that degrades cleanly when
the visitor asks for reduced motion.

No invented customers, logos, benchmarks, uptime figures or testimonials. Every
unknown value is `null` in `src/config/site.ts` (or `data/eval-results.json`) and
the element that would show it is hidden. Values still to supply are listed in
[Before launch](#before-launch).

---

## Stack

| | |
|---|---|
| Framework | Next.js `14.2.35` (App Router, TypeScript strict) |
| Styling | Tailwind CSS `3.4` + CSS custom properties in `app/globals.css` |
| Motion | Framer Motion `11` (entrances) + GSAP `3.15` ScrollTrigger (scroll-linked) |
| Fonts | `next/font/google` — Inter 400/500/600, DotGothic16 400 |
| Deployment | Vercel (static export not used; `next build` output is prerendered) |

Requirements: Node `>= 18.17`.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build; must finish with zero warnings
npm start          # serve the production build on :3000
npm run lint       # eslint-config-next
npm run typecheck  # tsc --noEmit
```

---

## Deploy to Vercel

1. Push the repository to GitHub/GitLab.
2. In Vercel: **New Project → Import** the repo. The framework preset is detected
   automatically; leave build command `next build` and output `.next`.
3. Add an environment variable **before the first production deploy**:

   ```
   NEXT_PUBLIC_SITE_URL = https://your-domain.example
   ```

   This drives canonical URLs, Open Graph images, `sitemap.xml` and `robots.txt`.
   Without it the site falls back to `https://geona-beta.vercel.app`.
   Also set the contact-form variables from `.env.example`:
   `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
4. Deploy, then attach the domain under **Settings → Domains** and update
   `NEXT_PUBLIC_SITE_URL` to the final origin so metadata and the sitemap match.

One API route (`app/api/contact/route.ts`) sends the contact form through Resend.
It validates with zod, has a honeypot field, and rate-limits per IP in memory (per
serverless instance; use a shared store if the form is abused). No database,
analytics or third-party scripts are included.

---

## Where the content lives

`src/config/site.ts` is the single source of truth (evaluation numbers: `data/eval-results.json`; updates: `posts/*.mdx`, `draft: false` to publish). Nothing factual is hard-coded in a
component. Change it there and every page follows:

- `SITE` — name, tagline, description, location, fallback URL
- `VIDEO_SRC` — the background film (one constant)
- `NAV` — the three primary links
- `STATS` — derived from `TRACKS`, `PRODUCTS` and `MODEL.paramsB`, so counts cannot drift
- `TRACKS` — six research tracks: question, first public output, status
- `MODEL` — ISM Control Mapper facts, ticker lines, evaluation table
- `PAPERS` — reports and protocols; `date: null` hides the date
- `PRODUCTS` — CareCert, Carbonly, Exilink
- `ENGAGEMENTS`, `CONTACT`, `FOOTER_LINKS`

### Swapping the background video

Replace the URL in `VIDEO_SRC` (`src/config/site.ts`). Nothing else references it.

The video is lazy: it is mounted only after `window.load` plus
`requestIdleCallback`, so it never competes with fonts, JS or the LCP element.
It is skipped entirely when the visitor sends `Save-Data: on`, when
`prefers-reduced-motion: reduce` is set, or when the connection reports 2G/slow-2G.
The poster underneath is a CSS-only eucalyptus gradient with a 22px dot grid, so
the hero is complete before any video byte arrives.

**Strongly recommended:** host the file yourself (Vercel Blob, S3, Cloudflare R2)
rather than hotlinking a third-party CDN. The current remote file is ~13.7 MB; a
compressed 1080p loop at 2–4 MB will materially improve `total-byte-weight`.

---

## Design system

Tokens mirror the brief exactly and are declared once in `app/globals.css`:

```
--bg #000            --text #fff          --muted #8e8e8e
--pill-dark #28282a  --nav-text #2e2e2e   --trust-border rgba(255,255,255,.4)
--accent #1E4B3C     --accent-light #9fd0bb
```

Cards: `rgba(20,20,22,0.72)`, `backdrop-filter: blur(10px)`, 1px
`rgba(255,255,255,0.16)` border, 16px radius.

Type: Inter for body; display stack
`"BubbledotICG-FinePos", "DotGothic16", "Geist Pixel Circle", monospace` with
tracking `-0.04em` (`-0.08em` below 720px, `-0.09em` below 420px). BubbledotICG
is used only if installed on the visitor's machine; the site ships DotGothic16
(OFL) so the pixel face always renders.

Motion: one easing curve, `cubic-bezier(0.22, 1, 0.36, 1)`, in `lib/motion.ts`.
Header slide, hero stagger, magnetic CTA, scroll reveals with 60ms stagger, stat
count-up, `layoutId` nav indicator, pointer-reactive dot grid, ambient glow drift,
ISM typewriter ticker, route transitions and a focus-trapped mobile sheet. The
header picks up a dark blur scrim once the page starts moving.

A second, deliberately separate layer handles scroll-linked motion
(`components/ScrollFX.tsx`): a mint reading-progress rail, hero copy that drifts
and softens as it leaves, track numbers that counter-drift, hairlines that draw
under each research track, and a slow float on the flagship and form cards. Framer
owns appear-once entrances; GSAP owns scrub effects and drawing. They never share
an element or a property, so the two engines cannot fight.

GSAP is loaded with a dynamic import inside `useEffect`, so it is absent from the
initial bundle and arrives after hydration and the LCP paint. All of it — including
the progress rail and track rules — is disabled under
`prefers-reduced-motion: reduce`, and the parallax only binds at `min-width: 768px`.

Accessibility: semantic landmarks, real links and buttons, `aria-current="page"`,
`aria-expanded` on the menu trigger, visible `focus-visible` rings, 44px minimum
touch targets, `lang="en-AU"`, and body text at or above 4.5:1.

---

## Identity

The mark is a **G with one measured arc**: the ring of the initial, with a single
mint segment standing in for the part being read. It says the name rather than the
metaphor, and it is the only direction that stayed clean at 16px without a
simplified variant.

- `components/LabMark.tsx` — the mark used in the header and footer (38px / 32px)
- `app/icon.svg` — favicon: the mark on a dark tile so it survives light browser chrome
- `app/opengraph-image.tsx` — the social card embeds the same SVG
- `brand/mark-orbit.svg` — on dark
- `brand/mark-orbit-inverse.svg` — on light
- `brand/preview-v3.html` — letter marks: Orbit (chosen), Block, Contour, Meridian
- `brand/preview-v2.html` — earlier core-sample directions, kept as a record
- `brand/preview.html` — round one, kept as a record
- `brand/header-test.html` — header application tests

The marks were drawn as vectors directly rather than generated. If you want to
explore AI concepts before locking anything, the best open-source option is
[`Nutlope/logocreator`](https://github.com/Nutlope/logocreator) (MIT-style OSS,
Next.js, FLUX.2 on Together AI, SVG export) — clone it, add `TOGETHER_API_KEY`, and
run `pnpm dev`. It produces concept art, not production vectors; redraw the winner
in **Penpot**, **Graphite** or Inkscape before it goes near the site.

`brand/` is a working folder, not part of the build. Nothing there is served.

## Verification

Measured against the production build (`next start`) with Lighthouse, mobile
emulation unless noted:

| Route | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| `/` | 96 | 100 | 100 | 100 |
| `/` (desktop preset) | 100 | 100 | 100 | 100 |
| `/research` | 97 | 100 | 100 | 100 |
| `/products` | 95 | 100 | 100 | 100 |
| `/contact` | 98 | 100 | 100 | 100 |

Performance varies a few points between runs on this machine; everything stays
inside the 90+ target. The scroll layer is the reason `/research` is worth
re-checking after any motion change — GSAP is deferred to an idle slot after
`load` so it does not enter the blocking window.

Also checked: no horizontal overflow at 320 / 390 / 768 / 1024 / 1280 / 1440 /
1920; home occupies exactly one viewport at 1280×800, 1440×900 and 390×844;
mobile menu opens, traps focus, closes on Escape and restores focus; contact form
validates in the browser and refuses to pretend it sent anything; reduced-motion
runs show no video and no entrance animation.

---

## Where this departs from the brief

Each of these was a deliberate call, not an oversight:

1. **Inactive nav links are `#6b6b6b`, not `#2e2e2e` at 50% opacity.** A literal
   `opacity: 0.5` on white lands near 1.9:1, which cannot pass 4.5:1 at any font
   size used here. The lightness ramp reproduces the intended visual hierarchy
   while staying readable.
2. **The background film also runs on inner pages**, dimmed with
   `rgba(0,0,0,0.62)`, so the site reads as one continuous surface.
3. **`/privacy` and `/responsible-ai` exist** so the footer links resolve. The
   brief named them but not their routes; neither is in the primary nav.
4. **Placeholder profile links are plain text, not dead anchors.** A `href="#"`
   would be a fake link; the label and value are shown until a real URL exists.
5. **Inner-page hero blocks (eyebrow, H1, lede) do not animate in.** They are the
   LCP element; animating them from `opacity: 0` costs real paint time on slow
   connections. Below-fold sections still reveal on scroll.
6. **At 320×568 the home page scrolls** (≈891px of content). The single-viewport
   rule holds from 390×844 upward; at 320px the four stats in a 2×2 grid plus the
   hero cannot fit 568px without shrinking type below a readable size.

---

## Before launch

- [ ] **Video rights.** Confirm the current film is licensed for commercial use,
      or replace `VIDEO_SRC`. Then host it yourself and compress it.
- [ ] **BubbledotICG-FinePos licence.** The display stack names it first, but the
      font is not shipped. If you want it to render for every visitor, buy the
      commercial licence and self-host the `.woff2`; otherwise delete it from the
      stack and let DotGothic16 carry the design (OFL, already bundled).
- [ ] **Supply the unknown values** (all `null` today, hidden until set):
      `CONTACT.email`, `CONTACT.security`, `CONTACT.abn`, `CONTACT.responseTime`,
      LinkedIn `href`, CareCert `pricing`, model licence (`MODEL.facts`), `PAPERS`
      dates, `data/eval-results.json` numbers plus `evalSet`/`method`/`runDate`,
      and confirm the `ABOUT` copy and name.
- [ ] **Set the contact-form env vars** (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`,
      `CONTACT_FROM_EMAIL`) in Vercel and verify the sender domain in Resend.
- [ ] **Confirm the CareCert data-handling line** — “Sydney region; no participant
      data by design” is a factual claim about a live product and must be verified
      before publishing.
- [ ] **Confirm the product one-liners** for Carbonly and Exilink against what the
      products actually do today.
- [ ] **Set `NEXT_PUBLIC_SITE_URL`** in Vercel (see above) and re-check
      `/sitemap.xml`, `/robots.txt` and the Open Graph card.
