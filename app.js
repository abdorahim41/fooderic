const S = SITE, O = S.order, $ = s => document.querySelector(s), euro = n => n + " €";
const tel = "tel:" + S.intl, maps = q => "https://www.google.com/maps?q=" + encodeURIComponent(q + ", France");
const [s1, s2] = S.hours.sms, [c1, c2] = S.hours.call;
const pic = (el, [src, alt]) => { el.src = src; el.alt = alt; };
let cart = {}, extra = 0, done = null, sending = false;
try { const c = JSON.parse(localStorage.getItem("foodEric")); cart = c.cart || {}; extra = c.extra || 0; } catch {}
const items = () => Object.entries(cart).map(([id, qty]) => ({ m: S.menu.find(x => String(x.id) === id && x.available !== false), qty })).filter(i => i.m);

/* ---------- En-tête / pied de page ---------- */
$("header").innerHTML = `<a class="logo" href="index.html">${S.name}</a><nav><a href="menu.html">La carte</a><a class="hide-s" href="index.html#distributeurs">Distributeurs</a><a class="call" href="${tel}">${S.phone}</a></nav>`;
$("footer").innerHTML = `<div class="fgrid">
<div><p class="logo">${S.name}</p><p>Pizzas à pâte fine fermentée 72h, à emporter.</p></div>
<div><h3>Commander</h3><p>Par SMS : ${s1}h – ${s2}h</p><p>Par appel : ${c1}h – ${c2}h</p><p><a href="menu.html"><u>Commander en ligne</u></a></p></div>
<div><h3>Nous trouver</h3><p>Camion : ${S.towns.join(", ")}</p><p>Distributeurs 24h/24 : ${S.machines.join(", ")}</p><p><a href="${tel}">${S.phone}</a></p></div></div>
<p class="copy">© ${new Date().getFullYear()} ${S.name}</p>`;

/* ---------- Panier ---------- */
const LABEL = { call: "📞 Appeler pour commander", sms: "💬 Envoyer par SMS", telegram: "✈️ Envoyer sur Telegram" };
document.body.insertAdjacentHTML("beforeend", `<button id="open" type="button">Ma commande <span id="count">0</span></button>
<dialog id="cart" aria-label="Ma commande">
<div class="dhead"><h2>Ma commande</h2><button id="close" class="x" type="button" aria-label="Fermer">✕</button></div>
<div id="lines"></div>
<div id="extras" class="row"><span>Suppléments (${euro(S.supplement)})<small>Précisez lesquels dans les remarques</small></span><span><button type="button" data-x="-1" aria-label="Retirer un supplément">−</button> <b id="x"></b> <button type="button" data-x="1" aria-label="Ajouter un supplément">+</button></span></div>
<form id="order">
<div class="f2"><label>Votre nom<input name="who" required maxlength="40" autocomplete="name"></label>
<label>Téléphone<input name="phone" type="tel" required pattern="[0-9 +.\\-]{8,20}" inputmode="tel" autocomplete="tel" placeholder="06 00 00 00 00"></label></div>
${O.delivery ? `<label>Mode<select name="mode"><option>Retrait</option><option>Livraison</option></select></label>` : `<input type="hidden" name="mode" value="Retrait">`}
<label id="town-wrap">Lieu de retrait<select name="town">${S.towns.map(t => `<option>${t}</option>`).join("")}</select></label>
<label id="addr-wrap" hidden>Adresse de livraison<input name="address" maxlength="120" autocomplete="street-address" placeholder="N°, rue, ville"></label>
<label>Heure souhaitée<input name="time" type="time" required></label>
<label>Remarques<textarea name="note" maxlength="200" rows="2"></textarea></label>
<p id="total" class="total"></p>
<p class="hint">Appel : aucun champ à remplir. SMS et Telegram : nom, téléphone et heure obligatoires. Nous confirmons ensuite votre commande.</p>
<p id="when" class="hint"></p><p id="status" role="status"></p>
<div class="actions"><button type="button" class="btn" data-send="call"></button><button type="button" class="btn" data-send="sms"></button><button type="button" class="btn solid" data-send="telegram"></button></div>
</form>
<div id="done" hidden></div></dialog>`);

