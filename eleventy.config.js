// =============================================================================
// Eleventy podešavanja za sajt Family Health
// -----------------------------------------------------------------------------
// Struktura (detaljno u README.md):
//   src/sadrzaj/        SAV tekst, cene, slike i blog. Ovo menja CMS (Decap).
//   src/_data/          Učitava sadržaj iz src/sadrzaj i daje ga šablonima.
//   src/_includes/      Šabloni: layouts (okvir stranice), partials (zaglavlje,
//                       futer...), makroi (komponente), sekcije (po stranicama).
//   src/stranice/       Jedan fajl po stranici: samo redosled sekcija.
//   src/assets/         CSS, JavaScript, fontovi, slike.
//   src/admin/          Decap CMS: config.yml je fiksan fajl u repou; menja se
//                       ručno ili skriptom `npm run cms-konfiguracija` (scripts/).
// =============================================================================

import fs from "node:fs";
import path from "node:path";
import markdownIt from "markdown-it";
import { onkoMreza } from "./scripts/onko-mreza.js";
import { formatirajEvre } from "./scripts/evri.js";
import { nacrtaj, okvir } from "./scripts/mobilni/crtaj.js";
export { formatirajEvre };

const md = markdownIt({ html: false, linkify: true, typographer: false });

// Sidra za naslove u člancima: stari članci imaju sadržaj na vrhu sa linkovima
// na #naslov (npr. "Šta je carski rez?" -> #sta-je-carski-rez), pa svaki naslov
// dobija id napravljen od svog teksta (bez kvačica i znakova interpunkcije).
function slugNaslova(tekst) {
  return tekst.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");
}
function sidraNaslova(biblioteka) {
  biblioteka.core.ruler.push("sidra_naslova", (stanje) => {
    const vidjeni = {};
    stanje.tokens.forEach((tok, i) => {
      if (tok.type !== "heading_open" || tok.attrGet("id")) return;
      let id = slugNaslova(stanje.tokens[i + 1].content);
      if (!id) return;
      if (vidjeni[id]) id += "-" + ++vidjeni[id]; else vidjeni[id] = 1;
      tok.attrSet("id", id);
    });
  });
}

// Stavke mobilnog menija (za oznaku "Ovde ste")
const MENI_OBLASTI = Object.fromEntries(["pocetna", "trudnoca", "harmony", "symphony", "maticne", "skola", "onko", "analize", "precision", "neo", "lekari", "onama", "genetika", "blog", "kontakt"].map((k) => [k, k]));
const MESECI = ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"];

