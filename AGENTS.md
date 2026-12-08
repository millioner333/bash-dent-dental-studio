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

- Captcha tasks are loaded in the route loader of every page with a form and passed to useCaptcha(initial); the hook retries failed requests. Why: a single browser request left the task as "…" on mobile networks.
- Captcha refresh timing counts from when the browser received the task on its own clock (captchaRefreshDelay), never from the server's expiresAt. Why: phones with a wrong clock reloaded the task in an endless loop.
- Serve the first-screen animation from public/videos with preload="auto" and an immediately rendered video element. Why: keep the animation same-origin and start loading without a lazy-loading gate.
- Keep the homepage informational, with clinic contacts but no appointment form, booking links, or captcha loader. Why: the appointment intake UI was removed at the user's request.
- The standalone homepage captcha runs locally in SimpleCaptcha and never calls submission services; it is not a server security gate. Why: visitors requested a simple check without appointment data or Telegram messages.
