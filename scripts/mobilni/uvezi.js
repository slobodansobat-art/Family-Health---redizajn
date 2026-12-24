#!/usr/bin/env node
// =============================================================================
// Uvoz mobilnih ekrana sa kanvasa u sajt. RUČNA skripta, ne pokreće se pri izradi.
//   node scripts/mobilni/uvezi.js <folder sa kanvasa>
// Od svakog odobrenog ekrana (MobileNovi*.dc.html) pravi:
//   src/mobilni/<strana>.html           šablon: struktura, bez tekstova i stilova
//   src/sadrzaj/mobilni/<strana>.json   svi tekstovi (menja ih CMS)
//   src/assets/js/mobilni/<strana>.js   ponašanje (vodič, kalkulator, animacije)
//   src/assets/css/mobilni.css          stilovi svih ekrana
// Tekst koji je u CMS-u već promenjen ostaje: prepoznaje se po "id" polju.
// =============================================================================
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { parsiraj, uTekst } from "./parser.js";
import { STRANE, LINKOVI, PUT } from "./strane.js";

const IZVOR = process.argv[2];
const stilovi = new Map();
const css = new Map();
const hes = (s) => crypto.createHash("md5").update(s).digest("hex").slice(0, 6);
const dekodiraj = (s) => s.replace(/&nbsp;/g, "\u00a0").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

function klasaZa(dekl) {
  const s = dekl.map((d) => d.trim()).filter(Boolean).join("; ");
  if (!stilovi.has(s)) stilovi.set(s, "m" + (stilovi.size + 1));
  return stilovi.get(s);
}

// Cene i kontakt podaci stoje na jednom mestu (stranice/*.json, podesavanja.json);
// u tekstovima su samo oznake, npr. {cenaTrio} ili {telefon}
const OZNAKE = [
  [/011 43 87 752/g, "{telefon}"], [/062 553 443/g, "{mobilni}"], [/062 554 860/g, "{telefonLekari}"],
  [/062 554 994/g, "{telefonGinekolozi}"], [/info@familyhealth\.rs/g, "{email}"],
  [/Vladimira Popovića 6/g, "{adresa}"], [/Novi Beograd/g, "{mesto}"], [/Radnim danima 8–16[ \u00a0]h/g, "{radnoVreme}"], [/^8–16[ \u00a0]h$/, "{radnoVremeSati}"], [/od 8 do 16[ \u00a0]h/g, "{satiOdDo}"], [/(?<=danima )8–16[ \u00a0]h/g, "{radnoVremeSati}"],
];
const CENE = [
  [/(?<![\d.,])490[ \u00a0]€/g, "{cenaTrio}"], [/(?<![\d.,])590[ \u00a0]€/g, "{cenaKvartet}"], [/(?<![\d.,])690[ \u00a0]€/g, "{cenaPlus}"],
  [/(?<![\d.,])790[ \u00a0]€/g, "{cenaSymphony}"], [/(?<![\d.,])1\.980[ \u00a0]€/g, "{cenaMaticne}"],
  [/(?<![\d.,])12(?= rata| ×)/g, "{brojRata}"], [/13\.140(?=[ \u00a0]RSD)/g, "{taksa}"],
  [/263,33[ \u00a0]€/g, "{rataSymphony}"], [/(?<![\d.,])165[ \u00a0]€/g, "{rataMaticne}"], [/(?<![\d.,])1\.680[ \u00a0]€/g, "{cenaMaticnePopust}"], [/(?<![\d.,])140[ \u00a0]€/g, "{rataMaticnePopust}"],
  [/Ušteda 600[ \u00a0]€/g, "{ustedaAkcija}"], [/(?<![\d.,])1\.380[ \u00a0]€/g, "{cenaAkcija}"], [/(?<![\d.,])120[ \u00a0]€/g, "{cenaSet}"],
  [/((?:popusta? od|štedite|−)[ \u00a0]?)300[ \u00a0]€/g, "$1{popustPrenatalni}"], [/(\+|doplaćuje[ \u00a0])300[ \u00a0]€/g, "$1{cenaToti}"],
];