export default function (eleventyConfig) {
  // --- Praćenje izmena tokom razvoja ---------------------------------------
  eleventyConfig.addWatchTarget("src/sadrzaj/");
  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addWatchTarget("scripts/");

  // Članci (Markdown): id za svaki naslov, za linkove iz sadržaja na vrhu članka
  eleventyConfig.amendLibrary("md", sidraNaslova);

  // --- Fajlovi koji se kopiraju bez obrade ----------------------------------
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/slike": "assets/slike" });
  eleventyConfig.addPassthroughCopy({ "src/assets/fonti": "assets/fonti" });
  eleventyConfig.addPassthroughCopy({ "src/staticno": "/" });
  // Decap CMS: index.html, config.yml, sr-latinica.js (prevod interfejsa)
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });

  // --- Delimična izrada (samo za razvoj) -------------------------------------
  // SAMO="harmony,blog" pravi samo navedene stranice (ime fajla iz src/stranice,
  // "blog" uključuje i članke). Bez SAMO se pravi ceo sajt.
  if (process.env.SAMO) {
    const samo = process.env.SAMO.split(",").map((s) => s.trim());
    for (const f of fs.readdirSync("src/stranice")) {
      if (f.endsWith(".njk") && !samo.includes(path.basename(f, ".njk"))) eleventyConfig.ignores.add(`src/stranice/${f}`);
    }
    if (!samo.includes("blog")) eleventyConfig.ignores.add("src/sadrzaj/blog/**");
  }

  // --- Pre svake izrade: fontovi -----------------------------------------------
  // (CMS konfiguracija se NE pravi pri izradi: src/admin/config.yml je fiksan,
  //  da izmene iz CMS-a ne bi menjale formu. Vidi scripts/cms-konfiguracija.js.)
  eleventyConfig.on("eleventy.before", () => {
    kopirajFontove();
  });

  // --- Filteri (koriste se u šablonima kao {{ x | ime }}) --------------------

  // Markdown u HTML, za duže tekstove (pasusi, liste).
  eleventyConfig.addFilter("md", (tekst) => (tekst ? md.render(String(tekst)) : ""));
  // Markdown u jednom redu (podebljano, link), bez <p> omotača.
  eleventyConfig.addFilter("mdRed", (tekst) => (tekst ? md.renderInline(String(tekst)) : ""));
  // Cena u evrima: 1980 -> "1.980 €", 163.33 -> "163,33 €"
  eleventyConfig.addFilter("evra", (iznos) => formatirajEvre(iznos));
  // Broj sa tačkom za hiljade, bez valute: 13140 -> "13.140"
  eleventyConfig.addFilter("broj", (iznos) => formatirajEvre(iznos).replace(/\s*€/, ""));
  // Datum: "2026-07-14" -> "jul 2026."
  eleventyConfig.addFilter("mesecGodina", (datum) => {
    const d = new Date(datum);
    return isNaN(d) ? String(datum || "") : `${MESECI[d.getUTCMonth()]} ${d.getUTCFullYear()}.`;
  });
  // Datum za <time datetime="...">
  eleventyConfig.addFilter("isoDatum", (datum) => {
    const d = new Date(datum);
    return isNaN(d) ? "" : d.toISOString().slice(0, 10);
  });
  // Podaci u JSON za JavaScript na stranici (npr. kalkulatori).
  eleventyConfig.addFilter("uJson", (vrednost) => JSON.stringify(vrednost ?? null).replace(/</g, "\\u003c"));
  // Da li link vodi na trenutnu stranicu (za aria-current).
  eleventyConfig.addFilter("jeTrenutna", (link, url) => {
    if (!link || !url) return false;
    const bezSidra = String(link).split("#")[0];
    return bezSidra === url;
  });
  // Ime fajla u ključ podataka: "za-lekare" -> "zaLekare" (kao u _data/stranice.js).
  eleventyConfig.addFilter("camel", (k) => String(k || "").replace(/-([a-z])/g, (_, s) => s.toUpperCase()));
  // Uzima N elemenata niza.
  eleventyConfig.addFilter("prvih", (niz, n) => (Array.isArray(niz) ? niz.slice(0, n) : []));

  // --- Kratki kodovi --------------------------------------------------------
  // Animirana mreža (onkogenetika). Upotreba: {% onkoMreza "naziv", 1 %}
  eleventyConfig.addShortcode("onkoMreza", (seme = "fh", brzina = 1) => onkoMreza(seme, brzina));
  // Mobilni ekrani (src/mobilni): {% set m = mob | mobilni(kljuc, onko) %} -> m.telo, m.podaci
  eleventyConfig.addWatchTarget("src/mobilni/");
  eleventyConfig.addFilter("mobilni", (kljuc) => nacrtaj(kljuc));
  eleventyConfig.addFilter("mobilniMeni", (kljuc, onko) => nacrtaj(onko ? "meni-onko" : "meni", { kljuc, oblasti: MENI_OBLASTI }).telo);
  eleventyConfig.addFilter("mobilniOkvir", () => okvir());
  // Godina za futer.
  eleventyConfig.addShortcode("godina", () => String(new Date().getFullYear()));

  // --- Kolekcije ------------------------------------------------------------
  // Blog: svi članci iz src/sadrzaj/blog, najnoviji prvi, predlozi tema na kraju.
  eleventyConfig.addCollection("blog", (api) =>
    api
      .getFilteredByGlob("src/sadrzaj/blog/*.md")
      .filter((c) => !c.data.sakrij)
      .sort((a, b) => {
        if (!!a.data.predlogTeme !== !!b.data.predlogTeme) return a.data.predlogTeme ? 1 : -1;
        // Predlozi tema nemaju datum: stabilan redosled po imenu fajla
        return new Date(b.data.datum || 0) - new Date(a.data.datum || 0) || a.fileSlug.localeCompare(b.fileSlug);
      })
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["njk", "md", "11ty.js"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: false,
  };
}

// -----------------------------------------------------------------------------
// Pomoćne funkcije
// -----------------------------------------------------------------------------


// Fontovi se drže na samom sajtu (bez Google Fonts), zbog brzine i privatnosti.
// Kopiraju se iz node_modules/@fontsource u src/assets/fonti.
function kopirajFontove() {
  const cilj = "src/assets/fonti";
  const fontovi = [
    ["newsreader", ["400-normal", "400-italic", "500-normal", "500-italic"]],
    ["ibm-plex-sans", ["400-normal", "500-normal", "600-normal"]],
    ["ibm-plex-mono", ["500-normal"]],
    ["teko", ["500-normal"]],
  ];
  fs.mkdirSync(cilj, { recursive: true });
  for (const [ime, varijante] of fontovi) {
    for (const v of varijante) {
      for (const podskup of ["latin", "latin-ext"]) {
        const fajl = `${ime}-${podskup}-${v}.woff2`;
        const izvor = path.join("node_modules/@fontsource", ime, "files", fajl);
        const odrediste = path.join(cilj, fajl);
        if (fs.existsSync(izvor) && !fs.existsSync(odrediste)) fs.copyFileSync(izvor, odrediste);
      }
    }
  }
}
