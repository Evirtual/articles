# Seven games in a week with AI: the questions people ask

*I directed Claude Code while it built seven browser games in a week. When I tell people, the same questions come up. Here are short answers, taken from the logs, git and the test runs, counted up to Saturday 26 December 2026.*

## What did you actually build?

Seven small games you play in a phone's browser: a slot, blackjack, poker, scratch tickets, Sudoku, an escape game and a match-three puzzle. There's also an arcade page that opens them all, and an Android test app for each.

Each one has a short tour you can click through in [the story](#story). They're ordinary ideas that people have made for decades. We built them because we wanted to play them, not to show anything off.

## Did you write any code?

No. Claude Code wrote all of it: the games, the tests, the shared tooling and the Android projects. That's 479 commits and about 17,000 lines of game code, plus 8,500 lines of tests.

What I did was direct and play. I sent 487 messages, many of them a word or two: "k", "push it", "so how is it going". The longer ones were about what I'd seen on my phone.

## So what was your job?

Three things.

- **Deciding what to build and what "done" meant.** Each game started from one message, sometimes a screenshot, once just "k next sudoku".
- **Steering.** By the end of the week I was keeping several chats going at once, like someone running a small studio.
- **Playing and noticing.** This turned out to be the most human part, and it needs its own answer below.

## How long did it take?

It took 6 days and 16 hours on the calendar. Within that:

- **Claude worked about 72 hours.**
- **I spent about 37 hours**, often talking from my phone while the laptop worked.

Both are estimates, made by counting the gaps between log entries.

## How much did it cost?

There was no per-use bill. It all ran on a Claude subscription at $100 a month, which also covered everything else I used Claude for that month.

Priced at API list prices as they stood in December 2026, the same work would have come to **about $1,070**. That's an estimate, probably a little low, because some work isn't counted. Running the games costs nothing: they're hosted free on GitHub Pages.

## Was it one AI, or lots of agents at once?

Neither, quite. There were **nine long-running chats**, about one per game plus the kit and the arcade. I talked to those, and each kept its own memory of its work.

When a chat had a separate job, it **sent off a helper agent** with written instructions and got a report back. That happened 63 times. The busiest moment had 13 agents working at once, so it was never fifty.

The chats also sent each other 637 messages, and 17 times one chat started another. Most of that I never saw. More in [Inside](#inside).

## Did it control my computer?

Hardly at all, in the sense people imagine. It ran 8,725 commands in a terminal and took about 2,500 actions in a browser, opening and testing the games. It used desktop control, clicking around Windows itself, three times all week, and only to zoom in on the screen.

## What broke?

Plenty. A Sudoku board came out a few pixels too small on older browsers, poker cards flashed face up for a split second, and a speed fix made things slower and was undone 33 minutes later. The escape game was rebuilt three times. The full list, and what caught each one, is in [the numbers](#numbers).

## How do you know the AI's code works?

Tests, mostly. From the second day, no game could go live until its tests passed: 776 of them by the end, run 284 times. Twenty runs failed, and nothing from a failed run went live. [The numbers](#numbers) break those twenty down.

## What can't AI do yet?

Feel the game in your hand. A test can measure a board to a tenth of a pixel. It can't tell that a game stutters on a Pixel 6. It also couldn't decide what was worth doing, like whether to start a game over. Those parts were mine, and [Directing](#directing) is about them.

## Can I play them?

Yes, free, at [arcade.edgarasneverdauskas.com](https://arcade.edgarasneverdauskas.com/). They aren't in app stores; that may come later.

*The full numbers and how each was counted are in [the week, counted](#numbers). Claude drafted these answers from the logs, git and CI; I checked them.*