function uvezi(strana) {
  const { board, forma } = strana;
  let s = fs.readFileSync(path.join(IZVOR, board + ".dc.html"), "utf8");
  s = s.replace(/&#8209;/g, "\u2011");
  // CSS iz <style>: zajednički za sve ekrane, spaja se po pravilima
  const st = /<style>([\s\S]*?)<\/style>/.exec(s)[1];
  css.set(strana.kljuc, st);
  // Linkovi i slike
  s = s.replace(/Mobile[A-Za-z0-9]*\.dc\.html/g, (f) => {
    const l = LINKOVI[f.replace(".dc.html", "")];
    if (!l) throw new Error("Nepoznat link: " + f + " (" + board + ")");
    return l;
  });
  s = s.replace(/(["'(])assets\//g, "$1/assets/slike/");
  let telo = s.slice(s.indexOf("</helmet>") + 9, s.indexOf("</x-dc>"));
  for (const [a, b] of strana.html || []) {
    if (typeof a === "string" ? !telo.includes(a) : telo.search(a) < 0) throw new Error(`Nije nađeno u ekranu (${strana.kljuc}): ${a}`);
    telo = telo.replace(a, b);
  }
  if (strana.meni) telo = telo.replace(/<(\/?)h1\b/g, "<$1h2");
  const skr = /<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/.exec(s)[1];

  const tekstovi = [];
  const vidjeni = new Set();
  const dodaj = (t, gde) => {
    for (const [r, o] of OZNAKE) t = t.replace(r, o);
    if (!strana.bezCena) for (const [r, o] of CENE) t = t.replace(r, o);
    let id = (gde === "js" ? "p" : "t") + hes(t);
    if (!vidjeni.has(id)) { vidjeni.add(id); tekstovi.push({ id, tekst: t }); }
    return id;
  };

  // --- Šablon -----------------------------------------------------------------
  const obradi = (cvorovi, uKodu) => cvorovi.map((c) => {
    if (typeof c === "string") {
      if (!/[A-Za-zčćšžđČĆŠŽĐ0-9]/.test(c.replace(/\{\{.*?\}\}/g, ""))) return c.replace(/\s+/g, " ");
      const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(c);
      return (m[1] ? " " : "") + "[[" + dodaj(dekodiraj(m[2]).replace(/[ \n]+/g, " "), "html") + "]]" + (m[3] ? " " : "");
    }
    let [ime, at, deca] = c;
    at = { ...at };
    for (const k of Object.keys(at)) if (k.startsWith("hint-")) delete at[k];
    // Dugme za meni i zatvaranje menija
    if (ime === "a" && at.href && at.href.startsWith("@meni")) {
      ime = "button"; delete at.href; at = { type: "button", "data-otvori-meni": "", "aria-expanded": "false", "aria-controls": "mobilni-meni", ...at, style: at.style + "; border: 0; padding: 0; cursor: pointer" };
    }
    if (strana.meni && ime === "a" && at.href === "{{ nazad }}") {
      ime = "button"; delete at.href; at = { type: "button", "data-zatvori-meni": "", ...at, style: at.style + "; padding: 0; cursor: pointer" + (/border:/.test(at.style) ? "" : "; border: 0") };
    }
    if (at.type === "checkbox" && at.name) at = { ...at, value: "da" };
    if (ime === "main") at = { id: "sadrzaj", tabindex: "-1", ...at };
    if (ime === "form") {
      if (!forma) throw new Error("Forma bez imena: " + board);
      at = { name: forma, method: "POST", action: at.action, "data-netlify": "true", "netlify-honeypot": "bot-polje", class: "mob-forma", style: at.style };
      deca = deca.filter((d) => !(d[0] === "input" && d[1].name === "form-name"));
      deca = [["input", { type: "hidden", name: "form-name", value: forma }, []], ["p", { class: "sr-only", "aria-hidden": "true" }, [["label", {}, ["Ne popunjavajte ovo polje: ", ["input", { name: "bot-polje", tabindex: "-1", autocomplete: "off" }, []]]]]], ...(strana.izvor ? [["input", { type: "hidden", name: "izvor", value: "", "data-lp-izvor": "" }, []]] : []), ...deca];
    }
    if (at.style !== undefined) {
      const dekl = at.style.split(/;(?![^(]*\))/);
      const din = dekl.filter((d) => d.includes("{{")), stat = dekl.filter((d) => !d.includes("{{") && d.trim());
      delete at.style;
      if (stat.length) at.class = ((at.class ? at.class + " " : "") + klasaZa(stat));
      if (din.length) at.style = din.map((d) => d.trim()).join("; ");
    }
    if (at["aria-label"]) at["aria-label"] = at["aria-label"].replace("011 43 87 752", "[[@telefon]]");
    if (at["href"] && /^tel:|^mailto:|^viber:/.test(at.href)) {
      at.href = at.href.replace("tel:+381114387752", "tel:[[@telefonLink]]").replace("tel:+38162553443", "tel:[[@mobilniLink]]").replace("tel:+38162554860", "tel:[[@lekariLink]]").replace("tel:+38162554994", "tel:[[@ginekoloziLink]]").replace("mailto:info@familyhealth.rs", "mailto:[[@email]]").replace(/^viber:.*$/, "[[@viberLink]]");
    }
    return [ime, at, obradi(deca)];
  });
  let stablo = obradi(parsiraj(telo.trim()));

  // --- Ponašanje --------------------------------------------------------------
  let js = skr.replace(/^\s*class Component extends DCLogic/, "class Strana extends Osnova");
  for (const [a, b] of strana.js || []) {
    if (typeof a === "string" ? !js.includes(a) : !a.test(js)) throw new Error(`Nije nađeno u kodu (${strana.kljuc}): ${a}`);
    js = js.replace(a, b);
  }
  js = js.replace(PUT[0], PUT[1]);
  js = tekstoviIzKoda(js, (t) => dodaj(t, "js"), strana);
  js = `// Ponašanje mobilnog ekrana "${strana.kljuc}". Tekstovi: src/sadrzaj/mobilni/${strana.kljuc}.json (oznaka T)\nFHM.strana("${strana.kljuc}", function (Osnova, T, C) {\n${js.trim()}\nreturn Strana;\n});\n`;

  // --- Upis -------------------------------------------------------------------
  const putJson = `src/sadrzaj/mobilni/${strana.kljuc}.json`;
  const staro = fs.existsSync(putJson) ? JSON.parse(fs.readFileSync(putJson, "utf8")).tekstovi : [];
  const izmenjeni = Object.fromEntries(staro.map((x) => [x.id, x.tekst]));
  for (const t of tekstovi) if (izmenjeni[t.id] !== undefined) t.tekst = izmenjeni[t.id];
  fs.writeFileSync(putJson, JSON.stringify({ _naziv: strana.naziv + " (telefon)", tekstovi }, null, 2) + "\n");
  fs.writeFileSync(`src/mobilni/${strana.kljuc}.html`, uTekst(stablo).replace(/> </g, ">\n<") + "\n");
  fs.writeFileSync(`src/assets/js/mobilni/${strana.kljuc}.js`, js);
  return tekstovi;
}

// Srpski tekstovi iz koda (pitanja, poruke) postaju T("id")
function tekstoviIzKoda(js, dodaj) {
  const kljucevi = new Set([...js.matchAll(/(?<=[{,]\s*)(['"])((?:(?!\1).)+)\1\s*:/g)].map((m) => m[2]));
  let out = "", i = 0;
  while (i < js.length) {
    const c = js[i];
    if (c === "/" && js[i + 1] === "/") { const k = js.indexOf("\n", i); out += js.slice(i, k); i = k; continue; }
    if (c === "/" && js[i + 1] === "*") { const k = js.indexOf("*/", i) + 2; out += js.slice(i, k); i = k; continue; }
    if (c === "/" && /[(,=:[!&|?{};\n]\s*$/.test(out.slice(-20))) { let k = i + 1, u = false; while (js[k] !== "/" || u) { if (js[k] === "\\") k++; else if (js[k] === "[") u = true; else if (js[k] === "]") u = false; k++; } out += js.slice(i, k + 1); i = k + 1; continue; }
    if (c === "`") { let k = i + 1; while (js[k] !== "`") { if (js[k] === "\\") k++; k++; } out += js.slice(i, k + 1); i = k + 1; continue; }
    if (c === "'" || c === '"') {
      let k = i + 1; while (js[k] !== c) { if (js[k] === "\\") k++; k++; }
      const sirovo = js.slice(i, k + 1);
      const t = new Function("return " + sirovo)();
      const jeKljuc = /^\s*:/.test(js.slice(k + 1, k + 6)) && /[{,]\s*$/.test(out.slice(-40));
      const jeTekst = !jeKljuc && !kljucevi.has(t) && /[a-zčćšžđ]{2}/i.test(t) && (/[čćšžđČĆŠŽĐ]/.test(t) || /[A-Za-z.,?!%€] /.test(t) || / [a-z]/.test(t) || /^[A-Z][a-z]{2,}$/.test(t))
        && !/rgba?\(|prefers-|px|sans-serif|cubic-bezier|solid |\d(fr|deg|ms|s)\b|^[#.[]|^\/|^(source|space|Arrow|Escape|Enter|Home|End|Loading|smooth)|=|^ ?\d*[\d. ]+$/.test(t);
      out += jeTekst ? `T("${dodaj(t)}")` : sirovo;
      i = k + 1; continue;
    }
    out += c; i++;
  }
  return out;
}

// --- CSS: pravila sa kanvasa, pa klase --------------------------------------------
function zajednickiCss() {
  const pravila = new Map();
  for (const [k, st] of css) {
    let i = 0;
    while (i < st.length) {
      const o = st.indexOf("{", i); if (o < 0) break;
      let d = 1, j = o + 1; while (d) { if (st[j] === "{") d++; else if (st[j] === "}") d--; j++; }
      const p = st.slice(i, j).trim(); if (!pravila.has(p)) pravila.set(p, k); i = j;
    }
  }
  return [...pravila.keys()].filter((p) => !/^(body|html)\{/.test(p)).join("\n");
}

const lista = process.argv[3] ? STRANE.filter((s) => process.argv[3].split(",").includes(s.kljuc)) : STRANE;
if (process.argv[3]) console.log("Delimičan uvoz: CSS se ne upisuje");
for (const s of lista) { const t = uvezi(s); console.log(s.kljuc.padEnd(16), t.length, "tekstova"); if (process.env.SVE) console.log(t.filter((x) => x.id[0] === "p").map((x) => "   " + x.tekst.slice(0, 110)).join("\n")); }
if (!process.argv[3]) {
  const klase = [...stilovi].map(([d, k]) => `.${k} { ${d}; }`).join("\n");
  fs.writeFileSync("src/assets/css/mobilni/ekrani.css", `/* Stilovi mobilnih ekrana. Prave se skriptom scripts/mobilni/uvezi.js sa kanvasa;\n   ručne dopune idu u dopune.css. */\n${zajednickiCss()}\n\n${klase}\n`);
}
