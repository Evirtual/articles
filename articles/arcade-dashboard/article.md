# The arcade dashboard: watching seven games while they're built

*The arcade shows finished games to everybody. This shows them unfinished, to me. It started as a loose idea in the middle of bug reports, and the first version was there eight minutes after I'd finished describing it.*

## Why I wanted it

Seven games, each with its own chat in Claude Code, and one main chat that hands out the work. I heard about changes in messages and saw them in pictures. That works, but it's like following a building site by post.

So on Wednesday afternoon I asked how to make "the whole building fixing and stuff, more interesting and more alive". A minute later I had it clearer. The games are web pages, so they can run on my laptop all the time: "I would need like my current the not arcade, but like more like a dashboard of what is happening while it's building."

That was 14:05. At 14:13 the first version was saved.

![All seven games](dash-seven-2160.png)

## What it does

- **The real games, playable.** Not pictures of them. A second or so after Claude saves a file, the game on my screen changes.
- **Now next to live.** The version being built on the left, what players have on the right.
- **Any screen.** Big phone, small phone, tablet, laptop, and sideways.
- **Working now.** What each game's chat says it's doing, and when it last gave a sign.
- **Tasks with time left.** The job in hand has a yellow bar and an estimate. Finished ones show the real time.
- **Activity and changes.** What just happened, which files changed, and what is saved but not live yet. A click on a commit opens its details.
- **Seven steps to live.** From looking a game over to releasing it, as a row of seven bars.
- **Memory.** How much Claude's work is using, because at one point my laptop stopped answering.

It only reads. It can't change a game, and it only answers on my own laptop.

![Being built next to live](dash-nextlive-2160.png)

## How it looks

It had to belong to the arcade: the same night purple, the same yellow, and the arcade's blocky letters for the names. Yellow means one thing here: this is moving, or this is done. Everything else stays quiet.

Most of the design came from saying no.

| What | First | Now |
| --- | --- | --- |
| Progress bar | It pulsed, then a light glided along it | Soft slanted waves that drift slowly |
| Right side | One long list to scroll | Three tabs: Tasks, Activity, Changes |
| Tasks | Split into done, now and prepared. I got lost in it | One list of what is going on; the rest is in Activity |
| Pictures from the chats | A strip of them | Gone. I never looked at it |
| Finished game | A plain message | A golden card, with what changed folded away below it |

The golden card took the most tries. The first didn't match the rest. The next said too much: a version and two texts. I asked for examples, picked one, then asked for a small divider and a number. Now a finished game shows one gold card, and that's enough.

![The gold card](dash-goldcard-696.png)

One idea we left out on purpose: the chat itself, inside the dashboard. It was possible. Then I asked whether we were over-engineering, and we were. I already have a chat.

## Where it was wrong

A dashboard is only worth something if it's true, and this one wasn't always.

**It said a game was resting while it was working.** Velvet River was in the middle of a long test, and the screen showed nothing. The test's command had the word "serve" in it, so the dashboard took it for a server that just stands there. Fixing that one case wasn't enough: "you need to show it everywhere". So every way of working was tried on all seven games: long commands, commands moved to the background, helper agents, releases, a chat that was interrupted. Several more turned out to be missing.

**It said seven of seven while the last step was still running.** Now the last step says "going live" until the new version really is.

**The golden card cut off its own text.** The measuring test said it fitted. A picture showed it didn't. Now both are checked.

And it says what it doesn't know. The time left is an estimate and is called one. If a task runs over, the bar says so instead of waiting at 99%. A chat that has given no sign for a while isn't shown as working.

## By the numbers

| Arcade dashboard | |
| --- | --- |
| Asked for | Wed 30 Dec, 14:05 |
| First version | 14:13 the same day |
| Saved changes on the first day | 50 |
| Code | about 800 lines, no packages |
| Its own tests | 12, on a small made-up game |
| Runs on | my laptop, and nowhere else |

Counted from its git history on 31 December 2026. The code is in a private repository, because it reads my own folders and chats.

## The first night

That evening I went to bed and left the main chat in charge, with all seven games to finish. It used the dashboard's data to see which chat was working, which was waiting, and whose turn it was. That mattered more than I'd thought: speed can only be measured on a quiet laptop, and twice a measurement had to be thrown away because another game was still testing beside it.

By a quarter to six in the morning all seven were live. Not without a mistake. Jade Lattice went out with every hint sitting on an empty gold bar, and all its tests had passed. A new picture taken for these articles gave it away. Within half an hour the fix was live too; the picture above shows both versions side by side, just before.

The dashboard was wrong once more that night as well. It asked GitHub only once an hour what was live, so a game that had just gone out still read "not live yet". Now it asks every five minutes.

## What I'd take from it

Build the thing that lets you see the work, even if nobody else ever opens it. And check what it tells you, because a screen that looks sure of itself is easy to believe.

*The finished games are in [the arcade](https://arcade.edgarasneverdauskas.com/). How they were made is in [seven games in a week](../arcade-week/).*
