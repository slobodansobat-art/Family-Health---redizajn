// Linija sa tačkama je ista na svim ekranima: FHM.put u src/assets/js/mobilni.js
export const PUT = [/setPut: \(ol\) => \{[\s\S]*?requestAnimationFrame\(korak\);\n {6}\},/, "setPut: FHM.put,"];

// Koji mobilni ekran sa kanvasa ide na koju stranicu sajta.
//   kljuc   ime fajlova (src/mobilni, src/sadrzaj/mobilni, src/assets/js/mobilni)
//   forma   ime Netlify forme (isto kao na desktopu, da prijave stižu na isto mesto)
//   js      zamene u kodu: cene i raspored se čitaju iz sadržaja sajta (C)
const s = (kljuc, naziv, board, dodatno = {}) => ({ kljuc, naziv, board, ...dodatno });
const CENE_TESTOVA = [["price: 490", "price: C.cenaTrio"], ["price: 590", "price: C.cenaKvartet"], ["price: 690", "price: C.cenaPlus"]];
const PRICE = ["kako-sam-spasila-zivot-svom-bratu-prica-prvog-donora-maticnih-celija-cija-transplantacija-je-promenila-istoriju-medicine", "toticyte-i-cuvanje-maticnih-celija", "odlaganje-presecanja-pupcanika"].map((s) => `/blog/${s}/`);
const slikaPrice = (i) => `/assets/slike${PRICE[i].slice(0, -1)}.webp`;
const AKCIJA = `renderVals() {
    // Rok akcije iz CMS-a ("gggg-mm-dd", uključivo) i koliko je dana ostalo
    const a = C.akcija, d = new Date();
    const [g, m, dan] = (a.vaziDo || '').split('-').map(Number);
    const n = g ? Math.round((new Date(g, m - 1, dan) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5) : 0;
    const ima = !!(a.ukljuceno && a.naziv) && n >= 0;
    const jos = n > 0 ? ' · još ' + n + (n % 10 === 1 && n % 100 !== 11 ? ' dan' : ' dana') : '';
    const MES = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'avgusta', 'septembra', 'oktobra', 'novembra', 'decembra'];
    return {
      akcija: ima, akcijaNaziv: a.naziv, akcijaTekst: a.tekst, akcijaRok: g ? 'važi do ' + dan + '. ' + MES[m - 1] + ' ' + g + '.' + jos : '',
      akcijaPonuda: ima ? a.naziv + jos : 'Posebna ponuda',
      setPut: FHM.put };`;
