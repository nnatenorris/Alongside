import { Router } from "express";
import { getShareByToken } from "../lib/store";

// What a recipient lands on when they tap the link in a text message. It
// hands off to the installed app via the alongside:// URL scheme, with a
// visible button as a fallback (iOS sometimes requires a tap to switch apps).
export const linksRouter = Router();

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

linksRouter.get("/s/:token", (req, res) => {
  const token = req.params.token;
  if (!/^[A-Za-z0-9_-]{4,64}$/.test(token)) {
    return res.status(404).send("This link isn't valid.");
  }
  const share = getShareByToken(token);
  const appUrl = `alongside://s/${token}`;
  const sender = escapeHtml(share?.senderName ?? "Someone");
  const title = share ? escapeHtml(share.title) : "";
  res.type("html").send(`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Alongside</title>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
    background:#0b0d10;color:#edeef0;font:16px/1.5 -apple-system,system-ui,sans-serif;padding:24px;box-sizing:border-box}
  main{max-width:420px;text-align:center}
  h1{font-size:22px;margin:0 0 8px} p{color:#9aa0a6;margin:0 0 24px}
  a.btn{display:block;background:#4de8c7;color:#04211c;font-weight:700;text-decoration:none;
    padding:14px;border-radius:12px}
  small{display:block;color:#5a6066;margin-top:16px}
</style></head>
<body><main>
  <h1>${sender} sent you a clip</h1>
  ${title ? `<p>${title}</p>` : "<p>Open it in Alongside to watch.</p>"}
  <a class="btn" href="${appUrl}">Open in Alongside</a>
  <small>You'll be asked before anything is recorded.</small>
</main>
<script>setTimeout(function(){location.href=${JSON.stringify(appUrl)}},300)</script>
</body></html>`);
});
