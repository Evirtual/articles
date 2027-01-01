# Lucky Foil: scratch tickets with the odds printed

*Six scratch tickets, each with its exact prize table in the Menu. It started as a side request in the poker session, was live fifteen minutes later, and spent the rest of the week learning to fit its own numbers. In the five days after, its foil learned to come off where you rub.*

[game lucky-tour]
name | Lucky Foil
kind | Scratch tickets
about | 1.0.11 when counted, 31 December. Six scratch tickets, each with an exact prize table you can read.
pictures | Pictures of 1.0.14, taken 1 January.
code | https://github.com/Evirtual/lucky-foil
url | https://luckyfoil.edgarasneverdauskas.com/
color | #25b3a2
screen | lucky-t1.jpg | A grid of six tickets, from 1.00 to 20.00.
screen | lucky-t2.jpg | Tap one to buy it and open it full size.
screen | lucky-t3.jpg | Scratch with a finger, or reveal it all.
screen | lucky-t4.jpg | Every ticket lists its exact prizes and odds.
screen | lucky-t5.jpg | Choose the foil and how wide you scratch.
screen | lucky-t6.jpg | The rules: the result is set when you buy.

## How it came together

- **Sunday 19:05** A side request in the poker chat, with a photo of a real scratch ticket. The first commit landed sixteen minutes later.
- **Sunday 19:42** The whole play area became one sheet of foil. CI blocked it: in GitHub's test browser "10,000.00" spilled out of its spot. Two minutes later prize amounts shrank to fit.
- **Monday afternoon** The ticket picker changed three times in half an hour and ended as a grid of six tickets. The two in between were never live.
- **Saturday 03:35** Faster scratching: only the spots under your finger are checked. When one frame got slower, Claude reported it and looked for the cause instead of shipping.

## Since 26 December

- **Saturday** The Menu in sections: the ticket in play, results as tiles, quick settings. A test makes sure the Menu never shows a win before the whole ticket is uncovered.
- **Sunday** The ticket shop at rest draws once instead of seven times. Back goes one step back inside the game.
- **Monday** Big phone text no longer runs off a ticket.
- **Wednesday night** 1.0.10: real scratching, the six tickets on a rack as in a shop, and wins told in order.
- **Thursday morning** 1.0.11 after a second look: small faults in words, messages, keys and sound.
- **Thursday afternoon** 1.0.12: the shelves are gone again, and the tickets float in a grid.
- **Friday morning** 1.0.13: the win sound starts the moment the last spot is uncovered. It had come 1.3 to 1.8 seconds late.
- **Friday afternoon** 1.0.14: an ordinary win plays the bright three-note chime from Nightcap.

## By the numbers

| Lucky Foil | First week | 26 to 31 Dec | Together |
| --- | ---: | ---: | ---: |
| Commits | 61 | 24 | 85 |
| Code (lines) | 1,872 | +544 | 2,416 |
| Tests (lines) | 1,113 | +355 | 1,468 |
| Engine tests | 9 | 0 | 9 |
| Browser tests | 69 | +36 | 105 |
| Test runs (failed) | 48 (6) | 8 (0) | 56 (6) |
| Claude, hours (estimate) | 15.1 | 9.1 | 24.2 |
| Me, hours (estimate) | 1.9 | 1.2 | 3.1 |
| My messages | 25 | 6 | 31 |
| Tool calls | 1,290 | 618 | 1,908 |
| Tokens | 241 M | 103 M | 344 M |
| At API prices (estimate) | $92 | $55 | $147 |

The first commit was on Sunday 20 December, 19:21. The first week is counted up to Saturday 26 December, 10:00 (UTC+7), and the days after up to Thursday 31 December, 09:22, as in the main story. Hours are added session by session. After 26 December most of my wishes for it went through the main chat, which passed them on; the main story counts those messages, this table doesn't.

## What I'd take from it

A game that prints its numbers has to fit its biggest one in the smallest spot on the narrowest phone, and the tests found that twice before I could. In the five days after, it got real scratching.

*Back to [the seven games](../arcade-week/#game-lucky).*
