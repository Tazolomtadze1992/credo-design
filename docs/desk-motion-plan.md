# Desk: motion review and plan

17 Dec 2026. Asked for by the user ("some animations are broken [...] review everything with emil and fable and make the improvement plan").
**All three groups are built** (17 Dec 2026: "Fix the broken ones", "Do the next group", "finish everything in plan"), filmed again, and read once more by Fable.
The exact values were chosen by Claude, so they are proposed until the user has played with it. The tables below say what was wrong before.

How it was checked: every interaction was filmed in Chrome frame by frame with real mouse input, and Fable read all the motion code
on its own against Emil Kowalski's rules. "Seen" means it is on film; "code" means it was only read.
Paths are in `prototypes/web-dashboard/redesign/`.

## The rules under all of it

| Role | Value |
| --- | --- |
| Enter, exit, press | `cubic-bezier(0.23, 1, 0.32, 1)` |
| The transfer card's height | the enter curve, 240ms: one move with what is in it. The slow start first planned (`0.77, 0, 0.175, 1`) left the card empty for a moment |
| Period pill, sidebar highlight | `--rd-spring`, 380ms, as before |
| The chart's line turning into another period | the same spring drawn by hand (`spring`, `MORPH` in `parts/motion.ts`), 620ms, as in the T. Costa project |
| Enter | 200ms, scale 0.96, 6px, opacity done in the first 100ms |
| Exit | 120ms, scale 0.98, 2px. Nothing leaves without one |
| Follows the mouse (chart, colours, lit rows) | 0ms |
| Springs | only in Motion, `bounce: 0`; up to 0.12 after a drag |
| On page load | only the chart draws, once, 600ms |

One event, one clock. Old content is never cut to blank. Anything pressed fast is a transition or a motion value, not a keyframe.

## 1. Broken

| # | What is seen | Why | Fix | Where | Checked |
| --- | --- | --- | --- | --- | --- |
| 1 | A news card flies a whole card's width, over the chart, on every press. Four fast presses: four cards over the graph | It was built to clear the deck before changing layer, and the deck now sits beside the chart | Stay in its own column: the front card moves 40px and fades out in 140ms while the next one rises, then it is put at the back unseen. Dragging still follows the hand 1:1. Motion keeps the card's velocity: don't pass `velocity: 0` to `home` | `parts/News.tsx:60-92` | Seen |
| 2 | Changing the period empties the chart, then the line takes 900ms to draw. Dates and the change jump first | The chart is remounted by `key` and its keyframe starts fully clipped | Old line fades out in 120ms under the new one, which wipes in 320ms. Dates and opening line crossfade on the same clock. 600ms draw on first load only | `variants/desk/Standing.tsx:187`, `desk.css:118` | Seen |
| 3 | The chart's dot and crosshair fly in from the right edge, cut straight across off the line, and trail the mouse; the date jumps ahead of them | x and y are separate springs; the date is not on a spring | Dot, crosshair, date and lit line all sit on the day under the mouse, at once. They appear there in 80ms and fade out in place in 120ms | `Standing.tsx:54-70`, `:194` | Seen |
| 4 | After measuring a stretch, the band and its dot sweep to the left edge while fading | The "from" handle doubles as the line's left end, which is 0 at rest | Two values: the handle stays and fades in place; only the lit line grows back | `Standing.tsx:57-68` | Seen |
| 5 | The operations list jumps to other rows at nearly every step of the mouse on the chart | It moves to the day under the mouse each time, with 180ms fades behind it | The list holds still while the mouse moves and turns to the day once it rests for 150ms, with one 120ms fade | `Activity.tsx:19-23`, `desk.css:207` | Seen |
| 6 | Floating cards open with two texts over each other, and close in one frame | Opacity takes 260ms, so what is behind shows through; they are unmounted with no exit | Opacity done in 100ms, scale in 200ms; exit 120ms. `AnimatePresence` for transfer, Cool and account lists | `parts.css:33`, `Top.tsx:20`, `:52`, `Products.tsx:112` | Seen |
| 7 | After sending, the button's label comes back for about 100ms and fades through "გაიგზავნა" in the same spot | `busy` ends in the same frame the button starts to fade | Keep the spinner until the button is gone (`busy={state !== 'no'}`). Keep the tick and text mounted, so undo fades too | `MoveMoney.tsx:195-203` | Seen |

### What was built

- Shared values are in `parts/motion.ts` and `--rd-out` in `base.css`. Floating cards are one part, `parts/Pop.tsx`: it opens, closes, and turns around when pressed again halfway.
- Chart: the marks are placed on the day directly, with no spring. They remember the last day, so they fade in place. The old line stays under the new one until it is covered, for fast presses too. The `release` dial is gone: nothing used it any more.
- The list waits 150ms after the mouse stops (`REST` in `Standing.tsx`).
- News: point 1 is **withdrawn by the user**. The throw is back as it was before this review, over the chart too. Don't propose changing it again. Only the keyboard's place on the cards was kept from the fixes.
- Send button: the spinner stays until the button is gone, and "გაიგზავნა" fades on undo.

## 2. Off

