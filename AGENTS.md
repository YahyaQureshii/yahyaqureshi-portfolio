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
- All portfolio content (projects, services, clients, logos, view headlines) lives in `src/lib/projects.json`; `src/lib/site-data.ts` only types and re-exports it so edits happen in one file.
- Hidden views `/`, `/software`, `/tech`, `/academic` share `HomeView` and show projects by `view_type`; filter tabs derive from project tags.
- Each top-level section (about, work, services, experience, crevant, contact) is its own route with its own head(); case studies render from `/work/$slug`.
- Shared site chrome (header, footer CTA) is mounted in `src/routes/__root.tsx`; reusable sections live in `src/components/site/`.
- The brand accent lives in the `--lime`/`--lime-deep` tokens in `src/styles.css`; change their values, not the names, so components keep working.
- Real work samples (thumbnails, long-form YouTube edits) attach to a project via `gallery`/`videos` in `site-data.ts`; the Work page showcases aggregate them automatically.
- Full-composition boards (before/after comparisons, Instagram grids, identity sheets) use `layout: "board"` so they display uncropped; Instagram reels use the `instagramReels` project field.