const form = $("#order"), dlg = $("#cart"), F = n => form.elements[n];
const hour = () => +new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", hourCycle: "h23", timeZone: "Europe/Paris" }).format(new Date()).slice(0, 2);
const inHours = ([a, b]) => { const h = hour(); return h >= a && h < b; };
const total = () => items().reduce((a, i) => a + i.m.price * i.qty, extra * S.supplement);
const message = ref => {
  const f = Object.fromEntries(new FormData(form)), liv = f.mode === "Livraison";
  return [`NOUVELLE COMMANDE n°${ref}`, `Nom : ${f.who}`, `Tél : ${f.phone}`,
    liv ? `LIVRAISON : ${f.address}\n${maps(f.address)}` : `RETRAIT : ${f.town}`, `Heure souhaitée : ${f.time}`, "",
    ...items().map(i => `${i.qty} x ${i.m.name}`), extra ? `${extra} supplément(s)` : "",
    f.note ? `\nRemarques : ${f.note}` : "", `\nTotal estimé : ${euro(total())}`].filter(x => x !== "").join("\n");
};

function render() {
  const list = items();
  if (!list.length) extra = 0;
  $("#count").textContent = list.reduce((a, i) => a + i.qty, 0);
  const show = list.length > 0 && !done;
  $("#lines").hidden = $("#extras").hidden = form.hidden = !show;
  $("#done").hidden = !done;
  if (done) $("#done").innerHTML = `<h3>Merci ${done.who} !</h3><p>Votre commande n°${done.ref} est bien envoyée.<br>Nous vous appelons au ${done.phone} pour la confirmer.</p><button type="button" class="btn solid" id="close2">Fermer</button>`;
  $("#lines").innerHTML = list.map(i => `<div class="row"><span>${i.m.name}<small>${euro(i.m.price * i.qty)}</small></span><span><button type="button" data-sub="${i.m.id}" aria-label="Retirer">−</button> <b>${i.qty}</b> <button type="button" data-add="${i.m.id}" aria-label="Ajouter">+</button></span></div>`).join("") ||
    (done ? "" : `<p>Votre commande est vide. <a href="menu.html"><u>Choisissez une pizza</u></a>.</p>`);
  $("#x").textContent = extra;
  $("#total").textContent = `Total estimé : ${euro(total())}`;
  const liv = F("mode").value === "Livraison";
  $("#town-wrap").hidden = liv; $("#addr-wrap").hidden = !liv; if (F("address")) F("address").required = liv;
  $("#when").textContent = `Réponse par SMS de ${s1}h à ${s2}h, par téléphone de ${c1}h à ${c2}h.`;
  document.querySelectorAll("[data-send]").forEach(b => {
    const k = b.dataset.send;
    b.textContent = k === "telegram" && sending ? "Envoi en cours…" : LABEL[k];
    b.disabled = sending || (O.enforceHours && ((k === "sms" && !inHours(S.hours.sms)) || (k === "call" && !inHours(S.hours.call))));
  });
  try { localStorage.setItem("foodEric", JSON.stringify({ cart, extra })); } catch {}
}