| # | What is seen | Fix | Where | Checked |
| --- | --- | --- | --- | --- |
| 8 | Transfer steps: the old step is cut, the card is empty for a moment, and its height runs on another curve | Old step out in 110ms, new one in over 200ms, height 240ms, one direction | `MoveMoney.tsx:60-77`, `move-money.css:12` | Seen |
| 9 | Switching to მოსალოდნელი makes the panel 61px shorter in one frame | The panel keeps the taller list's height. Rows swap at once | `Activity.tsx:38`, `desk.css:206` | Seen |
| 10 | In a low window, opening an account list scrolls the whole page 103px while the card opens | Open it upwards when there is no room below. No page scroll | `Products.tsx:93` | Seen at 760px high |
| 11 | On load four things animate on their own: the list, one tile, the period pill, the chart | Only the chart | `desk.css:170`, `:206`, `parts/index.tsx:13` | Seen |
| 12 | Picking another card cuts the old amount and fades the new one from nothing, while the card picture changes at once | Swap all of it at once | `Products.tsx:100`, `desk.css:170` | Seen |
| 13 | Crossing the opening level, the line, dot and fill change between green and red at three speeds, through a muddy brown | Colour changes at once | `desk.css:120-130` | Seen |

### What was built

- Transfer: the new step comes while the old one goes, and the card's height moves with them. Next goes left, back goes right. The photos are loaded before they are needed.
- The operations panel always has room for the longer list. The logos are loaded before they are needed.
- An account list opens over its tile when there is no room under it (`Products.tsx`, `press`). The page never scrolls by itself.
- On load only the chart moves. Another card, and green or red on the chart, change at once.

## 3. Polish

| # | What | Fix | Where | Checked |
| --- | --- | --- | --- | --- |
| 14 | The bills pill's hover never plays: logos are spans, so `span + .rd-art` gives every logo the same gap | Delete the hover movement. If it worked, the pill would grow, and hover never moves layout | `desk.css:50-51`, `:224-225`, `:236` | Seen |
| 15 | Blue box round the amount when the step opens | No box on that field: the caret is enough | `move-money.css:44`, `base.css:141` | Seen |
| 16 | On კვირა the dates 16 დეკ and 17 დეკ overlap | Drop the date next to the last when there is no room | `Standing.tsx:145` | Seen |
| 17 | The row's line disappears before its highlight appears | Both at once in, 120ms out | `desk.css:212`, `:230` | Code |
| 18 | The sidebar's tooltip and the period pill animate `top` and `width` | Use `translate`; the next tooltip shows at once while one was just open | `desk.css:37-39`, `parts.css:28` | Seen; no dropped frames |
| 19 | While the card gets shorter, the button may be cut square outside the rounded corner | Clip on the card itself | `MoveMoney.tsx:68` | Code |
| 20 | Each step of the mouse on the chart redraws the whole page | Only the list listens | `desk/index.tsx:36` | Code; no dropped frames here |

### What was built

- All seven, as in the table. The period pill was one layer cut to the picked choice (`clip-path`). Since 17 Dec 2026 it is glass: a cut would take its shadow
  away, so it is a real pill again that moves by `translate` and `width`. It lies outside the layout; no slow frames when filmed.
- Only the list on the right draws again when a day is picked (`memo` in `desk/index.tsx`).

## Fable's second look

Fable read the finished code and filmed it. Fixed after it:

- After one change of period the chart no longer dimmed the line beyond the mouse. This came in with group 1: the old line took the new one's ref with it.
- With the keyboard on a news title, the arrows lost their place after one press.
- With reduced motion, the send button, the bills pill, a chevron and the news arrow still moved.
- With bigger text, an account list could open down into too little room.
- The end of the chart was empty for about 50ms on a period change. A few fades were on their own clocks.

## The two lists change at once

**Decided by the user, 17 Dec 2026** ("none is best"), after playing with five animations between ოპერაციები and მოსალოდნელი: shift, slide,
cascade, roll and wipe. All five are deleted. Don't propose an animation there again.

**The panel of what is coming ends with its last payment** (decided 17 Dec 2026, "i'll go with C"). The user didn't like the empty room under a
shorter list. Two others were tried: a total at the end and rows further apart. Why not those: with one or two payments they "still will look empty".

**Nothing outside the list may move** (decided, same day: "this also moves [...] and it should not"). Both columns share one height, so a shorter
list squeezed the rates card. An unseen copy of the longer list (`.desk-keep` in `Activity.tsx`) now keeps the place, at any text size.

**How the dropdowns appear stays as it was** (decided 17 Dec 2026: "nah just bring back how it was"). The user felt something was off about it, but
liked neither a blur nor a card that comes first with its words after. `Pop.tsx` is the version from before. Don't change it again without a new request.

## Leave alone

The theme switch and its sun and moon, the eye's strike, press feedback, the sidebar's sliding highlight, the tooltip's delay, dragging a news
card by hand, the undo ring, the chevrons, and reduced motion (checked for the period, news and transfer: nothing moves).

## Order

1. Groups 1, 2 and 3: done.
2. The user plays with it at full speed, and again the next day.

Still there: for about 50ms two texts cross when a transfer step changes.

Not checked: a real 120Hz screen, Safari, touch.

## The period turns the line, 17 Dec 2026

- The line is no longer drawn again when the period changes (point 2 above is replaced): it turns into the new one, asked for by the user
  ("it transformed into new one please do that here too"). The dots under it and the dashed level go with it. It is drawn from the left only when the page opens.
- Picked again halfway, it goes on from the shape it has. The mouse on the chart ends it at once. Reduced motion: no turn.
- The dates may not disappear and reappear ("that is not good"). There are always four, at the same four places, and only their text changes, at once:
  "Stay in place", chosen by the user over rolling, counting and the old fade. Those three are deleted. Don't propose an animation there again.
