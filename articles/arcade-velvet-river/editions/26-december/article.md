# Velvet River: poker against robots with moods

*No-Limit Hold'em against computer players with styles, skill levels and faces, up to a 10,000-player tournament. The third game, where the hardest part was making the opponents worth playing.*

[game velvet-tour]
name | Velvet River
kind | Poker
about | No-Limit Hold'em against computer players with styles, skill levels and moods, up to a 10,000-player tournament.
code | https://github.com/Evirtual/velvet-river
url | https://velvetriver.edgarasneverdauskas.com/
color | #c0396b
screen | velvet-t1.jpg | Cash game, Sit & Go or a tournament.
screen | velvet-t2.jpg | Pick the stakes and how many seats.
screen | velvet-t3.jpg | Sit down with robots, each with a face and a style.
screen | velvet-t5.jpg | The Menu shows your table and how each robot plays.
screen | velvet-t6.jpg | Table themes, card backs and colours.

*The game pictures in this version are the first ones put on the site, on 28 December. On 26 December the page named them before they were there.*

## How it came together

- **Sunday 15:05** "ok next app would be Texas Hold'em." Thirty-two minutes later the first commit already had side pots and 24 engine tests.
- **Sunday 16:51** I asked for robots that "should not be stupid", some skilful and some beginners, with a face showing emotions. A test plays 2,400 hands and fails unless experts beat regulars and regulars beat beginners. Another checks that no robot peeks at cards.
- **Tuesday** The big tournament came: up to 10,000 players. The same day CI stopped two layout problems before they went live.
- **Saturday morning** A question about the shuffle, "so it was not random before?" It was random, from a pool small for a deck of 52 cards. Now every step of the shuffle draws its own secure number.

## By the numbers

| | Velvet River |
| --- | ---: |
| First commit | Sun 20 Dec, 15:37 |
| Commits | 78 |
| Code (lines) | 3,306 |
| Tests (lines) | 1,997 |
| Engine tests | 47 |
| Browser tests | 94 |
| Claude, hours (estimate) | 14.8 |
| Me, hours (estimate) | 4.5 |
| My messages | 69 |
| Tool calls | 1,671 |
| Tokens | 292 M |
| At API prices (estimate) | $112 |

Counted up to Saturday 26 Dec, 10:00 (UTC+7). Three of the 78 commits weren't pushed yet. CI ran 44 of the 47 engine tests; the other three came with those commits. Hours and cost are estimates from the session logs, as in the main story.

## What I'd take from it

Asking for robots that aren't stupid was easy. What made it real was a test that fails if they are.

*Back to [the seven games](../arcade-week/#game-velvet).*
