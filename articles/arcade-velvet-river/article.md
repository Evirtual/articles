# Velvet River: poker against robots with moods

*No-Limit Hold'em against computer players with styles, skill levels and faces, up to a 10,000-player tournament. The third game, where the hardest part was making the opponents worth playing. In the five days after, its table came alive.*

[game velvet-tour]
name | Velvet River
kind | Poker
about | 1.0.12 when counted, 31 December. No-Limit Hold'em against computer players with styles, skill levels and moods, up to a 10,000-player tournament.
pictures | Pictures of 1.0.13, taken 2 January.
code | https://github.com/Evirtual/velvet-river
url | https://velvetriver.edgarasneverdauskas.com/
color | #c0396b
screen | velvet-t1.jpg | Cash game, Sit & Go or a tournament.
screen | velvet-t2.jpg | Pick the stakes and how many seats.
screen | velvet-t3.jpg | Sit down with robots, each with a face and a style.
screen | velvet-t5.jpg | The Menu shows your table and how each robot plays.
screen | velvet-t6.jpg | Table themes, card backs and colours.

## How it came together

- **Sunday 15:05** "ok next app would be Texas Hold'em." Thirty-two minutes later the first commit already had side pots and 24 engine tests.
- **Sunday 16:51** I asked for robots that "should not be stupid", some skilful and some beginners, with a face showing emotions. A test plays 2,400 hands and fails unless experts beat regulars and regulars beat beginners. Another checks that no robot peeks at cards.
- **Tuesday** The big tournament came: up to 10,000 players. The same day CI stopped two layout problems before they went live.
- **Saturday morning** A question about the shuffle, "so it was not random before?" It was random, from a pool small for a deck of 52 cards. Now every step of the shuffle draws its own secure number.

## Since 26 December

- **Saturday** The Menu gets headings, labelled numbers and rows. Large amounts fit their box at the seats, up to every chip of the largest tournament.
- **Sunday** The start screen rests between movements and has new pictures: aces and chips, the robots' table, the cup among many tables. Its robots have the table robots' heads. Back goes one step back.
- **Monday** Label text sits in the middle at any phone text size.
- **Wednesday** Higher blinds are announced with the next deal, never over open cards. In the evening the table came alive: real chips, cards from the dealer, players who come and go, and every bet beside its own player.
- **Thursday morning** 1.0.12: nothing gives the last hand away before the cards, and the game never starts on an empty table.
- **Early Saturday** 1.0.13: cards appear in their places, with no pile, and folded cards sink behind the name box and turn pale. Each bet lies in front of its player with the amount under the chips, in the same places in all three kinds of game, and the pot's chips sit on its label. Fold, Check, Call, Bet and Raise show in the player's box for about a second and a half. Held sideways, on small phones and on tablets everything has its own room. Sit & Go and tournaments use whole chips, cash games steps of 0.05, and a second line under the title says what you play.
- **Also in 1.0.13** A Sit & Go or tournament whose last hand was decided by the blinds alone could stay unfinished and pay no prize. Now it ends and pays, and saved games stuck like that are put right when they open.

## By the numbers

| Velvet River | First week | 26 to 31 Dec | Together |
| --- | ---: | ---: | ---: |
| Commits | 78 | 30 | 108 |
| Code (lines) | 3,306 | +890 | 4,196 |
| Tests (lines) | 1,997 | +527 | 2,524 |
| Engine tests | 47 | 0 | 47 |
| Browser tests | 94 | +59 | 153 |
| Test runs (failed) | 58 (4) | 11 (1) | 69 (5) |
| Claude, hours (estimate) | 14.8 | 13.3 | 28.1 |
| Me, hours (estimate) | 4.5 | 1.6 | 6.1 |
| My messages | 69 | 18 | 87 |
| Tool calls | 1,671 | 917 | 2,588 |
| Tokens | 292 M | 131 M | 423 M |
| At API prices (estimate) | $112 | $74 | $186 |

The first commit was on Sunday 20 December, 15:37. The first week is counted up to Saturday 26 December, 10:00 (UTC+7), and the days after up to Thursday 31 December, 09:22, as in the main story. Hours are added session by session. After 26 December most of my wishes for it went through the main chat, which passed them on; the main story counts those messages, this table doesn't.

## What I'd take from it

Asking for robots that aren't stupid was easy. What made it real was a test that fails if they are. In the five days after, the table came alive: real chips, dealt cards and players who come and go.

*Back to [the seven games](../arcade-week/#game-velvet).*
