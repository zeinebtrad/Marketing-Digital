const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const fmt = n => Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ");
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- navigation ---------- */
const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", open); menu.classList.toggle("open", open);
});
const links = $$("#menu a");
links.forEach(a => a.addEventListener("click", () => { burger.setAttribute("aria-expanded", false); menu.classList.remove("open"); }));
const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => { const s = $(a.getAttribute("href")); if (s) so.observe(s); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

/* ---------- données fictives de la démo ---------- */
const FARMS = [
  { id: "12", zone: "Zone nord · pluvial", irrig: false, hist: [2.6, 1.4, 2.9], ha: 3 },
  { id: "27", zone: "Zone centre · irrigation d'appoint", irrig: true, hist: [3.4, 2.9, 3.6], ha: 5 },
  { id: "41", zone: "Zone sud · pluvial, sol sableux", irrig: false, hist: [1.6, 0.6, 1.9], ha: 6 }
];
const PRICE = 1.5;                       // DT par kg d'olives, prix fixé au contrat (fictif)
const COSTS = [                          // coût des intrants par hectare (fictif)
  { k: "Équipe de taille", v: 120 },
  { k: "Fournisseur d'engrais", v: 220 },
  { k: "Traitements phytosanitaires", v: 90 },
  { k: "Irrigation d'appoint", v: 150, irrig: true },
  { k: "Main-d'œuvre de récolte", v: 260 }
];
const RAIN = { normale: { f: 1, fi: 1, nd: 2 }, faible: { f: .82, fi: .92, nd: -8 }, seche: { f: .6, fi: .78, nd: -19 } };

let farm = FARMS[0], rain = "normale", busy = false, analysis = null, ran = false;
const human = { coop: null, bank: null };

/* parcelles */
$("#farms").innerHTML = FARMS.map((f, i) => `<button type="button" class="farm" role="radio" aria-checked="${i === 0}" data-i="${i}"><i>${f.id}</i><b>Parcelle ${f.id}</b><small>${f.zone} · récoltes : ${f.hist.map(h => String(h).replace(".", ",")).join(" / ")} t/ha</small></button>`).join("");
$$(".farm").forEach(b => b.addEventListener("click", () => {
  farm = FARMS[+b.dataset.i];
  $$(".farm").forEach(x => x.setAttribute("aria-checked", x === b));
  $("#ha").value = farm.ha; $("#haV").textContent = farm.ha;
  invalidate();
}));
$("#ha").addEventListener("input", e => { $("#haV").textContent = e.target.value; invalidate(); });
$$("#rain button").forEach(b => b.addEventListener("click", () => {
  rain = b.dataset.v; $$("#rain button").forEach(x => x.classList.toggle("on", x === b)); invalidate();
}));
["#coop", "#contract", "#insur"].forEach(s => $(s).addEventListener("change", invalidate));

function setAgent(n, state, label, html = "") {
  const el = $("#ag" + n);
  el.className = "ag" + (state ? " " + state : "");
  el.querySelector(".st").textContent = label;
  el.querySelector(".out").innerHTML = html;
}
function setHuman(enabled) {
  $$(".hv button").forEach(b => b.disabled = !enabled);
  $$(".hv-c").forEach(c => c.classList.remove("yes", "wait"));
  human.coop = human.bank = null;
}
function invalidate() {
  if (busy) return;
  analysis = null;
  [1, 2, 3].forEach(n => setAgent(n, "", "en attente"));
  setHuman(false);
  const f = $("#final"); f.className = "final";
  f.textContent = ran ? "Paramètres modifiés : relancez l'analyse." : "Lancez l'analyse : l'IA prépare le dossier, elle ne l'accorde pas.";
}

/* ---------- les trois agents ---------- */
function analyse() {
  const ha = +$("#ha").value, r = RAIN[rain];
  const h = farm.hist, avg = h.reduce((a, b) => a + b, 0) / h.length;
  const spread = (Math.max(...h) - Math.min(...h)) / avg;          // irrégularité (alternance)
  const off = h[h.length - 1] > avg;                                 // dernière année forte → contre-récolte probable
  const rf = farm.irrig ? r.fi : r.f;
  const nd = farm.irrig ? Math.round(r.nd / 2) : r.nd;
  let low = avg * rf * (1 - Math.min(.35, spread * .25)) * (off ? .9 : 1);
  let high = avg * rf * 1.1;
  const score = Math.max(5, Math.min(95, Math.round(20 + spread * 30 + (1 - rf) * 120 - (farm.irrig ? 10 : 0) + (off ? 6 : 0))));
  const level = score < 35 ? "faible" : score < 60 ? "modéré" : "élevé";
  const valueLow = low * 1000 * PRICE * ha;
  const items = COSTS.filter(c => !c.irrig || farm.irrig).map(c => ({ k: c.k, v: c.v * ha }));
  const need = items.reduce((s, c) => s + c.v, 0);
  const cap = .4 * valueLow;
  const amount = Math.floor(Math.min(need, cap) / 10) * 10;
  let left = amount; const plan = items.map(c => { const p = Math.min(c.v, left); left -= p; return { ...c, p }; });
  const coop = $("#coop").checked, contract = $("#contract").checked, insur = $("#insur").checked;
  const issues = [];
  if (!coop && !contract) issues.push("une garantie de vente (contrat huilerie ou coopérative)");
  if (level === "élevé" && !insur) issues.push("une assurance sécheresse");
  return { ha, avg, spread, off, nd, low, high, score, level, valueLow, need, cap, amount, plan, coop, contract, insur, issues };
}

$("#run").addEventListener("click", async () => {
  if (busy) return;
  busy = true; $("#run").disabled = true; setHuman(false);
  const a = analyse();
  const fin = $("#final"); fin.className = "final"; fin.textContent = "Les agents préparent le dossier…";
  [1, 2, 3].forEach(n => setAgent(n, "", "en attente"));

  setAgent(1, "busy", "analyse…"); await sleep(900);
  const col = a.level === "faible" ? "#9BC16B" : a.level === "modéré" ? "#E3C25A" : "#E07B4F";
  setAgent(1, "done", "risque " + a.level,
    `<p>Récolte estimée : <b>${a.low.toFixed(1).replace(".", ",")} à ${a.high.toFixed(1).replace(".", ",")} t/ha</b> (moyenne passée ${a.avg.toFixed(1).replace(".", ",")} t/ha).</p>
     <div class="meter"><b style="width:${a.score}%;background:${col}"></b></div>
     <p>Score de risque <b>${a.score}/100</b> · NDVI actuel ${a.nd >= 0 ? "+" : "−"}${Math.abs(a.nd)} % par rapport à la normale${a.off ? " · dernière saison forte : <b>contre-récolte probable</b>, estimation prudente" : ""}.</p>`);

  setAgent(2, "busy", "calcul…"); await sleep(900);
  setAgent(2, "done", fmt(a.amount) + " DT",
    `<p>Valeur basse de la récolte : ${fmt(a.valueLow)} DT · plafond 40 % : <b>${fmt(a.cap)} DT</b> · besoin en intrants : ${fmt(a.need)} DT.</p>
     <p>Proposition : <b>${fmt(a.amount)} DT</b> versés directement aux fournisseurs :</p>
     <div class="pay">${a.plan.map(p => `<span>${p.k}</span><span>${p.p > 0 ? fmt(p.p) + " DT" : "à la charge du producteur"}</span>`).join("")}</div>`);

  setAgent(3, "busy", "vérifie…"); await sleep(1000);
  const cites = [
    `<span class="cite"><em>Guide du crédit saisonnier, art. 2</em> « Le préfinancement ne dépasse pas 40 % de la valeur basse estimée de la récolte. » → respecté.</span>`,
    `<span class="cite"><em>Guide du crédit saisonnier, art. 5</em> « Les fonds sont versés uniquement aux fournisseurs agréés. » → respecté.</span>`,
    (a.coop || a.contract)
      ? `<span class="cite"><em>Guide du crédit saisonnier, art. 4</em> Garantie de vente exigée → ${a.contract ? "contrat avec une huilerie" : "vente par la coopérative"}.</span>`
      : `<span class="cite bad"><em>Guide du crédit saisonnier, art. 4</em> Garantie de vente exigée (contrat huilerie ou coopérative) → <b>manquante</b>.</span>`,
    a.level === "élevé"
      ? (a.insur ? `<span class="cite"><em>Guide du crédit saisonnier, art. 6</em> Risque élevé : assurance climatique obligatoire → présente.</span>`
                 : `<span class="cite bad"><em>Guide du crédit saisonnier, art. 6</em> Risque élevé : assurance climatique obligatoire → <b>manquante</b>.</span>`)
      : "",
    a.insur ? `<span class="cite"><em>Contrat d'assurance sécheresse, clause 3</em> « Indemnité déclenchée si le NDVI reste 15 % sous la normale deux mois de suite. » → la banque est couverte.</span>` : ""
  ].join("");
  if (a.issues.length) {
    setAgent(3, "warn", "complément requis", cites + `<p>Il manque ${a.issues.join(" et ")}.</p>`);
    fin.className = "final hold";
    fin.innerHTML = `<b>Dossier incomplet.</b> Il ne peut pas être présenté à la banque : ajoutez ${a.issues.join(" et ")}, puis relancez l'analyse.`;
  } else {
    setAgent(3, "done", "conforme", cites);
    fin.className = "final";
    fin.innerHTML = `Dossier prêt : <b>${fmt(a.amount)} DT</b> proposés. À la coopérative et à la banque de décider.`;
    setHuman(true);
  }
  analysis = a; ran = true; busy = false; $("#run").disabled = false;
  syncSeason();
});

$$(".hv button").forEach(b => b.addEventListener("click", () => {
  if (!analysis) return;
  const who = b.dataset.who, ok = !b.hasAttribute("data-no");
  human[who] = ok;
  const card = b.closest(".hv-c"); card.classList.toggle("yes", ok); card.classList.toggle("wait", !ok);
  const fin = $("#final"), name = { coop: "La coopérative", bank: "La banque" };
  if (human.coop === false || human.bank === false) {
    const w = human.bank === false ? "bank" : "coop";
    fin.className = "final hold";
    fin.innerHTML = `<b>${name[w]} demande un complément.</b> Le producteur est prévenu par SMS ; le dossier reste en attente. L'IA n'a pas le dernier mot.`;
  } else if (human.coop && human.bank) {
    fin.className = "final go";
    fin.innerHTML = `<b>Financement accordé : ${fmt(analysis.amount)} DT.</b> Les fournisseurs sont payés directement ; le remboursement se fera à la vente de la récolte${analysis.contract ? " à l'huilerie" : " par la coopérative"}. Décision tracée et signée par deux humains.`;
  } else {
    fin.className = "final";
    fin.innerHTML = `${name[human.coop ? "coop" : "bank"]} a validé. En attente de ${human.coop ? "la banque" : "la coopérative"}.`;
  }
}));

/* ---------- suivi de la saison ---------- */
const MONTHS = ["mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const SHORT = ["mar", "avr", "mai", "juin", "juil", "août", "sep", "oct", "nov", "déc"];
const REF = [.52, .58, .62, .60, .55, .52, .54, .57, .55, .50];
const FACT = { normal: [1.01, .99, 1.02, 1, .98, .99, 1.01, 1, 1, 1], drought: [1, .97, .93, .86, .80, .79, .84, .90, .93, .95] };
let scen = "normal";
const X = i => 44 + i * (536 / 9), Y = v => 190 - (v - .3) / .4 * 180;
$("#grid").innerHTML = [.4, .5, .6].map(v => `<line x1="40" x2="590" y1="${Y(v)}" y2="${Y(v)}"/><text x="6" y="${Y(v) + 4}">${String(v).replace(".", ",")}</text>`).join("")
  + SHORT.map((m, i) => `<text x="${X(i)}" y="212" text-anchor="middle">${m}</text>`).join("");
$("#ref").setAttribute("points", REF.map((v, i) => `${X(i)},${Y(v)}`).join(" "));

function gap(i) { return Math.round((FACT[scen][i] - 1) * 100); }
const sg = g => (g < 0 ? "−" : "+") + Math.abs(g);
function alertsUpTo(m) {
  const out = [], insur = $("#insur").checked;
  if (scen === "normal") {
    const A = { 0: ["", "Suivi activé : NDVI conforme à la normale."], 2: ["", "Floraison dans de bonnes conditions."], 5: ["", "Pluie conforme, aucun stress hydrique détecté."], 7: ["", "Estimation confirmée : la récolte reste dans la fourchette du dossier."], 8: ["", "Récolte livrée, crédit remboursé à la source."] };
    for (let i = 0; i <= m; i++) if (A[i]) out.push({ i, c: A[i][0], t: A[i][1] });
  } else {
    let under = 0, fired = false;
    for (let i = 0; i <= m; i++) {
      const g = gap(i);
      under = g <= -15 ? under + 1 : 0;
      if (i === 0) out.push({ i, c: "", t: "Suivi activé : NDVI conforme à la normale." });
      else if (g <= -5 && g > -15 && i < 5) out.push({ i, c: "w", t: `NDVI ${sg(g)} % : ${g <= -10 ? "le déficit hydrique s'aggrave" : "début de déficit hydrique"}. Conseil envoyé par SMS : irrigation d'appoint si possible.` });
      else if (g <= -15 && under === 1) out.push({ i, c: "d", t: `NDVI ${sg(g)} % : premier mois sous le seuil de l'assurance (−15 %). Alerte à la coopérative et à la banque.` });
      else if (under === 2 && !fired) {
        fired = true;
        out.push({ i, c: "d", t: insur ? `NDVI ${sg(g)} %, deuxième mois sous le seuil : clause 3 de l'assurance déclenchée, la banque est couverte.` : `NDVI ${sg(g)} %, deuxième mois sous le seuil. Sans assurance, la perte reste à la banque et au producteur : l'agent Contrôleur l'aurait signalé pour un risque élevé.` });
      } else if (i === 6) out.push({ i, c: "w", t: "Estimation révisée à la baisse. L'agent Décision propose d'étaler le remboursement, à valider par la banque." });
      else if (i === 8) out.push({ i, c: "", t: insur ? "Récolte réduite livrée : remboursement partiel complété par l'indemnité d'assurance." : "Récolte réduite livrée : remboursement partiel, le reste est rééchelonné." });
    }
  }
  return out;
}
function syncSeason() {
  const m = +$("#month").value;
  $("#mName").textContent = MONTHS[m];
  const cur = REF.map((v, i) => v * FACT[scen][i]).slice(0, m + 1);
  $("#cur").setAttribute("points", cur.map((v, i) => `${X(i)},${Y(v)}`).join(" "));
  $("#cur").classList.toggle("dry", scen === "drought");
  $("#cursor").setAttribute("x1", X(m)); $("#cursor").setAttribute("x2", X(m));
  $("#alerts").innerHTML = alertsUpTo(m).reverse().map(a => `<li class="${a.c}"><b>${MONTHS[a.i]}</b>${a.t}</li>`).join("");
}
$("#month").addEventListener("input", syncSeason);
$$("#scen button").forEach(b => b.addEventListener("click", () => {
  scen = b.dataset.v; $$("#scen button").forEach(x => x.classList.toggle("on", x === b)); syncSeason();
}));
$("#insur").addEventListener("change", syncSeason);

/* animation du suivi à la première apparition */
let played = false;
new IntersectionObserver(async es => {
  if (!es[0].isIntersecting || played) return; played = true;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { $("#month").value = 9; syncSeason(); return; }
  for (let i = 0; i <= 9; i++) { $("#month").value = i; syncSeason(); await sleep(220); }
}, { threshold: .35 }).observe($("#season"));
syncSeason();
