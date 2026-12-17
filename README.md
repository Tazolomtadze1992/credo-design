# Credo design system

The existing MyCredo design system, rebuilt 1:1 from the version a Credo designer documented at
[credo-design.vercel.app](https://credo-design.vercel.app) (copied 17 December 2026). It is the starting point:
roles, rules and decisions come next, the way we did it in credo-motion.

## Run it

```bash
npm install
npm run dev
```

Opens on http://localhost:3210.

## Where things are

| Folder | What it holds |
| --- | --- |
| `system/` | The design system: `tokens.css`, `components.css`, `icons.ts`, one file per component (36), exported from `@/system` |
| `system/recipes/` | Parts that only a recipe uses (`News`, `HomeHeader`), with `system/recipes.css` |
| `system/templates/` | Whole screens with a fixed order (`StatusScreen`), with `system/templates.css`. Shown at `/templates/` |
| `prototypes/` | Two real flows built with the system: auto loan and international transfer. Shown at `/prototypes/` |
| `prototypes/web-dashboard/` | The web bank's main page, copied 1:1 from mycredo.ge. At `/prototypes/web-dashboard/`, alone and full size at `/prototypes/web-dashboard/full/` |
| `prototypes/web-dashboard/redesign/` | Desk, the proposed design for that page, full size with DialKit. At `/prototypes/web-dashboard/redesign/full/`. Why: `docs/dashboard-redesign.md` |
| `content/` | The catalogue: components, colours, type, spacing, radius, shadows, gradients, Apple HIG notes |
| `demos/` | One live example per component. The same file is shown in the Code tab |
| `demos/recipes/` | The six recipes: fixed arrangements of components, shown at `/components/recipes/` |
| `site/`, `app/` | The documentation site. `app/docs.css` styles the site only, never the product |
| `reference/` | The original site's pages, saved so we can always compare |
| `content/research/`, `docs/research/` | Research from credo-motion: the data behind `/research`, and the same in Markdown for agents |
| `content/component-plan.json` | What happened to each of the 57 old components and what is left. Shown at `/components/` |
| `content/moves.mjs` | Where each old page address goes now. `next.config.mjs` turns it into redirects |
| `docs/components-36.md` | Old → new names and props, the choices made while building, what is left |
| `docs/components-audit.md` | The component audit behind that plan |
| `docs/screens.md` | What rebuilding those two flows taught us |
| `docs/audit.md` | Fable's audit of the existing system, with proposed roles and open decisions |

## Checks

| Command | What it proves |
| --- | --- |
| `npm test` | Documented values match the stylesheet; each component has source, styles, an example and an export; no old name is left; `ready` means nothing is left |
| `npm run typecheck` | Component props are used correctly |
| `npm run research` | Rewrites `docs/research/` after `content/research/*.json` changes |
| `npm run build`, then `npm run parity` | Page by page, what differs from the original. Component pages that moved or changed are expected (`-- --list` names them) |

## Known gaps in the original

Still only in Figma: 210 of 285 icons, card artwork, avatars and flags.
