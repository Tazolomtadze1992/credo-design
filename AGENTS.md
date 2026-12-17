# Credo design system

Next.js, React, TypeScript, plain CSS variables. See README.md for the folder map.

## Where the project stands

Phase 1 (done, 17 Dec 2026): a 1:1 copy of the existing MyCredo system. Nothing was redesigned.
Phase 2 (next): give it roles, rules and decisions, like credo-motion. `docs/audit.md` is the input.
`docs/components-audit.md` (17 Dec 2026) is the newer verdict on the components.

## Decided by the user

- 17 Dec 2026: Inter is the only font (decision 14 in `docs/audit.md`). It replaces Helvetica Neue and Noto Sans
  Georgian. Inter has no Georgian letters, so the device's own font draws them: don't add a Georgian webfont.
  The device fonts are named in `--font-sans`, SF Georgian first: left to choose, Chrome took Helvetica ("some fonts are arial some inter").
- 17 Dec 2026: no decisions without the user. The colour roles in `docs/audit.md` wait for them.
- 17 Dec 2026: filled button labels are in capitals, Georgian too ("Use capitals"). `Button` draws them, so type labels in
  normal letters. Use `system/lib/capitals.ts`, not CSS `text-transform`: some browsers skip Georgian. `TextLink` stays in normal letters.
- 17 Dec 2026: the documentation site is mostly white, grey and black in both themes, with colour "in some cases [...] without
  overdoing it", like credo-motion's overview. Its frame has none: sidebar, selected rows, tabs, links, text, lines, backgrounds.
  Colour is for pictures of Credo's parts, charts, ticked boxes, swatches, previews, the logo, and pass, careful and fail.
  The variables are at the top of `app/docs.css`: the greys have chroma 0, and `--tint` is the one blue.
- 17 Dec 2026: the site's sidebar follows Linear ("font sizes and weights, icon sizes and weights, label sizes and dropdowns,
  all the things"). The measurements are above `.side` in `app/docs.css`. Icons centre on one line and labels start on another.
  The order is decided too ("Apply this order"): Overview alone,
  Foundations, Components with Recipes last, Templates, Prototypes, small to big. Research and Resources are pinned to the bottom. Foundations and Components are open by default, the others closed
  ("let foundations and components be open by default others closed"), except the one the page is in.
  Search and create sit beside the logo, like Linear. The create button only holds the place for creating a prototype later.
- 17 Dec 2026: Menu (the old Dropdown) is retired: "we don't have this in app remove this". Don't propose it again. 35
  components are left.
- 17 Dec 2026: the 57 components become 36 ("Go with 36"). Decided: which components stay, which merge and into what,
  which become recipes, and that Tooltip is retired. Still proposed: what changes in the ones that stay, the new names, the
  parts to add. `content/component-plan.json` holds it all; the site shows it at `/components/`.
- 17 Dec 2026: the primitives (`p-*`, 135 colours) are Credo's real ones and stay ("please use them"). Checked against the user's
  Figma variables: every name and value matches, spacing and radius too. They are for reference: components
  use the theme ramps, as in Credo's Figma, where the user saw a component's colour named "Like Secondary/500". A page comparing ramps
  built from the primitives was made and dropped ("Delete the page"): don't propose that again. The ramps' values aren't checked
  against Figma yet.
- 17 Dec 2026: "credo does not have darkmode". Don't design, check or propose anything for a dark Credo app. The system
  has one set of values ("Remove dark mode"); a test keeps it so. This site's own dark theme is separate and stays. So does the dark
  look of the dashboard prototypes, in `prototypes/web-dashboard/dark.css`: the user hasn't decided about that one. Desk, the web dashboard's redesign, has both themes and a switch in its sidebar, asked for by the user.

## Built, waiting for the user

- 17 Dec 2026: the 36 are built, at the user's request. 14 merged as props, 6 are recipes (`demos/recipes/`, `/components/recipes/`), Tooltip is
  gone. With Menu retired, 20 are `ready` and 15 are still `change`: the plan's `left` says what remains. The new names, the new props and the
  looks marked "from the screens, proposed" are proposed. `docs/components-36.md` lists every old → new name and prop,
  and the choices the user may reverse.
