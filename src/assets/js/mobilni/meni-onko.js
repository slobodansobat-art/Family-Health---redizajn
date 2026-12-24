// Ponašanje mobilnog ekrana "meni-onko". Tekstovi: src/sadrzaj/mobilni/meni-onko.json (oznaka T)
FHM.strana("meni-onko", function (Osnova, T, C) {
class Strana extends Osnova {
  renderVals() {
    // Stranica sa koje je meni otvoren stiže u adresi (#harmony): tu piše „Ovde ste”, a X vraća na nju
    const F = C.oblasti, k = C.kljuc, v = {};
    const akt = k === 'clanak' ? 'blog' : ['essential', 'detect', 'mrd', 'advice'].includes(k) ? 'analize' : k;
    Object.keys(F).forEach((x) => { const on = x === akt; v[x] = { cur: on ? 'page' : 'false', jeste: on, nije: !on, boja: on ? '#662D91' : '#2F1544', ivica: on ? '#662D91' : '#F5F1FA' }; });
    return v;
  }
}
return Strana;
});
