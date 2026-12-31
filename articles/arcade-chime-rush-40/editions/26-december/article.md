# Chime Rush 40: where it started

*The first game of the week, from one screenshot of a slot machine. It got more of my messages than any other game, mostly about where things sat on the screen, and it was the first to get tests.*

[game chime-tour]
name | Chime Rush 40
kind | Slot · 40 lines
about | A bell slot with 40 lines and a hold-and-respin bonus with four jackpots.
code | https://github.com/Evirtual/chime-rush-40
url | https://chimerush40.edgarasneverdauskas.com/
color | #e0a526
screen | chime-t1.jpg | Five reels, 40 lines and four jackpots on top.
screen | chime-t2.jpg | Raise the bet and spin; a win draws its lines.
screen | chime-t3.jpg | The win is added to your credit.
screen | chime-t4.jpg | Pick a cabinet. The Android test app is here too.
screen | chime-t6.jpg | The rules show what every symbol pays at your bet.

*The game pictures in this version are the first ones put on the site, on 28 December. On 26 December the page named them before they were there.*

## How it came together

- **Saturday 17:51** One screenshot of a slot machine and one line: build a simulation that plays the same. The first commit came at 18:13, and 17 more in the next 45 minutes, most of them me on my phone saying what was wrong.
- **Saturday evening** Twice I reported a bug that wasn't one. The held bells never moved, the screen just didn't show it; and five bells don't start Bell Rush, six do. Both times the game was right and didn't explain itself.
- **Sunday 12:47** A winning line got stuck and kept repeating. Fixed a minute later. Then I asked whether we had tests. Nine minutes later there were, and their first run found a bug I hadn't noticed.
- **Sunday afternoon** I asked about the Play Store and whether it could make money. The honest answer was: maybe a little, and very hard with one slot. Two minutes later I asked for blackjack instead.

## By the numbers

| Chime Rush 40 | |
| --- | ---: |
| First commit | Sat 19 Dec, 18:13 |
| Commits | 79 |
| Code (lines) | 1,822 |
| Tests (lines) | 850 |
| Engine tests | 17 |
| Browser tests | 127 |
| Claude, hours (estimate) | 16.4 |
| Me, hours (estimate) | 5.7 |
| My messages | 119 |
| Tool calls | 1,317 |
| Tokens | 262 M |
| At API prices (estimate) | $97 |

Counted up to Saturday 26 December, 10:00 (UTC+7), the same way as in the main story.

## What I'd take from it

The first game set the pattern for the other six: build fast, play it on the phone, say what's off.

*Back to [the seven games](../arcade-week/#game-chime).*
