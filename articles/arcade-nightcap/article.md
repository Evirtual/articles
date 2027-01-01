# Nightcap: blackjack, a moon and a robot dealer

*The second game of the week, started from a one-line message on Sunday afternoon. Plain blackjack, then one extra idea, then a dealer with a face that I spent twenty minutes placing. In the five days after, its table got depth: cards come off a pack, go to a pile, and chips travel.*

[game nightcap-tour]
name | Nightcap
kind | Blackjack
about | 1.0.9 when counted, 31 December. Blackjack with a robot dealer whose face changes with the result, and a moon meter that pays for five winning rounds in a row.
pictures | Pictures of 1.0.10, taken 31 December.
code | https://github.com/Evirtual/nightcap
url | https://nightcap.edgarasneverdauskas.com/
color | #3f7be0
screen | nightcap-t1.jpg | A robot dealer, and chips to place a bet.
screen | nightcap-t2.jpg | Tap chips to build the bet, then Deal.
screen | nightcap-t3.jpg | Hit, Stand, Double or Split.
screen | nightcap-t4.jpg | Hit takes one more card, here to 19.
screen | nightcap-t6.jpg | Change the table, here to emerald.

## How it came together

- **Sunday 14:01** "ok then let's create another app, blackjack." The first commit landed at 14:18.
- **Sunday 14:32** Cards were being dealt twice. Claude wrote a test that failed on the old code, fixed it, and a QA pass found three more problems for the same commit, six minutes after my message.
- **Sunday 14:55** "Or keep it simple?" Claude suggested a moon meter: five winning rounds in a row pay a bonus. It simulated 200,000 rounds first, and the Rules now say the moon tips the game your way by about 5%.
- **Tuesday afternoon** Twenty minutes of me nudging a robot dealer's face into place. One number settled it: the face sits in the middle, 25% over the table.

## Since 26 December

- **Saturday** The full moon opens smoothly, and nothing keeps drawing while the game waits. The Menu in four tabs: Play, Look, Rules and More.
- **Sunday** Back goes one step back: the reset question, then the Menu, then a win screen.
- **Monday** Text stays in the middle of its label at any phone text size.
- **Wednesday night** The table has depth: a card shoe and a discard tray, and cards and chips that travel to the bet.
- **Thursday morning** 1.0.8 and 1.0.9: amounts show when their chips land, four hands fit in older browsers, lost insurance goes to the dealer at once, and one press is one move.
- **Thursday evening** 1.0.10: a rounder table and slightly smaller cards. Beside the dealer, a neat pack and a loose pile lie on printed places, in place of the shoe and the tray.
- **Friday morning** 1.0.11: the curved words on the table stay whole at every phone text size.

## By the numbers

| Nightcap | First week | 26 to 31 Dec | Together |
| --- | ---: | ---: | ---: |
| Commits | 60 | 20 | 80 |
| Code (lines) | 1,616 | +474 | 2,090 |
| Tests (lines) | 1,355 | +274 | 1,629 |
| Engine tests | 30 | 0 | 30 |
| Browser tests | 89 | +26 | 115 |
| Test runs (failed) | 38 (1) | 7 (1) | 45 (2) |
| Claude, hours (estimate) | 11.6 | 9.7 | 21.3 |
| Me, hours (estimate) | 1.5 | 0.0 | 1.5 |
| My messages | 20 | 0 | 20 |
| Tool calls | 986 | 471 | 1,457 |
| Tokens | 133 M | 70 M | 203 M |
| At API prices (estimate) | $66 | $45 | $111 |

The first commit was on Sunday 20 December, 14:18. The first week is counted up to Saturday 26 December, 10:00 (UTC+7), and the days after up to Thursday 31 December, 09:22, as in the main story. Hours are added session by session. After 26 December none of my messages counts here: my wishes for Nightcap went through the main chat, which passed them on, and the main story counts them there.

## What I'd take from it

The extra idea came from a question, not a plan, and simulating it first meant the game could tell players the truth about its odds. After 26 December my wishes reached it through the main chat, and it gained a table with depth.

*Back to [the seven games](../arcade-week/#game-nightcap).*
