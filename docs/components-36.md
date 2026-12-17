# 57 components became 36, then 35

> **17 Dec 2026, later:** the user retired Menu ("we don't have this in app"). 35 components are left: 20 ready, 15 `change`.

Built on 17 Dec 2026. The cut itself was decided by the user ("Go with 36"). The new names, the new props and the
small look choices below were made while building, so they are **proposed**: read section 2 and reverse what you
don't like. The live record is `content/component-plan.json`; the site shows it at `/components/`.

Old page addresses still work: each one redirects to the new page (`next.config.mjs`).

## 1. Old name → new name

`=` means the prop kept its name. Props not listed did not change.

### Actions

| Old | New | Props: old → new |
|---|---|---|
| Button | Button | `=`, new `busy`. Variants are now `primary`, `secondary`, `destructive`. `variant="text"` → the new `TextLink` (same file), `size` `medium` or `small` |
| IconButton | IconButton | `=` |
| FilterChip | Chip | `active` → `selected`. New `size` (`large` 40px, `small` 32px), `disabled`. The arrow is no longer automatic: pass `iconEnd="chevron-down"` |
| Badge with `onClick` | Chip | `size="small"`; `filled` → `selected` |

### Inputs

| Old | New | Props: old → new |
|---|---|---|
| InputField | TextField | `=`, new `onIconEndClick`, `iconEndLabel` |
| OtpInput | CodeInput | `=`, new `helper`; `error` can be the error text |
| AmountInput | AmountInput | `=`, new `disabled` |
| Search | SearchField | `=` |
| AccountSelect | AccountField | `=` |

### Selection

| Old | New | Props: old → new |
|---|---|---|
| Checkbox, Radio, Switch | same | `=` |
| SelectableCard | SelectCard | `selected` + `onClick` → `name`, `value`, `checked`, `onChange` (a real radio). `children` removed: use `description` |
| RadioBox | SelectCard | `label` → `title`; add `radio="start"` |
| Tabs | SegmentedControl | `=`, new `label` |
| Dropdown, DropdownRow | retired | the app has no dropdown menu. It was called Menu for a short time |
| Accordion | Accordion | `onToggle` → `onChange`, new `detail` |
| AccountOption | AccountRow | `=`, new `currencies`, `currency`, `onCurrencyChange`, `currenciesLabel` |
| CurrencyOption | AccountRow | one entry in `currencies`: `{ code, amount, flag }` |

### Feedback

| Old | New | Props: old → new |
|---|---|---|
| Badge | Badge | `filled` → `variant="filled"`, `stroke` → `variant="outline"`, `iconStart` → `icon`. `size`: `large` → `medium`, `medium` → `small`. `iconEnd`, `disabled`, `onClick` removed (use Chip) |
| StatusBadge | Badge | `tone` `=`; `size`: `medium` → `large`, `small` → `small`. No automatic icon: pass `icon` |
| CardStatus | Badge | `status` → `tone` (`blocked` → `error`, `inactive` → `warning`, `digital` → `info`); `size="xsmall"` |
| InlineFeedback | Message | `=` (`variant="box"` is the default) |
| SmallFeedback | Message | `variant="plain"` |
| Disclaimer | Message | `variant="plain"`, `tone="neutral"`, `title` `=` |
| Alert | Message | `variant="banner"`; `title`, `onClose`, `closeLabel` `=` |
| Result | ResultMark | `tone`, `icon` `=`. `title` and `children` removed: the screen writes its own text |
| EmptyState, ProgressBar, CarouselDots | same | `=` |
| Tooltip | retired | use Message, or helper text under a field |

### Navigation

| Old | New | Props: old → new |
|---|---|---|
| NavigationBar | PageHeader | `=`, but `variant="home"` (`name`, `greeting`, `avatar`) moved to the `HomeHeader` recipe |
| TabBar | TabBar | `=` |

### Lists & data

