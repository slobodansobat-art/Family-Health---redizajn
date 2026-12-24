// =============================================================================
// Mobilni ekrani pri izradi sajta: šablon + tekstovi + ponašanje = gotov HTML.
// U šablonu (src/mobilni/<strana>.html):
//   [[t1a2b3c]]       tekst iz src/sadrzaj/mobilni/<strana>.json
//   {{ ime }}         vrednost iz renderVals() u src/assets/js/mobilni/<strana>.js
//   <sc-for>, <sc-if> ponavljanje i uslov
// Delovi koji se menjaju na klik (data-ostrvo) šalju se pregledaču i kao šablon,
// pa ih src/assets/js/mobilni.js ponovo iscrtava. Ostalo je običan HTML.
// =============================================================================
import fs from "node:fs";
import { parsiraj, uTekst, BEZ_KRAJA } from "./parser.js";
import { formatirajEvre } from "../evri.js";

const citaj = (p) => fs.readFileSync(p, "utf8");
const json = (p) => JSON.parse(citaj(p));
const zastiti = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Cene, telefoni i raspored: iz istih fajlova kao desktop
export function podaci() {
  const k = json("src/sadrzaj/podesavanja.json").kontakt;
  const tr = json("src/sadrzaj/stranice/trudnoca.json").testovi.paketi;
  const mc = json("src/sadrzaj/stranice/maticne-celije.json").paketi;
  const lp = json("src/sadrzaj/stranice/cuvanje-maticnih-celija.json");
  const zm = json("src/sadrzaj/stranice/zdravo-mama.json");
  const cena = (n) => tr.find((p) => p.naziv === n).cena;
  const paket20 = mc.stavke[0].cena, popust = mc.prenatalni.popust, rata = mc.obracun.brojRata;
  const set = mc.obracun.doplate.find((d) => d.valuta === "EUR").iznos;
  return {
    C: {
      cenaTrio: cena("Trio"), cenaKvartet: cena("Kvartet"), cenaPlus: cena("Plus"), cenaSymphony: cena("Symphony"),
      paketi: mc.stavke.map((p) => ({ years: p.godina, price: p.cena })), popust, toti: mc.toti.cena, brojRata: rata, telefonLink: k.telefonLink,
      raspored: zm.raspored, pojmovi: Object.fromEntries(fs.readdirSync("src/sadrzaj/analize").map((f) => json("src/sadrzaj/analize/" + f)).map((a) => [a.naziv, a.pojmovi || ""])),
      predavaci: Object.fromEntries(zm.predavaci.lista.map((p) => [p.kljuc, { ime: p.ime, zvanje: p.zvanje }])), teme: Object.fromEntries(zm.predavaci.lista.map((p) => [p.kljuc, p.tema])), akcija: lp.akcija,
    },
    oznake: {
      telefon: k.telefon, mobilni: k.mobilni, telefonLekari: k.lekari, telefonGinekolozi: k.ginekolozi, email: k.email,
      telefonLink: k.telefonLink, lekariLink: k.lekariLink, ginekoloziLink: k.ginekoloziLink, satiOdDo: "od " + k.radnoVreme.replace(/^\D+/, "").replace("–", " do "),
      adresa: k.adresa, mesto: k.mesto, radnoVreme: k.radnoVreme, radnoVremeSati: k.radnoVreme.replace(/^\D+/, ""), rataSymphony: formatirajEvre(cena("Symphony") / 3),
      cenaTrio: formatirajEvre(cena("Trio")), cenaKvartet: formatirajEvre(cena("Kvartet")), cenaPlus: formatirajEvre(cena("Plus")), cenaSymphony: formatirajEvre(cena("Symphony")),
      brojRata: String(rata), taksa: formatirajEvre(mc.obracun.doplate.find((d) => d.valuta === "RSD").iznos).replace(/\s*€/, ""),
      cenaMaticne: formatirajEvre(paket20), rataMaticne: formatirajEvre(paket20 / rata), cenaMaticnePopust: formatirajEvre(paket20 - popust), rataMaticnePopust: formatirajEvre((paket20 - popust) / rata),
      cenaAkcija: lp.cena.cena, ustedaAkcija: lp.cena.usteda, cenaSet: formatirajEvre(set), popustPrenatalni: formatirajEvre(popust), cenaToti: formatirajEvre(mc.toti.cena),
    },
    veze: { "@telefonLink": k.telefonLink, "@mobilniLink": k.mobilniLink, "@lekariLink": k.lekariLink, "@ginekoloziLink": k.ginekoloziLink, "@telefon": k.telefon, "@email": k.email, "@viberLink": k.viberLink },
  };
}

