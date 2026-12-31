# Behind the scenes: how AI agents built seven games in a week

*I sent 487 messages. Behind them, Claude took 16,638 steps across nine chats and dozens of helper agents, most of which I never saw. The logs show what actually happened.*

## What I saw, and what happened

For a week I directed Claude Code while it built seven browser games: a slot, blackjack, poker, scratch tickets, Sudoku, an escape game and a match-three puzzle. From where I sat, it looked simple. I wrote a message, often just a few words like "push it" or "so how is it going", and a little later something had changed in a game.

The session logs tell a different story. For every message I sent, Claude made about 34 tool calls: reading files, editing code, running tests, opening the game in a browser, committing. And it wasn't one AI doing all of that in one place. It was closer to a small studio, organised in a way I only understood afterwards by counting.

Every number here comes from the logs, git and CI, up to Saturday 26 December at 10:00 (UTC+7). One session was deleted halfway through the week, so its share is missing from the agent counts.

[flow How the work moved]
me | Me | 487 messages, to whichever chat
chats | 9 long-running chats; up to 9 busy at once | Chime Rush 40, Nightcap, Velvet River, Lucky Foil, Jade Lattice, Lilac Lantern, Pebble Tide, arcade-kit, The arcade
between | 637 | messages between chats
between | 17 | chats started by other chats
group | 24 | #ffd166 | Christmas night | review passes over the escape game, 19:54 to 05:58
group | 12 | #ff8f87 | Thursday, 21:21 | seven audits, one per game, and five jobs on the escape game
group | 6 | #9fd3ff | Thursday, 19:29 | a speed pass on six games, started together
group | 1 | #7ee0b8 | Saturday or Sunday | researched free sound packs for the slot
group | 20 | #6b6f80 | No record | launches whose job left no record in the logs
tools | 8,725 | shell commands
tools | 383 | PowerShell commands
tools | ~2,500 | browser actions
tools | 3 | desktop-control actions
note | Agent and tool counts come from the surviving session logs; the session deleted on Thursday isn't in them.

## The cast: chats and helpers

There were two kinds of agents.

**Chats** are the long-running ones, the ones I talked to. There were nine: one for each of the seven games, one for the shared kit the games use, and one for the arcade page that opens them all. Each chat kept its own memory of its work: what had been built, what I'd asked for, what was still broken. If I wanted something changed in the poker game, I went to the poker chat.

**Helpers** are short-lived. When a chat had a job that could be done separately, it wrote a brief, a page of instructions for one task, and sent a helper off to do it. The helper did the job, wrote a report, and stopped. The chat read the report and decided what to do with it.

Chats launched helpers 63 times. Forty-three of those left a record of their job, and the jobs fall into four groups:

| When | Helpers | What they did |
| --- | ---: | --- |
| Saturday or Sunday | 1 | Researched free sound packs for the slot |
| Thursday, 19:29 | 6 | A speed pass on each of six games, all started together |
| Thursday, 21:21 | 12 | Seven audits, one per game, and five jobs on the escape game: tap tests, captions, and a redesign of each kind of level |
| Christmas night | 24 | Review passes over the escape game's rooms, puzzle boxes and dark levels |

So it was never fifty agents at once. Most of the time a few chats were working, and now and then one of them sent out a small team.

## Thursday evening: the busiest hour

Thursday shows how it worked best. That evening the match-three game lagged on my Pixel 6, and I asked for every game to get lighter.

At 19:29 the arcade chat sent out six helpers at the same moment, one per game, each with a brief to find what made its game slow. They worked in parallel and reported back.

At 21:21 the same chat sent out twelve more: an audit of each game, plus five separate jobs on the escape game. For a few minutes thirteen agents were working at once, one chat and twelve helpers. That was the busiest moment of the week. Earlier that day, at 11:11, all nine chats had been busy together.

From my side, I had asked one chat one question.

## Christmas night: 24 reviewers

The escape game, Lilac Lantern, got the most attention. On Christmas evening I said its interactions were "still not at the production level", and that I kept finding small problems myself.

So its chat set up a review. The first three helpers each looked at one kind of level, from pictures of every screen, and reported what was wrong. The chat fixed it. Then came a second pass with fresh helpers, then a third, a fourth and a fifth, each checking the game as it now was. Near the end, helpers checked only the parts that had changed, went through the exits frame by frame, and finally a fresh reviewer who had seen none of the earlier reports checked the exits once more.

Twenty-four helpers, from 19:54 on Christmas evening to 05:58 the next morning. At 22:12 I typed "Ok, I will leave the laptop overnight then, seems it will take some time" and went to bed. I saw none of it happen.

## Chats talking to chats

The part that surprised me most is that the chats talked to each other: 637 messages between them over the week.

Some of it was coordination. A rule decided once had to reach every game: on Friday my phone screenshots showed each game leaving its own amount of room beside Android's status and navigation bars, and the fix became one shared file in the kit that every game now uses. Some of it was a chat asking another for a status, or passing on what it had found. I saw almost none of these messages; they went between chats while I was talking to one of them.

Seventeen times, a chat decided some work needed a chat of its own and started one. That's what I saw from outside: I wrote to one chat, and new chats appeared across the app.

## What "using the computer" meant

When you give an AI agent your computer, it feels as if something is using the whole machine. The logs say it mostly used it the way a developer does:

- **8,725 shell commands** and **383 PowerShell commands**: running tests, git, builds, counting things.
- **About 2,500 browser actions**: opening the games, tapping buttons, pretending to be a phone at different sizes, taking screenshots to look at.
- **3 desktop-control actions**, all of them zooming in on the screen.

Clicking through Windows itself, with the mouse and keyboard, hardly happened. The terminal and the browser did almost everything.

## Memory, and losing it

A chat's memory is its conversation log, and a long conversation gets expensive to carry. Of the 2.8 billion tokens the week used, about 98% were Claude rereading the conversation so far, from a cache, before each step. That rereading was about half of what the week would have cost at API prices. When a conversation gets too long, it's summarised and carried on from the summary.

Memory can also be lost outright. The chat that built the first escape game was deleted on Thursday, and its log went with it. Everything it knew, and everything it did after my last count on Tuesday, is gone from these numbers. The work it did survived in git; its memory didn't.

Most replies came from Claude Opus 5.5. From Wednesday evening some chats ran on the newer Claude Opus 5.6, which gave 1,837 of the 10,722 replies counted.

## What still needed a person

The agents built, tested, reviewed and coordinated. Deciding what mattered, and noticing what felt wrong on a phone, stayed with me. That part is [its own essay](#directing).

## Even this article

The same machinery wrote this series. Claude drafted this article from the logs, and on Saturday, after the cut-off, one chat sent out seven helpers at once, each writing one game's story from that game's commits and messages. I checked what came back.

I still don't fully understand what I watched this week. But I know it wasn't magic, and it wasn't one mind. It was nine chats with memories, a few dozen helpers with briefs, hundreds of messages between them, and thousands of ordinary commands, with one person deciding what mattered.

*The full numbers and how each was counted are in [the week, counted](#numbers). The games are free to play at [arcade.edgarasneverdauskas.com](https://arcade.edgarasneverdauskas.com/).*