- 17 Dec 2026: two Figma flows are prototypes (`prototypes/`, `/prototypes/`) and the last screen of a flow is a template
  (`system/templates/StatusScreen.tsx`, `/templates/`). What they showed is in `docs/screens.md`, all proposed.
- 17 Dec 2026: the web bank's main page is copied 1:1 in `prototypes/web-dashboard/`, as the start of its redesign. It has
  its own parts and icons, and uses only Button and Divider from the system. Its data is made up: never put real account
  data from mycredo.ge in the project.
- 17 Dec 2026: the redesign of that page is Desk, in `prototypes/web-dashboard/redesign/` ("just leave desk and work on it"), shown alone and
  full size with DialKit: no free canvas, and the switcher to today's page is gone ("remove this today desk thing"). It must show everything today's main page shows: a design that was
  "just dashboard of operations" was turned down. One exception, by the user: templates (შაბლონები) are only
  in the transfer card, not on the page. Not final. Notes: `docs/dashboard-redesign.md`.
  Decided for it: the greys are neutral ("Go neutral"), with the blue-tinted ones kept as a dial ("keep tint version in dialkit too"), and
  Wealthsimple's web app is its foundation: "use this screen as design foundation please. colors, containers, its glassy look, ctas, nav
  everything basically". How that was applied is proposed. What was measured from that screen is in the notes.
  It lives in `variants/desk/`; shared values are in `base.css`, parts in `parts/`.

## Research

`docs/research/README.md` is the way in: ten proposals and the big ideas from Atomic Design, Apple, Vercel, Linear,
Airbnb, Spotify, Stripe and others, then one file per source. It was studied for credo-motion on 27 Nov 2026, so its
fit marks, file paths and component names are credo-motion's. Cite finding ids when proposing something from it. The data
is `content/research/*.json`; after editing it run `npm run research`.

## Rules for working here

- A rule is **decided** only when the user decided it. Anything from an audit or an agent is **proposed** until then.
  Follow decided rules without asking; raise proposed ones first. Never delete a rule: mark it as replaced.
- Product styles live in `system/`. Site styles live in `app/docs.css`. Don't mix them.
- Change a token in `content/*.json` and `system/tokens.css` together; `npm test` fails if they drift.
- A component is its file in `system/components/`, its section in `system/components.css`, its entry in
  `content/components.json`, its line in `content/component-plan.json` and its example in `demos/`. Change them together.
- A control smaller than 44px joins the "Tap area" list at the end of `system/components.css`. Spoken labels are props with a
  Georgian default.
- The 22 old names (merged, recipe, retired) are gone from the code. Don't bring one back: add a prop to the component
  that took it in. Old page addresses redirect; `content/moves.mjs` works out where to.
- A recipe is an example in `demos/recipes/`, not a component. A recipe part with its own styles lives in
  `system/recipes/` and `system/recipes.css`.
- A template is a whole screen with a fixed order: `system/templates/` and `system/templates.css`.
- Parts in `prototypes/parts/` are not in the system. Don't move one in without the user. Where a Figma screen draws a
  component differently, the override is one line in `prototypes/prototypes.css` under "Where the screens differ".
- Each guideline in `content/components.json` has a `from`: `original` (the copied site), `user`, `proposed` or `note`. A new one is
  `proposed`, which shows a tag on the page, until the user decides it: then it becomes `user`.
- Tone is `success | warning | error | info` (`system/lib/tone.ts`). `onChange` gives the new value.
- A component's plan is `ready` only when its `left` is empty; `npm test` checks it.
- `reference/pages.json` is the saved original. Never edit it. `npm run parity` compares against it; once phase 2 starts,
  the differences it lists should be the ones we chose. Moved and changed component pages are expected; it fails only
  when another page differs or a moved page has nowhere to go.
- Some values in the original were guessed, not read from Figma (look for "inferred", "assumed" and "not read" in
  `content/components.json`). Check Figma before building on them.
