// Ponašanje mobilnog ekrana "privatnost". Tekstovi: src/sadrzaj/mobilni/privatnost.json (oznaka T)
FHM.strana("privatnost", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) { super(props); this.state = { open: 0 }; }
  renderVals() {
    const o = this.state.open;
    const v = {};
    for (let i = 0; i < 10; i++) v['s' + i] = { exp: o === i ? 'true' : 'false', rows: o === i ? '1fr' : '0fr', rot: o === i ? '180deg' : '0deg', toggle: () => this.setState({ open: this.state.open === i ? -1 : i }) };
    return v;
  }
}
return Strana;
});
