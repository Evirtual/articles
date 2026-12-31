# Jade Lattice: the game that needed the least of me

*A Sudoku from a three-word message, live 22 minutes later. It got fewer of my messages than any other game, and its one blocked deploy is still my favourite catch of the week. In the five days after, it got a garden to play in front of.*

[game jade-tour]
name | Jade Lattice
kind | Sudoku
about | 1.0.11 when counted, 31 December. Sudoku with one solution per puzzle, graded by the techniques a solver needs.
pictures | Pictures of 1.0.13, taken 31 December.
code | https://github.com/Evirtual/jade-lattice
url | https://jadelattice.edgarasneverdauskas.com/
color | #2fa36e
screen | jade-t1.jpg | The level screen is the game screen: pick a level under the board, then Play.
screen | jade-t2.jpg | A hint fills in one cell, and every hint is counted.
screen | jade-t3.jpg | Pencil notes for the digits you are unsure of.
screen | jade-t4.jpg | The Menu: your puzzle, help while you play and your record.
screen | jade-t5.jpg | Colours, highlights and the garden behind the board.
screen | jade-t6.jpg | Stats for each level, kept on this device.

## How it came together

- **Sunday 20:41** "k next sudoku" was my whole brief. Another chat turned it into a page-long one, and fourteen minutes later the first commit held the game and its tests.
- **Sunday evening** The levels are graded by what a person would need to solve them, not just by how many digits are given. An Expert puzzle needs at least one X-Wing, Swordfish or XY-Wing.
- **Monday to Thursday** I hardly spoke to this chat. What I asked for in other games was passed on to it and done.
- **Friday 09:54** Every test passed on the laptop, and GitHub blocked the deploy: in its older browser the board came out a few pixels smaller. The first guess, fonts, was wrong. Fixed and live by 10:04.

## Since 26 December

- **Saturday** The Menu is built from cards, tiles and rows. New puzzles no longer stop the page, and taps redraw less.
- **Sunday** Back and Escape go one step back, and the game's name and version end every Menu tab.
- **Monday** The Menu's title stays level with its X at every phone text size.
- **Wednesday night** 1.0.9: it opens on a level screen with a round window onto a garden. The garden stays behind the board while you play, faded so the numbers stay clear.
- **Thursday morning** Opening a puzzle no longer stops for a moment: the board is made ready in small steps. A hint's message is a small pill again. 1.0.11 came after a second look.
- **Thursday afternoon** 1.0.12: the level screen is the game screen. The board stays, and only the bottom changes, from level, arrows and Play to the tools and keys. Colours follow the level, and Expert's own numbers are a deeper turquoise.
- **Later that afternoon** 1.0.13: the houses in the garden have tiled roofs, in another colour for each level.

## By the numbers

| Jade Lattice | First week | 26 to 31 Dec | Together |
| --- | ---: | ---: | ---: |
| Commits | 42 | 19 | 61 |
| Code (lines) | 1,417 | +612 | 2,029 |
| Tests (lines) | 821 | +266 | 1,087 |
| Engine tests | 9 | 0 | 9 |
| Browser tests | 82 | +46 | 128 |
| Test runs (failed) | 32 (1) | 9 (0) | 41 (1) |
| Claude, hours (estimate) | 7.3 | 10.5 | 17.8 |
| Me, hours (estimate) | 1.2 | 1.7 | 2.9 |
| My messages | 12 | 13 | 25 |
| Tool calls | 528 | 634 | 1,162 |
| Tokens | 82 M | 88 M | 170 M |
| At API prices (estimate) | $41 | $52 | $93 |

The first commit was on Sunday 20 December, 20:55. The first week is counted up to Saturday 26 December, 10:00 (UTC+7), and the days after up to Thursday 31 December, 09:22, as in the main story. Hours are added session by session. After 26 December most of my wishes for it went through the main chat, which passed them on; the main story counts those messages, this table doesn't.

## What I'd take from it

When an idea is well known and its rules are fixed, a few words are enough. It got fewer of my messages than any other game. In the five days after, it got a new look around the same plain rules.

*Back to [the seven games](../arcade-week/#game-jade).*