| Old | New | Props: old → new |
|---|---|---|
| ListItem | ListRow | `divider` (yes/no) + `inset` → `divider` `inset`, `full` or `none`, and `flush`. New `size`, `align`, `fill`, `selected` |
| SmallList | ListRow | `children` → `title`; `fill="card"` |
| NewOperationButton | ListRow | `children` → `title`; `fill="tint"`, `end={<Icon name="plus" />}` |
| CheckListItem | ListRow | `icon` → `start={<IconDisc size={20} tint="success" icon="check" />}`; `align="top"`, `divider="none"` |
| ListSlot | IconDisc | `tone` → `tint`. `type` removed: pass `icon`, `src` or `label`. `type="avatar"` → use Avatar |
| Transaction | TransactionRow | `type` → `direction` (`out`, `in`) + `status` (`done`, `pending`, `failed`, `blocked`); `media` → `logo`; `blockedLabel` → `statusLabel`. New `inLabel`, `outLabel` |
| KeyValue | KeyValueRows | one row per component → `rows={[{ label, value }]}`. It draws the dividers |
| Avatar, Divider | same | `=` |

### Banking blocks

| Old | New | Props: old → new |
|---|---|---|
| AccountCard | AccountCard | `=`, new `number`, `surface` (`tint`, `dark`), `onClick` |
| CategoryCard | OptionCard | `=`, new `tint`. `vertical` → Tile `size="large"`; `badge` moved to Tile |
| CategoryCard `vertical` | Tile | `size="large"`; `title`, `description`, `badge`, `icon` `=` |
| OperationItem | Tile | `label` → `title` |
| Template | Tile | `amount` → `description`, `label` → `count`, `unread` `=` |
| Shortcut | QuickAction | `=`; add `surface="brand" size={72}` for the old look |
| FavouriteItem | QuickAction | `kind="person"`, `name` → `label`, `amount` → `detail` + `detailTone="error"`, `avatar` → `photo`, `size={64}` |
| ContactVertical | QuickAction | `kind="person"`, `name` → `label`, `description` → `detail`, `avatar` → `photo` |
| Widget | Card | `=`, new `tint`, `outlined`, `padding` |
| ImageUpload | UploadSlot | `=`, new `state="error"`, `errorLabel`, `onDelete`, `deleteLabel` |

### Recipes

Shown at `/components/recipes/`. The code is in `demos/recipes/`.

| Old | Now | Made of |
|---|---|---|
| DueRow | recipe "Due row" | ListRow, Checkbox, IconDisc |
| Contact | recipe "Contact row" | ListRow, Avatar, IconButton |
| Schedule | recipe "Schedule" | Accordion, KeyValueRows |
| SummaryTiles | recipe "Summary tiles" | Card |
| LoanCard | recipe "Loan card" | Card, IconDisc, Badge, KeyValueRows |
| News | `News` in `system/recipes/`, part of recipe "Home" | with `HomeHeader`, QuickAction, AccountCard |

### One vocabulary

- Tone is always `success`, `warning`, `error`, `info` (Badge and Message also take `neutral`).
- Tint is `secondary`, `primary`, `success`, `warning`, `info` (IconDisc also takes `error`, `neutral`).
- `onChange` always gives the new value.

## 2. Choices you may want to reverse

Where two old components drew the same thing differently, one look had to win. I checked the new looks next to the old
ones in the browser, in light and dark.

**Badge**
- Old Badge `large` is now `medium`, because StatusBadge was bigger. Icon sizes follow old Badge: 20, 20, 16, 12px.
- CardStatus had its own colours. It now uses the same tints as StatusBadge.
- StatusBadge drew an icon by itself. Now you pass it.

**Chip**
- Fully round, 40 and 32px. The 24px tappable Badge is gone: a 24px control is too small to tap.

**Message**
- Title weight is 500 everywhere (Disclaimer was 700).
- `plain`: 20px icon, 8px gap (SmallFeedback was 24px and 6px).
- `banner`: only `error` interrupts a screen reader. The other tones wait their turn. Alert interrupted for all four.

**Button**
- Heights are minimum heights, so a long label wraps and the button grows.
- TextLink gap is 8px.
- Filled labels are in capitals. This one is decided (17 Dec 2026), not proposed.

**ListRow**
- Boxed rows have one shape: radius 12, padding 12/16. SmallList was 12/12/12/24. NewOperationButton was 14/16 with radius 8.
- Checklist rows: 12px second line, regular title, 12px gap.

**IconDisc**
- Default is a `Background/Secondary` circle with no ring. ListSlot was `Secondary/50` with a ring: that look is now
  `tint="quiet"`. Transaction row uses it, because the real screens do.
