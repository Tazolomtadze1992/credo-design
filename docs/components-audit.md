# Component audit

> **Status, 17 Dec 2026 (later the same day): the 36 are built, and then the user retired Menu.** 35 are left: 20 are ready,
> 15 still have something to do.
> `docs/components-36.md` has the old and new names, the choices made while building and what is left. The names and
> props used there are still proposed. Everything below is the audit as it was written, with the old names.

17 Dec 2026. **The cut from 57 to 36 is decided** (the user, the same day): what stays, what merges, what becomes a recipe and
what is retired. **The rest is proposed**: the changes, the new names, the additions and the order. Nothing is built yet. The
live list is `content/component-plan.json`.

Fixed the same day, without changing a look: code pasting and SMS autofill, amount entry, 44px tap areas, errors tied to
their fields, spoken labels in Georgian. The tables below describe the components as they were before that.

Fable reviewed all 57 components in the code. Claude then looked at each one on screen, compared them with the Figma
library and checked Fable's claims. Where this differs from section 7.4 of `audit.md`, this file is newer; the
differences are listed at the end.

## The short version

| | Count |
|---|---|
| Components today | 57 |
| Merge into another one | 14 |
| Turn into a recipe (a fixed arrangement of other components) | 6 |
| Retire | 1 |
| **Stay** | **36** |
| of those, fine as they are | 5 |
| of those, need a change | 31 |

A component stays if at least one of these is true:

1. It has behaviour or states a screen should not rebuild, such as typing, selecting or opening.
2. Other components are built from it.
3. It is a bank object that repeats across flows, such as an account or a transaction.

The reason for the sprawl: about 32 of the 57 come from one Figma page called "Content", which holds pieces cut out of
screens. 45 of the 57 are not used by any other component.

## Merge (14)

| Component | Goes into | Why |
|---|---|---|
| SmallList | List row | One line and a chevron |
| NewOperationButton | List row | One line and a plus |
| CheckListItem | List row | A row with a small check |
| RadioBox | Select card | A box around a radio; the box's padding can't be tapped |
| CurrencyOption | Account row | In Figma it is the currency line inside the account picker |
| DropdownRow | Menu | Only exists inside Dropdown |
| StatusBadge | Badge | Badge with a colour |
| CardStatus | Badge | The same again, at 10px |
| SmallFeedback | Message | Message without a box |
| Disclaimer | Message | Message without a colour |
| Alert | Message | Same parts: colour, icon, title, text. It adds a close button and runs edge to edge |
| FavouriteItem | Quick action | Round picture with a name under it |
| ContactVertical | Quick action | The same, with a star |
| Template | Tile | Box with an icon, a title and a second line |

## Turn into recipes (6)

A recipe is documented, but it is not a component to maintain.

| Component | Recipe |
|---|---|
| Contact | List row + Avatar + Icon button |
| DueRow | List row + Checkbox + a small amount field |
| Schedule | Accordion + Key-value rows |
| LoanCard | Card + Icon disc + Badge |
| SummaryTiles | Two tinted Cards |
| News | Stays with the Home screen |

## Retire (1)

**Tooltip.** It is a drawn bubble: nothing opens it, places it or closes it. Figma has a Tooltip page that was not read, so
one real screen that uses it would change this. Mark it replaced, don't delete it.

## Stay as they are (5)

Radio, Avatar, Divider, ProgressBar, CarouselDots. The last one still needs a darker inactive dot.

## Stay, with a change (31)

| Today | Proposed name | Change |
|---|---|---|
| Button | Button | Add a busy state. Readable disabled text. Let long Georgian labels wrap. Split the text version off as Text link |
| IconButton | Icon button | Small size is 40px: make the tap area 44 |
| FilterChip | Chip | Takes over the tappable Badge. One selected look |
| Badge | Badge | Label only, with a colour |
| InputField | Text field | The icon at the end can't be tapped, so "show password" can't work. Tie the error text to the field |
| OtpInput | Code input | Pasting a code keeps one digit. No SMS autofill. No disabled look or error text |
| AmountInput | Amount input | Accepts "1.2.3,4". Default label is in English |
| Search | Search field | Clear button is 20px |
| AccountSelect | Account field | Bring back Figma's two sizes |
| AccountOption | Account row | Bring back Figma's variants (other bank, add a card) and the currency lines |
| AccountCard | Account card | Can't be tapped. Bring back Figma's four variants |
| Checkbox | Checkbox | Tap height is 20px |
| Switch | Switch | Tap height is 24px |
| Tabs | Segmented control | It switches a view, it isn't tabs. 32px high |
| Dropdown | Menu | Rows are 32px high. Screen readers don't hear what is checked |
| Accordion | Accordion | Takes the Schedule recipe |
| SelectableCard | Select card | Make it a real radio. One selected look |
| CategoryCard | Option card | Keep the horizontal one. The vertical one becomes a Tile |
| InlineFeedback | Message | Takes the other three message types |
| Result | Result mark | Only the rings and the icon |
| EmptyState | Empty state | Write its guidelines |
| NavigationBar | Page header | Four headers in one component. The greeting header moves to Home |
| TabBar | Tab bar | Labels are 10px |
| ListItem | List row | Give it a minimum height (a title-only row is 20px), a pressed look and a selected look |
| ListSlot | Icon disc | Replaces ten circles drawn by hand in other components |
| Transaction | Transaction row | Only colour tells money in from money out. No pending or failed. Bring back Figma's swipe to repeat |
| KeyValue | Key-value rows | Let the list draw its own dividers |
| Shortcut | Quick action | Takes the two person tiles |
| OperationItem | Tile | Takes Template and the vertical CategoryCard |
| Widget | Card | Becomes the base white card everything else sits on |
| ImageUpload | Upload slot | Loading looks like the default. No error state |

