# Jade Lattice: the game that needed the least of me

*A Sudoku from a three-word message, live 22 minutes later. It got fewer of my messages than any other game, and its one blocked deploy is still my favourite catch of the week.*

[game jade-tour]
name | Jade Lattice
kind | Sudoku
about | Sudoku with one solution per puzzle, graded by the techniques a solver needs.
code | https://github.com/Evirtual/jade-lattice
url | https://jadelattice.edgarasneverdauskas.com/
color | #2fa36e
screen | jade-t1.jpg | The game opens on a garden window. Pick a level, then play.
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
- **Since then** It opens on a level screen now, with a round window onto a garden. The garden stays behind the board while you play, faded so the numbers stay clear.

## By the numbers

| Jade Lattice | |
| --- | ---: |
| First commit | Sun 20 Dec, 20:55 |
| Commits | 42 |
| Code (lines) | 1,417 |
| Tests (lines) | 821 |
| Engine tests | 9 |
| Browser tests | 82 |
| Claude, hours (estimate) | 7.3 |
| Me, hours (estimate) | 1.2 |
| My messages | 12 |
| Tool calls | 528 |
| Tokens | 82 M |
| At API prices (estimate) | $41 |

Counted to Saturday 26 December, 10:00 (UTC+7), as in the main article. Hours and cost are estimates from the session logs. Of Jade's 32 test-and-deploy runs, the one on Friday morning was the only failure.

## What I'd take from it

When an idea is well known and its rules are fixed, a few words are enough. It got fewer of my messages than any other game.

*Back to [the seven games](../arcade-week/#game-jade).*
