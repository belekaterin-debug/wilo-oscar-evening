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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Invitation page
- The whole invitation is one route (`src/routes/index.tsx`) built from `src/components/invite/*`; programme texts and the `?name=` guest rule live in `src/lib/program.ts`. Why: copy changes stay in one data file.
- The evening schema is hand-drawn SVG with two layouts (wide / tall) in `Schema.tsx`; keep the pulse ring outside the clickable `<g>`. Why: the animated ring otherwise shifts the hit target.
- RSVP posts JSON straight from the browser to the user's Formspree endpoint; no backend. Browser checks must stub `formspree.io`. Why: real submissions email the organiser.
- All UI copy is Russian; colors come from tokens in `src/styles.css`.
- Event date/time constants, countdown maths and calendar (Google URL, .ics) builders live in `src/lib/event.ts`, stored as UTC instants. Why: one source for timer and both calendar options, independent of the visitor's time zone.
- The countdown renders its digits only after mount. Why: server and browser clocks differ, which would break hydration.

## GitHub Pages build
- `GITHUB_PAGES=true` (set only in `.github/workflows/deploy.yml`) switches `vite.config.ts` to a static build: sub-path `base`, prerendered `/`, no nitro; output is `dist/client`. Without it the Lovable server build at `/` is unchanged. Why: an unconditional `base` breaks the Lovable preview and published site.
- Root-relative URLs in markup use `import.meta.env.BASE_URL`, never a bare `/`. Why: the Pages copy lives under the repository sub-path.
- Images the page shows are files in `src/assets` imported by Vite, and the favicon is a file in `public/`, never Lovable CDN asset pointers. Why: `/__l5e/` asset URLs do not exist on GitHub Pages.
- The workflow installs with `bun install --frozen-lockfile`. Why: the only lockfile is `bun.lock`, so `npm ci` fails.
