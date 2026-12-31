# The arcade dashboard: watching seven games while they're built

*The arcade shows finished games to everybody. This shows them unfinished, to me. It started as a loose idea in the middle of bug reports, and the first version was there eight minutes after I'd finished describing it.*

## Why I wanted it

Seven games, each with its own chat in Claude Code, and one main chat that hands out the work. I heard about changes in messages and saw them in pictures. That works, but it's like following a building site by post.

So on Wednesday afternoon I asked how to make "the whole building fixing and stuff, more interesting and more alive". A minute later I had it clearer. The games are web pages, so they can run on my laptop all the time: "I would need like my current the not arcade, but like more like a dashboard of what is happening while it's building."

That was 14:05. At 14:13 the first version was saved.

[dash The arcade dashboard, one game from waiting to live]
color | #ffcf40
size | 1920 | 1200
start | jade-lattice | 1
step | To do | The game waits its turn. You see the live version and the list of what's planned.
step | In progress | The version being built next to the live one, the task in hand with a rough time left, and the seven steps to live.
step | Up to date | A gold card with the new version, and what was saved on the way.
game | lilac-lantern | Lilac Lantern | 0.94 9.25 16.25 8
game | pebble-tide | Pebble Tide | 0.94 17.75 16.25 8
game | velvet-river | Velvet River | 0.94 26.25 16.25 8
game | jade-lattice | Jade Lattice | 0.94 36.63 16.25 6.13
game | nightcap | Nightcap | 0.94 45.13 16.25 6.13
game | lucky-foil | Lucky Foil | 0.94 53.63 16.25 6.13
game | chime-rush-40 | Chime Rush 40 | 0.94 62.13 16.25 6.13
shot | lilac-lantern | 0 | The dashboard on a laptop with Lilac Lantern chosen. It hasn't started yet: its live version, 1.0.16, runs in a phone frame, and on the right is the list of what's planned.
shot | lilac-lantern | 1 | The dashboard on a laptop with Lilac Lantern being worked on: the version being built next to the live version 1.0.16, step 3 of 7 (Big faults, then small faults), and the tasks, with about 1 h 55 min left as a rough estimate.
shot | lilac-lantern | 2 | The dashboard on a laptop with Lilac Lantern up to date: version 1.0.17 runs in a phone frame, a gold card says it is ready to check on a phone, and below it are the latest saved changes.
shot | pebble-tide | 0 | The dashboard on a laptop with Pebble Tide chosen. It hasn't started yet: its live version, 1.0.19, runs in a phone frame, and on the right is the list of what's planned.
shot | pebble-tide | 1 | The dashboard on a laptop with Pebble Tide being worked on: the version being built next to the live version 1.0.19, step 3 of 7 (Big faults, then small faults), and the tasks, with about 25 min left as a rough estimate.
shot | pebble-tide | 2 | The dashboard on a laptop with Pebble Tide up to date: version 1.0.20 runs in a phone frame, a gold card says it is ready to check on a phone, and below it are the latest saved changes.
shot | velvet-river | 0 | The dashboard on a laptop with Velvet River chosen. It hasn't started yet: its live version, 1.0.10, runs in a phone frame, and on the right is the list of what's planned.
shot | velvet-river | 1 | The dashboard on a laptop with Velvet River being worked on: the version being built next to the live version 1.0.10, step 3 of 7 (Big faults, then small faults), and the tasks, with about 30 min left as a rough estimate.
shot | velvet-river | 2 | The dashboard on a laptop with Velvet River up to date: version 1.0.11 runs in a phone frame, a gold card says it is ready to check on a phone, and below it are the latest saved changes.
shot | jade-lattice | 0 | The dashboard on a laptop with Jade Lattice chosen. It hasn't started yet: its live version, 1.0.8, runs in a phone frame, and on the right is the list of what's planned.
shot | jade-lattice | 1 | The dashboard on a laptop with Jade Lattice being worked on: the version being built next to the live version 1.0.8, step 6 of 7 (Speed check, then live), and the tasks, with about 13 min left as a rough estimate.
shot | jade-lattice | 2 | The dashboard on a laptop with Jade Lattice up to date: version 1.0.10 runs in a phone frame, a gold card says it is ready to check on a phone, and below it are the latest saved changes.
shot | nightcap | 0 | The dashboard on a laptop with Nightcap chosen. It hasn't started yet: its live version, 1.0.7, runs in a phone frame, and on the right is the list of what will be checked.
shot | nightcap | 1 | The dashboard on a laptop with Nightcap being worked on: the version being built next to the live version 1.0.7, step 5 of 7 (Full test, then speed check), and the tasks, with about 7 min left as a rough estimate.
shot | nightcap | 2 | The dashboard on a laptop with Nightcap up to date: version 1.0.8 runs in a phone frame, a gold card says it is ready to check on a phone, and below it are the latest saved changes.
shot | lucky-foil | 0 | The dashboard on a laptop with Lucky Foil chosen. It hasn't started yet: its live version, 1.0.9, runs in a phone frame, and on the right is the list of what will be checked.
shot | lucky-foil | 1 | The dashboard on a laptop with Lucky Foil being worked on: the version being built next to the live version 1.0.9, step 6 of 7 (Speed check, then live), and the tasks, with about 11 min left as a rough estimate.
shot | lucky-foil | 2 | The dashboard on a laptop with Lucky Foil up to date: version 1.0.10 runs in a phone frame, a gold card says it is ready to check on a phone, and below it are the latest saved changes.
shot | chime-rush-40 | 0 | The dashboard on a laptop with Chime Rush 40 chosen. It hasn't started yet: its live version, 1.0.9, runs in a phone frame, and on the right is the list of what will be checked.
shot | chime-rush-40 | 1 | The dashboard on a laptop with Chime Rush 40 being worked on: the version being built next to the live version 1.0.9, step 3 of 7 (Big faults, then small faults), and the tasks, with about 16 min left as a rough estimate.
shot | chime-rush-40 | 2 | The dashboard on a laptop with Chime Rush 40 up to date: version 1.0.10 runs in a phone frame, a gold card says it is ready to check on a phone, and below it are the latest saved changes.

