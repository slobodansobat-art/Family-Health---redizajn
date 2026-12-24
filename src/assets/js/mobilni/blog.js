// Ponašanje mobilnog ekrana "blog". Tekstovi: src/sadrzaj/mobilni/blog.json (oznaka T)
FHM.strana("blog", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) { super(props); this.state = { cat: 0, flip: false }; }
  renderVals() {
    const cats = [T("p80a504"), T("pfd2571"), T("p7cae7f"), T("pa61e24"), T("pb7ed50"), T("p1f3d53")], posts = [{"t": T("p3218f8"), "c": T("pfd2571"), "d": T("p9e3f51"), "r": T("p34c2d9"), "x": T("pbcb224"), "real": true}, {"t": T("p0178a1"), "c": T("pfd2571"), "d": T("p9e3f51"), "r": T("pd7faf6"), "x": T("pc0092c"), "real": true}, {"t": T("p3a41bc"), "c": T("pfd2571"), "d": T("p29e9a6"), "r": T("pe54467"), "x": T("p5ad2a5"), "real": true}, {"t": T("pff0c3d"), "c": T("p7cae7f"), "d": "[predlog teme]", "r": T("p9465f6"), "x": T("pf76939"), "real": false}, {"t": T("p06a900"), "c": T("p7cae7f"), "d": "[predlog teme]", "r": T("pd7faf6"), "x": T("p73df09"), "real": false}, {"t": T("p07aa4a"), "c": T("pa61e24"), "d": "[predlog teme]", "r": T("p112619"), "x": T("p46a1d1"), "real": false}, {"t": T("pab936d"), "c": T("pa61e24"), "d": "[predlog teme]", "r": T("pd7faf6"), "x": T("pd815f8"), "real": false}, {"t": T("pbb5ee6"), "c": T("pb7ed50"), "d": T("p92f575"), "r": T("pd7faf6"), "x": T("pdcd4c7"), "real": true}, {"t": T("p7897f9"), "c": T("pb7ed50"), "d": "[predlog teme]", "r": T("p34c2d9"), "x": T("p5bc195"), "real": false}, {"t": T("pd08b7d"), "c": T("p1f3d53"), "d": "[predlog teme]", "r": T("p34c2d9"), "x": T("p460dc7"), "real": false}];
    const ci = this.state.cat;
    const shown = ci === 0 ? posts : posts.filter((p) => p.c === cats[ci]);
    return {
      cats: cats.map((l, i) => ({ label: l, pressed: i === ci ? 'true' : 'false', bg: i === ci ? '#2F1544' : '#FFFFFF', fg: i === ci ? '#FFFFFF' : '#2F1544', border: i === ci ? '#2F1544' : '#DCCDEB', pick: () => { if (this.state.cat !== i) this.setState({ cat: i, flip: !this.state.flip }); } })),
      posts: shown, lCls: this.state.flip ? 'fh-pb' : 'fh-pa'
    };
  }
}
return Strana;
});
