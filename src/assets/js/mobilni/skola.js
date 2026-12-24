// Ponašanje mobilnog ekrana "skola". Tekstovi: src/sadrzaj/mobilni/skola.json (oznaka T)
FHM.strana("skola", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) {
    super(props);
    this.state = { mesec: null, flip: false };
  }
  renderVals() {
    // Raspored sa postojećeg sajta (familyhealth.rs/skola-za-trudnice). Četvrtkom 14–16 h.
    const P = C.predavaci, TEME = C.teme, MES = C.raspored.meseci;
    const ciklusi = C.raspored.ciklusi.map((c) => ({ naziv: c.naziv, kratko: c.kratko, napomena: c.napomena, dani: c.termini.map((t) => [t.datum, t.predavaci]) }));
    // Današnji datum, lokalno, kao "gggg-mm-dd"
    const d0 = new Date();
    const danas = d0.getFullYear() + '-' + String(d0.getMonth() + 1).padStart(2, '0') + '-' + String(d0.getDate()).padStart(2, '0');
    const naziv = (iso) => { const [g, m, d] = iso.split('-').map(Number); return C.raspored.daniUNedelji[new Date(g, m - 1, d).getDay()] + ', ' + d + '. ' + MES[m - 1]; };
    const pred = (keys) => keys.map((k) => ({ tema: TEME[k], ime: P[k].ime, zvanje: P[k].zvanje }));
    // Sledeći termin: prvi koji nije prošao
    let sledeci = null, sledCik = 0;
    ciklusi.forEach((c, ci) => c.dani.forEach(([iso]) => { if (!sledeci && iso >= danas) { sledeci = iso; sledCik = ci; } }));
    const mi = this.state.mesec != null ? this.state.mesec : sledCik;
    const cik = ciklusi[mi];
    const dani = cik.dani.map(([iso, keys]) => {
      const proslo = iso < danas, jeDanas = iso === danas, jeSled = iso === sledeci;
      const tag = jeDanas ? T("pa0240e") : proslo ? T("p11c66b") : jeSled ? T("pc9ba51") : T("pcea48f");
      return {
        dan: naziv(iso), pred: pred(keys), ima: keys.length > 0, nema: keys.length === 0,
        tag, tagBg: jeDanas || jeSled ? '#33447A' : proslo ? '#F3E4D7' : '#FFF4EC', tagFg: jeDanas || jeSled ? '#FFFFFF' : '#24315C',
        bg: jeDanas || jeSled ? '#FFFFFF' : '#FFFAF6', border: jeDanas || jeSled ? '#33447A' : '#F3E4D7', op: proslo ? '0.62' : '1'
      };
    });
    const sledKeys = sledeci ? ciklusi[sledCik].dani.find(([iso]) => iso === sledeci)[1] : [];
    const sled = sledeci ? {
      oznaka: sledeci === danas ? T("pa0240e") : T("p27d13c"), dan: naziv(sledeci), vreme: T("pb9964a"),
      pred: pred(sledKeys), ima: sledKeys.length > 0
    } : { oznaka: T("peaf9b0"), dan: T("pcea48f"), vreme: T("p27cc60"), pred: [], ima: false };
    const meseci = ciklusi.map((c, i) => ({
      label: c.kratko, pressed: i === mi ? 'true' : 'false', bg: i === mi ? '#33447A' : 'transparent', fg: i === mi ? '#FFFFFF' : '#1F2747',
      pick: () => { if (mi !== i) this.setState({ mesec: i, flip: !this.state.flip }); }
    }));
    const boje = [['#FDE6D6', '#24315C'], ['#E2F6F7', '#0E6670']];
    const redosled = Object.keys(P);
    const predavaci = redosled.map((k, i) => {
      const imeBez = P[k].ime.replace(/^dr /, '');
      const inic = imeBez.split(' ').filter((s) => s.length > 1).slice(0, 2).map((s) => s[0]).join('');
      return { ime: P[k].ime, zvanje: P[k].zvanje, tema: TEME[k], inic, foto: T("p2272cc") + P[k].ime, bg: boje[i % 2][0], fg: boje[i % 2][1] };
    });
    // Prijava ide automatski za sledeći mesec: čim mesec počne, nove prijave idu na ciklus narednog meseca
    const kljuc = (g, m) => g + '-' + String(m).padStart(2, '0');
    const gg = d0.getFullYear(), mm = d0.getMonth() + 1;
    const sl = mm === 12 ? [gg + 1, 1] : [gg, mm + 1];
    const cikPrijava = ciklusi.find((c) => c.dani[0][0].slice(0, 7) === kljuc(sl[0], sl[1]));
    const cikTekst = cikPrijava
      ? cikPrijava.naziv + ' (' + cikPrijava.dani.map(([iso]) => Number(iso.split('-')[2]) + '.').join(', ') + ')'
      : MES[sl[1] - 1][0].toUpperCase() + MES[sl[1] - 1].slice(1) + ' ' + sl[0] + T("p70f352");
    const faq = [
      { q: T("pcd0801"), a: T("p131c5b") },
      { q: T("pfc3faf"), a: T("pdff699") },
      { q: T("pdbf4cf"), a: T("p4ece8d") },
      { q: T("p2ac6dd"), a: T("p4404ea") }
    ];
    return {
      setPut: FHM.put,
      sled, meseci, dani, rasCls: this.state.flip ? 'fh-pb' : 'fh-pa', rasNapomena: cik.napomena,
      predavaci, cikTekst, faqA: faq, cetvrtci: ciklusi[0].dani.map(([, k], i) => ({ n: i + 1, teme: k.map((x) => TEME[x].replace(T("pbb0a3f"), '')).join(' · '), pred: pred(k) }))
    };
  }
}
return Strana;
});
