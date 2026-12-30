# Seven games in a week, and what the numbers say

*A slot, blackjack, poker, scratch tickets, Sudoku, an escape game and a match-three puzzle, built by Claude Code in one week while I directed and played. The numbers behind them, counted from git, CI and the session logs.*

## What this tab is

The counts behind the week, and how each was made. The week itself is told in [the story](#story); how the agents worked is in [Inside](#inside); what it asked of me is in [Directing](#directing).

Every number here is counted up to Saturday 26 December at 10:00 (UTC+7), a week after the first screenshot. Work went on after that and isn't counted. Where a number is an estimate, it says so and how it was made. Claude counted these from the logs, git and CI; I checked them.

## The seven games

All seven open from **[the arcade](https://arcade.edgarasneverdauskas.com/)**, free to play, with no real money and nothing to buy:

- **[Chime Rush 40](https://chimerush40.edgarasneverdauskas.com/)**: a bell slot with 40 lines and a hold-and-respin bonus with four jackpots.
- **[Nightcap](https://nightcap.edgarasneverdauskas.com/)**: blackjack with a robot dealer whose face changes with the result, and a moon meter that pays for five winning rounds in a row.
- **[Velvet River](https://velvetriver.edgarasneverdauskas.com/)**: No-Limit Hold'em against computer players with styles, skill levels and moods, up to a 10,000-player tournament.
- **[Lucky Foil](https://luckyfoil.edgarasneverdauskas.com/)**: six scratch tickets, each with an exact prize table.
- **[Jade Lattice](https://jadelattice.edgarasneverdauskas.com/)**: Sudoku with one solution per puzzle, graded by the techniques a solver needs.
- **[Lilac Lantern](https://lilaclantern.edgarasneverdauskas.com/)**: an escape game played by lantern light, with rooms, puzzle boxes that turn in 3D, and dark rooms. Five levels of each kind are built, of six planned, and the game says so.
- **[Pebble Tide](https://pebbletide.edgarasneverdauskas.com/)**: a match-three puzzle from a tide pool to space: 56 stops in eight places, a guardian at the end of each, and 16 special levels played out beside the board.

Each is plain HTML, CSS and JavaScript in its own repository on GitHub Pages. An eighth repository, arcade-kit, holds what they share.

## The week in five stages

[stages Each stage began on top of the last]
axis | 0 | 178 | Sat 19, Sun 20, Mon 21, Tue 22, Wed 23, Thu 24, Fri 25, Sat 26
stage | Web games | #b0a8ff | 17.85 | Sat 17:51 | One game after another, played on a phone and fixed | Seven games live
stage | A kit and a gate | #7ee0b8 | 41.7 | Sun 17:42 | Shared tooling; a game deploys only if its tests pass | arcade-kit 1.2.0, used by all seven
stage | The arcade | #9fd3ff | 88.53 | Tue 16:32 | One page that opens every game | On its own address since Friday
stage | Android apps | #ffd166 | 132 | Thu midday | Each game wrapped as an app from the same files | Test downloads, 1.0.3 to 1.0.6, in no store
stage | Making them fast | #ff8f87 | 139.5 | Thu evening | Finding why games lag on a real phone | Under way: tests and speed checks on all seven
note | Start times from git and the session logs, UTC+7. All five were still going at the cut-off, Saturday 26 December, 10:00.

After that, once they've been tested thoroughly, some of the games will go to Google Play.

## What the tests caught

From Sunday evening, every push to a game runs its engine tests and its browser tests on GitHub Actions, and only then deploys. On Saturday morning the seven games had 155 engine tests and 621 browser tests. The browser tests play the games at many phone, tablet and desktop sizes, sideways too, and measure what's on screen.

[split 284 test runs, and nothing from a failed one went live]
part | 264 | passed | #7ee0b8 | Each one ran the engine tests and the browser tests, then deployed.
part | 13 | caught a real problem, 11 in all | #ffd166 | Amounts too wide for their scratch spots, poker seats out of place, the rules scrolling sideways on a narrow phone, words that didn't fit in Lilac Lantern and Pebble Tide, the slot's credit cut off on sideways phones, and a Sudoku board too small on older browsers.
part | 2 | were tests that were wrong | #b0a8ff | The game was fine; the test was fixed.
part | 3 | failed on a workflow file | #9fd3ff | Before any test ran.
part | 2 | were GitHub's own errors | #d6d6e0 | Deploy errors on GitHub's side.
note | "Test and deploy" runs on GitHub Actions, Sun 20 to Sat 26 Dec. Tap a part to read it.

The best one came on Friday. Jade Lattice passed every test on the laptop, and CI blocked it: on small phones the board came out 2 to 11 pixels smaller than before. Claude's first guess was fonts, and it was wrong. GitHub's test browser was older than Chrome 133, like the browsers on many phones, and couldn't trim text to its letters, which the tighter bar above the board relied on. None of our phones would have shown it. An older phone would have.

## What the phone caught

**Cards flashing face up.** In the poker game the board cards showed for a split second before they turned. Two CSS animations had the same name, and the later one won. A test now checks every animation name is used once.

**The phone's own bars.** It took four rounds of fixes in every game to make each page end in the colours of Android's status and navigation bars. Then on Friday the same bars showed a different problem, distance: each game left its own amount of room beside them. One shared file now holds the rule.

**A faster way that was slower.** To stop Pebble Tide's lag, its splashes were moved into a thread of their own. On a phone with slow graphics that was worse: the thread drew so many more frames that the pieces had to wait. It was undone 33 minutes later.

**A shuffle from a small pool.** Velvet River's deals started from one secure 32-bit number, so only about 4.3 billion different decks could ever come up. "So the card shuffle was not random before?" It was random, but from a pool that's tiny for a deck of cards. Now each step of the shuffle draws its own secure number. That was committed on Saturday morning, wasn't live yet at the cut-off, and is live now.

## The numbers

[numbers]
7 | games, plus the arcade page and a shared kit
479 | commits to the games
17,052 | lines of game code, and 8,487 of tests
776 | tests every deploy has to pass
284 | test runs; 20 failed, none went live
487 | messages from me
16,638 | tool calls by Claude, about 34 per message
~72 h | of Claude's time, an estimate
~37 h | of mine, an estimate
~$1,070 | at December 2026 API prices, an estimate; paid with a $100-a-month subscription

| Game | First commit | Commits | Code lines | Test lines | Engine tests | Browser tests |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Chime Rush 40 (slot) | Sat 19, 18:13 | 79 | 1,822 | 850 | 17 | 127 |
| Nightcap (blackjack) | Sun 20, 14:18 | 60 | 1,616 | 1,355 | 30 | 89 |
| Velvet River (poker) | Sun 20, 15:37 | 78 | 3,306 | 1,997 | 47 | 94 |
| Lucky Foil (scratch tickets) | Sun 20, 19:21 | 61 | 1,872 | 1,113 | 9 | 69 |
| Jade Lattice (Sudoku) | Sun 20, 20:55 | 42 | 1,417 | 821 | 9 | 82 |
| Lilac Lantern (escape) | Mon 21, 10:58 | 104 | 4,850 | 1,724 | 21 | 80 |
| Pebble Tide (match-three) | Thu 24, 09:12 | 55 | 2,169 | 627 | 22 | 80 |
| **Seven games** | | **479** | **17,052** | **8,487** | **155** | **621** |
| arcade-kit (shared tooling) | Sun 20, 17:42 | 19 | | | 8 | |
| The arcade page | Tue 22, 16:32 | 27 | | | | |

Counted at each repository's last commit before Saturday 10:00; 13 of the game commits and 5 of the kit's weren't pushed yet. Code is index.html, css/ and js/, without files copied from the kit, the Android project, tools, sounds and pictures. Lilac Lantern's commits include its two earlier versions. Engine tests are counted by `npm test` at the cut-off, browser tests from each game's last CI run.

**Time.**

- **Calendar:** 6 days and 16 hours, from the first screenshot to the cut-off.
- **Claude, an estimate: about 72 hours.** Every gap under 15 minutes between log entries counts as work, and sessions running at once count once. With 5 minutes it's 61 hours, with 30 minutes 78.
- **Me, an estimate: about 37 hours**, the same way on my 487 messages with a 20-minute cut-off; 28 at 10 minutes, 45 at 35. It misses time spent playing without writing about it.

One gap: the session that built the first escape game and did much of the polish until Tuesday was deleted on Thursday, with its log. Its part in these figures is what was counted from that log on Tuesday; anything it did after Tuesday 16:30 isn't counted.

**Game by game.** Every step Claude took is labelled by the repository it changed. Reading another game's code doesn't count; a step that changed several games is shared. My messages count toward the work they led to.

[bars Where the week went, game by game]
metrics | Claude, hours (est.) | My hours (est.) | My messages | Tool calls | Tokens | At API prices (est.)
Lilac Lantern | #9b7bff | 35.9 | 5.6 | 43 | 6,037 | 964 M | $347
Velvet River | #c0396b | 14.8 | 4.5 | 69 | 1,671 | 292 M | $112
Chime Rush 40 | #e0a526 | 16.4 | 5.7 | 119 | 1,317 | 262 M | $97
Lucky Foil | #25b3a2 | 15.1 | 1.9 | 25 | 1,290 | 241 M | $92
Pebble Tide | #f0875a | 18.5 | 7.5 | 73 | 1,294 | 201 M | $87
Nightcap | #3f7be0 | 11.6 | 1.5 | 20 | 986 | 133 M | $66
Jade Lattice | #2fa36e | 7.3 | 1.2 | 12 | 528 | 82 M | $41
Shared work and the kit | #7d8590 | 32.4 | 10.4 | 88 | 2,236 | 403 M | $147
The arcade page | #7d8590 | 17.5 | 2.4 | 38 | 1,279 | 198 M | $81
note | Pick a measure. Hours and cost are estimates from the session logs; the table below has every figure.

| Game | Claude, hours | Me, hours | My messages | Tool calls | Tokens | At API prices |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Lilac Lantern | 35.9 | 5.6 | 43 | 6,037 | 964 M | $347 |
| Velvet River | 14.8 | 4.5 | 69 | 1,671 | 292 M | $112 |
| Chime Rush 40 | 16.4 | 5.7 | 119 | 1,317 | 262 M | $97 |
| Lucky Foil | 15.1 | 1.9 | 25 | 1,290 | 241 M | $92 |
| Pebble Tide | 18.5 | 7.5 | 73 | 1,294 | 201 M | $87 |
| Nightcap | 11.6 | 1.5 | 20 | 986 | 133 M | $66 |
| Jade Lattice | 7.3 | 1.2 | 12 | 528 | 82 M | $41 |
| Shared: several games, and arcade-kit | 32.4 | 10.4 | 88 | 2,236 | 403 M | $147 |
| The arcade page | 17.5 | 2.4 | 38 | 1,279 | 198 M | $81 |
| **Total** | **169.5** | **40.7** | **487** | **16,638** | **2,775 M** | **$1,070** |

Estimates from the session logs. Hours here are added session by session, so time two sessions ran at once counts twice; that's why they total more than 72 and 37.

The escape game cost a third of everything: it was built three times, and on Friday night 24 helper agents reviewed every room and lock. Sudoku cost the least: it came from three words, and got twelve messages all week. The slot got the most messages, mostly about layout, and Pebble Tide the most of my time, because it was being played while it was being built.

**Cost.** Running the games costs nothing: GitHub Pages hosts them, GitHub Actions runs the tests of public repositories for free, and the sounds are Kenney's free CC0 packs. Building them didn't use the API at all. It ran on a Claude subscription, $100 a month, which also covered everything else Claude was used for that month. Priced at API list prices as they stood in December 2026, with Claude Opus 5.5 and 5.6 both at $4 per million input tokens, $20 per million output, $8 per million written to the 1-hour cache and $0.20 per million read from it, the same tokens come to **about $1,070**, more than ten times the whole month's subscription. Building this way was far cheaper than paying per token. Of the 2.8 billion tokens, about 98% were Claude rereading the conversation so far from the cache, about half the cost. Claude wrote about 10.5 million tokens, its replies and code, for about a fifth. Claude Code's own cost counters can't check this figure this time: several sessions hadn't updated theirs since Thursday, so they add up to only $741. On Friday, when they were fresh, the two were within 4%.

How sure is $1,070? The token counts are measured: every reply in the logs records them. The prices are the published ones on the day of counting. The estimate part is what's missing. Some calls, the ones that compact a long conversation, record no tokens. Whatever the deleted session did after Tuesday isn't counted. So the real figure is probably a little higher, not lower. And it's a December 2026 figure: if API prices change, the same week would cost something different, while the subscription stays $100.

## If you try this

- **Ask for tests the first time you find a bug by hand.** The first run found a second bug.
- **Make the deploy wait for the tests.** Eleven real problems never went live because of it.
- **Test in an older browser on purpose.** It shows what an older phone would.
- **Play it on a real phone, and measure before you speed it up.** The first speed pass helped and wasn't enough.
- **Put a rule needed everywhere in one place.** Then each game changes once.
- **Start over when it's worse.** The escape game got better the day we stopped patching it.

## Where it stands

The arcade is live at [arcade.edgarasneverdauskas.com](https://arcade.edgarasneverdauskas.com/), with a cabinet for each game that turns round to show its facts, its source code and an Android download. The downloads are test builds, in no store. The games are in the optimisation stage now, and Lilac Lantern still has one level of each kind to build. Some of them will go to Google Play once they've been tested thoroughly. Each game also has its own story now: where the idea came from, what went wrong and how it got fixed. And the screen I watch them on while they're built has one too: [the arcade dashboard](../arcade-dashboard/).

*Play them at [arcade.edgarasneverdauskas.com](https://arcade.edgarasneverdauskas.com/). The code is on GitHub at [github.com/Evirtual](https://github.com/Evirtual). Built with Claude Code, Claude Opus 5.5 and Claude Opus 5.6.*
