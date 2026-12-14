# Nishang Lingalwar Portfolio

A personal portfolio built with Next.js, React, Tailwind CSS, and Framer Motion. The design uses warm ivory, charcoal, lime accents, large typography, and original photography.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run lint` and `npm run build` to validate changes.

## Current page structure

`components/portfolio/portfolio-page.tsx` composes the active design:

- `site-header.tsx`: sticky navigation, mobile menu, active section, and scroll progress.
- `hero.tsx`: animated introduction, portrait interaction, and scrolling technology strip.
- `selected-work.tsx`: project filters, expandable details, and hackathon work.
- `work-visual.tsx`: interactive, illustrative project diagrams. These are system illustrations rather than project screenshots or live analytical results.
- `profile-sections.tsx`: about, education, career accordion, keyboard-accessible skills selector, achievements, contact, and footer.
- `components/ui/reveal.tsx`: shared scroll entrance animation.

## Content and assets

Career, project, skills, education, achievement, and contact records live in `data/portfolio.ts`. Short project introductions and visual treatments live in `selected-work.tsx`; personal introductions live in `hero.tsx` and `profile-sections.tsx`.

Global styles and responsive layouts are in `app/globals.css`. Metadata is in `app/layout.tsx`. Portraits, favicon, and sharing preview are in `public/`; the app icon is in `app/icon.svg`.

The portfolio respects the visitor’s reduced-motion preference. Contact links use email, LinkedIn, and GitHub directly; copying the email address uses the browser clipboard when available.
