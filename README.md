# Malek Ewila — Web Developer Portfolio

A one-page personal portfolio built with Next.js 16 (App Router), React 19, TypeScript, and
Tailwind CSS v4. The design language is modern editorial with a Swiss-inspired structure:
Bebas Neue carries the display voice (the name, section titles, large numerals), Inter carries
every paragraph, label, and control, and a shared hairline-and-number masthead ties the
sections into one rhythm. The palette comes from the profile photograph: warm off-white and
navy carry the page, while cloud blue and leaf green stay as restrained accents.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script              | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the development server     |
| `npm run build`     | Create a production build        |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | Run ESLint                       |
| `npm run typecheck` | Run the TypeScript compiler      |

## Configure before deploying

1. **Contact email (required).** `site.email` in `lib/site.ts` is `null`, so the Contact section
   shows a clearly marked placeholder instead of a guessed address. Set it to a verified
   professional email and the section switches to a working `mailto:` button — no other change
   is needed.
2. **Name and wordmark (confirmed).** `site.name` in `lib/site.ts` is "Malek Ewila", confirmed by
   the owner. The hero splits it into first and last name (the last name carries the
   hand-drawn circle), so keep it as exactly two words.
3. **Site URL.** Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the
   production domain so canonical and Open Graph URLs resolve correctly.
4. **Social preview.** `public/og.png` (1200×630) is referenced by the Open Graph and Twitter
   metadata. Replace it if you want a different preview image.

## Project structure

```
app/
  layout.tsx       Fonts (Bebas Neue + Inter), metadata, Open Graph, viewport
  page.tsx         Section composition and skip link
  globals.css      Tailwind v4 theme tokens, base styles, motion
  not-found.tsx    404 page in the same visual style, with a link back home
  icon.svg         Favicon monogram
components/
  site-header.tsx  Sticky header, wordmark, profile avatar, mobile menu (server-rendered)
  section-header.tsx  Shared masthead: hairline rule + Bebas index + section title
  hero.tsx         Intro line, giant name with hand-drawn circle, tagline, CTAs, portrait
  about.tsx        Short introduction and five-step approach
  projects.tsx     Editorial project list with live-site links
  contact.tsx      Navy contact panel with email CTA / placeholder
  site-footer.tsx  Wordmark, section links, dynamic copyright year
  icons.tsx        Small inline SVG icons
lib/
  site.ts          Name, role, description, email, URL, navigation
  projects.ts      Project copy, stack lists, live URLs, screenshot imports
public/
  images/profile.webp          Supplied photograph, converted to WebP without cropping
  images/projects/*.webp       Screenshots captured from the four live deployments
  og.png                       Social preview image
```

## Content notes

- The four projects are presented as **selected independent work**, not client engagements.
- **Maison Étoile** is labelled as a fictional hotel prototype everywhere it is described, and
  its description states that checkout is simulated and no real payment is taken.
- **Grey Barnacle** is described as a fictional illustration workshop studio, matching the
  project's own README.
- Project screenshots are real captures of the live deployments listed in `lib/projects.ts`.
- No phone number, social accounts, testimonials, business metrics, or employment history are
  published. Only the three section links (About, Projects, Contact) appear in the navigation.

## Accessibility and motion

- Semantic landmarks, a skip link, labelled sections, an accessible mobile menu and visible
  focus rings for both light and dark sections.
- Bebas Neue is a display-only, uppercase, single-weight typeface: it is reserved for short
  display elements (name, section titles, numerals). All paragraphs, descriptions, and controls
  use Inter. The hand-drawn circle around the surname is an SVG hidden from assistive
  technology; the name itself remains plain text inside the `h1`.
- The mobile menu is a native `<details>` disclosure, so it opens, closes and reports its
  expanded state with or without JavaScript. A small inline script adds link-click closing,
  outside-click closing, Escape-to-close with focus returned to the toggle, and closing when the
  viewport widens to the desktop layout. No React client components are needed, so the page
  ships no hydration work.
- Images have descriptive alternative text (the header avatar is decorative and hidden from
  assistive technology).
- Motion is limited to a short fade-and-rise on load and a gentle scroll-linked reveal for
  sections. Both are skipped under `prefers-reduced-motion: reduce`; browsers without
  scroll-driven animation support simply show content statically.
