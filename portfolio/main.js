const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* navigation */
const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", open); menu.classList.toggle("open", open);
});
$$("#menu a").forEach(a => a.addEventListener("click", () => { burger.setAttribute("aria-expanded", false); menu.classList.remove("open"); }));
const links = $$("#menu a");
const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => { const s = $(a.getAttribute("href")); if (s) so.observe(s); });

/* apparitions */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .14 });
$$(".reveal").forEach(el => io.observe(el));

/* copier l'e-mail */
const toast = $("#toast");
function say(t) { toast.textContent = t; toast.classList.add("show"); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove("show"), 2200); }
$("#copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("zaynebbentrad@gmail.com"); say("Adresse e-mail copiée"); }
  catch { say("zaynebbentrad@gmail.com"); }
});

/* ---------- cas pratique : la salle de décision (données fictives) ---------- */
const W = 480, H = 200, BASE = 100;
const y = v => H - (v / 140) * H;           // indice 100 = ligne de référence (y = 60 environ)
const HIST = [100, 102, 99, 101, 100, 98, 90, 82, 76, 71, 70];   // 11 semaines : chute de 30 %
const LEVERS = [
  { id: "pay", team: "UX / Tech", title: "Simplifier le paiement", desc: "Moins d'étapes, paiement à la livraison et D17 visibles", cost: 4, gain: 18, fit: "paiement" },
  { id: "data", team: "Data", title: "Analyser l'entonnoir", desc: "Suivre chaque étape dans Google Analytics", cost: 2, gain: 5, fit: "all" },
  { id: "retarget", team: "Marketing", title: "Relancer les paniers abandonnés", desc: "E-mail et publicité de rappel", cost: 3, gain: 8, fit: "paiement" },
  { id: "promo", team: "Commercial", title: "Promotion −20 % sur tout", desc: "Hausse rapide, mais marge en baisse", cost: 3, gain: 6, fit: "none", risk: "marge" },
  { id: "ads", team: "Marketing", title: "Doubler la publicité", desc: "Plus de visites, sans régler le blocage", cost: 5, gain: 3, fit: "visites" },
  { id: "support", team: "Service client", title: "Chat d'aide au paiement", desc: "Répondre aux questions avant l'achat", cost: 2, gain: 5, fit: "paiement" }
];
let picked = new Set(), framed = false;

function poly(vals, start = 0) {
  const step = W / 15;
  return vals.map((v, i) => `${(start + i) * step},${y(v).toFixed(1)}`).join(" ");
}
function drawHistory(n = HIST.length) {
  $("#line").setAttribute("points", poly(HIST.slice(0, n)));
  $("#salesNow").textContent = HIST[n - 1];
}
function animateHistory() {
  let n = 1;
  const t = setInterval(() => { drawHistory(++n); if (n >= HIST.length) { clearInterval(t); $("#phase").innerHTML = "Les ventes ont perdu <b>30 %</b> en cinq semaines. Avant d'agir, il faut <b>cadrer</b> le problème."; } }, 140);
}
function setStep(k) {
  ["#s1", "#s2", "#s3"].forEach((s, i) => { $(s).classList.toggle("on", i + 1 === k); $(s).classList.toggle("done", i + 1 < k); });
}
function resetRoom() {
  picked.clear(); framed = false;
  $("#proj").setAttribute("points", "");
  $$("#funnel button").forEach(b => { b.disabled = false; b.className = ""; });
  $("#fb1").textContent = ""; $("#verdict").innerHTML = ""; $("#replay").hidden = true;
  $("#validate").disabled = true;
  renderLevers(); setStep(1); drawHistory(1); animateHistory();
}

