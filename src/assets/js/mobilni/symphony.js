// Ponašanje mobilnog ekrana "symphony". Tekstovi: src/sadrzaj/mobilni/symphony.json (oznaka T)
FHM.strana("symphony", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) { super(props); this.state = { mode: 0, open: -1, sflip: false }; }
  renderVals() {
    const sizes = { '1': 248, '2': 242, '3': 198, '4': 190, '5': 181, '6': 171, '7': 159, '8': 145, '9': 138, '10': 134, '11': 135, '12': 133, '13': 114, '14': 107, '15': 102, '16': 90, '17': 83, '18': 80, '19': 59, '20': 64, '21': 47, '22': 51, 'X': 156, 'Y': 57 };
    const modeData = [
      { label: T("p2a75d6"), on: Object.keys(sizes), mark: [], col: '#662D91', summary: T("p47d643"), extra: T("pa8e9e0") },
      { label: T("p76ba2a"), on: ['13', '18', '21'], mark: [], col: '#662D91', summary: T("pe93d16"), extra: T("p2d69e9") },
      { label: T("p5a94c4"), on: ['X', 'Y'], mark: [], col: '#662D91', summary: T("pdd39dc"), extra: T("p38f2b2") },
      { label: T("pce7821"), on: Object.keys(sizes), mark: Object.keys(sizes), col: '#662D91', summary: T("p183201"), extra: T("p8bf61e") }
    ];
    const mi = this.state.mode;
    const md = modeData[mi];
    const modes = modeData.map((m, i) => ({
      label: m.label,
      pressed: i === mi ? 'true' : 'false',
      bg: i === mi ? m.col : 'transparent',
      fg: i === mi ? '#FFFFFF' : '#2F1544',
      pick: () => { if (this.state.mode !== i) this.setState({ mode: i, sflip: !this.state.sflip }); }
    }));
    // Kompaktna mreža: 12 kolona x 2 reda, najviši hromozom 60 px
    const chroms = Object.keys(sizes).map((n) => {
      const on = md.on.includes(n);
      return { n, h: Math.round(10 + sizes[n] * 0.2) + 'px', rez: Math.round((10 + sizes[n] * 0.2) * 0.45) + 'px', col: on ? md.col : '#E3DCEB', lab: on ? md.col : '#6E6680', mark: md.mark.includes(n), par: n !== 'X' && n !== 'Y' };
    });
    const low = '#1F7A6E';
    const report = [
      { k: T("p7d9e48"), v: T("p54c156"), col: low },
      { k: T("pfe6c09"), v: T("p54c156"), col: low },
      { k: T("p8d27aa"), v: T("p54c156"), col: low },
      { k: T("pd48461"), v: T("p54c156"), col: low },
      { k: T("p8e7927"), v: T("pc61c57"), col: low },
      { k: T("p7cbe3c"), v: T("p07cc66"), col: low },
      { k: T("p524a70"), v: T("p861e97"), col: '#662D91' }
    ];
    const faqData = [
      { q: T("p8c6ab0"), a: T("p92220a") },
      { q: T("p6d580d"), a: T("pb08df1") },
      { q: T("pc1bb43"), a: T("pa7714e") },
      { q: T("p851a54"), a: T("p205977") },
      { q: T("p095562"), a: T("pf1c1e5") },
      { q: T("paadf8b"), a: T("p0214f7") }
    ];
    const op = this.state.open;
    const faqs = faqData.map((f, i) => ({
      q: f.q, a: f.a,
      expanded: i === op ? 'true' : 'false',
      rows: i === op ? '1fr' : '0fr',
      rot: i === op ? '45deg' : '0deg',
      toggle: () => this.setState({ open: this.state.open === i ? -1 : i })
    }));
    return {
      setPut: FHM.put,
      modes, chroms, report, faqA: faqs.slice(0, 4), faqB: faqs.slice(4),
      summary: md.summary, extra: md.extra, accent: md.col,
      sumCls: this.state.sflip ? 'fh-pb' : 'fh-pa',
      karyoLabel: md.label + ': ' + md.summary,
      paketText: T("p954e89"), yes: true
    };
  }
}
return Strana;
});
