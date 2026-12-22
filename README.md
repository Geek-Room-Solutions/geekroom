# Geek Room

The website for **Geek Room**, a community of developers, students, founders, and technology enthusiasts. Explore upcoming events, discover community initiatives, meet the team, and connect with Geek Room.

[Website](https://geekroom.co.in) · [LinkedIn](https://www.linkedin.com/company/geekr00m/) · [Instagram](https://www.instagram.com/geekroom__/)

## Overview

- Event catalogue with category filters, individual event pages, and registration links.
- Community highlights, team profiles, speakers, and partner showcases.
- Contact form opens a prefilled email draft.
- Responsive layouts, scroll-driven animation, and optional 3D decoration.
- Generated sitemap, social preview images, and a custom 404 page.

## Technology

- **Application:** Next.js 15 App Router, React 19, and TypeScript.
- **Styling:** Tailwind CSS v4.
- **Animation:** GSAP, Motion, and Lenis.
- **3D:** Three.js, React Three Fiber, and Drei.

## Local development

Use Node.js 20 or later and npm. The repository includes `package-lock.json`; use npm to keep dependency resolution consistent.

```bash
git clone https://github.com/Geek-Room-Solutions/geekroom.git
cd geekroom
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

### Available commands

- `npm run dev` — start the development server.
- `npm run build` — create a production build.
- `npm run start` — serve the production build after building.
- `npm run lint` — run ESLint.

## Project structure

```text
public/images/             Brand, event, team, speaker, and partner assets
src/
  app/                     Pages and metadata
    case-studies/[slug]/   Individual case study pages
    event/[slug]/          Individual event pages
    partners/wayzyy/       Wayzyy partner page
  components/
    about/                 About page sections
    case-studies/          Bespoke case study layouts
      shared/              Pieces the story layouts share: headings, figures, winner chapter
    contact/               Contact form components
    events/                Event listing and ticket components
    home/                  Homepage sections
    layout/                Navigation and footer
    motion/                Scrolling, transitions, and deferred decoration
    three/                 3D visuals
    ui/                    Shared interface components
  data/
    caseStudies.ts         Case study catalogue (list, metadata, link previews)
    events.ts              Event catalogue and related helpers
    site.ts                Community content and site configuration
  lib/                     Shared motion and visual utilities
```

## Pages

- `/` — community homepage.
- `/about-us` — story, milestones, team, and community reviews.
- `/case-studies` — partner case studies.
- `/case-studies/[slug]` — an individual case study.
- `/event` — event catalogue and category filters.
- `/event/[slug]` — event details and registration.
- `/partners/wayzyy` — Wayzyy partnership details.
- `/brochure` — community brochure.
- `/contact-us` — enquiry form and contact channels.
- `/thank-you` — contact acknowledgement.

## Updating content

Edit community content, navigation, speakers, partners, and FAQs in `src/data/site.ts`.

To add or update an event:

1. Add its image to `public/images/events/`.
2. Add or edit its entry in `src/data/events.ts`, following the existing event type and entries.
3. Use a unique slug and check dates, category, image path, and registration links.
4. Review the event catalogue and individual event page locally.

To add a case study:

1. Add its posters and images to `public/images/case-studies/`, each named after the study, such as `vibe-a-thon-poster.webp`.
2. Add its entry to `src/data/caseStudies.ts`. The case studies list, sitemap and link-preview images pick it up from there.
3. Studies without a bespoke layout use the default page in `src/app/case-studies/[slug]/page.tsx`.
4. For a bespoke layout, add a component under `src/components/case-studies/`: a single file such as `QuarterInReview.tsx` for a small layout, or a lowercase folder named after the study, such as `vibeathon/`, entered through its `index.tsx`, for a larger one. Reuse the pieces in `shared/` instead of copying them; keep only what is specific to the study in its own folder. Keep long copy in `src/data/<study>.ts`, then add a branch for the slug in the case study page.

Event pages and the sitemap use the shared event catalogue. Content is maintained in source files; this repository currently has no database configuration or `db:seed` command.

## Design and accessibility

The visual system pairs a paper background (`#eeece6`) with dark ink (`#0d0e0c`) and signal orange (`#ff5a1f`). Typography uses Anybody, Schibsted Grotesk, and JetBrains Mono.

Motion supports reduced-motion preferences. Decorative WebGL content is deferred on eligible desktop screens, while smaller screens retain a static hero graphic. Navigation includes a visible-on-focus skip link and a mobile menu with Escape handling, focus containment, and scroll locking.

## Validation and deployment

Before submitting changes:

```bash
npm run lint
npm run build
```

Check affected pages at mobile and desktop widths, keyboard navigation, reduced-motion behavior, and event links. For contact form changes, verify that the email draft contains the entered details.

Vercel (the Geek Room team's `geekroom` project) deploys every push to `main` to
www.geekroom.co.in (geekroom.co.in redirects there) and every pull request to a preview URL.

## Contributing

Keep changes focused and include a clear description of the behavior or content being updated. Follow the existing TypeScript, component, and styling conventions, run the checks above for code changes, and include screenshots for visible interface changes.

For community enquiries and partnerships, contact [team@geekroom.co.in](mailto:team@geekroom.co.in).
