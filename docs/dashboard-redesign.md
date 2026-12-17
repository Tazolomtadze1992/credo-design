# Web dashboard redesign

Started 17 Dec 2026. Everything here is **proposed** until the user picks. The page as it is: `prototypes/web-dashboard/`
(`/prototypes/web-dashboard/`). The design: `prototypes/web-dashboard/redesign/`, alone
with DialKit at `/prototypes/web-dashboard/redesign/full/`. A free canvas with all six was tried first and
turned down by the user the same day: "just one at a time and switcher". The switcher between today's page and Desk was
removed later that day ("remove this today desk thing"). Shift + F draws every distance over the page, asked for by the user and brought from the
Credo website (`Spacing.tsx`, `measure-spacing.ts`); a button or row up to 64px high counts as one thing, so nothing inside it is measured.

The user's words about today's page: "everythings kinda huge and shouting, big blocks, big typography, weird things
happening, blues and things, everythings too much."

## What is wrong today

Analysed with Fable, using Interface Craft's critique method. Shift Nudge was asked for but its server refused: the account
was not an active member that day. Sizes are from the copy at 1440px wide.

1. **No way in.** A 1303 × 174 gradient block, six white cards and fifteen equal rows compete. The biggest picture is an advert: the news card has 2.3 times the area of the account card.
2. **One fact, ten amounts.** 8,46 ₾ shows four times above the fold, next to six zeros. Loyalty takes 205px to say zero.
3. **Bold is the normal voice.** Six titles at 20/700 and a total at 32/700, so nothing ranks.
4. **Blue and coral without a job.** Blue is on the block, twelve icons, four links and seventeen discs. Coral rings the adverts, and no button has it.
5. **Circles that say nothing.** 17 discs at 48px. 13 of the 15 in the transactions hold the same arrow, which the minus already says.
6. **The bank's raw text as titles.** "გადახდა - TBC_P2P 7.00 GEL 13.12.2026" repeats the amount and shows a second date that differs from the row's.
7. **Half the page is empty.** The transactions run about 1 100px past the right column, and the first one starts at 837px of 900.
8. **The menu moves the page.** Twelve icons without words; touching the edge widens the menu and pushes everything.

## What we take from T. Costa and Wealthsimple

Sources: his posts as studied in `~/Desktop/Claude/TcostaxBanking` and `~/Desktop/Claude/Dashboards`, and
[Wealthsimple: one year post-acquisition](https://performance.dev/wealthsimple-year-one).

- One number straight on the page, then the evidence under it.
- Grey first. Logos and photos are the only strong colours; green means money in or a rise, red a fall or a problem, coral the button that sends, blue the focus ring.
- 17 Dec 2026: five colour changes after a review with the two colour skills ("Make all five"). The tab that isn't picked has the grey of the periods (3.28 to 5.45 in light);
  dark's second grey is `#b4b4b4` (APCA 51 to 60 on cards); the piggy, the % and the loan's ring lost their green and coral, which meant other things there
  (the paid part of the ring is Credo's blue with round ends since, by the user: `#1e6e91`, and `#469bc3` of the same ramp in dark;
  the piggy is green again, "this icon can be green": the chart's `--rd-up`, as strong on the card as the ring's blue); the green of amounts in light is
  `#257a3d` (4.46 to 4.77 on the page) and the chart's line follows it; one red, and the unused tints are gone. White on the coral button is 3.00, below 4.5: left as it is, a question for Credo.
- Dense, aligned rows with tabular numbers.
- A raw line with every data point.
- A move-money card: two main actions, the rest as rows.

What does not move over to a retail bank: percent change "today", red for ordinary spending, 11px text, and tables that need a
portfolio. A design has to hold for a customer with one account and 8,46 ₾, so a dial switches between customers: many products, one of each kind, and 8,46 ₾.

## Round one: five directions

Ledger, Desk, Counter (sending money), Month (a ruler of what is coming) and Glance (what changed since the last visit).
17 Dec 2026, the user: "I'd explore ledger, desk and ledger with desk card more. u can remove others". The other three are deleted.

## Round two: three designs

| | The page is for | Signature moment |
| --- | --- | --- |
| Ledger | What happened to my money | "Balance after" is alive: moving through rows rolls the top figure |
| Ledger + card | The same, with sending money on the page | Desk's move-money card is the one raised object |
| Desk | Where I stand | Drag across the balance line to measure a stretch |

17 Dec 2026, the user: "just leave desk and work on it". The two Ledgers are out of the project; only Desk goes on.

What the user said, and what follows from it:

- "the problem with ledger now is that i lost all the information main screen showed, now its just dashboard of operations and
  that's bad". So every design shows on the page itself what today's main page shows: total and currencies, the three
  actions, accounts and cards, loyalty, news, transactions, saved payments and rates. A menu item does not count.
- "Try to match design polish to tcostas". `base.css` holds the result: three surface steps, light from above, sunk
  tracks and raised thumbs. The parts every design shares are in `parts/`.
- Merchant logos are real and come from credo-motion-lab. Wolt and Nikora were downloaded for it at the user's request; they
  are for prototypes only.

## Round three: the Wealthsimple screen as the foundation

17 Dec 2026, the user, with a picture of Wealthsimple's web app (T. Costa's art direction): "use this screen as design foundation
please. colors, containers, its glassy look, ctas, nav everything basically". The same day: "Go neutral" for the greys, and "keep tint
version in dialkit too". Where this differs from the lists above, this wins: percent change and a red falling line are in now.

