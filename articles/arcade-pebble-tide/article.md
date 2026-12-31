# Pebble Tide: a tide pool, a crab and a lag I could feel

*The last of the seven games, and the one I spent the most time with. It started as a match-three like the one everyone knows, and its lag ended up in the arcade's performance guide. In the five days after, it grew to 56 stops in eight places.*

[game pebble-tour]
name | Pebble Tide
kind | Match-three
about | 1.0.21 when counted, 31 December. A match-three puzzle from a tide pool to space: 56 stops in eight places, a guardian at the end of each, and 16 special levels played out beside the board.
pictures | Pictures of 1.0.21, taken 31 December; Castle Walls and Turtle Trail from 1.0.20 the same morning.
code | https://github.com/Evirtual/pebble-tide
url | https://pebbletide.edgarasneverdauskas.com/
color | #f0875a
screen | pebble-t1.jpg | Every place has seven stops. Only the four plain levels show a number.
screen | pebble-t2.jpg | Each level has a goal and a number of moves.
screen | pebble-t3.jpg | Slide a piece to line up three.
screen | pebble-t4.jpg | Castle Walls: build three towers. Every third move a wave takes a floor.
screen | pebble-t5.jpg | Turtle Trail: your lines pull the turtle to the flag, snails pull it back.
screen | pebble-t6.jpg | The specials and what they do.
screen | pebble-t7.jpg | Your progress, place by place.

## How it came together

- **Thursday 08:18** A match-three with familiar rules in our own style. Fifty-four minutes later there were twenty levels in a tide pool.
- **Thursday 10:02** "ok make it live, I want my girlfriend to test it." Within the hour it had guardians to beat and, my idea, a gate to space behind the last one.
- **Thursday evening** It lagged on my Pixel 6 when animations played. That started the speed work on every game.
- **Friday** Space creatures tried and taken back within half an hour. And one speed fix made things worse on slow graphics, so it was undone 33 minutes later.

## Since 26 December

- **Saturday** Three more places in space in one evening, each with five levels and a guardian.
- **Sunday** The scenery calmed down and started to make sense. Slow things in space step together thirty times a second, so the phone draws half the frames. The rocket flies nose first, gulls beat their wings and glide, and everything stands on something. A script compares all guardian battles, and three guardians changed strength by twenty.
- **Monday** Space ends at a black hole, a guardian who opens a tunnel of light when beaten. Every crossing between two places has its own drawing. Every place has seven stops, 56 in all, and sixteen of them are played out beside the board, like a castle the waves keep washing at. They and the guardians are played on seven columns, so the pieces are larger.
- **Tuesday** The goal of a special level is a picture of how it ends. Sizes go by the height you really see, also between a browser's bars, and a phone on its side gets larger pieces.
- **Wednesday** Stars on the score line grow and fill when you reach them. Everything rests on something, and the map is no slower than in 1.0.19.
- **Thursday morning** 1.0.21 after a second look: no star shines through words, and the gulls start apart.

## By the numbers

| Pebble Tide | First week | 26 to 31 Dec | Together |
| --- | ---: | ---: | ---: |
| Commits | 55 | 114 | 169 |
| Code (lines) | 2,169 | +2,627 | 4,796 |
| Tests (lines) | 627 | +1,382 | 2,009 |
| Engine tests | 22 | +27 | 49 |
| Browser tests | 80 | +215 | 295 |
| Test runs (failed) | 26 (3) | 24 (4) | 50 (7) |
| Claude, hours (estimate) | 18.5 | 55.8 | 74.3 |
| Me, hours (estimate) | 7.5 | 10.0 | 17.5 |
| My messages | 73 | 107 | 180 |
| Tool calls | 1,294 | 4,321 | 5,615 |
| Tokens | 201 M | 636 M | 837 M |
| At API prices (estimate) | $87 | $322 | $409 |

The first commit was on Thursday 24 December, 09:12. The first week is counted up to Saturday 26 December, 10:00 (UTC+7), and the days after up to Thursday 31 December, 09:22, as in the main story. Hours are added session by session.

## What I'd take from it

Almost everything I found here I felt rather than saw. Say where it hurts, and let the measuring say why. In the five days after, it grew more than any other game: 114 commits, twice its first week.

*Back to [the seven games](../arcade-week/#game-pebble).*