$$("#funnel button").forEach(b => b.addEventListener("click", () => {
  if (framed) return;
  if (b.dataset.k === "paiement") {
    framed = true; b.className = "right"; $$("#funnel button").forEach(x => x.disabled = true);
    $("#fb1").textContent = "Exact : 41 % des clients abandonnent au paiement. Le problème n'est pas le trafic, c'est la dernière étape.";
    $("#phase").innerHTML = "Diagnostic : le blocage est au <b>paiement</b>. Place à l'<b>arbitrage</b> entre les équipes.";
    setStep(2); renderLevers();
  } else {
    b.className = "wrong"; b.disabled = true;
    $("#fb1").textContent = "Pas vraiment : cette étape baisse un peu, mais ce n'est pas là que la chute se joue. Regardez la plus grande perte.";
  }
}));

function budgetLeft() { return 10 - [...picked].reduce((s, id) => s + LEVERS.find(l => l.id === id).cost, 0); }
function renderLevers() {
  const left = budgetLeft();
  $("#budget").textContent = left;
  $("#levers").innerHTML = LEVERS.map(l => {
    const on = picked.has(l.id), dis = !framed || (!on && (l.cost > left || picked.size >= 3));
    return `<button type="button" class="lever" data-id="${l.id}" aria-pressed="${on}" ${dis ? "disabled" : ""}><strong>${l.title}<span>${l.cost} pts</span></strong>${l.desc}<small>${l.team}</small></button>`;
  }).join("");
  $$(".lever").forEach(b => b.addEventListener("click", () => {
    const id = b.dataset.id; picked.has(id) ? picked.delete(id) : picked.add(id);
    renderLevers(); previewPlan();
    const ok = picked.size > 0; $("#validate").disabled = !ok;
    if (ok) setStep(3); else setStep(2);
    $("#s2").classList.add("on");
  }));
}
function result() {
  const L = [...picked].map(id => LEVERS.find(l => l.id === id));
  let gain = L.reduce((s, l) => s + l.gain, 0);
  if (picked.has("pay") && picked.has("retarget")) gain += 3;   // les deux se renforcent
  const end = Math.min(104, HIST.at(-1) + gain);
  return { L, end, margin: L.some(l => l.risk === "marge") };
}
function previewPlan() {
  if (!picked.size) { $("#proj").setAttribute("points", ""); return; }
  const { end } = result(), start = HIST.at(-1), pts = [start];
  for (let i = 1; i <= 5; i++) pts.push(start + (end - start) * (1 - Math.pow(1 - i / 5, 2)));
  $("#proj").setAttribute("points", poly(pts, HIST.length - 1));
  $("#phase").innerHTML = `Projection du plan : retour vers l'indice <b>${Math.round(end)}</b> en cinq semaines.`;
}
$("#validate").addEventListener("click", () => {
  const { L, end, margin } = result();
  const rec = Math.round(((end - 70) / 30) * 100);
  const notes = [];
  if (picked.has("pay")) notes.push("Vous avez traité la vraie cause : le paiement.");
  else notes.push("Le paiement, cause principale, n'a pas été corrigé.");
  if (picked.has("data")) notes.push("Le suivi de l'entonnoir permettra de vérifier l'effet de chaque action.");
  if (margin) notes.push("La promotion fait remonter les ventes mais réduit la marge : à limiter dans le temps.");
  if (picked.has("ads")) notes.push("Plus de publicité amène des visiteurs qui bloqueront au même endroit.");
  $("#verdict").innerHTML = `<p class="score">${Math.max(0, Math.min(100, rec))} % <small style="font:600 .82rem Manrope,sans-serif;color:#B9CBC4">de la perte récupérée</small></p><ul>${notes.map(n => `<li>${n}</li>`).join("")}</ul>`;
  $("#phase").innerHTML = `Plan validé (${L.length} action${L.length > 1 ? "s" : ""}). ${rec >= 90 ? "<b>Décision solide</b> : cause traitée, budget maîtrisé." : "Le plan aide, mais peut être <b>mieux ciblé</b>."}`;
  $("#validate").disabled = true; $$(".lever").forEach(b => b.disabled = true);
  setStep(4); $("#replay").hidden = false;
});
$("#replay").addEventListener("click", resetRoom);

/* lancer l'animation quand la section apparaît */
let started = false;
new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !started) { started = true; resetRoom(); } }), { threshold: .25 }).observe($("#decision"));
drawHistory(1); renderLevers();
