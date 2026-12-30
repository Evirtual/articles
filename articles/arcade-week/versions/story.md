# Seven games in a week, built with Claude Code

*A slot, blackjack, poker, scratch tickets, Sudoku, an escape game and a match-three puzzle. Claude Code built them; I directed and played. This is how the week went, and the work behind it that I never saw.*

From 19 to 26 December, Claude Code built seven browser games while I played them on my phone and said what felt off. The ideas are ordinary, the kind people have made for decades. What surprised me was everything in between: how fast one sentence became a game I could play, how much was checked before I ever saw it, and how much carried on while I slept.

This tab is the short version. The other tabs go into the detail, and each game below has a tour you can click through and its own full story.

![The seven games](games-1400.png)

## The week in five moments

1. **One screenshot.** On Saturday evening I sent a screenshot of a slot machine and asked for a game that plays the same way. Twenty-two minutes later it worked. From then on Claude built, and I played and said what felt off.
2. **"Do we have tests?"** I asked on Sunday, after finding a bug by playing. From that evening no game could go live unless its tests passed, and by the end of the week they had stopped thirteen real problems. They're counted in [the numbers](#numbers).
3. **Starting over.** The escape game was built, reworked, and on Wednesday started over from nothing. It cost about a third of the week. Its card below links to the whole story.
4. **Two kinds of players.** My girlfriend enjoyed every game and never noticed a lag. I noticed every one. What that means for the person directing is in [its own essay](#directing).
5. **The work I never saw.** Most of the building happened where I couldn't see it, some of it overnight. [The Inside tab](#inside) shows how it worked.

## The seven games, one by one

[game chime]
name | Chime Rush 40
kind | Slot · 40 lines
about | A bell slot with 40 lines and a hold-and-respin bonus with four jackpots.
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
about | Blackjack with a robot dealer whose face changes with the result, and a moon meter that pays for five winning rounds in a row.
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
about | No-Limit Hold'em against computer players with styles, skill levels and moods, up to a 10,000-player tournament.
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
about | Six scratch tickets, each with an exact prize table you can read.
story | ../arcade-lucky-foil/
code | https://github.com/Evirtual/lucky-foil
url | https://luckyfoil.edgarasneverdauskas.com/
color | #25b3a2
screen | lucky-1.jpg | Six tickets on a rack, each with its own prizes.
screen | lucky-2.jpg | Scratch the foil, or reveal it all.
screen | lucky-3.jpg | Every ticket lists its exact prizes and odds.

[game jade]
name | Jade Lattice
kind | Sudoku
about | Sudoku with one solution per puzzle, graded by the techniques a solver needs.
story | ../arcade-jade-lattice/
code | https://github.com/Evirtual/jade-lattice
url | https://jadelattice.edgarasneverdauskas.com/
color | #2fa36e
screen | jade-1.jpg | Pick a level. Every puzzle is new.
screen | jade-2.jpg | A hint fills in one cell.
screen | jade-3.jpg | The Menu shows your puzzle and the way back to the levels.

[game lilac]
name | Lilac Lantern
kind | Escape game
about | An escape game played by lantern light, with rooms, puzzle boxes that turn in 3D, and dark rooms: five levels of each so far.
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
about | A match-three puzzle from a tide pool to space: 56 stops in eight places, a guardian at the end of each, and 16 special levels played out beside the board.
story | ../arcade-pebble-tide/
code | https://github.com/Evirtual/pebble-tide
url | https://pebbletide.edgarasneverdauskas.com/
color | #f0875a
screen | pebble-1.jpg | The way starts at the shore, seven stops to a place.
screen | pebble-2.jpg | Each level has a goal and a move count.
screen | pebble-3.jpg | Slide a piece to line up three.

## Where it leaves me

One week, seven ordinary games, and a lot of work I didn't see happen. If you have questions, the [Q&A tab](#questions) answers the ones people ask most.

To watch the games while they're built, I later had a screen made for that too: [the arcade dashboard](../arcade-dashboard/).

*All seven games are free to play at [arcade.edgarasneverdauskas.com](https://arcade.edgarasneverdauskas.com/). Claude drafted this story from the session logs, git and CI; I checked it.*
