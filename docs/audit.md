# MyCredo design system: audit

Written 2026-12-17. Input for the next phase: giving the copied system roles, rules and decisions.

> 17 Dec 2026, later: the Credo app has no dark mode, and the dark values are removed. Skip everything below about dark: the dark
> columns, section 1.5 and decision 11. The primitives are confirmed against Figma and stay.

## How to read this

- **What was audited.** The site a Credo designer built from the Figma library (credo-design.vercel.app): its catalogue (`data.json`), its stylesheet (`site.css`, the `.mc-*` component styles, lines 455 to 2620) and its component markup. Not the Figma file itself, and not the new Next.js copy.
- **Measured, not eyeballed.** Every count comes from a script over those files. The scripts are throwaway and sit in the session scratchpad (`/private/tmp/claude-501/s/531552003287/scratchpad/audit/`); a reboot can clear them. Section 8 lists what each one counts.
- **Three kinds of statement.** *Measured* is a fact about the files. *Decided in credo-motion* is a rule the user already made in the Credo Motion Lab project, cited with its file and date. **Proposed** is a suggestion of mine. Nothing proposed is decided until the user says so.
- **Token and class names** are written as in the source: `secondary-500` is a colour token, `.mc-btn` a class, `Button` a component.

## The short version

| Area | Measured |
|---|---|
| Colour tokens | 233 defined. 98 are theme tokens, 135 are "primitives". Components use 71. All 71 are theme tokens. No primitive is used anywhere. |
| Colour jobs | 10 different tokens draw neutral text. 6 draw lines. 5 different looks mean "selected". 5 mean "disabled". |
| Contrast | 84 colour pairs that components really draw were checked. 55 miss their target in light, 31 in dark. Main text always passes. |
| Dark theme | 149 of 233 tokens have no dark value. 14 of those are theme tokens, and components use 13 of them. 3 clear bugs: the tooltip, the pressed primary button, blue text. |
| Type | 19 styles defined. They hold 16 different value sets (3 pairs are identical). 5 styles are never used. 15 of 95 text rules match no style. |
| Small text | 32 of 95 text rules are 12px or smaller. 5 are 10px. |
| Spacing | 17 steps defined, 7 used. 143 uses of a token, 10 off-scale literals. |
| Radius | 8 defined, 7 used. "Pill" is written three ways (32px, 40px, 999px). |
| Shadows | 6 defined, 2 used. |
| Components | 58 catalogue entries: 57 components and Icon. 38 are interactive. |
| States | Of the 38: 2 have a pressed state, 8 hover, 5 a keyboard focus ring, 8 disabled, 0 a drawn loading state. |
| Touch | 15 tappable parts are under 44px in at least one variant. |
| Guessed facts | 10 component facts and 4 foundation facts are marked by the author as guessed or not brought over from Figma. 14 components have no guidelines at all. |
| Against credo-motion | 23 places where this system does something a `decided` credo-motion rule says not to. 9 places where the two agree. |

---

## 1. Colour

### 1.1 Defined versus used

*Measured.*

| Group | Defined | Used by `.mc-*` | Has a dark value |
|---|---|---|---|
| Theme: `primary-*` (orange) | 10 | 2 (`primary-500`, `primary-100`) | 9 |
| Theme: `secondary-*` (blue) | 10 | 6 | 9 |
| Theme: `gray-*` | 10 | 10 | 10 |
| Theme: `alpha-*` | 10 | 9 | 10 |
| Theme: `bg-*` | 8 | 8 | 2 (`bg-main`, `bg-additional`) |
| Theme: `white`, `white-a*`, `black`, `black-a*` | 10 | 4 | 8 |
| Theme: `positive-*`, `informative-*`, `notice-*`, `negative-*` | 40 | 32 | 36 |
| **Theme total** | **98** | **71** | **84** |
| Primitives: `p-*` (orange, blue, green, yellow, cyan, red, grey, white, black, redtransparent) | 135 | 0 | 0 |
| **All** | **233** | **71** | **84** |

- The site's home page says "98 colour roles". Those 98 are scale steps (`secondary-500`), not roles. No token is named after a job.
- 27 theme tokens are defined and never used: `primary-50/200/300/400/600/700/800/900`, `secondary-300/400/800/900`, `alpha-800`, `white-a0/a8/a64/a96`, `black`, `black-a8`, and the 400 and 900 step of each of the four status colours.
- 17 used tokens are used exactly once. 36 are used once or twice.
- Use is concentrated: 333 colour references in total, and the top 10 tokens carry 165 of them (`gray-900` 42, `secondary-500` 29, `bg-additional` 19, `alpha-50` 18, `white` 12, `alpha-100` 11, `bg-secondary` 10, then `negative-500`, `bg-main`, `alpha-300` at 8 each).
- Component styles contain no raw colour except `#0000` (transparent borders, 5 times) and the focus ring `#b4dfff` inside `--shadow-focus`.

### 1.2 Duplicate and overlapping scales

*Measured.*

