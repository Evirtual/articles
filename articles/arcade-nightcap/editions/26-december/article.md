# Nightcap: blackjack, a moon and a robot dealer

*The second game of the week, started from a one-line message on Sunday afternoon. Plain blackjack, then one extra idea, then a dealer with a face that I spent twenty minutes placing.*

[game nightcap-tour]
name | Nightcap
kind | Blackjack
about | Blackjack with a robot dealer whose face changes with the result, and a moon meter that pays for five winning rounds in a row.
code | https://github.com/Evirtual/nightcap
url | https://nightcap.edgarasneverdauskas.com/
color | #3f7be0
screen | nightcap-t1.jpg | A robot dealer, and chips to place a bet.
screen | nightcap-t2.jpg | Tap chips to build the bet, then Deal.
screen | nightcap-t3.jpg | Hit, Stand, Double or Split.
screen | nightcap-t4.jpg | Hit once too often and the hand busts.
screen | nightcap-t6.jpg | Change the table, here to emerald.

*The game pictures in this version are the first ones put on the site, on 28 December. On 26 December the page named them before they were there.*

## How it came together

- **Sunday 14:01** "ok then let's create another app, blackjack." The first commit landed at 14:18.
- **Sunday 14:32** Cards were being dealt twice. Claude wrote a test that failed on the old code, fixed it, and a QA pass found three more problems for the same commit, six minutes after my message.
- **Sunday 14:55** "Or keep it simple?" Claude suggested a moon meter: five winning rounds in a row pay a bonus. It simulated 200,000 rounds first, and the Rules now say the moon tips the game your way by about 5%.
- **Tuesday afternoon** Twenty minutes of me nudging a robot dealer's face into place. One number settled it: the face sits in the middle, 25% over the table.

## By the numbers

| Nightcap | |
| --- | ---: |
| First commit | Sun 20 Dec, 14:18 |
| Commits | 60 |
| Code (lines) | 1,616 |
| Tests (lines) | 1,355 |
| Engine tests | 30 |
| Browser tests | 89 |
| Claude, hours (estimate) | 11.6 |
| Me, hours (estimate) | 1.5 |
| My messages | 20 |
| Tool calls | 986 |
| Tokens | 133 M |
| At API prices (estimate) | $66 |

Counted to Saturday 26 December, 10:00 (UTC+7), as in the main article; one commit wasn't pushed yet. Hours and cost are estimates from the session logs.

## What I'd take from it

The extra idea came from a question, not a plan, and simulating it first meant the game could tell players the truth about its odds.

*Back to [the seven games](../arcade-week/#game-nightcap).*