- `neutral` is a grey circle. It was white with a ring.
- Status tints use step 600 for the icon, like the old circles. `error` keeps `Negative/500`.

**SelectCard**
- Title is 16px (RadioBox was 14px). The border is always 2px.

**AccountRow**
- Currency lines appear only inside a selected account row. They can't be used alone any more.

**QuickAction**
- Default is the page surface at 56px. The old Shortcut look needs `surface="brand" size={72}`.
- The piece is 24px wider than its circle, so labels have room. FavouriteItem was 88px with a 64px circle: the same.
  Shortcut was exactly as wide as its 72px circle: it is now 96px, so a row of them is a little wider.
- Second line is 12px with an 8px gap. ContactVertical was 10px with a 4px gap.
- `surface="picture"` uses `White/Alpha 64` for the circle. In the dark theme that token turns black.

**Tile**
- A tile fills its column. The old ones had fixed widths (114, 104, 165px).
- The circle takes the tile's tint. Template had a white circle with a ring and a 16px icon.
- Radius 12, gap 8 for both sizes.
- The corner badge is the coral pill for both sizes. Vertical CategoryCard used a grey Badge.
- The unread dot lost its ring.

**Recipes**
- Summary tiles use the `-50` tints (was `-100`). Schedule is a bordered accordion (was a grey box). Loan card sits on Card.

**TransactionRow**
- Money in now shows "+" and says "შემოსული" to a screen reader; money out says "გასული".
- `pending` and `failed` show a small Badge under the title, the way `blocked` did.

**AccountCard**
- The card number is the last line, under the currencies, as on the real Home screen. It can hold a logo too.

**PageHeader**
- The back arrow is `Secondary/500`. From the screens, proposed.
- Titles wrap to two lines, then cut.
- `HomeHeader` greets in Georgian by default ("გამარჯობა").

**Others**
- SegmentedControl is now a group of pressed buttons, not tabs: it switches a view, it has no panels.
- Card is a `div`, not a `section`.
- UploadSlot is a box with a button inside, so the delete button can sit next to it.
- Redirects from old pages are temporary (307), so they are easy to change.
- Page titles are sentence case: "Icon button", "List row".

**From the screens, proposed** (built, marked in the catalogue, waiting for you):
Chip selected = filled `Secondary/500` with white text. SelectCard selected = 2px `Secondary/500` border on
`Background/Secondary`. ListRow selected = `Background/Secondary`. AccountCard `surface="dark"`. QuickAction dashed "add"
ring. UploadSlot error look (it borrows TextField's error colours).

## 3. What is left, and why

20 of the 35 are `ready`. These 15 are still `change`:

| Component | What is left | Why |
|---|---|---|
| Button | Readable disabled text | Needs a colour role |
| Chip | Confirm the selected look | From the screens |
| AccountField | Figma's two sizes | Not recorded in `docs/` or the catalogue |
| SelectCard | Confirm the selected look | From the screens |
| AccountRow | "Other bank" and "add a card" variants. Selected border is still 1px | Variants not recorded. The border waits for "one selected look for everything you pick" |
| EmptyState | Read and confirm the guidelines | They are proposed |
| PageHeader | Confirm the back arrow colour | From the screens |
| TabBar | Labels are 10px | A bigger size is a type decision |
| ListRow | Confirm the selected look. Weight of the large title | Proposed; not read from Figma |
| IconDisc | Check the icon colours of the green, blue and amber tints | Step 600, as before; not checked in Figma |
| TransactionRow | Swipe to repeat. Own looks for pending and failed | Needs the Figma variant and a gesture |
| AccountCard | Figma's four variants. Check the dark surface | Not recorded; the dark one was built from the screens |
| QuickAction | Colours of the dashed "add" ring | Not read from Figma |
| Tile | What the red number and the dot mean | Never established |
| UploadSlot | Confirm the error look. The uploaded look | Proposed; inferred in the original |

Not touched on purpose: no new colours, no colour roles, no change to status text colours or contrast.

`npm run parity` now reports three things: pages that moved (expected), component pages that stayed and changed
(expected), and other pages. Five other pages differ from the original (`/`, `/accessibility/`, `/changelog/`, `/icons/`,
`/typography/`). They differed before this work too.