const MENI_JS = [[/const F = \{[\s\S]*?\n\s*const akt/, "const F = C.oblasti, k = C.kljuc, v = {};\n    const akt"]];

export const STRANE = [
  s("pocetna", "Početna", "MobilePocetnaB", { forma: "pocetna-kontakt" }),
  s("trudnoca", "Trudnoća i beba", "MobileNoviTrudnoca", { forma: "trudnoca-kontakt", js: [...CENE_TESTOVA, ["price: 790", "price: C.cenaSymphony"], ["'tel:+381114387752'", "'tel:' + C.telefonLink"], ["oDabl: null, oPrio: null }),\n", "oDabl: null, oPrio: null }, fok),\n"]],
    // izabrani test je uvek u formi (prazan dok se ne izabere), pod istim imenom kao na desktopu
    html: [[/<input type="hidden" name="paket" value="\{\{ izb \}\}">/, ""], [/(<form [^>]*>)/, '$1<input type="hidden" name="test" value="{{ izb }}">']] }),
  s("harmony", "Harmony", "MobileNoviHarmony", { forma: "harmony-zakazivanje", js: CENE_TESTOVA }),
  s("symphony", "Symphony", "MobileNoviSymphony", { forma: "symphony-zakazivanje", html: [[/name="paket"/, 'name="test"']] }),
  s("maticne", "Matične ćelije", "MobileNoviMaticne", { forma: "maticne-celije-konsultacije", js: [
    [/\[\s*\{ years: 20, price: 1980 \},[\s\S]*?price: 2980 \}\s*\]/, "C.paketi"], ["(prenat ? 300 : 0) + (toti ? 300 : 0)", "(prenat ? C.popust : 0) + (toti ? C.toti : 0)"], ["total / 12", "total / C.brojRata"]] }),
  s("skola", "Škola Zdravo mama", "MobileNoviZdravoMama", { forma: "zdravo-mama", html: [[/<section id="kontakt"([^>]*)>/, '<section id="kontakt"$1><span id="prijava" aria-hidden="true"></span>']], js: [
    [/const P = \{[\s\S]*?const MES = \[[^\]]*\];/, "const P = C.predavaci, TEME = C.teme, MES = C.raspored.meseci;"],
    [/const ciklusi = \[[\s\S]*?\n {4}\];/, "const ciklusi = C.raspored.ciklusi.map((c) => ({ naziv: c.naziv, kratko: c.kratko, napomena: c.napomena, dani: c.termini.map((t) => [t.datum, t.predavaci]) }));"],
    ["return 'Četvrtak, ' + d", "return C.raspored.daniUNedelji[new Date(g, m - 1, d).getDay()] + ', ' + d"],
    [/tema: T\[k\]/g, "tema: TEME[k]"], ["T[x].replace", "TEME[x].replace"], [/const redosled = \[[^\]]*\];/, "const redosled = Object.keys(P);"]] }),
  s("prodajna", "Prodajna stranica: matične ćelije", "MobileNoviProdajna", { forma: "maticne-celije-prodajna", izvor: true,
    // Traka i naziv akcije dolaze iz CMS-a (Prodajna stranica -> Akcija); isključena akcija se ne vidi
    html: [
      [/<div role="region" aria-label="Novogodišnja akcija"[\s\S]*?<\/div><\/div>/, (d) => `<sc-if value="{{ akcija }}">${d}</sc-if>`],
      [/Novogodišnja akcija\{\{ jos \}\}/, "{{ akcijaPonuda }}"], [/Novogodišnja akcija/g, "{{ akcijaNaziv }}"], [/20 godina čuvanja za 1\.380.€ umesto 1\.980.€/, "{{ akcijaTekst }}"], [/važi do 31\. januara 2027\.\{\{ jos \}\}/, "{{ akcijaRok }}"],
      [/<a href="\/blog\/[^"]*"([^>]*)>Pročitajte celu priču/, `<a href="${PRICE[0]}"$1>Pročitajte celu priču`], [/<a href="\/blog\/[^"]*"([^>]*)>Više o odloženom/, `<a href="${PRICE[2]}"$1>Više o odloženom`],
      [/<a href="\/blog\/[^"]*"([^>]*><span[^>]*><img src=")[^"]*spasila[^"]*"/, `<a href="${PRICE[0]}"$1${slikaPrice(0)}"`], [/<a href="\/blog\/[^"]*"([^>]*><span[^>]*><img src=")[^"]*toticyte[^"]*"/, `<a href="${PRICE[1]}"$1${slikaPrice(1)}"`], [/<a href="\/blog\/[^"]*"([^>]*><span[^>]*><img src=")[^"]*odlaganje[^"]*"/, `<a href="${PRICE[2]}"$1${slikaPrice(2)}"`],
    ],
    js: [[/renderVals\(\) \{[\s\S]*yes: true, jos: [^\n]*/, AKCIJA]] }),
  s("onko", "Onkogenetika", "MobileNoviOnkogenetika", { forma: "onkogenetika-upit" }),
  s("analize", "Sve analize", "MobileNoviAnalize", { forma: "onko-analize-kontakt", js: [[/const KLJ = \{[^\n]*\};/, "const KLJ = C.pojmovi;"]] }),
  s("precision", "Cancer Precision", "MobileNoviPrecision", { forma: "analiza-kontakt" }),
  s("essential", "Cancer Essential", "MobileNoviEssential", { forma: "analiza-kontakt" }),
  s("detect", "Cancer Detect", "MobileNoviDetect", { forma: "analiza-kontakt" }),
  s("mrd", "MRD praćenje", "MobileNoviMrd", { forma: "analiza-kontakt" }),
  s("advice", "Cancer Advice", "MobileNoviAdvice", { forma: "analiza-kontakt" }),
  s("neo", "Cancer Neo", "MobileNoviNeo", { forma: "cancer-neo-razgovor", html: [[/name="uzorak"/, 'name="parafinski_blok"']] }),
  s("lekari", "Za lekare", "MobileNoviZaLekare", { forma: "za-lekare-uputi" }),
  s("hvala", "Hvala", "MobileNoviHvala"),
  s("hvala-trudnoca", "Hvala, trudnoća", "MobileNoviHvalaTrudnoca"),
  s("hvala-maticne", "Hvala, matične ćelije", "MobileNoviHvalaMaticne"),
  s("hvala-lekari", "Hvala, uput lekara", "MobileNoviHvalaLekar"),
  s("hvala-skola", "Hvala, škola", "MobileNoviHvalaSkola"),
  s("hvala-prodajna", "Hvala, prodajna stranica", "MobileNoviHvalaProdajna"),
  s("kontakt", "Kontakt", "MobileNoviKontakt", { forma: "kontakt-upit" }),
  s("onama", "O nama", "MobileNoviONama"),
  s("genetika", "Ostala genetika", "MobileNoviGenetika"),
  s("privatnost", "Politika privatnosti", "MobileNoviPrivatnost"),
  s("greska", "Stranica ne postoji (404)", "MobileNoviGreska404"),
  s("blog", "Blog: zaglavlje i futer", "MobileNoviBlog", { samoOkvir: true }),
  s("meni", "Meni, trudnoća na vrhu", "MobileNoviMeni", { meni: true, js: MENI_JS }),
  s("meni-onko", "Meni, onkogenetika na vrhu", "MobileNoviMeniOnko", { meni: true, js: MENI_JS }),
];