Measured from the picture, and kept in `base.css`:

| | Value |
| --- | --- |
| Page | `#f2f2f2` |
| Glass container | white at 50%, a lighter rim, one soft shadow straight down, no grey outline |
| Container under the pointer | solid white |
| Picked menu item and time range | flat `#e0e0e0`, rounded square |
| Main actions | white glass pills with dark text. Coral is only on the button that sends money |

Proposed, how Credo's page sits on it:

- Top bar: the customer on the left; mobile, utilities and transfer on the right. All three open one floating card, already filled in.
- 17 Dec 2026: the chart is stronger in light ("Use stronger colors"), where it "gets a bit lost". Measured as the distance from the page in OKLCH
  lightness: the line takes the green of the amount (`--rd-in`, 0.34 to 0.43; dark is 0.54), the dots 40% to 55% (0.14 to 0.24, as in dark), the dashed line 18% to 30% (0.13 to 0.23).
  Dark is unchanged. The red line was strong enough already (0.45).
- The total, its change and the chart lie on the page itself. The fill is fine dots; the dashed line is where the period opened.
- Accounts, Cool points, saved payments and rates are glass containers. News is a deck of cards, see below.
- Operations and what is coming share one panel with two tabs. The pill in the side menu counts what is coming and opens that tab.
- Left out: showing the total in dollars or euros. The card's own $ and € balances are on its container.

### The news deck

17 Dec 2026, three rounds with the user. The bank's dark pictures on dark cards: "This cards look trash". Pastel cards with a drawn
object and a button, after the promo carousel: "Still not loving that cards. tcostas ones are calm and better colors. can we do
something similar? also simplify this arrows, just icons like tcosta please". So now it follows "For you" on Wealthsimple's main page:

- One muted colour a card, lit from the left, measured from that screen: brown `#67544d` to `#493330`. Saving is the same tone in
  green and insurance in slate (proposed). One object on the left, standing on the bottom edge. Title with a small chevron, one line, no
  button: the whole card is pressed. The first two titles are the bank's; the line under each is proposed.
