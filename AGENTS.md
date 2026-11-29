<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## StellarIndex rules

- Clickable front-end prototype: all data from src/lib/stellarindex-logic.ts, no backend, auth or network calls. Why: spec requires a browser-only demo.
- src/lib/stellarindex-logic.ts is vendored from the spec unchanged; it passes the strict flags (no @ts-nocheck) and is in .prettierignore. Why: it is the spec's source of truth.
- Sky's selected night lives in the URL (`/?night=YYYY-MM-DD`, validated by src/lib/sky-search.ts); the store mirrors it. Why: deep links for demos.
- Routing uses TanStack Router file routes (spec said React Router). Why: the stack's router is fixed.
- State lives in Zustand (src/lib/store.ts); only prefs persist to localStorage via try/catch helpers, read after mount. Why: avoids SSR hydration mismatch and storage failures.
- Theme tokens are the spec's CSS variables in src/styles.css, palette via html[data-palette], night vision via html[data-night-vision="true"] which overrides palettes. Why: one dark theme in five palettes.
- Shared primitives live in src/components/ui/stellar.tsx; shell (rail, tab bar, SkyBackground, toast) in src/components/shell. Why: later prompts build screens on them.
- Community tab and location live in the URL (`/community?tab=events&loc=AUS`, validated by src/lib/community-search.ts); location, likes, pressed events, club tools, posted events and the Plus trial persist via store slices `community` / `plus`. Why: deep links plus demo state that survives reloads.
- Journal deep links live in the URL (`/journal?sessions=1&tab=note&rig=B`, validated by src/lib/journal-search.ts); rigs and session (visibility, favourites, toggles, note edits) persist via store slices `rigs` / `session`. Why: same pattern as Sky and Community.
- SolvedFrame (src/components/frame) and ObservingNote (src/components/note) are shared by Journal, Import and Export; all geometry comes from the logic file. Why: one rendering for every screen.
- Network demo state is online → offline → syncing → done; "pending" means offline or syncing. Why: drives the reconnect sequence and pending note.
- Import renders only what `importView(state)` returns; its state lives in the store `imports` slice, file/tab deep links in the URL (`/import?file=2&tab=rig`, src/lib/task-search.ts). Why: one pure function owns the screen's rules.
- Import and Export are desktop modals over an inert Journal (src/components/shell/TaskModal.tsx), full screen on phones; exports run client-side only (print stylesheet `.si-print-only`, Blob downloads, html-to-image). Why: browser-only prototype.
- Reconnect is one store action (`reconnect`); community actions taken offline go into `queued` and are reported on reconnect, and Import replays when `network` leaves offline. Why: every screen must react to one sequence.
- Shared hooks live in src/hooks/ui-hooks.ts and non-component helpers in src/lib, never exported from component files. Why: react-refresh lint must stay warning-free outside src/components/ui.
- Demo controls (Shift + D / 5 avatar taps) and the welcome card live in src/components/shell; the welcome flag is `prefs.welcome`. Why: Reset must bring it back.