export const LINKOVI = {
  MobilePocetnaB: "/", MobileNoviTrudnoca: "/trudnoca-i-beba/", MobileNoviHarmony: "/trudnoca-i-beba/harmony/", MobileNoviSymphony: "/trudnoca-i-beba/symphony/",
  MobileNoviMaticne: "/maticne-celije/", MobileNoviZdravoMama: "/skola-za-trudnice/", MobileNoviProdajna: "/cuvanje-maticnih-celija/",
  MobileNoviOnkogenetika: "/onkogenetika/", MobileNoviAnalize: "/onkogenetika/analize/", MobileNoviPrecision: "/onkogenetika/analize/cancer-precision/",
  MobileNoviEssential: "/onkogenetika/analize/cancer-essential/", MobileNoviDetect: "/onkogenetika/analize/cancer-detect/", MobileNoviMrd: "/onkogenetika/analize/mrd-pracenje/",
  MobileNoviAdvice: "/onkogenetika/analize/cancer-advice/", MobileNoviNeo: "/onkogenetika/cancer-neo/", MobileNoviZaLekare: "/za-lekare/",
  MobileNoviHvala: "/hvala/", MobileNoviHvalaTrudnoca: "/trudnoca-i-beba/hvala/", MobileNoviHvalaMaticne: "/maticne-celije/hvala/", MobileNoviHvalaLekar: "/za-lekare/hvala/",
  MobileNoviHvalaSkola: "/skola-za-trudnice/hvala/", MobileNoviHvalaProdajna: "/cuvanje-maticnih-celija/hvala/",
  MobileNoviKontakt: "/kontakt/", MobileNoviONama: "/o-nama/", MobileNoviGenetika: "/genetika/", MobileNoviPrivatnost: "/politika-privatnosti/", MobileNoviGreska404: "/404.html",
  // stari nazivi ekrana, tamo gde su još u kodu
  Mobile: "/", MobileOnkoAnalize: "/onkogenetika/analize/", MobileOnkogenetika: "/onkogenetika/", MobileCancerPrecision: "/onkogenetika/analize/cancer-precision/", MobileCancerNeo: "/onkogenetika/cancer-neo/", MobileKontakt: "/kontakt/", MobileBlogClanak: "/blog/kako-se-racuna-starost-trudnoce/",
  MobileNoviBlog: "/blog/", MobileNoviClanak: "/blog/kako-se-racuna-starost-trudnoce/", MobileNoviMeni: "@meni", MobileNoviMeniOnko: "@meni",
};
