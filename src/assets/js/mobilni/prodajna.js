// Ponašanje mobilnog ekrana "prodajna". Tekstovi: src/sadrzaj/mobilni/prodajna.json (oznaka T)
FHM.strana("prodajna", function (Osnova, T, C) {
class Strana extends Osnova {
  renderVals() {
    // Rok akcije iz CMS-a ("gggg-mm-dd", uključivo) i koliko je dana ostalo
    const a = C.akcija, d = new Date();
    const [g, m, dan] = (a.vaziDo || '').split('-').map(Number);
    const n = g ? Math.round((new Date(g, m - 1, dan) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5) : 0;
    const ima = !!(a.ukljuceno && a.naziv) && n >= 0;
    const jos = n > 0 ? T("p00739f") + n + (n % 10 === 1 && n % 100 !== 11 ? T("p72768f") : T("pc9fbc5")) : '';
    const MES = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'avgusta', 'septembra', 'oktobra', 'novembra', 'decembra'];
    return {
      akcija: ima, akcijaNaziv: a.naziv, akcijaTekst: a.tekst, akcijaRok: g ? T("pf7863b") + dan + '. ' + MES[m - 1] + ' ' + g + '.' + jos : '',
      akcijaPonuda: ima ? a.naziv + jos : T("p6afab0"),
      setPut: FHM.put };
  }
}
return Strana;
});