## Add

| Part | Where it stands | Needed for |
|---|---|---|
| Bottom sheet | Not found in Figma or code | Choosing an account, a currency or a filter; confirming |
| Number keypad, with "." or Face ID | In Figma, not copied | PIN, amounts |
| Code block: title, number, cells, resend timer | In Figma, not copied | Login, confirming a transfer |
| Account picker with currency lines, card art | In Figma, not copied | Transfer, payment |
| Success screen | In Figma, not copied | The end of every flow |
| Review step before sending | Not found in Figma or code | Transfer, loan |
| Confirm dialog | Not found in Figma or code | Blocking a card, deleting a template |
| Loading: busy button, grey placeholder rows | Not found in Figma or code | History, balances, submitting |
| Section header | Not found in Figma or code | Home, dates in history |
| Text link | Split off from Button | Everywhere |

Later: swipe actions on rows (in Figma), number chips 3 / 6 / 9 (in Figma, purpose unknown), toast, date field.

## Problems across all components

**Colour contrast, light theme, measured.** Normal text needs 4.5.

| Text | Contrast |
|---|---|
| Disabled button (disabled text is exempt, but this can't be read) | 1.19 |
| SmallFeedback: warning / success / info / error | 2.15 / 2.4 / 3.1 / 4.14 |
| StatusBadge: warning / positive / informative / negative | 2.54 / 2.86 / 3.55 / 4.38 |
| Green income amount | 2.4 |
| NewOperationButton | 2.82 |
| Transaction second line | 2.85 |
| Alert text: warning / success | 3.82 / 4.12 |

**Touch.** Only Button has a pressed look; nine other places react to a mouse hover, on a phone app. Many targets are under
44px: clear and close 20, back arrow 20 wide, checkbox 20, switch 24, tabs and menu rows 32.

**Same job, different look.** "Blocked" is drawn three ways: Badge in Transaction, CardStatus on the account card,
StatusBadge negative. The four pick-one components have different selected looks.

**Language.** Spoken labels such as "Close", "Back", "Clear" and "Amount" are fixed in English, next to Georgian defaults.

**Naming.** The same colour is called positive in one component and success in another, negative or error. `onChange` gives
back a different kind of value in different components.

**Not usable yet.** DueRow never tells the screen what was ticked or typed. LoanCard prints the English word "process" if
no label is given.

## Decisions for the user

1. ~~Is this list the direction?~~ Yes, decided 17 Dec 2026.
2. iOS only, or Android and web too? Settles hover and Menu.
3. One selected look for everything you pick.
4. The chip's selected look.
5. Colours for status text. Waits with the colour roles in `audit.md`.

## Order

1. Done 17 Dec 2026: each component in the catalogue is marked ready, change, merge, recipe or retired.
2. Done 17 Dec 2026: code pasting, amount entry, tap areas, errors tied to fields, spoken labels. Left for the merges:
   DueRow (becomes a recipe) and the mixed names for colours and `onChange`.
3. Build the base once: Card, List row and Button, with pressed look, 44px targets and focus.
4. Do the merges.
5. Add what is missing: bottom sheet first, then what Figma already has.

## Where this differs from `audit.md` 7.4

- Kept apart: AccountSelect and Text field; Result and EmptyState; AccountOption and List row; Avatar and ListSlot.
- Transaction stays a component.
- Badge and StatusBadge become one. Alert joins Message (Fable would keep Alert separate).
- Two cards, not one: Select card (pick) and Option card (go). Quick action and Tile are also separate.
- Tooltip is retired, not on hold.

## Not established

- What the live app really uses. The Figma library has no finished screens, so no verdict here rests on real usage.
- Figma pages not read: Badge, Tooltip, Search, Tabbar, Progress, Radio Button, Checkbox, Slider carousel. "Not found in
  Figma" means not found on the pages that were read.
- What Template's red number and dot mean.
