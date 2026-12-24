// Ponašanje mobilnog ekrana "trudnoca". Tekstovi: src/sadrzaj/mobilni/trudnoca.json (oznaka T)
FHM.strana("trudnoca", function (Osnova, T, C) {
class Strana extends Osnova {
  state = { week: 11, pack: null, step: -1, hrom: [], hromNe: false, svi: false, oBebe: null, oGod: null, oDabl: null, oPrio: null, izb: '' };
  renderVals() {
    const fok = () => { const el = document.getElementById('vodic'); if (el) el.focus({ preventScroll: true }); };
    const eur = (n) => { const s = (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); return (s.endsWith(',00') ? s.slice(0, -3) : s) + ' €'; };
    const odg = this.state, w = odg.week;
    const setW = (n) => this.setState({ week: Math.max(4, Math.min(42, n)) });
    // Isti pragovi kao na desktopu: do 14. nedelje testovi, 15–21 škola, od 22. matične ćelije
    const target = w < 15 ? { t: T("pa36d6f"), s: w < 10 ? T("p6eacaa") : T("pd5d418"), h: '#testovi' }
      : w < 22 ? { t: T("p0c203f"), s: T("pd72abf"), h: '#skola' }
      : w < 38 ? { t: T("p7cd5a1"), s: T("pc77444"), h: '#maticne' }
      : { t: T("pdc1d02"), s: T("p3c5d06"), h: 'tel:' + C.telefonLink };
    const data = [
      { fam: T("p24505c"), name: T("pe644f1"), price: C.cenaTrio, kratko: T("p9973b2"), desc: T("p5aefa4") },
      { fam: T("p24505c"), name: T("p3ffda0"), price: C.cenaKvartet, kratko: T("p3753d8"), desc: T("p5fc703") },
      { fam: T("p24505c"), name: T("p32ba78"), price: C.cenaPlus, kratko: '+ DiGeorge', desc: T("pb16409") },
      { fam: T("pf842c0"), name: T("pf842c0"), price: C.cenaSymphony, kratko: T("p9ebe8d"), desc: T("peb08a5") }
    ];
    const naziv = (x) => x.fam === T("pf842c0") ? T("pf842c0") : T("p9bd5b4") + x.name;
    const tat = (x) => x.fam === T("pf842c0") ? T("pf6a61b") : T("pbbe40f");
    const nedelja = (n) => (n % 10 === 1 && n % 100 !== 11) ? 'nedelju' : ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) ? 'nedelje' : 'nedelja';
    const packs = data.map((d, i) => { const on = odg.pack === i, S = d.fam === T("pf842c0"); return { ...d, full: naziv(d), price: eur(d.price), rate: eur(d.price / 3), tat: tat(d), on, exp: on ? 'true' : 'false', rot: on ? '180deg' : '0deg', jeH: !S, jeS: S, bg: S ? '#F5F1FA' : '#EEF7F5', dark: S ? '#662D91' : '#1F7A6E', href: S ? '/trudnoca-i-beba/symphony/' : '/trudnoca-i-beba/harmony/', zak: () => this.setState({ izb: naziv(d) }), pick: () => this.setState({ pack: on ? null : i }) }; });
    // Vodič: jedno po jedno pitanje; pravila preporuke su ista kao na desktopu
    const pit = [
      { key: 'oBebe', q: T("p56f4ff"), o: [['jedna', T("p6518c6")], ['dve', T("pa68df4")]] },
      { key: 'oGod', q: T("pf02eea"), o: [['do34', T("pb1ed4f")], ['35', T("p7bbf08")]] },
      { key: 'oDabl', q: T("pe5504b"), o: [['uredan', T("p93a7d4")], ['odst', T("p8c6f71")], ['nije', T("pf13bd6")]] },
      { key: 'oPrio', q: T("p07249f"), o: [['sirok', T("p642ec5")], ['brzina', T("p4fd1c5")], ['cena', T("p4639da")]] }
    ];
    const st = odg.step, cur = pit[Math.max(0, Math.min(3, st))];
    const boja = (on) => ({ pressed: on ? 'true' : 'false', bg: on ? '#662D91' : '#FFFFFF', fg: on ? '#FFFFFF' : '#2F1544', bd: on ? '#662D91' : '#8E80A3' });
    const vOpcije = cur.o.map(([v, label]) => ({ label, ...boja(odg[cur.key] === v), pick: () => this.setState({ [cur.key]: v, step: v === 'odst' ? st : st + 1, ...(cur.key === 'oDabl' && v !== 'odst' ? { hrom: [], hromNe: false } : {}) }, v === 'odst' ? undefined : fok) }));
    const REAK = { jedna: T("p801e3a"), dve: T("pb5d394"), do34: T("p4064f6"), '35': T("pd3b1dc"), uredan: T("pd45f22"), nije: T("p1a964a"), odst: T("p6eb157") };
    const vReak = st === 0 ? T("pda364d") : st > 0 && st < 4 ? REAK[odg[pit[st - 1].key]] || '' : '';
    const slikaB = (o) => ({ ...o, bd2: o.pressed === 'true' ? '#662D91' : '#C9B8DB' });
    const izab = odg.hrom;
    const hb = (n) => { const on = izab.includes(n); return { label: n, ...boja(on), pick: () => this.setState({ hrom: on ? izab.filter((x) => x !== n) : izab.concat(n), hromNe: false }) }; };
    const ostali = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '14', '15', '16', '17', '19', '20', '22', 'X', 'Y'];
    const preporuka = () => {
      const blizanci = odg.oBebe === 'dve', odst = odg.oDabl === 'odst', st35 = odg.oGod === '35', pr = odg.oPrio;
      const sum = odst ? (odg.hrom || []) : [];
      const tris = sum.filter((n) => ['13', '18', '21'].includes(n)), pol = sum.filter((n) => n === 'X' || n === 'Y'), ost = sum.filter((n) => !['13', '18', '21', 'X', 'Y'].includes(n));
      const lista = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' i ' + a[a.length - 1];
      const hr = (a) => (a.length > 1 ? T("p04aa3a") : T("p292aaa")) + lista(a);
      const dalje = T("pb2c3c1");
      if (blizanci && (pol.length || ost.length)) return { m: 3, a: null, r: T("p7ddd7e") + hr(pol.concat(ost)) + T("pa7d2b6") + dalje };
      if (!blizanci && ost.length) return { m: 3, a: null, r: T("p93b335") + hr(ost) + T("p87521b") + dalje };
      // Sumnja na trizomiju 21 (bez hromozoma koje Harmony ne proverava): glavni predlog je Harmony
      const harmony21 = T("pf5ef14");
      if (blizanci && tris.includes('21')) return { m: 0, a: 3, r: T("pe789f5") + harmony21 + dalje };
      if (!blizanci && tris.includes('21')) return { m: 2, a: 3, r: T("pe977b2") + harmony21 + dalje };
      if (!blizanci && pol.length) return { m: 3, a: tris.length ? 2 : 1, r: T("p14116e") + (tris.length ? T("p1e06cf") : T("pa41818")) + dalje };
      if (!blizanci && tris.length) return { m: 3, a: 2, r: T("p5cbc3a") + lista(tris) + T("p4bb43d") + (tris.length > 1 ? T("p90d184") : T("p2bc793")) + T("pf5e853") + dalje };
      if (blizanci) {
        if (!odst && (pr === 'cena' || (pr === 'brzina' && !st35))) return { m: 0, a: 3, r: T("pd3b6b2") };
        return { m: 3, a: 0, r: T("pd6070d") };
      }
      if (odst) return { m: 3, a: 2, r: T("pf99dae") };
      if (pr === 'sirok') return { m: 3, a: 2, r: T("p6b3b04") };
      if (st35 && pr === 'brzina') return { m: 3, a: 2, r: T("p43e3f9") };
      if (st35) return { m: 2, a: 0, r: T("p35b2ba") };
      if (pr === 'cena') return { m: 1, a: 0, r: T("p6db341") };
      return { m: 2, a: 3, r: T("pa659d8") };
    };
    let vd = {};
    if (st === 4) {
      const p = preporuka(), m = data[p.m], a = p.a != null ? data[p.a] : null;
      vd = { bg: m.fam === T("pf842c0") ? '#662D91' : '#17635A', sv: m.fam === T("pf842c0") ? '#E9DDF4' : '#D3ECE6', jeH: m.fam !== T("pf842c0"), jeS: m.fam === T("pf842c0"), tat: tat(m), name: naziv(m), zak: () => this.setState({ izb: naziv(m) }), price: eur(m.price), rate: eur(m.price / 3), why: p.r,
        weekNote: (w < 10 ? T("p505296") + (10 - w) + ' ' + nedelja(10 - w) + '. Termin možete rezervisati već sada.' : 'U ' + w + '. nedelji ste: test možete uraditi već sada.'),
        hasAlt: !!a, altName: a ? naziv(a) : '', altPrice: a ? eur(a.price) : '' };
    }
    return {
      week: String(w), wNum: w, wStop: 'calc(14px + (100% - 28px) * ' + ((w - 4) / 38).toFixed(3) + ')', wMinus: () => setW(w - 1), wPlus: () => setW(w + 1), wSlide: (e) => setW(Number(e.target.value)),
      wTitle: target.t, wSub: target.s, wHref: target.h, wT: w < 15, wS: w >= 15 && w < 22, wM: w >= 22,
      packs, vd, vPocetak: st < 0, vPitanje: st >= 0 && st < 4, vGotovo: st === 4, vPad: st === 4 ? '0' : '20px 18px', vBg: st === 4 ? 'transparent' : '#F5F1FA', vFg: '#2F1544', vBd: st === 4 ? 'transparent' : '#F5F1FA', vKorak: String(st + 1), vReak, vK0: st === 0, vK1: st === 1, vK2: st === 2, vK3: st === 3, vLista: st > 0, bJedna: slikaB(vOpcije[0]), bDve: slikaB(vOpcije[1]), vNaslov: cur.q, vOpcije,
      vSeg: [0, 1, 2, 3].map((i) => ({ bg: i <= st ? '#662D91' : '#E6E0EE' })),
      izb: odg.izb, imaIzb: !!odg.izb,
      vKreni: () => this.setState({ step: 0 }, fok), vNazad: () => this.setState({ step: st - 1 }, fok), vDalje: () => this.setState({ step: 3 }, fok),
      vReset: () => this.setState({ step: 0, hrom: [], hromNe: false, svi: false, oBebe: null, oGod: null, oDabl: null, oPrio: null }, fok),
      vHrom: cur.key === 'oDabl' && odg.oDabl === 'odst', hGlavni: ['13', '18', '21'].map(hb), hOstali: ostali.map(hb), hSvi: odg.svi,
      hNe: { label: T("p447ec1"), ...boja(odg.hromNe), pick: () => this.setState({ hromNe: !odg.hromNe, hrom: [] }) },
      hDrugi: { label: T("p08f578"), ...boja(odg.svi), pick: () => this.setState({ svi: !odg.svi }) }
    };
  }
}
return Strana;
});
