# Behind the scenes: how AI agents built seven games in a week

*After the first week the work ran in a steadier shape: one chat per game, one main chat handing out the work, and from 30 December a screen to watch it on.*

## The shape of it

Each of the seven games had its own chat in Claude Code, and one main chat handed out the work and passed news between them. Most of what I said went to that main chat and to Lilac Lantern and Pebble Tide, the two games that changed most. Nightcap got no message from me at all; its work came through the other chats.

| Where my messages went | Messages |
| --- | ---: |
| Lilac Lantern | 174 |
| The main chat, shared work and the kit | 171 |
| Pebble Tide | 107 |
| Chime Rush 40 | 54 |
| Velvet River | 18 |
| Jade Lattice | 13 |
| The arcade page | 7 |
| Lucky Foil | 6 |
| Nightcap | 0 |
| **All** | **550** |

A message counts toward the work it led to, read from which repository the next steps changed.

## The same steps for every game

The work settled into one path for each game: a list of points from playing it, the big faults first, then the small ones, tests at every screen size, a speed check against the live version, and then live. The tests still decided what went live, as in the first week: 8 of 75 runs failed, and none of those reached a player. They're in [the numbers](#numbers).

## A screen to watch it on

On Wednesday 30 December at 14:05 I asked for a way to see all of this happen, and at 14:13 the first version was saved. It shows each game waiting, being built next to its live version, and up to date. It has [its own story](../arcade-dashboard/).

## What I couldn't count this time

The first week's Inside tab counted helper agents, messages between chats, and shell and browser actions. The scripts that made those counts weren't kept, so for these days there are no such numbers, rather than numbers made a different way.
