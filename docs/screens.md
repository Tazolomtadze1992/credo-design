# What the real screens teach us

17 Dec 2026. Two flows from the Credo Helper file were rebuilt with our components: auto loan (11 screens) and
international transfer (11 screens). They use the 36. See them at `/prototypes/auto-loan/` and `/prototypes/swift/`.

**Everything here is proposed.** Nothing was decided, and the Figma file was only read.

Each place where a screen draws a component differently from the system is one line in `prototypes/prototypes.css`, under
"Where the screens differ". When the system catches up, its line goes.

## Status screen: a template

The last screen of a flow is `system/templates/StatusScreen.tsx`. It is a template and not a component because it is a whole
screen with a fixed order, made of parts we already have. Our research calls that a template
(`atomic-design/templates-are-content-skeletons`). The round mark stays a component, since other screens use it too.

Always there: the mark, the title and one button. Optional: text, recipient, amount, fee, details link, second button, close.

## Missing from the system

Both flows needed these, so they were built in `prototypes/parts/`.

| Part | Where it is used | Why it looks worth adding |
|---|---|---|
| Sheet | Ways to send, one-time code | Two sheets in two flows, each with a different header |
| Section title | Home, operations, transfers | Same style on every screen, with or without a link |
| Select field | Transfer form, 5 times | The input has no way to pick from a list |
| File upload | Transfer details | Needs a delete button and "add another" |
| Detail row | Check before paying, 14 rows | Label above value. Built on List row, but the order is turned around |
| People row | Operations, transfers | Photo, small badge, name and a quiet second line |
| Product tile | Products | Colour, icon, name and amount |
| Month picker | Loan amount | A row of Chips that scrolls, where the chosen one is bigger |
| Code sheet | Both flows | The one-time code step, drawn twice and differently |

## The screens disagree with the system

- Section titles are in Georgian capitals. The system has no section title yet.
- The account card on Home is greyer than our dark one.
- Month chips that aren't chosen are 24px high. Ours start at 32px, because 24px is too small to tap.
- The middle ring of the error and warning marks is lighter than ours.
- Round buttons in headers have a darker fill than ours.

The 36 settled these: option cards and tiles have tints, the account card has a dark look and a card number, a person is a
Quick action, the back arrow is blue, and money in has a plus.

Decided by the user on 17 Dec 2026: filled buttons are in capitals, as on the screens.

## The screens disagree with each other

| What | One screen | Another |
|---|---|---|
| One-time code sheet | Big title, "4 / 6", plain phone number | Small title, no step, phone number you can edit |
| Same step, boxes | Grey | Pale blue |
| Secondary button | 48px with an icon on the left | 56px without an icon |
| Status screen | Has a close button | Has none |
| Transaction row | 40px mark, 14px text | 48px logo, 16px text |
| Money | `5,752.00 ₾` | `300.00₾`, `15.00 $`, `100.00 USD` |
| Empty fields | Pale blue | Grey on selects, which look switched off |

## Problems in the flows

Most important first.

1. **The transfer fee changes.** It is 15.00 $ on the form and in the total, then 5.00 $ on the last screen. The prototype
   shows 15.00 $ throughout.
2. **The error screen says only that an error happened.** Our research asks for what went wrong and what to do next
   (`fintech/govuk-error-wording`).
3. **The success screens have no reference number.** Our research asks for a record people can keep
   (`fintech/govuk-confirmation-record`).
4. **All consents are already ticked** on the loan terms. Worth checking with legal.
5. **The progress bar is always at 25%**, at step 1, 3, 8 and 4 of 6. The prototype's bar follows the step.
6. **The loan changes its name** from auto loan to auto lombard to "loan, digitally" inside one flow, and the steps go from
   8 / 9 to 4 / 6.
7. **A radio button is used as a checkbox** for "I will use an intermediary bank". A radio can't normally be switched off.
8. **No button has a sending state**, though both flows send money or a request.
9. **All four status templates share one title**, "the transaction is being processed", also on the green and red ones.

Spelling mistakes fixed in the prototypes: არიჩიე, მონაცმების, ადლდაგი, განაკვეთ, Goergia. They are still in Figma.

## Where the prototypes differ from Figma

- Inter replaces Helvetica Neue, so some lines break elsewhere and medium weight Georgian looks lighter.
- The fee, the progress bar and the spelling, as above.
- The amount keyboard no longer suggests a one-time code. The code keyboard does.
