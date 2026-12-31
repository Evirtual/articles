# Seven games in a week, built with Claude Code

*The week ended on 26 December with seven games live. I kept playing them on my phone, and Claude kept fixing what I noticed. This is what changed until 31 December.*

From Saturday 26 December, 10:00, to Thursday 31 December, 09:22, the seven games got more polish than size. The biggest share of the work went to how things look and move. The numbers for these days, beside the first week's, are in [the Numbers tab](#numbers).

![The seven games](games-1400.png)

## What the five days were

Each commit gets one kind, read from its title, so this is an estimate. Of 356 commits to the games, the kit and the arcade page:

- **Looks: 134.** Things stand, hang or lie on something. Chips, cards and foil move as real ones would.
- **Android test versions: 77.** The games are now 1.0.10 to 1.0.21, still test downloads in no store.
- **Faults: 49.** Mostly text that didn't fit at large phone text, and labels out of place.
- **New levels, places and rules: 39.** Nearly all of them Pebble Tide's.
- **Speed: 27.** Less drawing while a game waits, and quicker opening.
- **Tests: 20,** and **10** I couldn't sort.

## The seven games now

[game chime]
name | Chime Rush 40
kind | Slot · 40 lines
about | 1.0.11 when counted, 31 December. A new round of reels, Bell Rush, wins and the card guess; win lines are drawn from left to right, the Rules give the longer simulation's return, about 96%, and the Menu's amounts fit at large phone text.
pictures | Pictures of 1.0.12, taken 31 December.
story | ../arcade-chime-rush-40/
code | https://github.com/Evirtual/chime-rush-40
url | https://chimerush40.edgarasneverdauskas.com/
color | #e0a526
screen | chime-1.jpg | Set your bet and press Start.
screen | chime-2.jpg | A win draws its line and pays it.
screen | chime-3.jpg | The rules show what every symbol pays.

[game nightcap]
name | Nightcap
kind | Blackjack
about | 1.0.9 when counted, 31 December. The table has depth, cards and chips travel, amounts show when their chips land, and four hands fit in older browsers too.
pictures | Pictures of 1.0.10, taken 31 December.
story | ../arcade-nightcap/
code | https://github.com/Evirtual/nightcap
url | https://nightcap.edgarasneverdauskas.com/
color | #3f7be0
screen | nightcap-1.jpg | Tap chips to place a bet, then Deal.
screen | nightcap-2.jpg | Hit, Stand, Double or Split.
screen | nightcap-3.jpg | The Menu shows your hand and this visit's results.

[game velvet]
name | Velvet River
kind | Poker
about | 1.0.12 when counted, 31 December. Real chips, cards from the dealer, players who come and go, every bet beside its own player, and the pots never run over a seat.
pictures | Pictures of 1.0.12, taken 31 December.
story | ../arcade-velvet-river/
code | https://github.com/Evirtual/velvet-river
url | https://velvetriver.edgarasneverdauskas.com/
color | #c0396b
screen | velvet-1.jpg | Choose a cash game, a Sit & Go or a tournament.
screen | velvet-2.jpg | Pick the stakes and the table size.
screen | velvet-3.jpg | Play robots, each with its own face.

[game lucky]
name | Lucky Foil
kind | Scratch tickets
about | 1.0.11 when counted, 31 December. The foil comes off where you rub, the shop rests between glints, and big phone text no longer runs off a ticket.
pictures | Pictures of 1.0.12, taken 31 December.
story | ../arcade-lucky-foil/
code | https://github.com/Evirtual/lucky-foil
url | https://luckyfoil.edgarasneverdauskas.com/
color | #25b3a2
screen | lucky-1.jpg | A grid of six tickets, each with its own prizes.
screen | lucky-2.jpg | Scratch the foil, or reveal it all.
screen | lucky-3.jpg | Every ticket lists its exact prizes and odds.

[game jade]
name | Jade Lattice
kind | Sudoku
about | 1.0.11 when counted, 31 December. Opening a puzzle no longer stops for a moment: the board and the garden are drawn ahead, unseen.
pictures | Pictures of 1.0.13, taken 31 December.
story | ../arcade-jade-lattice/
code | https://github.com/Evirtual/jade-lattice
url | https://jadelattice.edgarasneverdauskas.com/
color | #2fa36e
screen | jade-1.jpg | Pick a level right under the board. Every puzzle is new.
screen | jade-2.jpg | A hint fills in one cell.
screen | jade-3.jpg | The Menu shows your puzzle and the way back to the levels.

[game lilac]
name | Lilac Lantern
kind | Escape game
about | 1.0.18 when counted, 31 December. Level 5 of each kind, puzzle boxes that turn in 3D, tools that do their real work, and everything rests, hangs or stands on something.
pictures | Pictures of 1.0.19, taken 31 December.
story | ../arcade-lilac-lantern/
code | https://github.com/Evirtual/lilac-lantern
url | https://lilaclantern.edgarasneverdauskas.com/
color | #9b7bff
screen | lilac-1.jpg | Choose rooms, puzzle boxes or lights out.
screen | lilac-2.jpg | Each room opens after the one before.
screen | lilac-3.jpg | The Menu shows what you have escaped and what's next.

[game pebble]
name | Pebble Tide
kind | Match-three
about | 1.0.21 when counted, 31 December. It grew from the sea into space: 56 stops in eight places, a guardian at the end of each, and 16 special levels played out beside the board.
pictures | Pictures of 1.0.21, taken 31 December.
story | ../arcade-pebble-tide/
code | https://github.com/Evirtual/pebble-tide
url | https://pebbletide.edgarasneverdauskas.com/
color | #f0875a
screen | pebble-1.jpg | The way starts at the shore, seven stops to a place.
screen | pebble-2.jpg | Each level has a goal and a move count.
screen | pebble-3.jpg | Slide a piece to line up three.

## How the days ran

The work went on the same way as in the first week: I played, said what felt off, and the tests decided what went live. On Wednesday afternoon, 30 December, I asked for a screen to watch all seven at once, [the arcade dashboard](../arcade-dashboard/). From then on each game went through the same steps to live, and the dashboard showed where it was.

*The games are free to play at [arcade.edgarasneverdauskas.com](https://arcade.edgarasneverdauskas.com/). Claude drafted this from the session logs, git and CI; I checked it.*
