// Ponašanje mobilnog ekrana "pocetna". Tekstovi: src/sadrzaj/mobilni/pocetna.json (oznaka T)
FHM.strana("pocetna", function (Osnova, T, C) {
class Strana extends Osnova {
  state = { tab: 't' };
  renderVals() {
    const t = this.state.tab === 't';
    const on = { bg: '#662D91', fg: '#FFFFFF', sh: 'none' }, off = { bg: 'transparent', fg: '#2F1544', sh: 'none' };
    const a = t ? on : off, b = t ? off : on;
    return {
      jeT: t, jeO: !t,
      izaberiT: () => this.setState({ tab: 't' }), izaberiO: () => this.setState({ tab: 'o' }),
      izaberiTPressed: t ? 'true' : 'false', izaberiOPressed: t ? 'false' : 'true',
      izaberiTBg: a.bg, izaberiTFg: a.fg, izaberiTSh: a.sh, izaberiOBg: b.bg, izaberiOFg: b.fg, izaberiOSh: b.sh
    };
  }
}
return Strana;
});
