// Ponašanje mobilnog ekrana "kontakt". Tekstovi: src/sadrzaj/mobilni/kontakt.json (oznaka T)
FHM.strana("kontakt", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) { super(props); let topic = -1; try { const h = (window.location.hash || '').slice(1); topic = ['onko', 'prenatal', 'maticne', 'drugo'].indexOf(h); } catch (e) {} this.state = { topic, flip: false }; }
  renderVals() {
    const defs = [
      { label: T("pb7ed50"), hint: T("p5b8f10") },
      { label: T("p591e86"), hint: T("pc72cca") },
      { label: T("pa61e24"), hint: T("p196f74") },
      { label: T("pfe5b61"), hint: T("pa5fd0e") }
    ];
    const ti = this.state.topic;
    const topics = defs.map((d, i) => ({ label: d.label, pressed: i === ti ? 'true' : 'false', bg: i === ti ? '#FFFFFF' : 'transparent', fg: i === ti ? '#662D91' : '#FFFFFF', pick: () => { if (this.state.topic !== i) this.setState({ topic: i, flip: !this.state.flip }); } }));
    return { yes: true, topics, topicLabel: ti < 0 ? '' : defs[ti].label, tHint: ti < 0 ? T("p00b89a") : defs[ti].hint, tCls: this.state.flip ? 'fh-pb' : 'fh-pa', isOnko: ti === 0, isPren: ti === 1, isMc: ti === 2, isOther: ti === 3 };
  }
}
return Strana;
});
