# Sunset Sprint

[Play Sunset Sprint](https://tejashree9340.github.io/sunset-sprint/race.html) · [Open in ChatGPT Sites](https://sunset-sprint-arcade-4158.greatfancy8.chatgpt.site/)

A three-lane arcade racer for desktop and mobile. Pick a mode and a map, then start the race. Your car accelerates automatically. Watch for blinking indicators as traffic changes lanes.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Change lanes | A / D or left / right arrows | Direction buttons |
| Boost for 2 seconds | B | Boost |
| Fly over obstacles for 1.8 seconds | F | Fly |
| Pause or resume | Space | Pause or Resume |
| Toggle sound | M | Sound button |

Boost recharges in 6 seconds and flight in 5 seconds, measured from activation.

## Pick a race

- **Time Attack** — Beat the countdown on tighter bends with striped barriers. The blue pace car is a ghost.
- **Race Friends** — Take turns with 2–4 players on one device. Everyone gets the same course. The green ghost replays the leading run. Fastest finish wins.
- **Classic** — Dodge moving traffic to reach the finish.
- **Police Chase** — Use boost to keep the patrol from catching you.
- **AI Race** — Beat two ghost rivals while avoiding solid traffic.
- **Endless** — Set a distance record as traffic gets denser.
- **Stunt Jumps** — Approach striped ramps on the ground and land at least three jumps.

Start with Sunset City for gentle bends. Try Red Canyon, Midnight Pines, or Frost Pass for sharper turns. Best results are stored locally in your browser.

## Run locally

Download the repository and open [race.html](race.html) in a modern browser. The game includes its graphics and sound effects in one file and requires no package installation.

## Deployment

GitHub Pages serves the game from the main branch. For the Sites version, run `node build.mjs` with Node.js 22 or newer. This builds the worker at `dist/server/index.js` and checks the MCP endpoint defined in [server.mjs](server.mjs). The `play_sunset_sprint` tool returns a race link with normal or turbo difficulty and a target of 500–10,000 metres.

