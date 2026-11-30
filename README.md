# Supercut Studios, 3D rebuild

Standalone copy of `artifacts/supercut-studios` with a WebGL homepage. The original upload is untouched in `../_orig`.

## Run

    npm install
    npm run dev        # http://localhost:5183
    npm run build      # output in dist/
    npm run typecheck

Add `?static` to the homepage URL to preview the reduced-motion / no-WebGL layout.

## Homepage scroll story

| Chapter | Code |
| --- | --- |
| Cinema lens: assembled, exploded, fly-through, then reassembled at the free-concept section | `src/experience/Lens.tsx` |
| Five curved service screens | `src/experience/Screens.tsx` (copy in `services-data.ts`) |
| Film strip behind the process steps | `src/experience/FilmStrip.tsx` |
| Canvas, lighting, effects | `src/experience/Stage.tsx` |
| Smooth scroll and chapter progress | `src/experience/useScrollStory.ts` |
| Dark theme and layout | `src/experience/experience.css` |

All 3D geometry is generated in code, so there are no model files to host.

## Not included yet

- Lead forms post to `/api/leads`. The Express + Postgres server is still in the original workspace; `npm run dev` proxies `/api` to port 8080.
- The old Playwright tests were not ported. Tests that target the previous hero slideshow no longer apply.
- Host with an SPA fallback so `/insights` and the landing pages resolve on refresh.
