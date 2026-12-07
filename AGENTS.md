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

## Project architecture
- Keep public clinic details and destination link generation in `src/lib/clinic.ts`; a single configuration prevents inconsistent contact links.
- The institutional site is one explicitly requested scrolling page with section anchors; keep page metadata on the index route.
- Use direct WhatsApp scheduling, not a simulated contact form; missing numbers show an honest Instagram fallback and never generate fake destinations.
- Configure Nitro's Vercel preset for exports; Lovable's sandbox overrides its own deployment target automatically.
- Generate sitemap and robots in the prebuild script using VITE_SITE_URL; omit unknown canonical/contact metadata instead of publishing fictional data.
- Store all visual tokens and shared page styling in src/styles.css and reusable Elo controls under src/components/elo; preserve semantic component variants.

- Scroll and reveal motion lives in src/components/elo/motion.tsx (IntersectionObserver + CSS transforms, no animation library); content stays visible without JS and motion is off under prefers-reduced-motion — keeps the site light.