## What it does

The pictures above follow one game from waiting to live. They are the dashboard of 31 December playing back a recording of the first afternoon and night, 30 to 31 December, before phone tests were part of it. Now each game has a list there of what was tested on which phone, and with which version.

Besides that:

- **The real games, playable.** Not pictures of them. A second or so after Claude saves a file, the game on my screen changes.
- **Any screen.** Big phone, small phone, tablet, laptop, and sideways.
- **Activity and changes.** What just happened, which files changed, and what is saved but not live yet.
- **Memory.** How much Claude's work is using, because at one point my laptop stopped answering.
- **Move together.** The new version and the live one start from the same saved game, and what I do in one happens in the other.
- **Phone tests.** What the automatic tests found, per phone and per version.
- **Every link in one place.** Each game, its app, article and code, then the arcade, the articles and the posts.

It only reads. It can't change a game, and it only answers on my own laptop.

On a phone it's the same dashboard in one column: the games as a row of icons, then the game, then the tasks.

![On a phone](dash-phones.png)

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

The golden card took the most tries. The first didn't match the rest. The next said too much: a version and two texts. I asked for examples, picked one, then asked for a small divider and a number. Now a finished game shows one gold card, and that's enough. Choose "Up to date" above to see it.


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
| Saved changes | 50 on the first day, 95 by the evening after |
| Code | about 1,100 lines, no packages |
| Its own tests | 21, on a small made-up game |
| Runs on | my laptop, and nowhere else |

Counted from its git history on 31 December 2026, at 20:00. The code is in a private repository, because it reads my own folders and chats.

## The first night

That evening I went to bed and left the main chat in charge, with all seven games to finish. It used the dashboard's data to see which chat was working, which was waiting, and whose turn it was. That mattered more than I'd thought: speed can only be measured on a quiet laptop, and twice a measurement had to be thrown away because another game was still testing beside it.

By a quarter to six in the morning all seven were live. Not without a mistake. Jade Lattice went out with every hint sitting on an empty gold bar, and all its tests had passed. A new picture taken for these articles gave it away. Within half an hour the fix was live too.

The dashboard was wrong once more that night as well. It asked GitHub only once an hour what was live, so a game that had just gone out still read "not live yet". Now it asks every five minutes.

## What I'd take from it

Build the thing that lets you see the work, even if nobody else ever opens it. And check what it tells you, because a screen that looks sure of itself is easy to believe.

*The finished games are in [the arcade](https://arcade.edgarasneverdauskas.com/). How they were made is in [seven games in a week](../arcade-week/).*