- The Cool card is out: "do osmething instead of cool-ebi one please i hate that logo". In its place is Credo's health insurance, 15% off
  until 31 December 2026 (from the website's promotions; picking it is proposed). Cool points keep their row under the accounts, still
  with the logo.
- The next card shows as an 8px strip on top, in the page's haze.
- The arrows are bare icons. Back is faint on the first story.
- The objects (card, jar of coins, umbrella) were modelled and rendered in Blender for this page. The script is
  `docs/news-objects/studio.py`.
- Swap, as the user asked: "do something like [...] child platform [...] When u change cards there existing one goes back and new comes
  in". After `mobile-card-stack.tsx` there. The front card goes out whole, changes layer only when it no longer touches the pile, and
  slides in under it, hazing only then. Back is the same path reversed. Cards can be dragged. With the keyboard or reduced motion
  nothing flies.
  **Decided 17 Dec 2026: this throw stays**, also where it passes over the chart. Two replacements were tried to keep it off the chart and both
  turned down: a short fade ("got broke to fuck") and a card sliding in from the right ("wtf is this. we had good animation for this please
  bring that back how it was"). Don't change it without the user.
- 17 Dec 2026: its title is შეთავაზებები, offers ("this should be offers"), the word the sidebar has for that page. Today's page, copied 1:1, still says სიახლეები.
- It is in `parts/News.tsx` and `news.css`. DialKit has the strip's height, the side it leaves by and the spring.

Also taken out by the user: the "ჩემი ფული" label under the chart.

### Going through the screen with the user

- 17 Dec 2026: the templates block (შაბლონები) is out of the page: "Do I need templates/ shablonebi here? i think not". They are still in
  the transfer card that opens from "გადარიცხვა", with adding a new one. Rates take the full width.
- The Cool points row keeps its logo "for now".
- 17 Dec 2026: the start date and amount under the chart ("17 სექ · 9 188,59 ₾") are deleted. The user asked twice what it meant. The dashed
  line stays without a label; the green change under the total says the same.
- 17 Dec 2026: the header of ოპერაციები stands apart from its list, as on T. Costa's card ("tcosta has generous space there"). There the header is 1.2 times as far from the first logo
  as two logos are from each other; here it was 20 against 24, now 36 against 24.
- 17 Dec 2026: DialKit is not on the published site ("no dialkit should be visible"), only while developing (`TUNING` in `Viewer.tsx`). The page takes the full width there.
- 17 Dec 2026: Desk opens in dark ("should be darkmode default"). A theme picked with the switch still wins after a reload.
- 17 Dec 2026: "give theme switcher please", marked above settings in the sidebar. A moon in light, a sun in dark. It drives the same
  setting as DialKit's Theme and is remembered after a reload. The whole page turns at once; only the icon moves.
- 17 Dec 2026: the bills pill in the sidebar is the same glass as the buttons on top ("this should also have glassy look like them").
- 17 Dec 2026: the period beside the change ("თვე") is out, it repeated the picked tab, and so is the "ჩემი ფული" label over the total
  ("no need imo for both"). The eye sits beside the amount. It steps aside while the chart is read.
- 17 Dec 2026: the top of the eye is on the same line as the top of the digits ("align top").

- 17 Dec 2026: one container for each kind of product, never more than four, instead of one for each product. The user asked "what if i have
  more than one cards? more than one sesxi", saw it built and said "lovely do that". One product of a kind looks as before. Several show how
  many and open a floating card with each one.
- 17 Dec 2026: three cards listed on their container were turned down: "show one at a time. also instead of mastercard logo show card". The
  container shows one card's balance with a small picture of that card. Proposed: picking a card in the floating card puts it there; the tick
  marks it. A card with no dollars or euros shows 0,00 for both ("just 0 balance for both"). The last digits show in the list, and when the pointer rests on the container. The dark card is the bank's picture, the letters card is the friend card's, the gold one is made up.
- 17 Dec 2026: "corner radius does not look good", about a lit row in the floating card. Rule used (better-ui): a row stops 8px from its
  container on every side and its corner is the container's less 8px. 24 and 16 in floating cards, 16 and 8 in the operations list. The
  lines above and below a lit row fade out.
- Details are proposed: deposits and savings are added up currency by currency and never converted (the total on top still is, as before); for loans
  the line under the sum is the next payment of all of them.
- Open: whether two cards at Credo can share one account (then list accounts, or the same money shows twice), and how a late payment shows.
- 17 Dec 2026: "this dropdowns can be done better". Five were tried in DialKit and the user chose the short list ("short list good"): one line for each
  product, 296 wide with 44px rows like the transfer card: its picture or ring (deposits have neither: "remove icons from here"), its name, its digits or yearly rate, its amount. Names drop the word
  the tile already says. A loan's next payment is under მოსალოდნელი. Not chosen, and deleted: the tile growing over its row, a floating card with big pictures,
  the tile getting taller, and a pile of products thrown like the news.
- 17 Dec 2026: "very weird spacing", reviewed with Interface Craft and better-ui; the numbers are proposed. There were about 20 distances and cards with 16, 18 and 20 at
  their sides. Now 8 inside a part, 12 from a title to what it names and between tiles, 16 inside every card, 40 between sections in both columns
  (it was 30 and 18). Every row is 56 high, rates and operations. The line under the chart has 16 above and below. The 56 under the top bar and the 64 between the columns are as before.
  `--desk-section`, `--desk-near` and `--desk-pad` in `desk.css`; DialKit has Between Sections (it took the place of Above Accounts) and Card Padding.
- 17 Dec 2026: "can we show 3 instead of 4 here?", and which was left open ("whatever u think is more needed"). Savings and deposits share one container, დანაზოგი, so nothing is
  hidden: what I can spend, what I have put away, what I owe. Its list has each one with its digits or yearly rate. The last money added to savings shows only with four.
  DialKit, Accounts, has both ("give in dialkit option to show 3 and 4"); three is the starting one, joining them is proposed.
- 17 Dec 2026: the + beside the accounts is gone, and ყველა (all) is at the end of that title ("should we have add or show all?"). It was tried on ოპერაციები too and taken back: "that
  arrows button was good keep that", "i have plans for that". Leave that button alone until the user says what it is for.
  Today's page has ყველა there and no add. A new product starts from პროდუქტები in the sidebar. Its look is picked by the user from six ("Make it like C"):
  the main text colour with the news titles' small right arrow (`.rd-all`), and on hover the arrow slides 2px, as on the news card. A grey box on hover was turned down: "not loving how hover breaks alignemnt". Not picked: grey text, a grey button, a glass pill, coral.
- The sample customer "Many products" is the one DialKit starts with. Not used: a carousel, more rows of containers.
- 17 Dec 2026: type on Desk, decided ("Make all five"). Four sizes: 36 the total, 16 titles and amounts on containers, 14 rows and buttons, 13 small
  text (was 12). Three weights: 600 for the total, titles and amounts on containers, 500 for everything at 14: names, amounts in rows,
  news titles, tabs and buttons, the main one too ("Make both 500"; only here, the system's Button stays 700), 400 for small text and the amount being typed. Three line
  heights: 1.25 the total, 1.4 rows, 1.5 the rest. Only the total is set tighter (-0.025em).
- 17 Dec 2026: "give me controls in dialkit for this tokens". DialKit, All designs, Type: size and weight of the total, titles, body and small text,
  the weight of the amount being typed, the total's line height and spacing, and the two other line heights. They set `--rd-size-*`,
  `--rd-weight-*`, `--rd-line-*` and `--rd-track-figure` in `base.css`; no style on Desk types a weight or a line height of its own.
  Text Scale moves all four sizes together. Body from 16 up puts the accounts two by two.
- 17 Dec 2026: "give me also control in dialkit for this space", from the top bar to the total and the news: Desk, Layout, Under Top Bar. Decided: 56 ("under top 56 please"), was 28.
- 17 Dec 2026: "Build both". Cool points are a pill beside the name (coin and count; the card under it has the name, what they are worth and
  the way in), no longer a row under the accounts. One button moves money, გადარიცხვა: top-ups and bills are in its card, one click further.
  The card under Cool is gone since: "cool points on click shows this. please no". The pill is the way to the points' page, and what they are worth belongs there. Don't hang a card from it again.
  The operations list is one row shorter. Opening, closing and focus of every floating card is in `parts/useDismiss.ts`.
- 17 Dec 2026: the Credo logo is off the transfer button: "this button with credo logo is weird. we never do that in real credo". It was coral with
  capitals for a moment ("Use coral"), then turned down: "too harsh bring back how it was". It is glass again, with the word only: the arrow
  today's page uses, put in the logo's place, went too ("remove this arrow too"). Don't propose coral or an icon for it again.
- 17 Dec 2026: the transfer card was "very busy": someone picked already, with a ring that looked like focus, an amount, a coral button "always active and
  shining on me", and the kinds of payment, all at once. Now it is two steps ("Build both steps"). First who or what: three people, სხვა, four kinds;
  nobody is picked. Then how much: the person, the amount at the total's size, which account it leaves from and what it has, one coral button. The button is
  grey while there is nothing to send or the account hasn't enough. Once sent, its place says so for 5 seconds with გაუქმება. Saved bills are under
  კომუნალური გადახდები, saved numbers under მობილურის შევსება, everyone under სხვა. Proposed: the words მიმღებები, ახალი მიმღები, ახალი ნომერი, ახალი გადახდა.
  Not built: choosing another account, საკუთარ ანგარიშებს შორის, ვალუტის გაცვლა, adding someone new.
  Floating cards are almost solid now (`--rd-float`), so the news doesn't stain them. The Typed Weight dial is gone: the amount follows Total.
- 17 Dec 2026: the first step shows two people, ალექსანდრე and დიანა, and სხვა ("show only 2"). DialKit, Desk, Transfer Card has a second version,
  "without templates just categories": five rows, no faces. Paying someone is the first row there, სხვის ანგარიშზე (proposed words), and the saved
  people are behind it.
- 17 Dec 2026: decided, "make categories only the default". The version with two people stays as a dial.
- 17 Dec 2026: the arrow on the transfer button and the arrows in its card are on one line ("i'd love to align this").
  The button's side padding is 16 ("16 better", was 20), and the card follows it: icons, arrows, back arrow and main button. Transfer Padding in DialKit moves them together.
  They were at 22 and 28. Both moved 3, so the button and the rows have the same space left and right.
- 17 Dec 2026: the transfer card is 304 wide, was 360: "this space feels too much", from the names to the arrows. It fits the longest row and 30 to the arrow.
  The account and its balance are two lines on the second step, so they fit; when there isn't enough, the second line says so.
- 17 Dec 2026: "dialkits now mess. please remove everything for now". The panel has one dial, Transfer Width. The others are still in the code
  with their starting values: `shared` in `Viewer.tsx` and `dials` in `variants/desk/index.tsx`. A design lists the ones it shows in `show`.
  The theme is set in the sidebar, the hidden balances with the eye. The notes above that name a dial mean one that is off the panel now.
- 17 Dec 2026: the periods go from the longest: 3 თვე, თვე, კვირა ("3 tve first -> tve -> kvira"). The page still opens with 3 თვე.
- 17 Dec 2026: the picked period is a pill, like the top buttons ("can we also give this pill look?").
  The expand button beside ოპერაციები and the sidebar's highlight stay squarish: "Leave them". Don't propose rounding them again.
- 17 Dec 2026: that pill is the same glass as the transfer button, not flat grey ("can we give active also glassy look").
  The line above the pills has the same colour as the lines between rows, `--rd-line` ("Make it the same"): every divider on Desk is 1px in that one colour.
  It is 32px high ("make period 32"); Period Height in DialKit changes it.
- 17 Dec 2026: Profile in DialKit has a second version the user asked to see: the customer's photo at the bottom of the sidebar, with the name in its tooltip,
  and Cool-ები alone at the left of the top bar. There both top pills are 40px ("Make both 40", and "Keep 40" after seeing 36; Pill Height in DialKit); with the photo in the top bar they stay 36 and 44. The sidebar is the
  default, decided the same day ("make sidebar.bottom default"); the top bar version stays in DialKit.
- 17 Dec 2026: the week and the month are drawn like the three months ("this chart looks amazing [...] other 2 tho looks trash"). They were stairs:
  every row a right angle. Now a day's rows are joined, nights are level and a big change leans a little (`series.ts`). The end of each day is exact.
  The made-up last week got 19 more rows that add up to zero (`lately` in `data.ts`), so figures and the line before 11 Dec stayed the same.
- 17 Dec 2026: the chart has a smallest scale ("Fix the scale"): its height stands for at least 100 ₾ and at least 5% of the money there is, so a 7 ₾
  payment no longer looks like a crash. The two numbers are proposed (`LEAST`, `LEAST_SHARE` in `series.ts`). The busy customers' charts didn't change.
- 17 Dec 2026: the photo beside the name is as big as the Cool coin, 22px ("make this guy same size as that cool-ebi thing", "i mean avatar").
- 17 Dec 2026: the Credo emblem in the sidebar is smaller, at the user's request: 28px instead of 32. The transfer card is 296px wide ("logo 28 and transfer width 296 for defaults").

## Motion review (17 Dec 2026)

Every animation was filmed and reviewed. The findings and the plan are in `desk-motion-plan.md`. All 20 points are built; the user hasn't looked yet.
