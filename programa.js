"use strict";
/* ---------- Duomenys ---------- */
const { skyriai: SKYRIAI, ligos: LIGOS, kl: VISI } = DUOMENYS;
const app = document.getElementById("app"), nav = document.getElementById("nav"), RAKTAS = "psichopatologija-v1";
const TUSCIA = () => ({ klaidos: [], rezimas: "iskart", zin: {}, istorija: [], nebaigtas: null, ieita: false, laik: {}, nuo: 0 });
let db = TUSCIA();
try { db = Object.assign(db, JSON.parse(localStorage.getItem(RAKTAS)) || {}); } catch (e) {}
db.zin = db.zin || {}; db.laik = db.laik || {}; db.nuo = db.nuo || 0;
const saugoti = () => { try { localStorage.setItem(RAKTAS, JSON.stringify(db)); } catch (e) {} siusti(); };
/* Adresas naršyklėje: #testas-liga-sz, programoje: #/testas/liga/sz */
const KELIAS = {
  get hash() { const h = location.hash.slice(1); return "#/" + (h === "pradzia" ? "" : h.replace(/^\//, "").replace(/-/g, "/")); },
  set hash(v) { location.hash = v.slice(2).replace(/\//g, "-") || "pradzia"; }
};
/* ---------- Rezultatų sinchronizavimas (tik privačioje claude.ai versijoje) ---------- */
let debesis = null, laukia = 0, raso = false;
function siusti() { if (!debesis) return; clearTimeout(laukia); laukia = setTimeout(rasyti, 1200); }
async function rasyti() {
  if (raso) return siusti();
  raso = true;
  try { await debesis.set({ zin: db.zin, laik: db.laik, istorija: db.istorija, nuo: db.nuo }); } catch (e) {}
  raso = false;
}
function sujungti(d) { // kiekvienam klausimui paliekamas vėlesnis atsakymas
  let pak = false;
  if ((d.nuo || 0) > db.nuo) { db.nuo = d.nuo; for (const i in db.zin) if ((db.laik[i] || 0) < db.nuo) { delete db.zin[i]; delete db.laik[i]; } db.istorija = db.istorija.filter(x => x.d >= db.nuo); pak = true; }
  for (const i in d.zin || {}) { const l = (d.laik || {})[i] || 0; if (l >= db.nuo && (!(i in db.zin) || l > (db.laik[i] || 0))) { db.zin[i] = d.zin[i]; db.laik[i] = l; pak = true; } }
  const yra = new Set(db.istorija.map(x => x.d)), nauji = (d.istorija || []).filter(x => x.d >= db.nuo && !yra.has(x.d));
  if (nauji.length) { db.istorija = [...db.istorija, ...nauji].sort((a, b) => b.d - a.d).slice(0, 30); pak = true; }
  if (pak) { db.klaidos = Object.keys(db.zin).filter(i => !db.zin[i]).map(Number); try { localStorage.setItem(RAKTAS, JSON.stringify(db)); } catch (e) {} if (!T_ && db.ieita && !dlg.open) marsrutas(); }
}
async function prisijungti() {
  if (!window.claude || !claude.use) return;
  try {
    const b = await claude.use("db"); if (!b) return;
    const dok = b.doc("rezultatai/mano");
    dok.onSnapshot(s => { if (s.exists) sujungti(s.data()); if (!s.metadata || !s.metadata.fromCache) { if (!debesis) { debesis = dok; if (Object.keys(db.zin).length) siusti(); } } }, () => {});
  } catch (e) {}
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const mais = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kiek = (n, v, d, k) => n + " " + (n % 10 === 1 && n % 100 !== 11 ? v : n % 10 >= 2 && (n % 100 < 10 || n % 100 >= 20) ? d : k);
const klausimu = n => kiek(n, "klausimas", "klausimai", "klausimų");
const psl = (a, b) => (b && b !== a ? a + "–" + b : a) + " psl.";
// k.id ateina iš duomenų ir nesikeičia pataisius klausimo tekstą, todėl išlieka sukaupti rezultatai
SKYRIAI.forEach((c, i) => { c.nr = i + 1; c.dalys = c.sk.map(([id, pav, nuo, iki]) => ({ id, pav, nuo, iki, sky: c, kl: VISI.filter(k => k.s === id) })); c.kl = c.dalys.flatMap(d => d.kl); });
const SKIRSN = SKYRIAI.flatMap(c => c.dalys), skirsnis = id => SKIRSN.find(d => d.id === id);
LIGOS.forEach(l => {
  l.kl = VISI.filter(k => k.z.some(t => l.temos ? l.temos.some(x => x[0] === t) : t === l.id));
  if (l.temos) l.grupes = l.temos.map(([id, pav]) => ({ id, pav, kl: VISI.filter(k => k.z.includes(id)) }));
  else { // temos sudaromos pagal knygos skyrius, kuriuose liga aprašoma
    const g = SKYRIAI.map(c => ({ id: "s" + c.nr, pav: c.pav, kl: l.kl.filter(k => c.kl.includes(k)) })).filter(g => g.kl.length);
    const d = g.filter(g => g.kl.length >= 3), m = g.filter(g => g.kl.length < 3).flatMap(g => g.kl);
    if (m.length) d.push({ id: "kita", pav: "Kiti skyriai", kl: m });
    l.grupes = d.length > 1 ? d : [];
  }
});

const RIBA = 80, TRUMPAS = 15;
function busena(kl) {
  const n = kl.length, ats = kl.filter(k => k.id in db.zin).length, ger = kl.filter(k => db.zin[k.id]).length, pr = Math.round(ger / n * 100);
  return { n, ats, ger, pr, gerai: ats === n && pr >= RIBA };
}
const juosta = b => `<span class="bar ${b.gerai ? "gerai" : ""}"><i style="width:${b.pr}%"></i></span>`;
const klaiduKl = () => VISI.filter(k => db.klaidos.includes(k.id));

/* Simetriška rašalo dėmė: kiekvienam pavadinimui sava, tamsėja gerėjant rezultatui */
function deme(id, lygis) {
  let x = hash(id); const r = () => (x = Math.imul(x ^ (x >>> 15), 2246822519) + 1013904223 >>> 0) / 4294967296;
  let c = ""; const n = 7 + Math.floor(r() * 4);
  for (let i = 0; i < n; i++) { const y = 8 + i * 48 / n, w = 3 + r() * 9, dx = r() * 17; c += `<ellipse cx="${36 - dx}" cy="${y + r() * 5}" rx="${w}" ry="${2.5 + r() * 6}" transform="rotate(${r() * 80 - 40} ${36 - dx} ${y})"/>`; }
  for (let i = 0; i < 3; i++) c += `<circle cx="${5 + r() * 14}" cy="${8 + r() * 46}" r="${2 + r() * 1.6}"/>`;
  return `<svg class="blot" viewBox="0 0 72 64" aria-hidden="true"><g filter="url(#rasalas)" fill="currentColor" opacity="${(.2 + .8 * lygis).toFixed(2)}"><g>${c}</g><g transform="matrix(-1 0 0 1 72 0)">${c}</g></g></svg>`;
}

/* ---------- Maršrutai ---------- */
const PSL = document.documentElement.dataset.lapai || ""; // privačioje versijoje – puslapių vaizdų aplankas
let T_ = null, testi = true; // vykdomas testas; ar tęsti nebaigtą (įkėlus puslapį arba paspaudus „Tęsti“)
const eiti = h => { if (KELIAS.hash === h) marsrutas(); else KELIAS.hash = h; };
function rinkinys(d) { // #/testas/<rūšis>/<id>[/<grupė>][/trumpas]
  const tr = d[d.length - 1] === "trumpas", [r, id, gr] = tr ? d.slice(0, -1) : d, k = (pav, kl, is) => kl && kl.length ? { pav, kl: tr ? mais(kl).slice(0, TRUMPAS) : kl, is } : null;
  if (r === "misrus") return k("Mišrus testas", mais(VISI).slice(0, 25), "#/");
  if (r === "klaidos") return k("Klaidų kartojimas", mais(klaiduKl()).slice(0, 25), "#/klaidos");
  if (r === "skirsnis") { const s = skirsnis(id); return s && k(s.pav, s.kl, "#/skyrius/" + s.sky.nr); }
  if (r === "skyrius") { const c = SKYRIAI[id - 1]; return c && k(c.pav, c.kl, "#/skyrius/" + id); }
  if (r === "liga") { const l = LIGOS.find(l => l.id === id); if (!l) return null;
    if (!gr) return k(l.pav, l.kl, "#/liga/" + id);
    const g = l.grupes.find(g => g.id === gr); return g && k(l.pav + ": " + g.pav, g.kl, "#/liga/" + id); }
  return null;
}
function marsrutas() {
  const [, kas = "", ...d] = KELIAS.hash.split("/"), t = testi; testi = false; T_ = null;
  nav.hidden = !db.ieita || kas === "testas";
  if (!db.ieita) { testi = t; return vartai(); }
  const kl = klaiduKl().length, akt = { "": 0, skyriai: 1, skyrius: 1, ligos: 2, liga: 2, klaidos: 3, rezultatai: 4 }[kas];
  nav.querySelectorAll("a").forEach((a, i) => i === akt ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.getElementById("navkl").textContent = "Klaidos" + (kl ? ` (${kl > 99 ? "99+" : kl})` : "");
  if (kas === "testas") {
    if (t && db.nebaigtas && db.nebaigtas.kelias === KELIAS.hash && atkurti()) return;
    const r = rinkinys(d); if (r) return pradeti(r);
    nav.hidden = false;
  }
  const c = SKYRIAI[d[0] - 1], l = LIGOS.find(l => l.id === d[0]);
  if (kas === "skyriai") skyriai(); else if (kas === "skyrius" && c) skyrius(c); else if (kas === "ligos") ligos(); else if (kas === "liga" && l) liga(l);
  else if (kas === "rezultatai") rezultatai(); else if (kas === "klaidos") klaidos(); else pradzia();
  scrollTo(0, 0);
}
addEventListener("hashchange", marsrutas);
app.addEventListener("click", e => {
  const g = e.target.closest("[data-go]"), p = e.target.closest("[data-psl]");
  if (g) { testi = g.hasAttribute("data-testi"); eiti(g.dataset.go); }
  if (p) rodytiPsl(+p.dataset.psl);
});

/* ---------- Pirmasis puslapis su slaptažodžiu ---------- */
function vartai() {
  app.innerHTML = `<div class="hero vartai">${deme("rasalas-7", 1)}<h1>Psichopatologijos testai</h1>
  <p>Pasitikrink žinias pagal A. Dembinsko ir I. Eglyčio knygą „Bendroji psichopatologija“.</p>
  <ul class="lauks"><li><b>${VISI.length}</b><span>klausimai, lengvai suformuluoti, su užuomina, išsamiu paaiškinimu ir knygos puslapiu</span></li>
  <li><b>${SKYRIAI.length}</b><span>knygos skyrių, suskirstytų taip, kaip pačioje knygoje</span></li>
  <li><b>${LIGOS.length}</b><span>ligų ir jų grupių; daugiausia dėmesio – šizofrenijai (${klausimu(LIGOS[0].kl.length)})</span></li></ul>
  <form><label for="sl">Slaptažodis</label><div><input id="sl" type="password" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="slk"><button class="btn main">Įeiti</button></div><p class="klaidele" id="slk" role="alert"></p></form></div>`;
  app.querySelector("form").onsubmit = e => {
    e.preventDefault(); const i = document.getElementById("sl");
    if (hash("psich:" + i.value.trim().toUpperCase()) === 4119308338) { db.ieita = true; saugoti(); marsrutas(); }
    else { document.getElementById("slk").textContent = i.value.trim() ? "Slaptažodis neteisingas. Bandyk dar kartą." : "Įrašyk slaptažodį."; i.select(); i.focus(); }
  };
  scrollTo(0, 0);
}

/* ---------- Meniu ---------- */
const tesk = () => { const n = db.nebaigtas; return n && rinkinys(n.kelias.split("/").slice(2)) ? `<button class="btn" data-testi data-go="${esc(n.kelias)}">Tęsti: ${esc(n.pav)}, ${n.i + 1} iš ${n.kl.length}</button>` : ""; };
const atgal = (h, t) => `<div class="top"><button class="link" data-go="${h}">← ${t}</button></div>`;
const eilute = (go, pav, kl, pr = "Pradėti") => { const b = busena(kl);
  return `<button class="eil" data-go="${go}"><b>${esc(pav)}</b><span class="zen ${b.gerai ? "good" : ""}">${b.gerai ? "✓ Gerai" : b.ats ? b.pr + " %" : pr}</span><span class="mute">${b.ats ? `Teisingai ${b.ger} iš ${b.n}` : klausimu(b.n)}</span>${juosta(b)}</button>`; };
const testuMygt = (go, kl, visi) => `<div class="row"><button class="btn main" data-go="${go}">${visi}, ${klausimu(kl.length)}</button>${kl.length > 20 ? `<button class="btn" data-go="${go}/trumpas">Trumpas, ${TRUMPAS} klausimų</button>` : ""}</div>`;
const SZ = LIGOS[0];
const szBlokas = () => `<section class="sz">${deme("sz", 1)}<h2>Šizofrenija</h2><p>${klausimu(SZ.kl.length)} apie mąstymą, kliedesius, automatizmą, emocijas, katatoniją ir skirtumus nuo kitų ligų.</p>
  <div class="row"><button class="btn main" data-go="#/liga/sz">Atidaryti</button><button class="btn" data-go="#/testas/liga/sz/trumpas">Trumpas testas</button></div>
  <ul class="zymos">${SZ.grupes.map(g => `<li><button data-go="#/testas/liga/sz/${g.id}">${g.pav}</button></li>`).join("")}</ul></section>`;

function pradzia() {
  const b = busena(VISI);
  app.innerHTML = `<header class="hero">${deme("rasalas-7", 1)}<h1>Ką šiandien pasitikrinsi?</h1>
  <div class="bar"><i style="width:${b.pr}%"></i></div><p>Teisingai atsakyta: ${b.ger} iš ${b.n}</p>
  <div class="row"><button class="btn main" data-go="#/testas/misrus">Mišrus testas, 25 klausimai</button>${tesk()}</div></header>
  <h2 class="part">Rinkis pagal</h2><div class="du">
  <button class="pas" data-go="#/skyriai">${deme("ligos", 1)}<span><b>Knygos skyrius</b><span class="mute">${SKYRIAI.length} skyrių ir ${kiek(SKIRSN.length, "skirsnis", "skirsniai", "skirsnių")} knygos tvarka</span></span></button>
  <button class="pas" data-go="#/ligos">${deme("paranoja", 1)}<span><b>Ligas</b><span class="mute">${LIGOS.length} diagnozių ir jų grupių iš visos knygos</span></span></button></div>
  <h2 class="part">Daugiausia dėmesio</h2>${szBlokas().replace('class="sz"', 'class="sz" style="margin-top:0"')}
  <fieldset><legend>Kada rodyti atsakymus</legend><div class="seg">
  <label><input type="radio" name="r" value="iskart" ${db.rezimas === "iskart" ? "checked" : ""}>Iškart</label>
  <label><input type="radio" name="r" value="gale" ${db.rezimas === "gale" ? "checked" : ""}>Testo pabaigoje</label></div></fieldset>
  <h2 class="part">Knyga po ranka</h2><p>Prie kiekvieno paaiškinimo nurodytas puslapis. Dalis „Paprastais žodžiais“ – papildomi pavyzdžiai ir patarimai, kurių knygoje gali nebūti. ${PSL ? "Paspausk jį, ir puslapis atsivers čia pat." : "Atidaryk savo turimą knygos PDF, ir tas puslapis atsivers čia pat. Failas lieka tavo įrenginyje ir niekur nesiunčiamas."}</p>
  <div class="row"><button class="btn" data-psl="3">Atidaryti knygą</button></div>
  <footer class="mute"><p>Klausimai tikrina, ką teigia 1985 m. knyga. Dalis jos terminų ir vertinimų pasenę, pavyzdžiui, homoseksualumas nebelaikomas sutrikimu, o daugelio ligų pavadinimai pasikeitę. Diagnostikai ir gydymui remkis galiojančia klasifikacija ir rekomendacijomis.</p></footer>`;
  app.querySelectorAll("[name=r]").forEach(i => i.onchange = () => { db.rezimas = i.value; saugoti(); });
}
function skyriai() {
  app.innerHTML = `<h1 class="vir">Knygos skyriai</h1><p class="mute">Skyriai ir puslapiai eina ta pačia tvarka kaip knygoje.</p><ol class="tur">${SKYRIAI.map(c => { const b = busena(c.kl);
    return `<li><button data-go="#/skyrius/${c.nr}"><span class="nr">${c.nr}</span><b>${c.pav}</b><span class="psl">${psl(c.nuo, c.iki)}</span>${c.dalys.length > 1 ? `<span class="ap">${c.dalys.map(d => d.pav).join(" · ")}</span>` : ""}<span class="ap">${b.ats ? `Teisingai ${b.ger} iš ${b.n}` : klausimu(b.n)}</span>${juosta(b)}</button></li>`; }).join("")}</ol>`;
}
function skyrius(c) {
  const b = busena(c.kl);
  app.innerHTML = `${atgal("#/skyriai", "Knygos skyriai")}<div class="kel">${deme("sk" + c.nr, b.pr / 100)}<div><h1>${c.nr}. ${c.pav}</h1><button class="psln" data-psl="${c.nuo}">Knygos ${psl(c.nuo, c.iki)}</button></div></div>
  ${b.ats ? `<p>Teisingai atsakyta ${b.ger} iš ${b.n}.</p>` : ""}${testuMygt("#/testas/skyrius/" + c.nr, c.kl, "Visas skyrius")}
  ${c.dalys.length > 1 ? `<h2 class="part">Skirsniai</h2>${c.dalys.map(d => eilute("#/testas/skirsnis/" + d.id, d.pav, d.kl, psl(d.nuo, d.iki))).join("")}` : ""}`;
}
function ligos() {
  app.innerHTML = `<h1 class="vir">Ligos</h1><p class="mute">Klausimai apie tą pačią ligą surinkti iš visų knygos skyrių.</p>${szBlokas()}
  <ul class="grid">${LIGOS.slice(1).map(l => { const b = busena(l.kl); return `<li><button class="kort" data-go="#/liga/${l.id}">${deme(l.id, b.pr / 100)}<b>${l.pav}</b><span class="mute">${b.ats ? `Teisingai ${b.ger} iš ${b.n}` : klausimu(b.n)}</span>${juosta(b)}</button></li>`; }).join("")}</ul>`;
}
function liga(l) {
  const b = busena(l.kl);
  app.innerHTML = `${atgal("#/ligos", "Visos ligos")}<div class="kel">${deme(l.id, b.pr / 100)}<div><h1>${l.pav}</h1>${l.dab ? `<p class="mute">${l.dab}</p>` : ""}</div></div>
  ${b.ats ? `<p>Teisingai atsakyta ${b.ger} iš ${b.n}.</p>` : ""}${testuMygt("#/testas/liga/" + l.id, l.kl, "Visi")}
  ${l.grupes.length ? `<h2 class="part">${l.temos ? "Temos" : "Pagal knygos skyrius"}</h2>${l.grupes.map(g => eilute(`#/testas/liga/${l.id}/${g.id}`, g.pav, g.kl)).join("")}` : ""}
  <h2 class="part">Ką apie ją rašo knyga</h2><ul class="faktai">${l.f.map(([t, p]) => `<li>${t} <button class="psln" data-psl="${p}">${psl(p)}</button></li>`).join("")}</ul>`;
}
function rezultatai() {
  const v = busena(VISI), ger = SKIRSN.filter(d => busena(d.kl).gerai).length, lg = LIGOS.filter(l => busena(l.kl).gerai).length;
  app.innerHTML = `<h1 class="vir">Mano rezultatai</h1>
  <div class="sk"><div><span class="did">${ger}</span>iš ${SKIRSN.length} knygos skirsnių išspręsta gerai</div><div><span class="did">${lg}</span>iš ${LIGOS.length} ligų išspręsta gerai</div><div><span class="did">${v.ger}</span>iš ${v.n} klausimų atsakyta teisingai</div></div>
  <p class="mute">Gerai – kai atsakyta į visus klausimus ir teisingų yra bent ${RIBA} %. Skaičiuojamas paskutinis atsakymas į kiekvieną klausimą.</p>
  <h2 class="part">Pagal ligas</h2>${LIGOS.map(l => eilute("#/liga/" + l.id, l.pav, l.kl, "Nespręsta")).join("")}
  <h2 class="part">Pagal knygos skyrius</h2>${SKYRIAI.map(c => eilute("#/skyrius/" + c.nr, c.nr + ". " + c.pav, c.kl, "Nespręsta")).join("")}
  <h2 class="part">Paskutiniai testai</h2>${db.istorija.length ? `<ul class="ist">${db.istorija.map(i => `<li><span>${esc(i.pav)}<br><span class="mute">${new Date(i.d).toLocaleString("lt-LT", { dateStyle: "short", timeStyle: "short" })}${i.uz ? `, užuominų: ${i.uz}` : ""}</span></span><span class="score ${i.ger / i.n >= RIBA / 100 ? "good" : ""}">${i.ger} iš ${i.n}</span></li>`).join("")}</ul>` : `<p class="mute">Čia matysi baigtus testus.</p>`}
  <footer class="mute"><p>${debesis ? "Rezultatai matomi visuose tavo įrenginiuose, kuriuose atidarai šį puslapį." : "Rezultatai saugomi tik šioje naršyklėje."}</p><button class="link" id="trinti">Ištrinti mano rezultatus</button><br><button class="link" id="iseiti">Grįžti į pirmąjį puslapį (užrakinti)</button></footer>`;
  const tr = document.getElementById("trinti"); let tikrai = false;
  tr.onclick = () => {
    if (!tikrai) { tikrai = true; tr.textContent = "Tikrai ištrinti? Paspausk dar kartą"; tr.classList.add("bad"); return; }
    db = Object.assign(TUSCIA(), { rezimas: db.rezimas, ieita: true, nuo: Date.now() }); saugoti(); marsrutas();
  };
  document.getElementById("iseiti").onclick = () => { db.ieita = false; saugoti(); eiti("#/"); };
}
function klaidos() {
  const kl = klaiduKl();
  app.innerHTML = `<h1 class="vir">Klaidos</h1>${kl.length ? `<p>Teisingai atsakytas klausimas iš šio sąrašo dingsta.</p>
  <div class="row"><button class="btn main" data-go="#/testas/klaidos">Kartoti ${kl.length > 25 ? "25 iš " + kl.length : kiek(kl.length, "klausimą", "klausimus", "klausimų")}</button></div>
  ${SKYRIAI.filter(c => c.kl.some(k => kl.includes(k))).map(c => `<h2 class="part">${c.pav}</h2>${c.kl.filter(k => kl.includes(k)).map(k => `<div class="res"><p>${esc(k.q)}</p><button class="psln" data-psl="${k.p}">${psl(k.p, k.p2)}</button></div>`).join("")}`).join("")}`
  : `<p>Klaidų nėra. Čia atsiras klausimai, į kuriuos atsakysi neteisingai.</p><div class="row"><button class="btn main" data-go="#/">Rinktis testą</button></div>`}`;
}

/* ---------- Testas ---------- */
function pradeti(r) {
  T_ = { pav: r.pav, is: r.is, kelias: KELIAS.hash, i: 0, gale: db.rezimas === "gale", kl: mais(r.kl).map(k => ({ k, ats: k.t === "P" ? k.pairs.map(() => "") : [], baigta: false, uz: false,
    var: k.t === "T" ? ["Teisinga", "Neteisinga"] : mais(k.t === "P" ? k.pairs.map(p => p[1]) : [...k.ok, ...k.bad]) })) };
  klausimas(true);
}
function issaugoti() {
  if (!T_.kl.some(u => u.baigta)) return;
  db.nebaigtas = { ...T_, kl: T_.kl.map(u => ({ ...u, k: u.k.id })) }; saugoti();
}
function atkurti() {
  const n = db.nebaigtas, kl = n.kl.map(u => ({ ...u, k: VISI.find(k => k.id === u.k) }));
  // jei klausimas po atnaujinimo pasikeitė, senas testas netęsiamas
  if (kl.some(u => !u.k || u.var.some(v => !(u.k.t === "P" ? u.k.pairs.map(p => p[1]) : [...u.k.ok, ...u.k.bad]).includes(v)))) { db.nebaigtas = null; saugoti(); return false; }
  T_ = { ...n, kl }; klausimas(true); return true;
}
const teisingai = u => u.k.t === "P" ? u.k.pairs.every((p, i) => p[1] === u.ats[i]) : u.ats.length === u.k.ok.length && u.ats.every(a => u.k.ok.includes(a));
const pilnas = u => u.k.t === "P" ? u.ats.every(Boolean) : u.ats.length > 0;
const tekstas = (u, ok) => u.k.t === "P" ? u.k.pairs.map((p, i) => p[0] + " – " + (ok ? p[1] : u.ats[i])).join("; ") : (ok ? u.k.ok : u.ats).join("; ");
const paaiskinimas = k => `<p class="es">${esc(k.why)}</p><p>${esc(k.d)}</p><p class="pap"><b>Paprastais žodžiais.</b> ${esc(k.x)}</p>${k.n ? `<p class="past"><b>Ne iš knygos:</b> ${esc(k.n)}</p>` : ""}<button class="psln" data-psl="${k.p}">Atversti knygą, ${psl(k.p, k.p2)}</button>`;

function klausimas(fokusas) {
  const u = T_.kl[T_.i], k = u.k, n = T_.kl.length, rod = u.baigta && !T_.gale, ger = teisingai(u);
  const nuor = { S: "Pasirink vieną atsakymą", M: `Pažymėk ${k.t === "M" ? k.ok.length : ""} teisingus atsakymus`, T: "Ar teiginys teisingas?", P: "Kiekvienam parink porą" }[k.t];
  let kunas;
  if (k.t === "P") kunas = k.pairs.map((p, i) => `<label class="pair ${rod ? (p[1] === u.ats[i] ? "ok" : "no") : ""}"><span><b>${esc(p[0])}</b>${rod && p[1] !== u.ats[i] ? `<br>Teisingai: ${esc(p[1])}` : ""}</span>
    <select data-i="${i}" ${rod ? "disabled" : ""}><option value="">Pasirink…</option>${u.var.map(v => `<option ${v === u.ats[i] ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></label>`).join("");
  else kunas = u.var.map((v, i) => { const paz = u.ats.includes(v), ok = k.ok.includes(v), kl = rod ? (ok ? "ok" : paz ? "no" : "") : "";
    return `<button class="opt ${k.t === "M" ? "sq" : ""} ${kl}" data-i="${i}" aria-pressed="${paz}" ${rod ? "disabled" : ""}><i aria-hidden="true">${rod ? (ok ? "✓" : paz ? "✕" : "") : paz ? "✓" : ""}</i><span>${esc(v)}${rod && ok && !paz ? " <b>(teisingas)</b>" : ""}</span></button>`; }).join("");
  const pask = T_.i === n - 1, iskartS = !T_.gale && (k.t === "S" || k.t === "T"), sk = skirsnis(k.s).pav;
  app.innerHTML = `<div class="top"><button class="link" id="atgal">← Grįžti</button><span class="mute">${T_.i + 1} iš ${n}</span></div>
  <div class="bar eiga"><i style="width:${(T_.i + (u.baigta ? 1 : 0)) / n * 100}%"></i></div>
  <p class="mute">${esc(T_.pav)}${sk !== T_.pav && rod ? " · " + sk : ""}</p>
  <div class="kl"><h2 class="q" id="kl" tabindex="-1">${esc(k.q)}</h2>${rod ? "" : `<button class="klaus" id="uz" aria-expanded="${u.uz}" aria-controls="uzt" aria-label="Užuomina">?</button>`}</div>
  <div id="uzt" class="uzuo" role="status" ${u.uz && !rod ? "" : "hidden"}><b>Užuomina.</b> ${esc(k.h)}</div>
  ${rod ? "" : `<p class="mute">${nuor}</p>`}${kunas}
  <div aria-live="polite">${rod ? `<div class="why"><h3 class="${ger ? "good" : "bad"}">${ger ? "Teisingai" : "Neteisingai"}</h3>${ger ? "" : `<p>Teisingas atsakymas: <b>${esc(tekstas(u, true))}</b></p>`}${paaiskinimas(k)}</div>` : ""}</div>
  <div class="row">${iskartS && !rod ? "" : `<button class="btn main" id="toliau" ${pilnas(u) ? "" : "disabled"}>${!rod && !T_.gale ? "Tikrinti" : pask ? "Rodyti rezultatą" : "Toliau"}</button>`}${T_.i ? `<button class="btn" id="pries">Ankstesnis</button>` : ""}</div>`;
  document.getElementById("atgal").onclick = () => eiti(T_.is);
  const uz = document.getElementById("uz");
  if (uz) uz.onclick = () => { const b = document.getElementById("uzt"); b.hidden = !b.hidden; uz.setAttribute("aria-expanded", !b.hidden); u.uz = !b.hidden; if (u.uz) u.uzb = true; };
  app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    const v = u.var[b.dataset.i];
    u.ats = k.t === "M" ? (u.ats.includes(v) ? u.ats.filter(a => a !== v) : [...u.ats, v]) : [v];
    if (iskartS) return tikrinti(u);
    klausimas(); app.querySelectorAll(".opt")[b.dataset.i].focus({ preventScroll: true });
  });
  app.querySelectorAll("select").forEach(s => s.onchange = () => { u.ats[s.dataset.i] = s.selectedIndex ? u.var[s.selectedIndex - 1] : ""; document.getElementById("toliau").disabled = !pilnas(u); });
  const t = document.getElementById("toliau");
  if (t) t.onclick = () => {
    if (!T_.gale && !u.baigta) return tikrinti(u);
    if (T_.gale) u.baigta = true;
    if (pask) return rezultatas();
    T_.i++; issaugoti(); klausimas(true);
  };
  const pr = document.getElementById("pries"); if (pr) pr.onclick = () => { T_.i--; klausimas(true); };
  if (fokusas) { scrollTo(0, 0); document.getElementById("kl").focus({ preventScroll: true }); }
}
function irasyti(u) { const g = teisingai(u); db.klaidos = db.klaidos.filter(x => x !== u.k.id); if (!g) db.klaidos.push(u.k.id); db.zin[u.k.id] = g ? 1 : 0; db.laik[u.k.id] = Date.now(); saugoti(); }
function tikrinti(u) {
  u.baigta = true; irasyti(u); issaugoti(); klausimas();
  document.getElementById("toliau").focus({ preventScroll: true });
  const w = app.querySelector(".why"); if (w.getBoundingClientRect().bottom > innerHeight) w.scrollIntoView({ block: "center" });
}
function rezultatas() {
  const t = T_, n = t.kl.length, ger = t.kl.filter(teisingai).length, pr = Math.round(ger / n * 100), blogi = t.kl.filter(u => !teisingai(u)), uz = t.kl.filter(u => u.uzb).length;
  if (t.gale) t.kl.forEach(irasyti);
  db.nebaigtas = null; db.istorija = [{ pav: t.pav, ger, n, uz, d: Date.now() }, ...db.istorija].slice(0, 30); saugoti(); T_ = null;
  app.innerHTML = `<p class="mute vir">${esc(t.pav)}</p><h1 class="big" tabindex="-1" id="kl">${pr} %</h1><p>Teisingai ${ger} iš ${n}.${uz ? ` Užuominų panaudota: ${uz}.` : ""}</p>
  <div class="row"><button class="btn main" id="dar">Kartoti testą</button><button class="btn" data-go="${t.is}">← Grįžti</button><button class="btn" data-go="#/rezultatai">Mano rezultatai</button></div>
  ${blogi.length ? `<h2 class="part">Ką verta pakartoti</h2>${blogi.map(u => `<div class="res"><p><b>${esc(u.k.q)}</b></p><p class="bad">Tavo atsakymas: ${esc(tekstas(u, false))}</p><p class="good">Teisingas: ${esc(tekstas(u, true))}</p>${paaiskinimas(u.k)}</div>`).join("")}` : `<p>Klaidų nėra.</p>`}`;
  document.getElementById("dar").onclick = marsrutas;
  scrollTo(0, 0); document.getElementById("kl").focus({ preventScroll: true });
}
document.addEventListener("keydown", e => {
  if (!T_ || dlg.open || e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === "SELECT") return;
  if (e.key === "?") { const u = document.getElementById("uz"); if (u) u.click(); return; }
  if (!/^[1-9]$/.test(e.key)) return;
  const b = app.querySelectorAll(".opt")[e.key - 1]; if (b && !b.disabled) b.click();
});

/* ---------- Naudotojo turima knyga (PDF lieka įrenginyje) ---------- */
const dlg = document.getElementById("knyga"), POSLINKIS = 1; // knygos 38 psl. = 39-as PDF lapas
let pdf = null, dabP = 3, eile = 0;
const idb = (r, f) => new Promise((ok, no) => { const o = indexedDB.open("psichopatologija", 1); o.onupgradeneeded = () => o.result.createObjectStore("f"); o.onerror = () => no(o.error);
  o.onsuccess = () => { const t = o.result.transaction("f", r).objectStore("f"), q = f(t); q.onsuccess = () => { ok(q.result); o.result.close(); }; q.onerror = () => no(q.error); }; });
const scenarijus = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
async function atverti(f) {
  if (!window.pdfjsLib) { await scenarijus("pdfjs/pdf.min.js"); pdfjsLib.GlobalWorkerOptions.workerSrc = "pdfjs/pdf.worker.min.js"; }
  const range = new pdfjsLib.PDFDataRangeTransport(f.size, new Uint8Array(await f.slice(0, 65536).arrayBuffer())); // skaitomos tik reikalingos failo dalys
  range.requestDataRange = (a, b) => f.slice(a, b).arrayBuffer().then(d => range.onDataRange(a, new Uint8Array(d)));
  pdf = await pdfjsLib.getDocument({ range, disableAutoFetch: true, disableStream: true }).promise;
}
const virsus = t => `<div class="virs"><button id="kp" aria-label="Ankstesnis puslapis" ${pdf || PSL ? "" : "hidden"}>←</button><b>${t}</b><button id="kt" aria-label="Kitas puslapis" ${pdf || PSL ? "" : "hidden"}>→</button><button id="ku" aria-label="Uždaryti">✕</button></div>`;
function rysiai() {
  dlg.querySelector("#ku").onclick = () => dlg.close();
  dlg.querySelector("#kp").onclick = () => rodytiPsl(dabP - 1); dlg.querySelector("#kt").onclick = () => rodytiPsl(dabP + 1);
}
function prasyti(kl = "") {
  dlg.innerHTML = virsus("Tavo knyga") + `<div class="turi"><h2>Pasirink knygos PDF</h2><p>Parink failą „Dembinskas – Bendroji psichopatologija“ iš savo įrenginio. Atsivers ${psl(dabP)}, o kitą kartą failo rinktis nebereikės.</p><p class="mute">Failas niekur nesiunčiamas, jį mato tik ši naršyklė.</p><input type="file" accept="application/pdf,.pdf" aria-label="Knygos PDF failas"><p class="bad" role="alert">${kl}</p></div>`;
  rysiai();
  dlg.querySelector("input").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    dlg.querySelector("[role=alert]").textContent = ""; e.target.disabled = true;
    try { await atverti(f); } catch (x) { pdf = null; return prasyti("Šio failo atidaryti nepavyko. Patikrink, ar tai PDF."); }
    idb("readwrite", t => t.put(f, "knyga")).catch(() => {});
    rodytiPsl(dabP);
  };
}
async function rodytiPsl(p) {
  dabP = Math.max(3, Math.min(146, p)); const mano = ++eile;
  if (!dlg.open) dlg.showModal();
  if (PSL) {
    dlg.innerHTML = virsus(psl(dabP)) + `<div class="turi"><p class="mute" id="kb">Atidaroma…</p><button class="lapas" aria-label="Padidinti arba sumažinti puslapį"><img alt="Knygos ${dabP} puslapis" src="${PSL}${dabP}.webp"></button></div>`;
    rysiai(); dlg.scrollTo(0, 0);
    const im = dlg.querySelector("img"), kb = dlg.querySelector("#kb"), lp = dlg.querySelector(".lapas");
    im.onload = () => kb.textContent = "Paspausk puslapį, jei nori padidinti.";
    im.onerror = () => { kb.textContent = "Šio puslapio parodyti nepavyko. Patikrink ryšį ir bandyk dar kartą."; lp.hidden = true; };
    lp.onclick = () => lp.classList.toggle("dideli");
    return;
  }
  if (!pdf) {
    dlg.innerHTML = virsus("Tavo knyga") + `<div class="turi"><p>Atidaroma…</p></div>`; rysiai();
    try { const f = await idb("readonly", t => t.get("knyga")); if (f) await atverti(f); } catch (e) { pdf = null; }
    if (mano !== eile) return;
    if (!pdf) return prasyti();
  }
  dlg.innerHTML = virsus(psl(dabP)) + `<div class="turi"><p id="kb">Atidaroma…</p><canvas role="img" aria-label="Knygos ${dabP} puslapis" hidden></canvas>${pdf.numPages === 147 ? "" : `<p class="mute">Šis PDF turi kitą lapų skaičių negu tas, pagal kurį rengti testai, todėl puslapis gali nesutapti.</p>`}<button class="link" id="kf">Pasirinkti kitą failą</button></div>`;
  rysiai(); dlg.querySelector("#kf").onclick = () => { pdf = null; prasyti(); }; dlg.scrollTo(0, 0);
  try {
    const l = await pdf.getPage(Math.min(pdf.numPages, dabP + POSLINKIS)); if (mano !== eile) return;
    const c = dlg.querySelector("canvas"), v1 = l.getViewport({ scale: 1 }), v = l.getViewport({ scale: Math.min(2.6, Math.max(1.6, dlg.clientWidth * Math.min(2.5, devicePixelRatio || 1) / v1.width)) });
    c.width = v.width; c.height = v.height;
    await l.render({ canvasContext: c.getContext("2d"), viewport: v }).promise;
    if (mano !== eile) return;
    c.hidden = false; dlg.querySelector("#kb").remove();
  } catch (e) { if (mano === eile) dlg.querySelector("#kb").textContent = "Šio puslapio parodyti nepavyko."; }
}
marsrutas();
prisijungti();