async function sendTelegram(text) {
  const T = O.telegram;
  let r;
  if (T.endpoint) r = await fetch(T.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
  else if (T.botToken && T.chatId) r = await fetch(`https://api.telegram.org/bot${T.botToken}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: T.chatId, text }) });
  else throw new Error("Telegram non configuré");
  if (!r.ok) throw new Error("Erreur " + r.status);
}
async function send(kind) {
  if (kind === "call") { location.href = tel; return; }
  if (!form.reportValidity()) return;
  const ref = String(Date.now()).slice(-5), text = message(ref), st = $("#status");
  st.className = ""; st.textContent = "";
  if (kind === "sms") { location.href = `sms:${S.intl}?&body=${encodeURIComponent(text)}`; return; }
  sending = true; render();
  try {
    await sendTelegram(text);
    done = { ref, who: F("who").value, phone: F("phone").value }; cart = {}; extra = 0;
  } catch { st.className = "err"; st.textContent = "Envoi impossible pour le moment. Utilisez le SMS ou appelez-nous."; }
  sending = false; render();
}

document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const { add, sub, x, send: kind } = b.dataset;
  if (add) cart[add] = Math.min((cart[add] || 0) + 1, 20);
  if (sub && --cart[sub] <= 0) delete cart[sub];
  if (x) extra = Math.max(0, Math.min(extra + +x, 20));
  if (b.id === "open") { done = null; dlg.showModal(); }
  if (b.id === "close" || b.id === "close2") { dlg.close(); done = null; }
  if (kind) send(kind);
  if (add || sub || x || b.id === "open" || b.id === "close2") render();
});
form.addEventListener("change", e => e.target.name === "mode" && render());
form.onsubmit = e => e.preventDefault();

/* ---------- Accueil ---------- */
if ($("#home")) {
  $("#hero-title").innerHTML = S.hero.title.join("<br>");
  $("#hero-text").textContent = S.hero.text;
  $("#towns").textContent = S.towns.join(", ");
  $("#hero-call").href = tel;
  pic($("#hero-img"), S.images.hero);
  pic($("#truck-img"), S.images.truck);
  $("#truck-title").textContent = S.truck.title;
  $("#truck-text").textContent = S.truck.text;
  $("#feats").innerHTML = S.features.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join("");
  $("#featured").innerHTML = S.featured.map(id => S.menu.find(m => m.id === id)).filter(m => m && m.image && m.available !== false).map(m =>
    `<li><img src="${m.image}" alt="${m.name}" loading="lazy"><div><h3>${m.name}</h3><p>${m.ingredients}</p><div class="fbuy"><b>${euro(m.price)}</b><button class="btn" data-add="${m.id}" aria-label="Ajouter ${m.name}">Ajouter</button></div></div></li>`).join("");
  $("#times").innerHTML = `<a href="sms:${S.intl}"><b>${s1}h à ${s2}h</b>Par SMS</a><a href="${tel}"><b>${c1}h à ${c2}h</b>Par appel</a>`;
  $("#machines").innerHTML = S.machines.map(t => `<li><h3>${t}</h3><p>Pizzas 24h/24, 7j/7</p><a class="btn" target="_blank" rel="noopener" href="${maps(t)}">Voir le village sur la carte</a></li>`).join("");
  $("#schedule").innerHTML = S.schedule.map(([d, p]) => `<li><b>${d}</b> ${p}</li>`).join("");
  $("#gallery").innerHTML = S.gallery.map(([src, alt]) => `<img src="${src}" alt="${alt}" loading="lazy">`).join("");
  document.head.insertAdjacentHTML("beforeend", `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Restaurant", name: S.name, telephone: S.intl, servesCuisine: "Pizza", image: S.images.hero[0], areaServed: S.towns })}<\/script>`);
}

/* ---------- Carte ---------- */
if ($("#list")) {
  const card = m => `<li><span class="thumb">${m.image ? `<img src="${m.image}" alt="${m.name}" width="64" height="64" loading="lazy">` : "🍕"}</span><div class="info"><h3>${m.name}</h3><p>${m.ingredients}</p></div><div class="buy"><b>${euro(m.price)}</b>${m.available === false ? `<button class="add" disabled>Épuisée</button>` : `<button class="add" data-add="${m.id}" aria-label="Ajouter ${m.name}"><span class="plus">+</span><span class="txt">Ajouter</span></button>`}</div></li>`;
  const show = () => {
    const norm = s => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(), q = norm($("#search").value.trim());
    $("#list").innerHTML = Object.entries(S.categories).map(([k, title]) => {
      const l = S.menu.filter(m => m.category === k && norm(m.name + " " + m.ingredients).includes(q));
      return l.length ? `<h2 id="${k}">${title}</h2><ul class="menu">${l.map(card).join("")}</ul>` : "";
    }).join("") || "<p>Aucune pizza trouvée. Essayez un autre ingrédient.</p>";
  };
  $("#validity").textContent = S.validity;
  $("#foot-note").textContent = `Supplément : ${euro(S.supplement)}. Pour les allergènes, demandez-nous avant de commander.`;
  $("#cats").innerHTML = Object.entries(S.categories).map(([k, t]) => `<a href="#${k}">${t}</a>`).join("");
  $("#search").oninput = show; show();
}
render();
