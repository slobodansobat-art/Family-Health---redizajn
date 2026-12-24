// Ponašanje mobilnog ekrana "harmony". Tekstovi: src/sadrzaj/mobilni/harmony.json (oznaka T)
FHM.strana("harmony", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) { super(props); this.state = { pack: 1, step: -1, r: 0, rflip: false, open: -1 }; }
  renderVals() {
    const eur = (n) => { const s = (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); return (s.endsWith(',00') ? s.slice(0, -3) : s) + ' €'; };
    const data = [
      { name: T("pe644f1"), price: C.cenaTrio, desc: T("p7899f0") },
      { name: T("p3ffda0"), price: C.cenaKvartet, desc: T("p434a58") }, { name: T("p32ba78"), price: C.cenaPlus, desc: T("pcd99f2") }
    ];
    const pk = this.state.pack;
    const packs = data.map((d, i) => ({ name: d.name, desc: d.desc, price: eur(d.price), pressed: i === pk ? 'true' : 'false', bg: i === pk ? '#EEF7F5' : '#FFFFFF', border: i === pk ? '#1F7A6E' : '#D5E9E4', dot: i === pk ? '#1F7A6E' : 'transparent', pick: () => { if (this.state.pack !== i) this.setState({ pack: i }); } }));
    const sd = [
      { title: T("pbb1521"), text: T("pdbce10") },
      { title: T("pd28bf0"), text: T("p06963c") },
      { title: T("p83575c"), text: T("p5e961d") },
      { title: T("p0a87a6"), text: T("pcb4356") }
    ];
    const st = this.state.step;
    const steps = sd.map((d, i) => ({ n: i + 1, title: d.title, text: d.text, expanded: i === st ? 'true' : 'false', rows: i === st ? '1fr' : '0fr', rot: i === st ? '45deg' : '0deg', dotBg: i <= st ? '#1F7A6E' : '#FFFFFF', dotFg: i <= st ? '#FFFFFF' : '#1F7A6E', toggle: () => this.setState({ step: this.state.step === i ? -1 : i }) }));
    const resData = [
      { label: T("p54c156"), title: T("p54c156"), text: T("p2d27d4"), next: T("p8690aa") },
      { label: T("p726e30"), title: T("p726e30"), text: T("p6115f8"), next: T("p7fab7b") },
      { label: T("pf91d23"), title: T("pf91d23"), text: T("p54a788"), next: T("p76c5f9") }
    ];
    const ri = this.state.r;
    const res = resData.map((r, i) => ({ label: r.label, sel: i === ri ? 'true' : 'false', bg: i === ri ? '#1F7A6E' : 'transparent', fg: i === ri ? '#FFFFFF' : '#17463F', pick: () => { if (this.state.r !== i) this.setState({ r: i, rflip: !this.state.rflip }); } }));
    const faqData = [
      { q: T("pe4e30e"), a: T("p0123a1") },
      { q: T("p7a159d"), a: T("p4352d3") },
      { q: T("paadf8b"), a: T("pc358fb") },
      { q: T("p1ffd56"), a: T("pa5140e") },
      { q: T("p15997a"), a: T("p76c7db") },
      { q: T("peca4d8"), a: T("p4c4ab7") },
      { q: T("pc1bb43"), a: T("p42944a") },
      { q: T("pe9d4f3"), a: T("p358b7c") }
    ];
    const op = this.state.open;
    const faqs = faqData.map((f, i) => ({ q: f.q, a: f.a, exp: op === i ? 'true' : 'false', rows: op === i ? '1fr' : '0fr', rot: op === i ? '45deg' : '0deg', toggle: () => this.setState({ open: this.state.open === i ? -1 : i }) }));
    return {
      setPut: FHM.put, packs, rate: eur(data[pk].price / 3), selFull: T("p9bd5b4") + data[pk].name, steps, res, rc: resData[ri], yes: true, faqA: faqs.slice(0, 4), faqB: faqs.slice(4), rCls: this.state.rflip ? 'fh-pb' : 'fh-pa', faqs };
  }
}
return Strana;
});
