// Ponašanje mobilnog ekrana "neo". Tekstovi: src/sadrzaj/mobilni/neo.json (oznaka T)
FHM.strana("neo", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) { super(props); this.state = { ans: [null, null, null], flip: false, open: -1 }; }
  renderVals() {
    const qText = [
      T("p093d4f"),
      T("pa0e9a3"),
      T("pbb1e48")
    ];
    const ans = this.state.ans;
    const setA = (i, v) => { const a = ans.slice(); a[i] = a[i] === v ? null : v; this.setState({ ans: a, flip: !this.state.flip }); };
    const on = { bg: '#140B1C', fg: '#FFFFFF', border: '#140B1C' }, off = { bg: '#FFFFFF', fg: '#140B1C', border: '#D8C8A6' };
    const qs = qText.map((t, i) => {
      const y = ans[i] === true, n = ans[i] === false;
      return { n: '0' + (i + 1), text: t,
        yes: () => setA(i, true), no: () => setA(i, false),
        yesPressed: y ? 'true' : 'false', noPressed: n ? 'true' : 'false',
        yesBg: y ? on.bg : off.bg, yesFg: y ? on.fg : off.fg, yesBorder: y ? on.border : off.border,
        noBg: n ? on.bg : off.bg, noFg: n ? on.fg : off.fg, noBorder: n ? on.border : off.border };
    });
    const dark = { bg: '#140B1C', fg: '#FFFFFF', eyebrow: '#D8B878' };
    const soft = { bg: '#F3EBDC', fg: '#140B1C', eyebrow: '#7A5B22' };
    let res;
    if (ans.some((a) => a === null)) {
      const left = ans.filter((a) => a === null).length;
      res = { ...soft, label: T("p9d3b41"), title: T("pa8b58d"), text: T("p6b561e") + left + (left === 1 ? T("p84394c") : T("p048916")), cta: false };
    } else if (ans[0] && ans[1] && ans[2]) {
      res = { ...dark, label: T("pa731ff"), title: T("p03fa07"), text: T("pa4a502"), cta: true };
    } else if (!ans[0]) {
      res = { ...soft, label: T("p332e0b"), title: T("p355366"), text: T("p1f52ec"), cta: true };
    } else if (!ans[1]) {
      res = { ...soft, label: T("p332e0b"), title: T("p1cf676"), text: T("p4e1076"), cta: true };
    } else {
      res = { ...soft, label: T("p05a38c"), title: T("p531561"), text: T("padccc7"), cta: true };
    }
    const faqData = [
      { q: T("p432879"), a: T("pb087de") },
      { q: T("p93580c"), a: T("pa836c0") },
      { q: T("p69e915"), a: T("pd6f3b9") },
      { q: T("p726eb6"), a: T("p03354d") },
      { q: T("pa1f68b"), a: '[formulaciju o bezbednosti i mogućim neželjenim reakcijama potvrditi sa lekarom]' },
      { q: T("p3558f5"), a: T("pce8c25") }
    ];
    const op = this.state.open;
    const faqs = faqData.map((f, i) => ({ ...f, expanded: op === i ? 'true' : 'false', rows: op === i ? '1fr' : '0fr', rot: op === i ? '45deg' : '0deg', toggle: () => this.setState({ open: this.state.open === i ? -1 : i }) }));
    return {
      setPut: FHM.put, qs, res, resCls: this.state.flip ? 'nx-in-b' : 'nx-in-a', faqs };
  }
}
return Strana;
});
