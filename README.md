# Aman Kumar Portfolio

A basketball-themed portfolio built with React, TypeScript, Vite and Tailwind CSS v4, using shadcn/ui primitives plus components from Magic UI and React Bits.

## Start locally

```sh
npm install
npm run dev
```

## Where things live

- `src/data/portfolio.ts`: all copy (profile, skills lineup, experience, projects, education).
- `src/sections/`: one file per section (Hero, Skills, Experience, Projects, Education, Contact).
- `src/components/basketball/`:
  - `ShotOverlay.tsx`: the ball that launches from the hero, stays in the air while you scroll and drops through the hoop at the bottom of the page. It is positioned from the `[data-ball-anchor]` (hero) and `[data-hoop-anchor]` / `[data-hoop-floor]` (contact) elements.
  - `DribbleProgress.tsx`: the small dribbling ball that shows scroll progress.
  - `Basketball.tsx`, `Hoop.tsx`: the SVG artwork.
- `src/components/ui/`: shadcn/ui primitives (Button, Badge, Card).
- `src/components/magicui/`: Magic UI (Number Ticker, Marquee, Border Beam, Shimmer Button, Ripple, Confetti).
- `src/components/reactbits/`: React Bits (Click Spark, Magnet, Shiny Text, Blur Text, Tilted Card).
- `src/lib/game.ts`: the shared scoreboard state (current quarter, points, the final swish).

Smooth scrolling uses Lenis. Visitors who have reduced motion turned on get native scrolling and no autonomous animations.