- **Two unrelated palettes.** The catalogue calls the 135 `p-*` tokens the source ("Reference only, build UI with the Theme tokens"). But only 24 of the 98 theme values equal any primitive. The blue is `secondary-500` = `p-blue-700`; the green is `positive-500` = `p-green-400`; reds do not match at all (`negative-500` #ff4539 against `p-red-500` #ee1e11). The theme ramps are not built from the primitives.
- **Three ways to write a neutral.** `gray-*` (solid), `alpha-*` (black with transparency) and `black-a*` / `white-a*`. `alpha-50` and `black-a4` are the same value in both themes. So are `alpha-100` and `black-a8`.
- **Same value, two names** (light theme): 20 groups covering 45 tokens. Among theme tokens: `bg-additional` = `gray-00` = `white`; `gray-900` = `black`; `positive-100` = `positive-200` (#f2faf2, likely a copy error: their dark values differ).
- **Tints in two forms.** Each colour has a solid light step (`negative-50`, `negative-100`) and a 10 % transparent tint (`bg-negative`). Components use both for the same job (see 1.3).
- **Naming slips in the source:** `p-cyan-63` beside `p-*-64` everywhere else; `p-redtransparent-2` is 5 %; the grey scale starts at `gray-00` and has no 50.

### 1.3 What the used tokens do

*Measured from which CSS property each token sits in, and in which state.*

**One job, several tokens**

| Job | Tokens doing it (number of rules) |
|---|---|
| Main text | `gray-900` (44), `alpha-900` (6) |
| Supporting text: descriptions, labels, helpers, placeholders | `alpha-400` (7), `alpha-500` (7), `gray-600` (6), `gray-700` (5), `alpha-600` (4), `gray-500` (2), `gray-400` (1), `alpha-300` (2, floating label and placeholder) |
| Disabled text | `alpha-300` (3), `white` (2), `alpha-200` (1), `black-a64` (1) |
| Disabled fill or border | `alpha-100` (4), `alpha-50` (3), `gray-300` (4), `alpha-200` (2), plus `opacity: 0.4` (2) |
| Lines: dividers and outlines | `alpha-100` (9), `alpha-50` (7), `gray-100` (4), `gray-200` (2), `alpha-200` (1), `bg-secondary` (1, the Tabs ring) |
| Quiet fill: fields, tiles, chips, icon circles | `bg-main` (8), `alpha-50` (8), `secondary-50` (7), `bg-secondary` (6), `secondary-100` (2), `alpha-100` (2), `black-a4` (1) |
| "Selected" | blue outline + blue tint (`RadioBox`, `AccountOption`, `SelectableCard`, `FilterChip`); dark fill `gray-800` (`Badge` filled); orange text `primary-500` (`TabBar`); white pill (`Tabs`); brand gradient (`CarouselDots`) |
| Error text | `negative-500` (input helper), `negative-600` (`SmallFeedback`, `CardStatus`, `FavouriteItem`), `negative-700` (`StatusBadge`, destructive `Button`), `negative-800` (`InlineFeedback`, `Alert`) |
| Success text | `positive-500` (step counter), `positive-600` (4 rules), `positive-700` (`StatusBadge`), `positive-800` (`InlineFeedback`, `Alert`) |
| Status fill | 10 % tint `bg-*` (`StatusBadge`), step 50 (`InlineFeedback`, `Result` outer ring), step 100 (`CardStatus`), step 300 (`Alert`) |
| Unread or new mark | `negative-500` dot (`Tabs`, `Template`), `primary-500` pill (`News`, `OperationItem`) |

In total: 28 tokens are used for text at rest, 43 for fills, 14 for lines.

**One token, several jobs**

| Token | Jobs |
|---|---|
| `secondary-500` (29 uses) | Text of buttons and links (10). Icon colour on things that are not tappable (`ListSlot`, `LoanCard` icon, `CategoryCard` media). Typing outline (4). Caret (4). Checked fill (4). Selected outline (7). |
| `bg-main` | The page, and also the resting fill of `InputField`, `OtpInput`, `AccountSelect`, `ImageUpload`, `Schedule`, `Disclaimer`, the `Tabs` track. On the page a resting field is 1.00:1: it has no visible edge. |
| `bg-additional` | Cards, bars, the menu, and also the switch knob, the selected tab pill and the typing fill of an input. |
| `alpha-50` | Divider, outline, badge fill, filled input, disabled input, progress track, empty-state disc. |
| `alpha-300` | Pressed overlay on the primary button, disabled text, floating label, search placeholder. |
| `negative-500` | Error text, error outline, unread dot, unread count, the centre of the error `Result`. |
| `notice-500` | Warning, and the favourite star (`Shortcut`, `AccountCard`, account rows). |
| `white` | Text on colour. It is the one "white" that does not flip in dark, while `white-a4` does (see 1.5). |

### 1.4 Contrast of the pairs components really draw

*Measured.* WCAG ratio, both themes. Where a component has no fill of its own, the "On" column is the page (`bg-main`) or a card (`bg-additional`), whichever the component's own bar or card uses; where it could be either, the worse one is shown. Transparent colours are flattened onto what is under them. Targets: 4.5:1 for text (WCAG counts 16px bold as normal text; the source site's own page uses a looser 3:1 for bold), 3:1 for icons and for the edge of a control. Bold numbers miss the target. Disabled states have no target.

Totals: 84 pairs with a target. **55 miss in light, 31 in dark, 23 in both.** Of the 71 text and icon pairs, 44 miss in light (23 of them under 3:1) and 23 in dark (12 under 3:1).

| Group | Pairs | Miss, light | Miss, dark |
|---|---|---|---|
| Main text | 4 | 0 | 0 |
| Supporting text | 19 | 14 | 6 |
| Accent (blue, orange) | 7 | 1 | 6 |
| Text on colour | 10 | 5 | 6 |
| Status | 31 | 24 | 5 |
| Control shapes | 13 | 11 | 8 |

The full list. Bold misses its target.

**Main text**

| What | Colour | On | Needs | Light | Dark |
|---|---|---|---|---|---|
| Titles, values, amounts (42 rules) | `gray-900` | page | 4.5:1 | 19.86 | 15.20 |
| same | `gray-900` | card | 4.5:1 | 21.00 | 14.74 |
| Input value, search value, page nav title, badge | `alpha-900` | in field | 4.5:1 | 16.57 | 15.90 |
| Account card name and balance | `gray-900` | secondary-100 | 4.5:1 | 18.20 | 12.99 |

**Second text**

| What | Colour | On | Needs | Light | Dark |
|---|---|---|---|---|---|
| KeyValue label, dropdown row, filter chip, accordion body | `gray-700` | page | 4.5:1 | 8.00 | 12.36 |
| Tab bar inactive label 10px, loan date 12px | `gray-600` | card | 4.5:1 | 5.74 | 9.13 |
| Empty body 14px, IBAN 12px, divider text | `gray-600` | page | 4.5:1 | 5.43 | 9.47 |
| Result body 14px | `gray-500` | page | 4.5:1 | **3.74** | 6.97 |
| SummaryTiles label 10px on orange tile | `gray-500` | primary-100 | 4.5:1 | **3.54** | 5.42 |
| SummaryTiles label 10px on green tile | `gray-500` | positive-100 | 4.5:1 | **3.71** | 4.74 |
| ContactVertical bank name 10px | `gray-400` | page | 4.5:1 | **2.69** | 5.03 |
| Input label (resting) 16px, input icons | `alpha-600` | in field | 4.5:1 | 5.65 | 7.30 |
| Disclaimer body 12px | `alpha-600` | bg-main box on card | 4.5:1 | 5.65 | 7.30 |
| Checkbox description 12px, overline 12px, checklist desc 14px | `alpha-500` | page | 4.5:1 | **3.96** | 5.36 |
| Nav subtitle 16px, widget title 12px | `alpha-500` | card | 4.5:1 | **4.00** | 5.35 |
| Template amount 12px | `alpha-500` | orange tint | 4.5:1 | **3.87** | 5.30 |
| Category note 12px | `alpha-500` | secondary-50 | 4.5:1 | **3.95** | 5.30 |
| List description 12px, input helper 12px, amount label 14px | `alpha-400` | page | 4.5:1 | **2.83** | **3.76** |
| Nav overline 14px, step counter 12px | `alpha-400` | card | 4.5:1 | **2.85** | **3.80** |
| New operation label 14px | `alpha-400` | secondary-50 | 4.5:1 | **2.83** | **3.80** |
| Floating input label 12px (typing) | `alpha-300` | white field | 4.5:1 | **2.12** | **2.66** |
| Floating input label 12px (filled) | `alpha-300` | alpha-50 field | 4.5:1 | **2.10** | **2.70** |
| Search placeholder 16px | `alpha-300` | secondary-50 | 4.5:1 | **2.11** | **2.69** |

**Accent**

| What | Colour | On | Needs | Light | Dark |
|---|---|---|---|---|---|
| Text button 16px bold, upload label | `secondary-500` | page | 4.5:1 | 5.38 | **3.49** |
| Text button | `secondary-500` | card | 4.5:1 | 5.68 | **3.37** |
| Secondary button label, list slot icon | `secondary-500` | secondary-50 | 4.5:1 | 5.32 | **3.24** |
| Filter chip active 14px, rate pill 12px, tile icons | `secondary-500` | blue tint on card | 4.5:1 | 4.93 | **3.12** |
| Rate pill 12px in category card | `secondary-500` | blue tint on secondary-50 | 4.5:1 | 4.63 | **2.98** |
| Avatar initials (bold) | `secondary-500` | secondary-100 | 4.5:1 | 4.93 | **2.92** |
| Active tab label 10px + icon | `primary-500` | card | 4.5:1 | **3.00** | 6.38 |

**On colour**

| What | Colour | On | Needs | Light | Dark |
|---|---|---|---|---|---|
| Primary button label 16px bold | `white` | gradient, blue end | 4.5:1 | 4.59 | 4.59 |
| Primary button label 16px bold | `white` | gradient, orange end | 4.5:1 | **3.11** | **3.11** |
| Primary button hover | `white` | gradient-5 orange end | 4.5:1 | **3.00** | **3.00** |
| Primary button pressed | `white` | gradient + 30% overlay, orange end | 4.5:1 | 5.78 | **2.23** |
| News badge 12px, operation badge 10px | `white` | primary-500 | 4.5:1 | **3.00** | **3.00** |
| Check mark in checkbox | `white` | secondary-500 | 3:1 | 5.68 | 5.68 |
| Shortcut label 12px on the gradient header | `white` | gradient, orange end | 4.5:1 | **2.98** | **3.35** |
| Tooltip text 12px | `white` | alpha-700 on page | 4.5:1 | 8.72 | **2.05** |
| Filled badge (selected chip) | `gray-00` | gray-800 | 4.5:1 | 12.63 | 16.83 |
| Destructive button 16px bold | `negative-700` | negative-100 | 4.5:1 | **4.44** | 5.74 |

**Status**

| What | Colour | On | Needs | Light | Dark |
|---|---|---|---|---|---|
| StatusBadge positive | `positive-700` | 10% tint on page | 4.5:1 | **2.71** | 10.03 |
| StatusBadge informative | `informative-700` | 10% tint on page | 4.5:1 | **3.36** | 8.29 |
| StatusBadge warning | `notice-700` | 10% tint on page | 4.5:1 | **2.41** | 10.95 |
| StatusBadge negative | `negative-700` | 10% tint on page | 4.5:1 | **4.17** | 6.64 |
| StatusBadge neutral | `gray-700` | 4% black on page | 4.5:1 | 7.34 | 11.53 |
| CardStatus blocked 10px | `negative-600` | negative-100 | 4.5:1 | **3.64** | 5.18 |
| CardStatus not active 10px | `notice-700` | notice-100 | 4.5:1 | **2.54** | 8.37 |
| CardStatus digital 10px | `informative-700` | informative-100 | 4.5:1 | **3.55** | 6.97 |
| InlineFeedback info | `informative-800` | informative-50 | 4.5:1 | 5.91 | 10.23 |
| InlineFeedback success | `positive-800` | positive-50 | 4.5:1 | 4.84 | 11.62 |
| InlineFeedback warning | `notice-800` | notice-50 | 4.5:1 | **4.39** | 11.98 |
| InlineFeedback negative | `negative-800` | negative-50 | 4.5:1 | 7.33 | 8.44 |
| SmallFeedback info 14px | `informative-600` | page | 4.5:1 | **2.93** | 8.55 |
| SmallFeedback success 14px, income amount, checklist | `positive-600` | page | 4.5:1 | **2.27** | 10.88 |
| SmallFeedback warning 14px | `notice-600` | page | 4.5:1 | **2.03** | 12.10 |
| SmallFeedback error 14px, favourite due 12px | `negative-600` | page | 4.5:1 | **3.92** | 6.38 |
| Alert success text | `positive-800` | positive-300 | 4.5:1 | **4.12** | 5.20 |
| Alert warning text | `notice-800` | notice-300 | 4.5:1 | **3.82** | 5.04 |
| Alert error text | `negative-800` | negative-300 | 4.5:1 | 5.28 | 4.92 |
| Alert info text | `informative-800` | informative-300 | 4.5:1 | 4.68 | 5.19 |
| Alert icon on disc (success) | `white` | positive-600 | 3:1 | **2.40** | **1.82** |
| Alert icon on disc (warning) | `white` | notice-600 | 3:1 | **2.15** | **1.64** |
| Result icon on disc (success) | `white` | positive-500 | 3:1 | **1.95** | **1.95** |
| Result icon on disc (warning) | `white` | notice-500 | 3:1 | **1.72** | **1.72** |
| Result icon on disc (error) | `white` | negative-500 | 3:1 | 3.41 | 3.41 |
| Result icon on disc (info) | `white` | informative-500 | 3:1 | **2.54** | **2.54** |
| Input error text 12px | `negative-500` | page | 4.5:1 | **3.22** | 5.82 |
| Unread count in list slot 12px | `negative-500` | negative-100 | 4.5:1 | **2.99** | 4.72 |
| Step counter current step 12px | `positive-500` | card | 4.5:1 | **1.95** | 9.79 |
| Star icon | `notice-500` | notice-100 | 3:1 | **1.62** | 7.58 |
| Star icon on account card | `notice-500` | secondary-100 | 3:1 | **1.49** | 9.63 |

**Disabled**

| What | Colour | On | Needs | Light | Dark |
|---|---|---|---|---|---|
| Primary/secondary button disabled label | `white` | alpha-100 on card | – | 1.19 | 15.93 |
| Text button, badge, helper disabled | `alpha-300` | page | – | 2.11 | 2.61 |
| Input label disabled | `alpha-200` | alpha-50 field | – | 1.45 | 1.61 |
| Checkbox label disabled | `black-a64` | page | – | 6.56 | 8.20 |

**Shape**

| What | Colour | On | Needs | Light | Dark |
|---|---|---|---|---|---|
| Checkbox / radio border (unchecked) | `gray-200` | card | 3:1 | **1.61** | **2.26** |
| Checkbox / radio border (unchecked) | `gray-200` | page | 3:1 | **1.52** | **2.35** |
| Checked box, selected border, switch on | `secondary-500` | card | 3:1 | 5.68 | 3.37 |
| Switch off track | `alpha-200` | page | 3:1 | **1.45** | **1.53** |
| Switch knob on off track | `bg-additional` | track | 3:1 | **1.53** | **1.47** |
| Input field fill against a card | `bg-main` | card | 3:1 | **1.06** | **1.04** |
| Card against the page | `bg-additional` | page | – | 1.06 | 1.04 |
| Input typing border | `secondary-500` | white field | 3:1 | 5.68 | 3.37 |
| RadioBox / FilterChip / Accordion border | `gray-100` | card | – | 1.25 | 1.51 |
| Option card border, loan card border | `alpha-100` | card | – | 1.19 | 1.20 |
| Divider line | `alpha-50` | page | – | 1.09 | 1.07 |
| Amount underline | `alpha-200` | page | 3:1 | **1.45** | **1.53** |
| Focus ring | `#b4dfff` (in `--shadow-focus`) | card | 3:1 | **1.41** | 13.61 |
| Focus ring | `#b4dfff` (in `--shadow-focus`) | page | 3:1 | **1.33** | 14.12 |
| Progress fill on its track | `positive-500` | alpha-50 on card | 3:1 | **1.79** | 9.03 |
| Carousel dot, inactive | `secondary-50` | page | 3:1 | **1.01** | **1.08** |
| Tabs selected pill on its track | `bg-additional` | bg-main | 3:1 | **1.06** | **1.04** |

What the table says, in plain words:

- **Main text is fine.** Everything in `gray-900` or `alpha-900` is 12:1 or more in both themes.
- **Supporting text is the biggest light-theme problem.** `alpha-400` (2.83:1) carries list descriptions, input helpers and amount labels. `alpha-300` (2.11:1) carries the floating input label and the search placeholder. `alpha-500` sits just under at 3.9 to 4.0. Only `gray-600`, `gray-700` and `alpha-600` pass.
- **Status colours fail in light almost everywhere.** Green, amber and cyan at steps 500 to 700 are between 1.6 and 3.4 on white. `StatusBadge` positive is 2.71, warning 2.41. Only step 800 passes, and amber 800 only just (4.06 to 4.54).
- **White icons on status discs fail in both themes.** `Result` success is 1.95, warning 1.72. The success and warning `Alert` discs are 2.15 to 2.40 in light and 1.64 to 1.82 in dark.
- **Blue text fails in dark.** `secondary-500` does not change in dark, so text buttons, secondary buttons and active chips are 2.9 to 3.5.
- **Orange never carries text.** White on the orange end of the primary button is 3.11. The active tab label, 10px in `primary-500`, is 3.00. White on the orange badges is 3.00.
- **Control edges are faint.** The unticked checkbox and radio outline (`gray-200`) is 1.5 to 1.6 in light. The switch's off track is 1.45. The focus ring `#b4dfff` is 1.3 to 1.4 in light.
- **Surfaces barely separate.** Card on page is 1.06 in light and 1.04 in dark. The secondary button's fill (`secondary-50`) against the page is 1.01.
- The source site's own Accessibility page checks 11 tokens on one background (`bg-additional`). Where the two overlap, its numbers match these. It does not cover tinted fills, the alpha greys, states or control shapes.

### 1.5 Dark theme gaps

*Measured.*

- **149 of 233 tokens have one value for both themes.** 135 of them are the unused primitives. The other 14 are theme tokens, and components use 13 of them: `primary-500`, `secondary-500`, `positive-500`, `informative-500`, `notice-500`, `negative-500`, the six `bg-*` tints, `white`. (`black` is unused.)
- **Blue.** `secondary-500` (#1e6e91) is the same in dark. As text it is 3.37 on a card. The steps around it do flip (`secondary-600` becomes lighter), so hover text in dark is brighter than resting text.
- **Tooltip.** Its fill `alpha-700` flips to 70 % white in dark. Its text `white` does not flip. Result: white on near-white, 2.05:1.
- **Pressed primary button.** The press overlay is `alpha-300`, 30 % black in light. In dark it becomes 30 % white, so pressing makes the button lighter and the label drops to 2.23:1.
- **`white` and `black` are inconsistent.** `white` and `black` stay fixed. `white-a4` and `black-a4` swap. So "white" means two different things depending on the suffix.
- **Disabled primary button** is white on 8 % black in light (1.19:1). In dark the same tokens give white on 8 % white (15.9:1): the disabled button reads louder than in light.
- **Gradients, shadows and the focus ring** have no dark values. `--shadow-focus` is a fixed #b4dfff. The catalogue notes dark card gradients add a black overlay in Figma; the CSS does not.
- **Dark surfaces.** Page #030b0e, card #051115: a blue-black, 1.04:1 apart. Main text is white at 88 % (`gray-900` = #ffffffe0).
- **Status ramps flip whole.** In dark, step 800 is the light colour. This works for text (`*-800` passes in both themes) and breaks anything that puts `white` on a status step.

---

## 2. Type

*Measured.*

### 2.1 Defined

19 styles in 5 groups: 6 headline, 4 subtitle, 4 body, 2 button, 3 overline. One family, `--font-sans`: Helvetica Neue with Noto Sans Georgian as the Georgian fallback. The font files are not in the project ("still only in Figma"). `--font-inter` is defined and never used.

- **3 pairs are the same values under two names:** `headline-6` = `button-1` (16/20, 700); `subtitle-3` = `overline-2` (12/16, 500); `subtitle-4` = `overline-3` (10/14, 500). So 19 styles hold 16 different value sets.
- The overline styles are documented as uppercase. No component sets `text-transform`. Nothing is uppercase.
- 9 sizes defined: 10, 12, 14, 16, 20, 24, 32, 36, 48. Weights: 400, 500, 700.
- Only the 4 body styles carry letter-spacing (0.02em).

### 2.2 Used

90 rules set a font size; counted per selector that is 95. They use 6 sizes and 20 combinations of size, line height, weight and letter-spacing.

| Size | Selectors | Share |
|---|---|---|
| 48px | 2 | amount entry only |
| 20px | 3 | large nav title, result title, account balance |
| 16px | 20 | |
| 14px | 38 | the real body size |
| 12px | 27 | |
| 10px | 5 | tab bar label, card status, contact bank name, operation badge, summary label |

- **Sizes 24, 32 and 36 are never used.** `headline-2`, `headline-3`, `headline-4`, `body-4` and `overline-1` match nothing.
- **53 of 95 selectors match a style exactly.** 27 match on size and weight but drop the 0.02em letter-spacing the body styles ask for (15 at 14px, 8 at 12px, 4 at 16px). 15 match no style, all of them because they set a size and no line height (`.mc-tabs__tab`, `.mc-ddrow`, `.mc-filter`, `.mc-smalllist`, `.mc-newop`, `.mc-upload`, `.mc-otp__cell`, and 7 more).
- **No component uses a text style by name.** There are no type classes or type variables; every rule repeats raw numbers. That is why the drift above is possible.
- **Weights in use:** 500 in 38 rules, 700 in 11, the rest regular. 700 is on every button label, the nav title, user name, loan and card amounts, disclaimer title, avatar initials and the upload label.

### 2.3 Mismatches between the catalogue and the styles

- The catalogue says `button-1` (16/20) is for "large and medium buttons". `.mc-btn--medium` is 14/18, which is `button-2`. A medium text button is 16/20.
- The catalogue lists `subtitle-4` for the tab bar label and `overline-3` as a separate style. They are the same numbers.
- `OtpInput` is described with a "16px medium digit". The rule has no line height and matches no style.

### 2.4 Small sizes

- 32 of 95 text selectors are 12px or smaller: 27 at 12px, 5 at 10px.
- 10px is under Apple's 11pt minimum. The source site already flags this for three styles and the tab bar.
- The smallest text is also often the faintest: `.mc-cv__sub` is 10px at 2.69:1; `.mc-summary__label` is 10px at 3.5 to 3.7; `.mc-li__desc` and `.mc-input__helper` are 12px at 2.83; the floating input label is 12px at 2.1.
- No rule sets tabular figures, though amounts appear in 9 components.

---

## 3. Spacing, radius, elevation, heights, icons

*Measured.*

### 3.1 Spacing

| | |
|---|---|
| Steps defined | 17: 2, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64 |
| Steps used | 7: `space-16` (37), `space-8` (34), `space-12` (28), `space-4` (27), `space-24` (13), `space-20` (3), `space-32` (1) |
| Uses of a token | 143 |
| Raw px in padding, margin or gap | 17. 7 are values that have a token (2px six times, 4px once). 10 are off the scale: 6px eight times, 10px once, 14px once |

- Four steps do 88 % of the work: 4, 8, 12, 16.
- `space-2` is defined, never used, and 2px is typed by hand six times.
- 6px has no token and is used eight times (`Badge` small, `SmallFeedback` gap, `Tabs` padding, `CardStatus`, `News` badge, `OperationItem` badge, `Template`, `SummaryTiles`).
- The page side margin is 24px: `.mc-li__row`, `.mc-nav`, `.mc-empty__text`, `.mc-input__box` all use `space-24`.
- Nothing has a role name. `space-16` is card padding in 20 places and a gap in 16.

### 3.2 Radius

| Token | Value | Uses | What uses it |
|---|---|---|---|
| `radius-full` | 999px | 25 | switch, radio, avatars, icon discs, the Tabs track, dots |
| `radius-lg` | 16px | 14 | inputs, OTP cells, cards, option cards, inline feedback |
| `radius-button` | 32px | 7 | buttons, badges, status pills, search |
| `radius-md` | 12px | 4 | tooltip, small list row, operation tile, currency option |
| `radius-sm` | 8px | 4 | dropdown, accordion, template tile, new-operation row |
| `radius-xs` | 4px | 1 | text button |
| `radius-control` | 6px | 1 | checkbox |
| `radius-xl` | 24px | 0 | documented for sheets; no sheet exists |

- **"Pill" is written three ways:** `radius-button` 32px (7), literal 40px (`.mc-filter`, `.mc-due__input`), `radius-full` 999px (25). All three look the same on these heights.
- Other literals: 6px on `.mc-ddrow` (same as `radius-control`), 14px on `.mc-news__inner`.
- Cards and tiles use 16, 12 and 8 with no rule that says which.

### 3.3 Elevation

6 shadows defined: `shadow-xs`, `shadow-m`, `shadow-l`, `shadow-xl`, `shadow-dropdown`, `shadow-focus`. Components use 2: `shadow-dropdown` once (`Dropdown`) and `shadow-focus` three times. No component has a card shadow. The system is flat; `xs`, `m`, `l`, `xl` are unused. No blur or backdrop filter is used, though the catalogue says Shadow/M carries a 32px background blur in Figma.

### 3.4 Control heights

| Height | Used by |
|---|---|
| 64px | `InputField` (min), `OtpInput` cell, `ImageUpload` |
| 56px | `Button` large, `IconButton` large |
| 48px | `Button` medium, `IconButton` medium, `Search`, `SmallList`, `CurrencyOption`, nav back |
| 40px | `Button` small, `IconButton` small, `FilterChip`, `DueRow` amount |
| 32px | `Badge` large, `Tabs` tab, `DropdownRow` |
| 24px | `Badge` small, `Switch` track |
| 20px | checkbox, radio |

Heights are raw px everywhere. The catalogue's "53px list row" is not set anywhere: `.mc-li` has no height; it comes out of a 40px circle plus a 12px gap plus a 1px line.

Leading circles are drawn by 12 separate rules, at 7 sizes: 20 (`CheckListItem`), 32 (`OperationItem`, `Template`), 40 (`ListSlot` default, `LoanCard`, `Alert`, `ImageUpload`), 48 (`ListSlot` bigger, `CategoryCard`), 56 (`EmptyState`, `ContactVertical` avatar), 64 (`FavouriteItem` avatar), 72 (`Shortcut`). Only `ListSlot` and `Avatar` are components.

### 3.5 Icons

- The catalogue documents four sizes: 24, 20, 16, 12.
- The markup uses six: 20 (22 places), 16 (6), 24 (6), 12 (2), 10 (2, the star badge), 32 (2, `Result` and `EmptyState`).
- 32 icons are in code. The site says the Figma set has 285.

### 3.6 Motion

8 transitions, all raw: 0.15s six times, 0.12s once, 0.2s once. No easing is named, no motion tokens exist. Reduced motion is handled by the documentation site's own stylesheet, not by the components.

---

## 4. Components

*Measured from the catalogue, the markup and the styles.* 58 catalogue entries: 57 components and `Icon`. 38 of the 57 can be tapped or typed into.

### 4.1 The same thing under several names

| Job | Components doing it | Evidence |
|---|---|---|
| Pick one option | `Radio`, `RadioBox`, `SelectableCard`, `AccountOption`, `CurrencyOption` | `.mc-accopt, .mc-curopt, .mc-selcard, .mc-cat` share one base rule. `.mc-accopt.is-selected, .mc-selcard.is-selected` share one selected rule. `RadioBox` selected has the same colours with a 2px line where the others have 1px. `CurrencyOption` and `SelectableCard` reuse `.mc-radio` inside. |
| Small pill label | `Badge`, `StatusBadge`, `CardStatus`, `FilterChip`, plus five pills that are not components: `.mc-cat__rate`, `.mc-news__badge`, `.mc-op__badge`, `.mc-slot--label`, `.mc-dot` | `Badge` doubles as a filter chip ("Fill=ON … selected filter chip"), and `FilterChip` is a second filter chip with a different selected look (dark fill against blue outline). `CardStatus` is `StatusBadge` at 10px with three fixed states. |
| A row in a list | `ListItem`, `Transaction`, `Contact`, `SmallList`, `NewOperationButton`, `DropdownRow`, `KeyValue`, `CheckListItem`, `CurrencyOption`, `AccountOption`, `AccountSelect`, `DueRow` | `Transaction` and `Contact` have no markup of their own: they render `ListItem` with a `ListSlot`. `DueRow` renders `Checkbox` + `ListSlot` + `ListItem` + an input. `SmallList` and `NewOperationButton` are one-line rows filed under Actions. |
| A message | `InlineFeedback`, `SmallFeedback`, `Disclaimer`, `Alert`, `Tooltip` | `Disclaimer` is `InlineFeedback` with a title and no tone. `SmallFeedback` is `InlineFeedback` with no box. |
| A full-screen state | `Result`, `EmptyState` | Both are a disc with an icon, a title and a text. `Result` title is 20/700, `EmptyState` title 16/500. `EmptyState` has buttons, `Result` has none. |
| A leading circle | `ListSlot`, `Avatar`, plus 10 hand-drawn discs | See 3.4: 12 rules, 7 sizes. `ListSlot` already has 6 types, one of which is `avatar`. |
| A square tile | `Shortcut`, `OperationItem`, `Template`, `News`, `CategoryCard` (vertical), `SummaryTiles`, `Widget` | Each has its own width, padding and radius: 72 wide; 114 wide, radius 12; 104 wide, radius 8; 104 × 136, radius 16; 165 wide, radius 16. |
| A person under a photo | `FavouriteItem`, `ContactVertical` | `.mc-fav, .mc-cv` and `.mc-fav__name, .mc-cv__name` are shared rules. They differ in avatar size (64 against 56) and width. |
| Opens and closes | `Accordion`, `Schedule` | `Schedule` is a card with a tappable head and `KeyValue` rows inside. |
| Switch between two views | `Tabs`, and `Badge` used as "tab pills" | `Tabs` is a two-option segmented control, not tabs. |
| A card | `AccountCard`, `LoanCard`, `CategoryCard`, `SelectableCard`, `Widget`, `Schedule`, `Disclaimer`, `Accordion` | 8 containers, each with its own padding, radius (16 or 8) and outline (`alpha-100`, `gray-100` or none). There is no Card component. |

### 4.2 One-off compositions filed as components

These have no states, no variants and are built from other pieces. They are screens' furniture, not reusable parts: `Transaction`, `Contact`, `DueRow`, `Schedule`, `LoanCard`, `SummaryTiles`, `News`, `Template`, `OperationItem`, `Shortcut`, `FavouriteItem`, `ContactVertical`, `Widget` (a titled box with free content), `CheckListItem`.

14 components have no guidelines text at all: `NewOperationButton`, `SmallList`, `AccountSelect`, `DropdownRow`, `EmptyState`, `Disclaimer`, `Contact`, `Divider`, `CheckListItem`, `Schedule`, `LoanCard`, `ContactVertical`, `Template`, `OperationItem`.

Some are filed in the wrong group: `SmallList` and `NewOperationButton` under Actions (they are rows); `Dropdown`, `DropdownRow` and `Accordion` under Selection; `ImageUpload` under Banking blocks; `Avatar` under Lists.

### 4.3 Inconsistent names

**Tones.** Six components take a tone. The same four meanings have three vocabularies, and the tokens use a fourth.

| Meaning | `StatusBadge` | `InlineFeedback` | `SmallFeedback` | `Alert`, `Result` | Tokens and CSS |
|---|---|---|---|---|---|
| Good | `positive` | `success` | `success` | `success` | `positive` |
| Bad | `negative` | `negative` | `error` | `error` | `negative` |
| Careful | `warning` | `warning` | `warning` | `warning` | `notice` |
| FYI | `informative` | `info` | `info` | `info` | `informative` |

Other state vocabularies sit beside these: `CardStatus` `blocked / inactive / digital`, `LoanCard` `accepted / process / rejected`, `Transaction` `outcome / income / blocked`, `SummaryTiles` `primary / positive`, `ListSlot` tone `secondary / neutral`.

**"Selected".** Seven prop names for one idea: `checked` (`Checkbox`, `Radio`, `Switch`, `DropdownRow`), `selected` (`CurrencyOption`, `SelectableCard`, `AccountOption`), `active` (`FilterChip`), `filled` (`Badge`), `value` (`Tabs` by index, `TabBar` by id), `seen` (`News`), `open` (`Accordion`).

**Size.** `large / medium / small` (`Button`, `IconButton`), `large / small` (`Badge`), `medium / small` (`StatusBadge`), a pixel number (`Avatar`, `ListSlot`). "Small" is 40px on a button, 24px on a badge.

**Icon and media.** `iconStart` / `iconEnd` (5 components), `icon` (15), `start` / `end` (`ListItem`), `media` (3), `avatar` (4), `image`, `flag`.

**The text.** `children` (13), `label` (17), `title` (18), `name` (8). A row's main line is `title` on `ListItem`, `name` on `Contact`, `label` on `CurrencyOption`.

**Kind.** `variant` on `Button`, `IconButton` and `NavigationBar`; `type` on `ListSlot` and `Transaction`; `state` on `ImageUpload`; `status` on `CardStatus`, `AccountCard`, `LoanCard`.

### 4.4 States

Of the 38 interactive components:

| State | Has it | Which |
|---|---|---|
| Pressed | 2 | `Button`, `IconButton` |
| Hover | 8 | `Button`, `IconButton`, `FilterChip`, `Search`, `Checkbox`, `Radio`, `RadioBox`, `DropdownRow` |
| Keyboard focus ring | 5 | `Button`, `IconButton`, `Checkbox`, `Radio`, `Switch` |
| Typing focus | 4 | `InputField`, `OtpInput`, `AmountInput`, `DueRow` |
| Disabled | 8 | `Button`, `IconButton`, `InputField`, `Checkbox`, `Radio`, `RadioBox`, `Switch`, `Badge` |
| Selected | 11 | `FilterChip`, `Checkbox`, `Radio`, `RadioBox`, `Switch`, `Tabs`, `DropdownRow`, `SelectableCard`, `AccountOption`, `TabBar`, `News` (seen) |
| Error | 3 | `InputField`, `OtpInput`, `AmountInput` |
| Loading | 0 drawn | `ImageUpload` has a `loading` state that only changes its label: `.mc-upload--loading` has no rule |

- **This is a phone app with hover on 8 components and pressed on 2.** 36 tappable components give no feedback when touched: every row, card, tile, chip, tab and the tab bar.
- **29 interactive components have no focus style of their own** (38 less the 5 with a ring and the 4 typing fields). On the source site they borrow the documentation's global outline.
- **`Button` has no loading or success state.** The destructive button has no hover.
- **Disabled is drawn five ways:** grey fill with a white label (primary and secondary `Button`), 40 % opacity (destructive `Button`, `Switch`), `alpha-300` text (text `Button`, `Badge`), `gray-300` (ticked and disabled `Checkbox` and `Radio`), `alpha-50` field (`InputField`).
- `OtpInput` takes `disabled` and has no disabled look. `CurrencyOption` takes `selected` and only its radio dot changes. `Accordion` sets `is-open` and no rule uses it.
- `AccountOption`, `CurrencyOption` and `SelectableCard` are pick-one choices marked up as toggle buttons (`aria-pressed`), not as a radio group. `Tabs` has `role="tab"` and no tab panels.

### 4.5 Touch targets

Target: 44 × 44. Tappable parts under it, from the heights in the styles:

| Part | Size |
|---|---|
| `Checkbox`, `Radio` | 20 × 20 box; the label line is 20 tall |
| Text `Button` | 20 tall (height is `auto`, one text line) |
| `Search` clear button | 20 × 20 |
| `Alert` close button | 20 × 20 |
| `NavigationBar` back, small | 20 × 48 |
| `Schedule` head | one 20px text line, no padding |
| `Switch` | 44 × 24 |
| `Badge` as a button | 32 or 24 tall |
| `Tabs` tab | 32 tall, two side by side with no gap |
| `DropdownRow` | 32 tall |
| `Button` small, `IconButton` small | 40 |
| `FilterChip` | 40 |
| `DueRow` amount field | 104 × 40 |

15 parts in 13 rows. The source site's Accessibility page flags 5 of them (small button, small icon button, checkbox, radio, dropdown row).

### 4.6 What a banking app needs and this set does not have

Not in the catalogue: a bottom sheet or tray (`radius-xl` and `shadow-l` are documented "for sheets", no component uses them), a modal or confirm dialog, a number keypad, a section header, a toast, a date picker, a skeleton or spinner, a card (as a container). Whether these exist in Figma could not be established from the site.

---

## 5. Facts the author marked as guessed

These need checking in Figma before anyone builds on them. All are quoted from the catalogue.

**Components**

| Component | Figma node | What is guessed |
|---|---|---|
| `FilterChip` | 10603:918 | "Active is drawn here as Secondary/500 on Background/Secondary (the Active variant's fill was not read)." |
| `AccountOption` | 4028:1221 | "Selected adds a Secondary/500 border on Background/Secondary (inferred)." |
| `AccountOption` | 4028:1221 | "Card art is not imported: pass your own `media`." |
| `CardStatus` | 3704:1396 | "the other two [not active, digital] are drawn with Notice and Informative tints (their fills were not read)." |
| `InlineFeedback` | 354:1093 | "fills read from the file; borders and text assumed to follow the info variant." So success, warning and negative borders and text are guesses. |
| `ImageUpload` | 3704:3121 | "the outline is drawn dashed here." |
| `ImageUpload` | 3704:3121 | "The uploaded look is inferred." |
| `News` | 59:2845 | "The file uses a photo under a dark gradient; here the image is optional and falls back to gradient-2." |
| `Avatar` | 50:970 | "Photos from the file are not imported." |
| `CurrencyOption` | 4924:1359 | "Flags are not imported: pass `flag`." |

**Foundations**

| Item | What is guessed or flagged |
|---|---|
| `radius-button` (32px) | "Not a variable in Figma." |
| `radius-control` (6px) | "literal in the file." |
| `shadow-xs` | "Shadow/S is identical in the file", so one Figma style was dropped. |
| `body-4` | "set in Inter in the file"; the site sets it in the same family as everything else. |
| Dark card gradients | The note says dark `cardbg1/2/3` add a black overlay (30 %, 30 %, 20 %) and light `cardbg1` adds 10 % white. The CSS has neither. |
| Not in the project at all | Font files, card artwork, avatars, flags, and most icons: the changelog says 255 of 285 are still only in Figma; 32 are in code. |

**Things I found that look wrong and also need a Figma check** (not marked by the author)

- `positive-100` and `positive-200` are both #f2faf2 in light.
- Medium buttons: the catalogue says 16/20, the style says 14/18.
- Whether the 14 theme tokens with one value for both themes (all six 500 steps, the six `bg-*` tints, `white`, `black`) really have no dark value in Figma.
- Whether the 135 primitives feed the theme tokens in Figma. By value, 74 of 98 theme tokens match no primitive.
- The 14 components with empty guidelines: nobody has written down how to use them.
- Hover states on 8 components: is there a web product, or were these added for the documentation site?

---

## 6. Conflicts with rules already decided in credo-motion

Sources are files in the Credo Motion Lab project: `content/patterns.js` (written as *patterns › name*), `app/design-system/components/guides.jsx` (*guide › name*), `content/colors.js`, `content/typography.js`, `content/spacing.mjs`. Dates are the dates recorded there. Only rules tagged `decided` are listed.

A caution first. Those rules were decided for the prototypes in that project: English copy, Inter, iOS 26 look. They were not decided for the shipping MyCredo system. Whether each one carries over is decision 2 in section 7.5.

### 6.1 Where the two disagree

| # | Topic | This system (measured) | Decided in credo-motion |
|---|---|---|---|
| 1 | Brand blue | `secondary-500` #1e6e91 | Hue 250: fills and blue text use blue-600 #0F66AC; the old #1E6E91 "read petrol" (patterns › colour, user 2026-11-21) |
| 2 | Blue means tappable | Blue icons on blue discs in things that are not controls: `ListSlot` default, `LoanCard` icon, `CategoryCard` media, `OperationItem` icon | "Accent blue marks what can be tapped. A row's icon circle that is not a control stays neutral grey" (patterns › colour, user 2026-11-21) |
| 3 | Amber | A full `notice` scale, 8 steps in use: warning tone on 5 feedback components, and the favourite star | "No amber; urgency through placement and words" (patterns › colour, user 2026-11-19, said about Home's upcoming payments) |
| 4 | Type weight | 700 on every button, title and amount (11 rules) | Reading text 400; titles, labels, actions and links 500; 600 or more only for a screen's one main figure (patterns › text-and-copy, user 2026-11-19) |
| 5 | Type size | Body is 14px (38 selectors); 27 at 12px; 5 at 10px; row title 14/20 | "Customers are 40+: when close, pick readable over compact" (user 2026-11-14); row names 17/22, supporting 15/20 (guide › list-row); page titles 18/500 (user 2026-11-22) |
| 6 | Screen title | Large nav title 20/700 | "Page titles are 18/500 everywhere" (patterns › text-and-copy, user 2026-11-22) |
| 7 | Side margin | 24px (`space-24` on rows, nav, fields) | One 16px page gutter everywhere (patterns › tray-flows, user 2026-11-21 "change 24 to 16") |
| 8 | Spacing scale | 17 steps, 7 used (4, 8, 12, 16, 20, 24, 32) | 7 steps: 4, 8, 12, 16, 24, 32, 40 (`content/spacing.mjs`, approved 2026-11-14) |
| 9 | Dividers | `alpha-50`, 1.09:1 on the page | border/hairline #D8D8DB, one screen pixel, 1.42:1 (guide › list-row, user 2026-11-24 and 2026-11-27) |
| 10 | Card edges | 5 card types have a 1px outline; card on page is 1.06:1; page is blue-tinted #f6f9fb | "Cards have no outline: the step from page grey to white card is the only edge" (user 2026-11-20); page is #F2F2F2 behind white cards (user 2026-11-19) |
| 11 | Dark theme | Blue-black: page #030b0e, card #051115, text white 88 %, blue unchanged | iOS dark: page #000000, cards #1C1C1E, fields #2C2C2E, text #E7E7EC and #D7D7DB, blue text #6197CE (patterns › page-surfaces, locked 2026-11-21) |
| 12 | Corners | Plain CSS radii | iOS continuous corners at iOS radius numbers (patterns › page-surfaces, user 2026-11-21) |
| 13 | Search field | Light blue-grey `secondary-50`, placeholder `alpha-300` at 2.11:1 | Neutral grey, "not light blue"; placeholder is text/secondary, "never text/disabled" (guide › search-field) |
| 14 | Typing focus | `InputField`, `OtpInput`, `DueRow` turn white with a blue outline | "No focus ring while typing: the caret is the only focus cue", for every typing field (guide › search-field, guide › text-field) |
| 15 | Code input | 64px cells, 16px medium digit, no visible edge when empty on the page | Digits 26/26 at 600; every box has a hairline edge; the next box has a 2px accent ring (guide › code-input) |
| 16 | Amount | 48/58 at 700, currency after the number ("0.00₾"), underline | Hero amount puts the symbol first and shows decimals only with cents; amount type 40/52 at 600 (guide › amount-display, `content/typography.js`) |
| 17 | Tab bar | Flat bar with a top line; active tab orange (`primary-500`, 3.00:1); 10px label | Floating glass capsule; current tab is accent blue on a pill, others soft ink (guide › tab-bar, patterns › glass, user 2026-11-21) |
| 18 | Top bar | Back is a bare chevron; four bar variants; 48px and 40px buttons | "Every top-bar button is round … No bare top-bar icons"; one top line on every screen; 44px circles (guide › page-header) |
| 19 | Switch | 44 × 24 with a 20px round knob; off track 1.45:1 | iOS 26 capsule, 66 × 28 with a 39 × 24 knob; off track must still read as a switch (guide › switch, user 2026-12-06) |
| 20 | Two-view switch | `Tabs`: 46px tall, 14/500, blue-tint ring | Segmented control: 36px capsule, 3px inset, 15/400, two segments at most (guide › segmented-control) |
| 21 | List row | About 53px, title 14/20, 20px icon in the circle, blue circle, no pressed state | One-line rows with a 40px circle are 64px; names 17/22; 22px glyph; grey circle; pressed turns grey at once (guide › list-row) |
| 22 | Text links | Text `Button` is 20px tall | "Every text link taps at 44px tall" (patterns › tray-flows, user 2026-11-17) |
| 23 | Outcome screens | `Result`: a 144px three-ring mark for success and error screens | "The main button owns processing and success … no separate status screen element" (guide › primary-button) |

Three more differences that are not tagged `decided` there, so they are not counted above: the typeface (Inter in `content/typography.js`; this system uses Helvetica Neue with Noto Sans Georgian), the icon set (SF Symbols there; a custom set of 285 here), and the brand gradient behind the home header (`Shortcut` is designed to sit on it; credo-motion decided "No brand gradient behind the top of a card screen", user 2026-11-20, for its own Home).

### 6.2 Where the two already agree

| Topic | Both say |
|---|---|
| One main button | One filled gradient button per screen (`Button` guidelines; guide › primary-button) |
| Main button height | 56px (`.mc-btn--large`; `BUTTON_HEIGHT` in `content/spacing.mjs`) |
| Secondary button | A light blue fill with a blue label (`secondary-50` + `secondary-500`; accent/subtle + accent/text-on-subtle) |
| Text field shape | 64px tall, 16px corner, label inside over the value (`InputField`; guide › text-field) |
| Field errors | The message replaces the helper under its own field, in red (`.mc-input--error .mc-input__helper`; guide › text-field) |
| Receipt rows | Label and value both 14px; the value one weight heavier (500 against 400) and darker (`KeyValue`; guide › receipt-rows) |
| Switch colour | On is the brand blue, not green (`.mc-switch.is-on`; guide › switch) |
| Marks | Round for pick-one, square for consent (`Radio`, `Checkbox`; patterns › selection) |
| Words | Sentence case; buttons name the action, no bare OK or Yes/No (Writing page; patterns › text-and-copy) |

---

## 7. Proposed next phase

**Everything in this section is Proposed.** None of it is decided. Where a credo-motion rule is mentioned it is marked as decided *there*, with its source; it is not decided for this system until the user says so.

The shape follows credo-motion: primitives (today's scale tokens) stay as they are and are never used in a component; **roles** are named by job and point at a primitive; components use only roles. Role names below reuse credo-motion's grammar (`bg/…`, `text/…`, `border/…`, `accent/…`, `success/…`, `danger/…`) so the two projects can be compared line by line.

### 7.1 Colour roles (Proposed)

Values are today's tokens wherever one of them does the job and passes. Where today's value misses its contrast target, the proposed value is a different step **of the same existing ramp**, so no new colour is invented in this phase. Ratios are measured (text on the page / on a card, light then dark).

**Surfaces**

| Role | Job | Light | Dark | Replaces |
|---|---|---|---|---|
| `bg/page` | The screen behind everything | `bg-main` #f6f9fb | #030b0e | `bg-main` as a page |
| `bg/surface` | Cards, bars, the menu | `bg-additional` #ffffff | #051115 | `bg-additional`, `gray-00` as a surface |
| `bg/subtle` | Quiet fill: resting fields, tiles, neutral chips, neutral icon discs, tracks | `alpha-50` (4 % black) | 4 % white | `bg-main` as a field fill (8 rules), `alpha-50` fills (8), `black-a4`, and `secondary-50` wherever the thing is not a blue control |
| `bg/subtle-pressed` | A pressed row, tile or chip | `alpha-100` (8 % black) | 8 % white | new; also `black-a4` and `secondary-100` hovers |
| `bg/disabled` | Fill of a disabled control | `alpha-100` | 8 % white | `alpha-100`, `alpha-50`, `gray-300` disabled fills, `opacity: 0.4` |
| `bg/inverse` | Tooltip, selected dark chip | `gray-800` #333333 | #e6e6e6 | `alpha-700` + `white` (2.05:1 in dark), `gray-800` |
| `bg/track` | Switch off, progress track | `alpha-200` (16 % black) | 16 % white | `alpha-200`, `alpha-50` on the progress bar. Still 1.45:1: see decision 8 |
| `bg/thumb` | The switch knob | #ffffff | #ffffff | `bg-additional` as a knob |

**Lines**

| Role | Job | Light | Dark | Replaces |
|---|---|---|---|---|
| `border/hairline` | Dividers between rows | `alpha-50` (1.09:1) | 4 % white | `alpha-50` lines (7), `alpha-100` in `Divider` |
| `border/subtle` | Outline of a card or neutral chip | `alpha-100` (1.19:1) | 8 % white | `alpha-100` (9), `gray-100` (4), `bg-secondary` ring on `Tabs` |
| `border/control` | Edge of an unticked checkbox or radio | `gray-500` #808080 (3.74 / 3.95) | #999999 (6.97 / 6.72) | `gray-200` (1.52 / 1.61), `alpha-200` |
| `border/focus` | Keyboard focus ring | `secondary-500` (5.38 / 5.68) | `secondary-700` dark value #4b8ba7 | the fixed #b4dfff in `--shadow-focus` (1.33 / 1.41) |

**Text and icons**

| Role | Job | Light | Dark | Replaces |
|---|---|---|---|---|
| `text/primary` | Titles, values, amounts, input text | `gray-900` #000000 (19.9 / 21.0) | white 88 % (15.2 / 14.7) | `gray-900` (44 rules), `alpha-900` (6) |
| `text/secondary` | Descriptions, labels, helpers, placeholders, inactive tabs | `gray-600` #666666 (5.43 / 5.74; 4.98 on a `bg/subtle` field) | #b3b3b3 (9.47 / 9.13) | `gray-700`, `gray-600`, `gray-500`, `gray-400`, `alpha-600`, `alpha-500`, `alpha-400`, and `alpha-300` as label or placeholder: 8 tokens, 34 rules |
| `text/disabled` | Disabled labels | `alpha-300` (30 % black) | 30 % white | `alpha-300`, `alpha-200`, `black-a64`, and white-on-grey on the disabled button |
| `text/on-accent` | Text and icons on a solid colour fill | #ffffff, fixed | #ffffff, fixed | `white` (12) |
| `text/on-inverse` | Text on `bg/inverse` and on solid status discs | `gray-00` #ffffff | #000000 | `gray-00`, `white` on tooltip and discs |

**Accent (blue): what can be tapped, and what is selected**

| Role | Job | Light | Dark | Replaces |
|---|---|---|---|---|
| `accent/solid` | Ticked box, switch on, radio dot | `secondary-500` #1e6e91 | #1e6e91 | `secondary-500` fills (4) |
| `accent/text` | Text buttons, links, labels on the blue fill, blue icons in controls | `secondary-500` (5.38 / 5.68) | `secondary-700` dark value #4b8ba7 (5.25 / 5.06; 4.69 on the tint) | `secondary-500` text (10), `secondary-600` and `-700` as hover and pressed text. Today 2.9 to 3.5 in dark |
| `accent/border` | Typing outline, selected outline | `secondary-500` | `secondary-700` dark value | `secondary-500` lines (11), `secondary-600` |
| `accent/subtle` | Fill of the secondary button, of a selected card, of an active chip | `bg-secondary` (10 % blue, 1.15:1 on page and card) | 10 % blue | `secondary-50` under the secondary button (1.01:1 on the page), `bg-secondary`, `secondary-100` |
| `accent/subtle-pressed` | The same, pressed | `secondary-200` #d2e2e9 | #0c2c3a | `secondary-200`, `secondary-100` |

**Highlight (orange): brand, never meaning**

| Role | Job | Light | Dark | Replaces |
|---|---|---|---|---|
| `highlight/solid` | Gradient end, "new" pills, the unseen ring on `News` | `primary-500` #fc6250 | #fc6250 | `primary-500` (4) |
| `highlight/subtle` | Orange tile fill | `primary-100` #ffefed | #3f1914 | `bg-primary`, `primary-100` |
| `highlight/on-solid` | Text on an orange pill | #000000, fixed (7.00) | #000000, fixed (7.00) | `white` on `primary-500` (3.00) |

No `highlight/text` is proposed: orange as text is 3.00:1 and the only use is the active tab (decision 22).

**Status: four tones, the same four parts each**

| Role | Job | Light | Dark | Replaces |
|---|---|---|---|---|
| `success/subtle` · `info/subtle` · `warning/subtle` · `danger/subtle` | Fill of a badge, banner, inline message, error field | the 10 % tints `bg-positive`, `bg-informative`, `bg-notice`, `bg-negative` | the same tints | the tints plus steps 50, 100 and 300 used as fills: four different fills per tone today |
| `…/border` | Outline of an inline message | step 200 | step 200 | unchanged |
| `…/text` | Status text, on the page and on its own tint | step 800: `positive-800` (4.73 page, 4.46 tint), `informative-800` (5.84, 5.35), `negative-800` (7.37, 6.43). Warning: `notice-900` (7.81, 7.39), because `notice-800` is 4.29 and 4.06 | step 800 (9.0 or more) | steps 500, 600, 700 and 800 used as text: four per tone today, 24 of 31 status pairs missing in light |
| `…/solid` | The filled disc behind a status icon | step 800 | step 800 | steps 500 and 600 under a white icon (1.72 to 3.41) |
| on `…/solid` | The icon on that disc | `text/on-inverse`: 4.54 to 7.79 | 9.5 to 15.0 | `white` |

This takes the 71 tokens in use down to 41 roles: 25 for surfaces, lines, text, accent and highlight, and 16 for status (4 parts for each of 4 tones). Tokens that no role points at stay in the primitive layer, unused.

What it does not fix, and why: `bg/track`, `border/hairline` and card-on-page separation stay as faint as today, because no existing token is a clear improvement and the right values are a design choice, not arithmetic. They are decisions 8 and 9.

For reference only, the credo-motion values *decided there* for the same roles (`content/colors.js`): `bg/canvas` #F2F2F2, `bg/subtle` #F7F7F7, `border/hairline` #D8D8DB, `text/secondary` #656565, `accent/solid` and `accent/text` #0F66AC, `accent/subtle` #D9EAFC; dark `bg/page` #000000, `bg/surface` #1C1C1E, `text/primary` #D7D7DB, `accent/text` #6197CE. Adopting any of them here is decision 2.

### 7.2 Type roles (Proposed)

19 styles become 10 roles. Values are today's. Every size, weight and family question is a decision (11 to 13), so this table only removes duplicates and names jobs.

| Role | Job | Value today | From | Selectors |
|---|---|---|---|---|
| `amount` | The one big figure on a screen | 48/58, 700 | `headline-1` | 2 |
| `title` | Screen title, result title, card balance | 20/24, 700 | `headline-5` | 3 |
| `heading` | Card and section headings, banner titles | 16/20, 500 | `subtitle-1` | 6 |
| `body` | Input text, running text | 16/20, 400 | `body-1` | 6 |
| `row` | Row names, labels, messages: the default text | 14/20, 400 | `body-2` | 21, plus 4 with no line height |
| `row-strong` | Row values and amounts | 14/20, 500 | `subtitle-2` | 5, plus 5 with no line height |
| `caption` | Descriptions, helpers, dates | 12/16, 400 | `body-3` | 11 |
| `caption-strong` | Small labels, pills, tile names | 12/16, 500 | `subtitle-3` and `overline-2` | 13, plus 3 with no line height |
| `action` | Button labels and strong figures in cards | 16/20, 700 | `button-1` and `headline-6` | 7 |
| `action-small` | Small button labels | 14/18, 700 | `button-2` | 2, plus the upload label |

- **Dropped, Proposed:** `headline-2`, `headline-3`, `headline-4`, `body-4`, `overline-1` (never used); `headline-6`, `overline-2`, `overline-3`, `subtitle-4` (duplicates or 10px).
- **10px, Proposed:** no role. The 5 selectors at 10px move to `caption-strong` (decision 12).
- **Letter-spacing, Proposed:** one rule for every role. Today 0.02em is on 11 of 38 body-size selectors and missing on 27 (decision 13).
- **Line height, Proposed:** every role carries one, so the 15 selectors with none get one.
- **Numbers, Proposed:** `amount`, `row-strong` and `action` use tabular figures.

### 7.3 Spacing, radius, height and icon roles (Proposed)

**Spacing.** Scale, Proposed: 2, 4, 8, 12, 16, 24, 32. That is today's used set less `space-20` (3 uses, all vertical padding in `InputField` multiline and `Button` small) plus the 2px already typed by hand. Ten unused steps (28, 36 to 64) leave the scale. 6px (8 uses) becomes 4 or 8 case by case.

| Role | Job | Value today |
|---|---|---|
| `page/gutter` | Left and right edge of every screen | 24 |
| `card/padding` | Inside a card or option card | 16 |
| `field/padding-x` | Inside a text field | 24 (the search field uses 16) |
| `row/gap` | Leading circle to text | 12 |
| `stack/gap` | Title to description, label to value | 4 |
| `control/gap` | Icon to label inside a control | 8 (16 in `Button`) |
| `group/gap` | Between stacked cards or controls | 16 |
| `section/gap` | Between sections | 24 |

**Radius.**

| Role | Job | Value today | Replaces |
|---|---|---|---|
| `corner/pill` | Buttons, chips, badges, search, switch, discs | fully round | `radius-button` 32, literal 40, `radius-full` 999 |
| `corner/surface` | Cards, fields, option cards, messages | 16 | `radius-lg` |
| `corner/tile` | Small tiles, menu, tooltip | 12 | `radius-md` 12 and `radius-sm` 8, folded (decision 26) |
| `corner/control` | Checkbox, menu row | 6 | `radius-control`, literal 6 |
| `corner/sheet` | Sheets, when one exists | 24 | `radius-xl`, unused today |

`radius-xs` 4 (one use, the text button's focus shape) is dropped.

**Heights.**

| Role | Job | Value today |
|---|---|---|
| `control/lg` | Main button | 56 |
| `control/md` | Secondary sizes, search, icon button, one-line rows | 48 |
| `control/sm` | Chips, compact buttons | 40, with a 44 touch area |
| `field` | Text field, code cell, upload | 64 |
| `chip` | Badges and tags | 32 and 24 |
| `touch/min` | Smallest tappable area | 44 (new) |

**Icons.** Sizes, Proposed: 24, 20, 16, 12. The two 10px stars become 12; the two 32px marks in `Result` and `EmptyState` become an illustration size, not an icon size. One leading-circle component at 40 and 48 replaces the 12 hand-drawn discs.

**Elevation.** Proposed: keep two, `elevation/menu` (`shadow-dropdown`) and `elevation/sheet` (`shadow-l`, for the missing sheet). Drop `shadow-xs`, `shadow-m`, `shadow-xl`. The focus ring becomes a colour role (`border/focus`), not a shadow token.

**Motion.** Proposed: three tokens instead of eight raw values: one duration for colour and fill changes (0.15s today), one for movement, one shared ease-out curve. Credo-motion has these decided for its prototypes (patterns › motion-handoffs).

### 7.4 Component consolidation (Proposed)

57 components and `Icon`. **Keep** = stays a component, possibly renamed. **Merge** = becomes a variant of another. **Pattern** = documented as a recipe built from components, not a component. **Hold** = cannot be judged from the site.

| Component | Verdict | Into / as | Reason |
|---|---|---|---|
| `Button` | Keep | Button | Core. Needs pressed on all variants, loading, one disabled look. The `text` variant becomes Text link with a 44 touch area. |
| `IconButton` | Keep | Icon button | Core. Shares `.mc-btn` already. |
| `FilterChip` | Merge | Chip | Second filter chip beside `Badge`. One Chip with a selected state. |
| `NewOperationButton` | Merge | List row | A one-line row with a plus. No own states. |
| `SmallList` | Merge | List row | A one-line row with a chevron. Misfiled under Actions. |
| `InputField` | Keep | Text field | Core. Agrees with credo-motion's Text Field shape. |
| `OtpInput` | Keep | Code input | Core. Needs an edge when empty and a disabled look. |
| `AmountInput` | Keep | Amount input | Core for a bank. |
| `Search` | Keep | Search field | Core. Placeholder and fill need roles. |
| `AccountSelect` | Merge | Text field | A read-only field that opens a picker. Becomes a "picker" type of Text field. |
| `DueRow` | Pattern | Bill row | `Checkbox` + leading circle + `ListItem` + a small input, wired together in markup. |
| `Checkbox` | Keep | Checkbox | Core. The whole row must be the target. |
| `Radio` | Keep | Select mark | Core, but as the mark inside a row or card, not a free control. |
| `RadioBox` | Merge | Option card | A radio in a bordered card. Same selected colours as the others. |
| `SelectableCard` | Merge | Option card | Option card with detail rows. Shares its base and selected rules with `AccountOption`. |
| `AccountOption` | Merge | List row | A pick-one row. Selected look is a guess (section 5). |
| `CurrencyOption` | Merge | List row | A pick-one row with a radio. Its container has no selected look. |
| `Switch` | Keep | Switch | Core. Off track needs to read. |
| `Tabs` | Keep | Segmented control | It is a two-view switch, not tabs. Rename. |
| `Dropdown` | Keep | Menu | The only floating surface. Rows are 32px: needs 44. |
| `DropdownRow` | Merge | Menu | Only exists inside `Dropdown`. |
| `Accordion` | Keep | Accordion | Takes `Schedule` in. |
| `Badge` | Keep | Badge | The static label only. Its clickable form goes to Chip. |
| `StatusBadge` | Keep | Status badge | Core for loans and payments. Text steps fail today. |
| `CardStatus` | Merge | Status badge | A 10px status badge with three states, two of them guessed. |
| `InlineFeedback` | Keep | Message | Core. Borders and text of three tones are guessed. |
| `SmallFeedback` | Merge | Message | Message with no box. Also what a field's helper already is. |
| `Disclaimer` | Merge | Message | Message with a title and a neutral tone. |
| `Alert` | Keep | Banner | The only top-of-screen message. |
| `Result` | Merge | Screen state | Same build as `EmptyState`. One component for "empty", "done" and "failed". |
| `EmptyState` | Keep | Screen state | Takes `Result` in. |
| `Tooltip` | Hold | (none) | A hover idea on a phone. Whether any screen uses it could not be established. |
| `ProgressBar` | Keep | Progress bar | Small and clear. Only used inside the page bar today. |
| `CarouselDots` | Keep | Page dots | Small and clear. Inactive dots are 1.01:1. |
| `NavigationBar` | Keep | Page header | Core. Four variants to review; back needs a 44 target. |
| `TabBar` | Keep | Tab bar | Core. Active colour and 10px label are decisions. |
| `ListItem` | Keep | List row | The base of every row. Needs a height, a pressed state, trailing marks. |
| `ListSlot` | Keep | Leading circle | Becomes the one disc: replaces the 12 hand-drawn ones. |
| `Avatar` | Merge | Leading circle | `ListSlot` already has an `avatar` type that wraps it. |
| `Transaction` | Pattern | Transaction row | `ListItem` with fixed slots. No markup of its own. |
| `Contact` | Pattern | Contact row | `ListItem` + avatar + `IconButton`. No markup of its own. |
| `KeyValue` | Keep | Receipt rows | Agrees with credo-motion's Receipt Rows. |
| `Divider` | Keep | Divider | Small. Should be the only way a line is drawn. |
| `CheckListItem` | Merge | List row | A static row with a small check disc. |
| `Schedule` | Pattern | Payment schedule | `Accordion` + `KeyValue` rows. |
| `SummaryTiles` | Pattern | History totals | Two coloured boxes for one screen. |
| `AccountCard` | Keep | Account card | A product card: a real, repeated object. |
| `LoanCard` | Pattern | Loan application | Card + leading circle + status badge. |
| `CategoryCard` | Merge | Option card | Horizontal: an option card with a leading circle. Vertical: a Tile. |
| `Shortcut` | Merge | Tile | Icon disc over a label. |
| `OperationItem` | Merge | Tile | Icon disc over a label, in a box. |
| `Template` | Merge | Tile | Same, with an amount. |
| `FavouriteItem` | Merge | Person tile | Shares its rules with `ContactVertical`. |
| `ContactVertical` | Merge | Person tile | Same thing at 56 where the other is 64. |
| `News` | Pattern | Story tile | One home-screen object. Its picture is not in the project. |
| `Widget` | Merge | Card | A titled box with free content: that is a Card, which does not exist yet. |
| `ImageUpload` | Keep | Upload slot | Needs a drawn loading state. Outline and uploaded look are guesses. |
| `Icon` | Keep | Icon | The set is decision 24. |

Count, Proposed: 27 components kept (plus `Icon`), 22 merged, 7 turned into patterns, 1 on hold. The 22 merges land in 12 targets. 8 of those targets are kept components; 4 are new: **Chip**, **Option card**, **Tile** (with Person tile as a variant) and **Card**. So 57 components become 31, plus 7 patterns and 1 on hold.

New components to add, Proposed (none exist in the catalogue): Card, Tile, Chip, Option card, and, from section 4.6, a sheet, a confirm dialog, a keypad, a section header, a toast.

### 7.5 Decisions to make, in order (Proposed)

Earlier ones unblock later ones. Each has a recommendation; none is made.

| # | Decision | Recommendation (Proposed) | Affects |
|---|---|---|---|
| 1 | Roles first, or roles and fixes together? | Two steps. First add the role layer pointing at today's values, so nothing changes on screen and the 1:1 copy stays provable. Then change values one decision at a time. | Everything below |
| 2 | Where credo-motion already decided something else, which wins here? | Do not import them in bulk. Those rules were set for English prototypes in Inter with an iOS 26 look; MyCredo ships in Georgian. Walk the 23 conflicts in 6.1 once, and decide each: adopt, keep MyCredo's, or park. | 23 conflicts; the value of every role |
| 3 | Which platforms is this system for: iOS only, or Android and web too? | Could not be established. It settles hover states, the tooltip, the dropdown, glass and continuous corners. Answer before 4 to 20. | 8 hover rules, `Tooltip`, `Dropdown`, conflicts 11, 12, 17, 19 |
| 4 | Brand blue: #1e6e91 or credo-motion's #0F66AC? | Keep #1e6e91 in this phase (it is the shipped brand), and note that the user called it "kinda dead" in credo-motion (2026-11-21). Changing it is a brand call beyond this system. | 29 uses of `secondary-500`, 5 other blue steps, both button gradients |
| 5 | One grey for supporting text? | Yes: `text/secondary` = `gray-600`. It replaces 8 tokens and is the lightest one that passes. If a third level is wanted, it cannot be lighter than this. | 34 rules; 14 light misses and 6 dark misses |
| 6 | Status text and discs on step 800? | Yes, with `notice-900` for warning text. Discs become step 800 with a flipped icon. Looks heavier than today; that is the cost of passing. | 31 status pairs; 6 components |
| 7 | Does amber stay? | Keep a warning tone for system messages and "pending" badges; stop using `notice-500` for the favourite star. Credo-motion decided "No amber" for urgency on Home (2026-11-19): ask the user whether that was meant system-wide. | 8 `notice` tokens, 5 components, the star in 4 places |
| 8 | Quiet surfaces: how do fields, cards and tracks separate? | Pick one `bg/subtle` and one page colour with a measured step between them, as credo-motion did (1.12:1 card on page). Today: 1.00 to 1.09. Needs a design pass with real screens, not arithmetic. | `bg/page`, `bg/subtle`, `bg/track`; 8 field-like components |
| 9 | Lines: hairline strength, and do cards keep outlines? | One `border/hairline` and one `border/subtle`. On outlines, credo-motion decided "one edge per surface, no stroke" (2026-11-20): recommend the same here, after decision 8 gives cards a visible step. | 23 line rules, 5 outlined cards |
| 10 | Dark theme: patch or rebuild? | Patch now with existing tokens (blue text, tooltip, pressed overlay, `white`): 4 fixes, no new colour. Treat an iOS-style dark (credo-motion, locked 2026-11-21) as a later project. | 31 dark misses; 13 one-value tokens |
| 11 | Type weights: 700 or lighter? | Ask first whether Georgian in Noto Sans reads differently at 500 and 700 than Latin does. Credo-motion decided 400 / 500 and 600 only for the main figure (2026-11-19), in Inter and in English. Test on a Georgian screen before choosing. | 11 rules at 700, 38 at 500 |
| 12 | Type sizes: is 14 the body, and what is the floor? | Floor 12, no 10px. On body size, credo-motion decided "customers are 40+, pick readable" and uses 17 and 15 (2026-11-14). Recommend moving row names up, in a separate pass with real Georgian strings, because Georgian words run long. | 38 selectors at 14, 27 at 12, 5 at 10 |
| 13 | Letter-spacing on body text: keep 0.02em or drop it? | Drop it. It is applied to 11 of 38 body selectors today, so most of the product already ships without it. Check in Figma first. | 38 selectors |
| 14 | Typeface | Could not be established: the font files are not in the project. Confirm what the app really ships (Helvetica Neue is not licensed for Android or web by default; iOS has its own Georgian face). | Every text rule |
| 15 | One pressed state for everything tappable | Yes. Credo-motion decided press feedback on keys and rows in every flow (2026-11-13) and a grey pressed row (guide › list-row). Add `bg/subtle-pressed` to all rows, cards, tiles and chips. Hover follows decision 3. | 36 components with no pressed state |
| 16 | One disabled look | Yes: `bg/disabled` + `text/disabled` everywhere; no opacity. | 8 components, 5 looks |
| 17 | 44px minimum touch area | Yes, as a rule with a test. Credo-motion decided it for text links (2026-11-17). | 15 parts |
| 18 | Selection: 5 components into 2 | Yes: Option card for a choice that changes the flow, List row with a select mark for picking an item. That is credo-motion's decided split (patterns › selection, 2026-11-17). | `Radio`, `RadioBox`, `SelectableCard`, `AccountOption`, `CurrencyOption` |
| 19 | Pills: Badge, Chip, Status badge | Yes: three, by job (a static label, a tappable filter, a status). One selected look for Chip. | `Badge`, `FilterChip`, `StatusBadge`, `CardStatus`, 5 inline pills |
| 20 | Tone names | One set everywhere: `success`, `info`, `warning`, `danger`, matching the role names. | 6 components, 4 vocabularies |
| 21 | Prop names | One word each: `selected`, `size` (`lg / md / sm`), `iconStart / iconEnd`, `title` for a row's main line. | 57 components |
| 22 | Tab bar: active colour and label size | Active in `accent/text` (blue means tappable and selected; orange at 3.00:1 cannot carry a 10px label). Label 12px or icon-only labels at 11. Credo-motion's glass capsule (2026-11-21) is a separate question under decision 2. | `TabBar` |
| 23 | Home tiles: one Tile component or five patterns? | One Tile with a person variant. Five boxes with five widths is drift, not design. | `Shortcut`, `OperationItem`, `Template`, `FavouriteItem`, `ContactVertical` |
| 24 | Icon set | Could not be established: 32 of 285 are in code. Decide whether the custom set stays, then bring it in whole. | `Icon`, every component with an icon |
| 25 | Which missing components to build first | Sheet, then Card, then Keypad. A bank flow cannot be drawn without the first two. | New work |
| 26 | Corners: one pill, and one small-surface radius? | Yes to one pill (three spellings today). Fold 8 and 12 into 12 unless Figma shows a reason for both. Continuous iOS corners (credo-motion, 2026-11-21) follow decision 3. | 34 pill uses, 8 rules at 8 or 12 |

---

## 8. What could not be established, and how things were counted

**Not established**

- **Figma was not opened.** Everything here is about the site's files. Where the site is wrong about Figma, this audit is wrong too.
- **Where a component sits.** The CSS does not say whether a row is on the page or in a card. Contrast is given for the component's own fill where it has one, and for page or card otherwise. Section 1.4 states which.
- **Gradients.** White on the primary button was computed at the two visible ends of `gradient-1` by mixing its stops in sRGB. The real ratio at a given point depends on the button's width and the angle.
- **Whether the one-value tokens are a gap or a choice.** 13 used theme tokens have the same value in both themes. That may be how Figma defines them.
- **Whether the primitives are upstream.** By value they are not (24 of 98 match). Figma variable aliases would settle it.
- **Whether hover, `Tooltip` and `Dropdown` are real product needs** or came with the documentation site.
- **Platforms.** Nothing in the files says iOS, Android or web.
- **The typeface actually shipped.** No font files in the project.
- **Whether Inter and SF Symbols are `decided` in credo-motion.** They are used there, and I found no `decided` tag on either, so they are not counted as conflicts.
- **The list row's 53px.** It is the catalogue's number. No rule sets it.
- **Line heights where none is set** (15 selectors) fall back to the browser's "normal", which depends on the font.
- **The new Next.js copy** was not audited. If it is a true 1:1 copy, every finding carries over.

**How things were counted**

Scripts, in the session scratchpad at `/private/tmp/claude-501/s/531552003287/scratchpad/audit/` (temporary):

| Script | What it produces |
|---|---|
| `parse.py` | Parses `site.css` lines 455 to 2620 into 354 rules and 1,434 declarations (`rules.json`) |
| `analyze.py` | Tokens defined against tokens used, by group and by CSS property; raw colours (`tokens.json`) |
| `dups.py` | Same-value tokens; theme against primitive values; tokens with no dark value |
| `jobs.py` | Which tokens do which job (text, fill, line) in which state |
| `pairs.py`, `cands.py`, `cands2.py` | The 92 contrast pairs in 1.4 (84 with a target), and the ratios quoted for proposed values |
| `type.py`, `type2.py` | Text styles defined against size, line height, weight and letter-spacing per selector |
| `space.py` | Spacing tokens and literals, radius, shadows, heights, widths, transitions |
| `comps.py`, `states.py` | Per component: classes, tags, handlers, states, icon sizes |
| `dump_patterns.mjs` | The `decided` rules in credo-motion's `content/patterns.js` |

Component overlaps in 4.1 and verdicts in 7.4 are my reading of those outputs, not a count.
