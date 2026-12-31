# Lucky Foil: scratch tickets with the odds printed

*Six scratch tickets, each with its exact prize table in the Menu. It started as a side request in the poker session, was live fifteen minutes later, and spent the rest of the week learning to fit its own numbers.*

[game lucky-tour]
name | Lucky Foil
kind | Scratch tickets
about | Six scratch tickets, each with an exact prize table you can read.
code | https://github.com/Evirtual/lucky-foil
url | https://luckyfoil.edgarasneverdauskas.com/
color | #25b3a2
screen | lucky-t1.jpg | Six tickets, from 1.00 to 20.00.
screen | lucky-t2.jpg | Tap one to buy it and open it full size.
screen | lucky-t3.jpg | Scratch with a finger, or reveal it all.
screen | lucky-t4.jpg | Every ticket lists its exact prizes and odds.
screen | lucky-t5.jpg | Choose the foil and how wide you scratch.
screen | lucky-t6.jpg | The rules: the result is set when you buy.

*The game pictures in this version are the first ones put on the site, on 28 December. On 26 December the page named them before they were there.*

## How it came together

- **Sunday 19:05** A side request in the poker chat, with a photo of a real scratch ticket. The first commit landed sixteen minutes later.
- **Sunday 19:42** The whole play area became one sheet of foil. CI blocked it: in GitHub's test browser "10,000.00" spilled out of its spot. Two minutes later prize amounts shrank to fit.
- **Monday afternoon** The ticket picker changed three times in half an hour and ended as a grid of six tickets. The two in between were never live.
- **Saturday 03:35** Faster scratching: only the spots under your finger are checked. When one frame got slower, Claude reported it and looked for the cause instead of shipping.

## By the numbers

| Lucky Foil | |
| --- | ---: |
| First commit | Sun 20 Dec, 19:21 |
| Commits | 61 (2 not pushed) |
| Code (lines) | 1,872 |
| Tests (lines) | 1,113 |
| Engine tests | 9 |
| Browser tests | 69 |
| CI runs | 48: 42 passed, 6 failed |
| Claude, hours (estimate) | 15.1 |
| Me, hours (estimate) | 1.9 |
| My messages | 25 |
| Tool calls | 1,290 |
| Tokens | 241 M |
| At API prices (estimate) | $92 |

Counted up to Saturday 26 December, 10:00 (UTC+7), as in the main story. Hours and cost are estimates from the session logs.

## What I'd take from it

A game that prints its numbers has to fit its biggest one in the smallest spot on the narrowest phone, and the tests found that twice before I could.

*Back to [the seven games](../arcade-week/#game-lucky).*