function ucitaj(kljuc, dodatnoC = {}) {
  const P = podaci();
  const C = { ...P.C, ...dodatnoC };
  const T = Object.fromEntries(json(`src/sadrzaj/mobilni/${kljuc}.json`).tekstovi.map((t) => [t.id, t.tekst.replace(/\{(\w+)\}/g, (c, o) => P.oznake[o] ?? c)]));
  const tekst = (id) => { if (T[id] === undefined) throw new Error(`Mobilni ekran "${kljuc}": nema teksta ${id}`); return T[id]; };
  const popuni = (s) => s.replace(/\[\[(.+?)\]\]/g, (_, id) => (id[0] === "@" ? P.veze[id] : tekst(id)));
  const prodji = (cv) => cv.map((c) => (typeof c === "string" ? popuni(c) : [c[0], Object.fromEntries(Object.entries(c[1]).map(([k, v]) => [k, popuni(v)])), prodji(c[2])]));
  const stablo = prodji(parsiraj(citaj(`src/mobilni/${kljuc}.html`).trim()));
  const kod = citaj(`src/assets/js/mobilni/${kljuc}.js`);
  const upotrebljeni = {};
  for (const m of kod.matchAll(/T\("(\w+)"\)/g)) upotrebljeni[m[1]] = tekst(m[1]);
  return { stablo, kod, C, T: upotrebljeni };
}

// --- Izračunavanje vrednosti ----------------------------------------------------
const put = (izraz, opseg) => izraz.trim().split(".").reduce((v, k) => (v == null ? undefined : v[k]), opseg);
const CELA = /^\{\{([^}]*)\}\}$/;
const vrednost = (s, op) => { if (s === "{{ true }}") return true; const m = CELA.exec(s); return m ? put(m[1], op) : s.replace(/\{\{([^}]*)\}\}/g, (_, e) => put(e, op) ?? ""); };

function html(cv, op) {
  return cv.map((c) => {
    if (typeof c === "string") return zastiti(String(vrednost(c, op) ?? "")).replace(/&quot;/g, '"');
    const [ime, at, deca] = c;
    if (ime === "sc-if") return vrednost(at.value, op) ? html(deca, op) : "";
    if (ime === "sc-for") return (vrednost(at.list, op) || []).map((x) => html(deca, { ...op, [at.as]: x })).join("");
    let a = "";
    for (const [k, v] of Object.entries(at)) {
      if (/^on[A-Z]|^ref$/.test(k)) continue;
      const w = vrednost(v, op);
      if (w === false || w == null) continue;
      a += w === true || w === "" ? ` ${k}` : ` ${k}="${zastiti(w)}"`;
    }
    return BEZ_KRAJA.has(ime) ? `<${ime}${a}>` : `<${ime}${a}>${html(deca, op)}</${ime}>`;
  }).join("");
}

const imaVezu = (c) => (typeof c === "string" ? c.includes("{{") : c[0].startsWith("sc-") || Object.values(c[1]).some((v) => v.includes("{{")) || c[2].some(imaVezu));
const sopstvena = (c) => Object.values(c[1]).some((v) => v.includes("{{")) || c[2].some((d) => (typeof d === "string" ? d.includes("{{") : d[0].startsWith("sc-")));

export function nacrtaj(kljuc, dodatnoC) {
  const { stablo, kod, C, T } = ucitaj(kljuc, dodatnoC);
  // Ponašanje se jednom pokreće i ovde, da početno stanje bude u HTML-u
  let Strana;
  class Osnova { constructor(p) { this.props = p || {}; this.state = {}; } setState() {} }
  new Function("FHM", kod)({ put() {}, strana: (_, f) => { Strana = f(Osnova, (id) => T[id], C); } });
  const op = new Strana({}).renderVals ? new Strana({}).renderVals() : {};
  const ostrva = [];
  const oznaci = (cv) => cv.map((c) => {
    if (typeof c === "string" || !imaVezu(c)) return c;
    if (!sopstvena(c)) return [c[0], c[1], oznaci(c[2])];
    ostrva.push(c);
    return [c[0], { ...c[1], "data-ostrvo": String(ostrva.length - 1) }, c[2]];
  });
  const telo = html(oznaci(stablo), op);
  return { telo, podaci: ostrva.length ? podaciZaEkran({ ostrva, T, C }, kod) : "", kod };
}

// Samo zaglavlje, futer i donja traka (blog: sadržaj je isti kao na desktopu)
export function okvir() {
  const { stablo } = ucitaj("blog");
  const nadji = (cv, uslov) => { for (const c of cv) { if (typeof c === "string") continue; if (uslov(c)) return c; const n = nadji(c[2], uslov); if (n) return n; } return null; };
  const koren = stablo.find((c) => typeof c !== "string");
  const deo = (u) => html([nadji([koren], u)], {});
  return { klasa: koren[1].class, zaglavlje: deo((c) => c[0] === "header"), futer: deo((c) => c[0] === "footer"), traka: deo((c) => c[0] === "nav" && c[1]["aria-label"] === "Brzi kontakt") };
}

// Koji podaci stvarno trebaju ekranu u pregledaču (da se ne šalje ceo raspored svuda)
export function podaciZaEkran(r, kod) {
  const C = {};
  for (const k of Object.keys(r.C)) if (new RegExp("C\\." + k + "\\b").test(kod)) C[k] = r.C[k];
  return JSON.stringify({ ostrva: r.ostrva, T: r.T, C }).replace(/</g, "\\u003c");
}
export { uTekst };
