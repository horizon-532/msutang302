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

## Project rules
- Owner name, member ID, model and product part renders live only in `src/config/owner.ts`; every screen and the card read from it, so edits happen in one place.
- The owner card is drawn on a canvas (`src/lib/owner-card.ts`) and that same canvas is displayed and exported, so the PNG always matches what visitors see.
- All sound is synthesized with Web Audio in `src/lib/audio.ts` and only starts from a user click, to avoid copyrighted audio and browser autoplay blocks.
- The experience is a single route (`/`) with stage state; no backend, auth or analytics by design.
- The Torq exploded view is driven by pure scroll math in `src/lib/explode.ts` (tested), with part poses as CSS vars in `Showcase.tsx`, so timing and layout tune independently.
