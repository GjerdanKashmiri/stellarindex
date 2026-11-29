# StellarIndex — clickable prototype

An observing notebook for amateur astronomers: plan the night (Sky), log the session (Journal), identify images (Import), share notes (Export) and find people and events (Community). Everything runs on sample data in the browser — no account, no backend, nothing uploaded.

## Run it

```sh
bun install
bun run dev      # http://localhost:8080
bunx vitest run  # tests
bun run build
```

## Routes and deep links

| Route | Deep links |
| --- | --- |
| `/` Sky | `?night=2026-12-13` opens a night (title becomes "Night of 13 Dec · StellarIndex") |
| `/community` | `?tab=events&loc=AUS` (tabs `reports` / `events`, locations `BEG`, `AUS`, `CDU`) |
| `/journal` | `?sessions=1`, `?tab=note`, `?rig=B` |
| `/import` | `?file=0|1|2`, `?tab=result|rig|details` |
| `/export` | `?format=pdf|md|jpg|reddit` |
| `/plans` | — |

Add `?offline=1` to any route to start offline. Offline is one global state (online → offline → syncing → online); the Journal chip, Import's "Simulate reconnect (demo)" and the demo panel all run the same 2.6 s reconnect.

## Demo panel

Press **Shift + D** anywhere (or tap the avatar 5 times on a phone) for "Demo controls": network, Plus trial, jumps to demo states, reset and palette. The first visit shows a welcome card; Reset brings it back.

## What is simulated

Plate solving, weather and forecasts, payments (Plus trial), tickets, shops and quotes, and sync/reconnect are all simulated. Open placeholder in the spec copy: `[FEE]`. Plus costs €29.99 per year, billed yearly only (no monthly plan).

## Persistence

Stored in `localStorage` through try/catch helpers (`safeRead` / `safeWrite` in `src/lib/store.ts`), read after mount; **Reset** clears all of them:

- `stellarindex:prefs` — palette, night vision, clear-sky alert, welcome seen
- `stellarindex:plus` — Plus trial
- `stellarindex:rigs` — rigs, rigs in session, active rig, open categories
- `stellarindex:session` — visibility, favourites, toolbar toggles, note edits, export format
- `stellarindex:community` — likes, pressed events / tickets, club tools, posted events, location

## Contrast

11–12 px `--muted` and `--faint` text on `--panel` was checked in all four palettes and Night vision. Every pair is already at or above 4.5:1 (lowest: Night vision `--faint` 4.72:1), so no tokens were changed.
