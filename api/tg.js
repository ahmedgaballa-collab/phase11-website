// /api/tg — relay for the server's Telegram posts (2026-11-19, pictures and edits 2026-12-27).
// The Oracle server (Jeddah) sometimes can't get an answer from api.telegram.org:
// posts got stuck and then arrived 4-6 times at once. The server now sends each
// post here instead, and Vercel forwards it to Telegram over a reliable line.
// Only the methods below, only with the secret relay key (Vercel env var TG_RELAY_KEY).
const METHODS = new Set(["sendMessage", "sendPhoto", "editMessageText", "editMessageCaption"]);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const key = process.env.TG_RELAY_KEY || "";
  if (!key || req.headers["x-relay-key"] !== key) return res.status(403).json({ ok: false });
  const b = typeof req.body === "object" && req.body ? req.body : {};
  const token = String(b.token || "");
  const method = b.method ? String(b.method) : "sendMessage";
  if (!/^\d+:[\w-]{20,}$/.test(token) || !b.chat_id || !METHODS.has(method)) return res.status(400).json({ ok: false });

  const p = { chat_id: String(b.chat_id) };
  if (b.parse_mode) p.parse_mode = String(b.parse_mode);
  if (/^\d+$/.test(String(b.reply_to_message_id || ""))) p.reply_to_message_id = String(b.reply_to_message_id);
  if (method.startsWith("edit")) {
    if (!/^\d+$/.test(String(b.message_id || "")) || !b.new_text) return res.status(400).json({ ok: false });
    p.message_id = String(b.message_id);
    if (method === "editMessageCaption") p.caption = String(b.new_text).slice(0, 2048);
    else p.text = String(b.new_text).slice(0, 4096);
  } else if (method === "sendMessage") {
    if (!b.text) return res.status(400).json({ ok: false });
    p.text = String(b.text).slice(0, 4096);
  } else if (b.caption) p.caption = String(b.caption).slice(0, 2048);
  if (p.text && String(b.disable_web_page_preview) === "true") p.disable_web_page_preview = true;

  let init;
  if (method === "sendPhoto") {
    const buf = Buffer.from(String(b.photo_b64 || ""), "base64");
    if (buf.length < 1000) return res.status(400).json({ ok: false });
    const f = new FormData();
    for (const k in p) f.append(k, p[k]);
    f.append("photo", new Blob([buf]), "notice.jpg");
    init = { method: "POST", body: f };
  } else init = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) };

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, init);
    res.status(r.status).setHeader("Content-Type", "application/json");
    return res.send(await r.text());
  } catch (e) {
    return res.status(502).json({ ok: false, error: "relay could not reach Telegram" });
  }
};
