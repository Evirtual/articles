# Chime Rush 40: where it started

*The first game of the week, from one screenshot of a slot machine. It got more of my messages than any other game, mostly about where things sat on the screen, and it was the first to get tests. In the five days after, its wins learned to count up where you can see them.*

[game chime-tour]
name | Chime Rush 40
kind | Slot · 40 lines
about | 1.0.11 when counted, 31 December. A bell slot with 40 lines and a hold-and-respin bonus with four jackpots.
pictures | Pictures of 1.0.14, taken 31 December.
code | https://github.com/Evirtual/chime-rush-40
url | https://chimerush40.edgarasneverdauskas.com/
color | #e0a526
screen | chime-t1.jpg | Five reels, 40 lines and four jackpots on top.
screen | chime-t2.jpg | Raise the bet and spin.
screen | chime-t3.jpg | Six bells start Bell Rush: they stay, and the rest spin again.
screen | chime-t4.jpg | Pick a cabinet. The Android test app is here too.
screen | chime-t6.jpg | The rules show what every symbol pays at your bet.

## How it came together

- **Saturday 17:51** One screenshot of a slot machine and one line: build a simulation that plays the same. The first commit came at 18:13, and 17 more in the next 45 minutes, most of them me on my phone saying what was wrong.
- **Saturday evening** Twice I reported a bug that wasn't one. The held bells never moved, the screen just didn't show it; and five bells don't start Bell Rush, six do. Both times the game was right and didn't explain itself.
- **Sunday 12:47** A winning line got stuck and kept repeating. Fixed a minute later. Then I asked whether we had tests. Nine minutes later there were, and their first run found a bug I hadn't noticed.
- **Sunday afternoon** I asked about the Play Store and whether it could make money. The honest answer was: maybe a little, and very hard with one slot. Two minutes later I asked for blackjack instead.

## Since 26 December

- **Saturday** The Menu in sections, with number tiles; the biggest win is kept. The website offers the Android test app.
- **Sunday** At rest, what moves steps together thirty times a second, and the Menu pauses it. Back goes one step back, in the app and on the web.
- **Monday** Labels stay centred at any phone text size. The Rules give the return to player from a longer simulation: about 96%, not 97%.
- **Wednesday night** 1.0.10: a win counts up from 0.00 where you can see it, winning lines draw themselves along the symbols one by one, and win details stack in rows on phones.
- **Thursday morning** 1.0.11: the Menu's amounts keep room in their tiles with large phone text. A second look fixed small things: Auto works during a card guess, and sound off is quiet at once.
- **Later that morning** 1.0.12: while it loads, only the background shows, then the finished machine at once.
- **Thursday afternoon** 1.0.13: less empty space above the reels on upright phones, the reels a little taller, and the bells sit level with the words.
- **Thursday night** 1.0.14: on upright phones the fruit rows stand closer together, with more room around the title and above START. The bar for credit, bet and win is taller, and the jackpot boxes are roomier, their labels on one line.

## By the numbers

| Chime Rush 40 | First week | 26 to 31 Dec | Together |
| --- | ---: | ---: | ---: |
| Commits | 80 | 30 | 110 |
| Code (lines) | 1,822 | +328 | 2,150 |
| Tests (lines) | 850 | +358 | 1,208 |
| Engine tests | 17 | 0 | 17 |
| Browser tests | 127 | +68 | 195 |
| Test runs (failed) | 36 (1) | 10 (2) | 46 (3) |
| Claude, hours (estimate) | 16.4 | 21.8 | 38.2 |
| Me, hours (estimate) | 5.7 | 3.7 | 9.4 |
| My messages | 119 | 54 | 173 |
| Tool calls | 1,317 | 1,455 | 2,772 |
| Tokens | 262 M | 213 M | 475 M |
| At API prices (estimate) | $97 | $92 | $189 |

The first commit was on Saturday 19 December, 18:13. The first week is counted up to Saturday 26 December, 10:00 (UTC+7), and the days after up to Thursday 31 December, 09:22, as in the main story. Hours are added session by session. Counted again on 31 December, the first week has 80 commits; the 26 December version says 79.

## What I'd take from it

The first game set the pattern for the other six: build fast, play it on the phone, say what's off. In the five days after, most of the work went into the Menu's numbers: making long amounts fit at every text size.

*Back to [the seven games](../arcade-week/#game-chime).*
