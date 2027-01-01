# Seven games in a week, and what the numbers say

*The first week ended on 26 December with seven games live. These are the counts for the days after it, until 31 December, beside the first week's, counted the same way from git, CI and the session logs.*

## What this tab is

The counts for Saturday 26 December, 10:00 (UTC+7), to Thursday 31 December, 09:22: four days and 23 hours. Work after 09:22, such as Chime Rush 40's 1.0.12, is left out. What changed in the games is in [the story](#story). How the work ran is in [Inside](#inside). Where a number is an estimate, it says so. Claude counted these again on 31 December with the same scripts; I checked them.

## Side by side

| | First week | 26 to 31 Dec | Together |
| --- | ---: | ---: | ---: |
| Commits to the games | 479 | 335 | 815 |
| Lines of game code | 17,052 | +8,169 | 25,221 |
| Lines of tests | 8,487 | +3,642 | 12,129 |
| Engine tests | 155 | +35 | 190 |
| Browser tests | 621 | +467 | 1,088 |
| Test runs (failed) | 284 (20) | 82 (9) | 366 (29) |
| My messages | 487 | 550 | 1,037 |
| Tool calls by Claude | 16,638 | 17,707 | 34,345 |
| Tokens | 2,775 M | 2,951 M | 5,726 M |
| Claude, hours (estimate) | ~72 | ~79 | ~151 |
| Me, hours (estimate) | ~37 | ~44 | ~81 |
| At API prices (estimate) | ~$1,070 | ~$1,265 | ~$2,335 |

Together is 815, not 814: GitHub shows one Chime Rush 40 commit from the first week that reached this laptop only after the first count. The first week's numbers stay as they were published. Code and tests are counted the same way as before. Engine tests now come from each game's newest passing test run, not from a local run, because five chats were working in the game folders.

The days after the week took a little more than the week itself: of Claude's time, of tokens, of money and of mine. They added almost half again as much game code, and about three quarters more browser tests.

## What the days were spent on

[bars Where the five days went, game by game]
metrics | Claude, hours (est.) | My hours (est.) | My messages | Tool calls | Tokens | At API prices (est.)
Lilac Lantern | #9b7bff | 54.9 | 13.9 | 174 | 6,682 | 1,299 M | $453
Pebble Tide | #f0875a | 55.8 | 10.0 | 107 | 4,321 | 636 M | $322
Chime Rush 40 | #e0a526 | 21.8 | 3.7 | 54 | 1,455 | 213 M | $92
Velvet River | #c0396b | 13.3 | 1.6 | 18 | 917 | 131 M | $74
Lucky Foil | #25b3a2 | 9.1 | 1.2 | 6 | 618 | 103 M | $55
Jade Lattice | #2fa36e | 10.5 | 1.7 | 13 | 634 | 88 M | $52
Nightcap | #3f7be0 | 9.7 | 0.0 | 0 | 471 | 70 M | $45
Shared work and the kit | #7d8590 | 34.7 | 14.7 | 171 | 2,045 | 325 M | $134
The arcade page | #7d8590 | 13.4 | 0.8 | 7 | 564 | 88 M | $40
note | Pick a measure. Hours and cost are estimates from the session logs, added session by session, so time two sessions ran at once counts twice.

Lilac Lantern and Pebble Tide took two thirds of Claude's time on the games: Lilac's puzzle boxes and tools were rebuilt to move as real ones would, and Pebble got new places and levels. Nightcap shows no messages from me because all its work came through other chats. "My messages" counts only what I typed.

| Game | Version now | Commits | Code lines | Browser tests |
| --- | --- | ---: | --- | --- |
| Lilac Lantern | 1.0.18 | 98 | 4,850 → 7,544 | 80 → 97 |
| Pebble Tide | 1.0.21 | 114 | 2,169 → 4,796 | 80 → 295 |
| Chime Rush 40 | 1.0.11 | 30 | 1,822 → 2,150 | 127 → 195 |
| Velvet River | 1.0.12 | 30 | 3,306 → 4,196 | 94 → 153 |
| Lucky Foil | 1.0.11 | 24 | 1,872 → 2,416 | 69 → 105 |
| Jade Lattice | 1.0.11 | 19 | 1,417 → 2,029 | 82 → 128 |
| Nightcap | 1.0.9 | 20 | 1,616 → 2,090 | 89 → 115 |

Engine tests changed in two games: Lilac Lantern 21 → 29 and Pebble Tide 22 → 49.

**What kind of work, an estimate.** Each of the 356 commits to the games, the kit and the arcade page gets one kind, read from its title only. A commit that does two things counts once.

| Kind | Commits |
| --- | ---: |
| Looks | 134 |
| Android test app versions | 77 |
| Faults | 49 |
| New levels, places and rules | 39 |
| Speed | 27 |
| Tests | 20 |
| Unclear, or merges | 10 |

## What the tests caught

[split 82 test runs, and nothing from a failed one went live]
part | 73 | passed | #7ee0b8 | Each one ran the engine tests and the browser tests, then deployed.
part | 5 | caught a real problem, 4 in all | #ffd166 | Chime Rush 40's Menu amounts didn't fit their tiles, twice; three in Pebble Tide, two of them borderline.
part | 4 | were tests that were wrong | #b0a8ff | One each in Velvet River, Lilac Lantern, Pebble Tide and Nightcap, one of them a stuck run.
note | "Test and deploy" runs on GitHub Actions, 26 to 31 December. Tap a part to read it.

In the first week 20 of 284 runs failed, 7%; now 9 of 82, 11%. None failed on a workflow file or on GitHub's side this time.

## Time and cost

- **Calendar:** four days and 23 hours.
- **Claude, an estimate: about 79 hours**, counted as before: every gap under 15 minutes between log entries is work, and sessions running at once count once. With 5 minutes it's 69, with 30 minutes 83.
- **Me, an estimate: about 44 hours**, on my 550 messages with a 20-minute cut-off; 31 at 10 minutes, 55 at 35.
- **At API prices, an estimate: about $1,265**, with the same list prices as before, read on 25 December. It ran on the same $100-a-month subscription.

## What I couldn't count

- **The Inside numbers:** helper launches, messages between chats, and shell and browser actions. The scripts that made them weren't kept, so they can't be repeated the same way.
- **Two sessions started on 28 December:** what they changed in the games is counted; the rest, 3.1 hours and 15 messages, is left out as not arcade work.
- **This article's own session** is left out, as before.
- **Logs still growing:** several sessions were running at the count, so it stops at 09:22 and leaves out what came after.

## Where it stands

All seven games are live at [arcade.edgarasneverdauskas.com](https://arcade.edgarasneverdauskas.com/), versions 1.0.11 to 1.0.23. The Android downloads are test builds, in no store. Lilac Lantern still has one level of each kind to build. Each game has its own story, and the screen I watch them on has one too: [the arcade dashboard](../arcade-dashboard/).

*Play them at [arcade.edgarasneverdauskas.com](https://arcade.edgarasneverdauskas.com/). The code is on GitHub at [github.com/Evirtual](https://github.com/Evirtual). Built with Claude Code, Claude Opus 5.5 and Claude Opus 5.6.*
