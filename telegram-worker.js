// Cloudflare Worker : garde le token du bot secret (le client n'envoie que le texte).
// Variables à créer dans Cloudflare (Settings > Variables, en "Secret") : BOT_TOKEN, CHAT_ID
// Optionnel : ALLOWED_ORIGIN = https://votre-site.com
export default {
  async fetch(req, env) {
    const cors = { "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*", "Access-Control-Allow-Headers": "Content-Type" };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("Not found", { status: 404, headers: cors });
    const { text } = await req.json().catch(() => ({}));
    if (!text || typeof text !== "string" || text.length > 1500) return new Response("Bad request", { status: 400, headers: cors });
    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text })
    });
    return new Response(r.ok ? "ok" : "error", { status: r.ok ? 200 : 502, headers: cors });
  }
};
