// Ponašanje mobilnog ekrana "precision". Tekstovi: src/sadrzaj/mobilni/precision.json (oznaka T)
FHM.strana("precision", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) {
    super(props);
    this.state = { view: 'pac', pkStep: 0, flip: false };
  }
  componentDidMount() { if (this.cv) this.zaustavi = this.crtajNiz(this.cv, { parova: 4, slovo: 13, brzina: 0.8, od: 0.2 }); }
  componentWillUnmount() { if (this.zaustavi) this.zaustavi(); }
  // Poređenje genetskog zapisa na <canvas>: parovi redova (zdravo tkivo iznad, tumor ispod)
  // polako klize; gde se slova razlikuju, slovo tumora zasvetli, a nišan se zaključa na njega
  crtajNiz(cv, o) {
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var ctx = cv.getContext('2d');
  var W = 0, H = 0;
  function fit() { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr)); }
  fit();
  var B = 'ACGT', N = 72;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  var parovi = [];
  for (var p = 0; p < o.parova; p++) {
    var d = p % 2 ? rnd(0.25, 0.55) : rnd(0.65, 1);
    var zd = [], tu = [], mu = {};
    for (var i = 0; i < N; i++) zd.push(B[Math.floor(Math.random() * 4)]);
    for (var j = 0; j < N; j++) tu.push(zd[j]);
    var broj = 2 + Math.floor(Math.random() * 2);
    for (var m = 0; m < broj; m++) { var k = Math.floor(rnd(2, N - 2)); var nb = B[(B.indexOf(zd[k]) + 1 + Math.floor(Math.random() * 3)) % 4]; tu[k] = nb; mu[k] = true; }
    parovi.push({ zd: zd, tu: tu, mu: mu, d: d, v: o.brzina * (6 + 8 * d), f: rnd(0, 1) });
  }
  var nisan = null, sledeci = 0.8;
  var raf = 0, t0 = performance.now(), stalo = false;
  var mirno = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function crtaj(now) {
    var t = (now - t0) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    var red = H / (o.parova + 0.4), mete = [];
    for (var p = 0; p < parovi.length; p++) {
      var pr = parovi[p];
      var vel = o.slovo * (0.7 + 0.45 * pr.d), korak = vel * 1.45, duz = N * korak;
      var y0 = red * (p + 0.7), razmak = vel * 1.35;
      var pom = (pr.f * duz + t * pr.v) % duz;
      ctx.font = '500 ' + vel.toFixed(1) + "px 'IBM Plex Sans', system-ui, sans-serif";
      for (var i = 0; i < N; i++) {
        var x = ((i * korak - pom) % duz + duz) % duz - korak;
        if (x < -korak || x > W + korak) continue;
        var a = (0.09 + 0.25 * pr.d);
        if (pr.mu[i]) {
          var sj = 0.65 + 0.35 * Math.sin(t * 1.5 + i);
          ctx.strokeStyle = 'rgba(240,200,119,' + (0.35 * sj).toFixed(3) + ')'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x, y0 + vel * 0.55); ctx.lineTo(x, y0 + razmak - vel * 0.55); ctx.stroke();
          var g = ctx.createRadialGradient(x, y0 + razmak, 0, x, y0 + razmak, vel * 1.4);
          g.addColorStop(0, 'rgba(240,200,119,' + (0.32 * sj * pr.d).toFixed(3) + ')'); g.addColorStop(1, 'rgba(240,200,119,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y0 + razmak, vel * 1.4, 0, 6.283); ctx.fill();
          ctx.fillStyle = 'rgba(220,208,232,' + Math.min(1, a + 0.15).toFixed(3) + ')'; ctx.fillText(pr.zd[i], x, y0);
          ctx.fillStyle = 'rgba(246,214,148,' + Math.min(1, 0.55 + 0.45 * pr.d).toFixed(3) + ')'; ctx.fillText(pr.tu[i], x, y0 + razmak);
          if (pr.d > 0.55) mete.push({ p: p, i: i, x: x, y: y0 + razmak, vel: vel });
        } else {
          ctx.fillStyle = 'rgba(197,181,217,' + a.toFixed(3) + ')'; ctx.fillText(pr.zd[i], x, y0);
          ctx.fillStyle = 'rgba(222,178,202,' + a.toFixed(3) + ')'; ctx.fillText(pr.tu[i], x, y0 + razmak);
        }
      }
    }
    // Nišan: bira mutaciju u sredini okvira, zaključa se na nju, pa prelazi na sledeću
    if (nisan) {
      var cilj = null;
      for (var c = 0; c < mete.length; c++) if (mete[c].p === nisan.p && mete[c].i === nisan.i) cilj = mete[c];
      if (!cilj || t - nisan.t > 3.4 || cilj.x < W * 0.08) nisan = null;
      else {
        var s = Math.min(1, (t - nisan.t) / 0.9), e = 1 - Math.pow(1 - s, 3);
        var izlaz = Math.max(0, (t - nisan.t - 2.8) / 0.6);
        var rr = cilj.vel * (2.6 - 1.4 * e), al = (0.25 + 0.6 * e) * (1 - izlaz);
        ctx.strokeStyle = 'rgba(255,236,196,' + al.toFixed(3) + ')'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(cilj.x, cilj.y, rr, 0, 6.283); ctx.stroke();
        ctx.beginPath();
        for (var q = 0; q < 4; q++) { var u = q * Math.PI / 2; ctx.moveTo(cilj.x + Math.cos(u) * (rr + 3), cilj.y + Math.sin(u) * (rr + 3)); ctx.lineTo(cilj.x + Math.cos(u) * (rr + 9), cilj.y + Math.sin(u) * (rr + 9)); }
        ctx.stroke();
      }
    }
    if (!nisan && t > sledeci) {
      var kand = mete.filter(function (m) { return m.x > W * (o.od || 0.3) && m.x < W * 0.86; });
      if (kand.length) { var iz = kand[Math.floor(Math.random() * kand.length)]; nisan = { p: iz.p, i: iz.i, t: t }; sledeci = t + 4.2; }
    }
    if (!mirno && !stalo) raf = requestAnimationFrame(crtaj);
  }
  var ro = window.ResizeObserver ? new ResizeObserver(function () { fit(); if (mirno) crtaj(t0 + 2600); }) : null;
  if (ro) ro.observe(cv);
  function vidljivost() { if (document.hidden) { cancelAnimationFrame(raf); } else if (!mirno && !stalo) { raf = requestAnimationFrame(crtaj); } }
  document.addEventListener('visibilitychange', vidljivost);
  if (mirno) { crtaj(t0 + 1000); crtaj(t0 + 2600); } else raf = requestAnimationFrame(crtaj);
  return function zaustavi() { stalo = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); document.removeEventListener('visibilitychange', vidljivost); };
  }
  renderVals() {
    const pkData = [{"title": T("p9ee819"), "sub": T("p1111f9"), "head": T("p9ec2d2"), "text": T("pac466f"), "facts": [T("pe80a99"), T("p884825")], "ic": "nalaz"}, {"title": T("p892982"), "sub": T("pf2b19b"), "head": T("pc7bea1"), "text": T("pf050f2"), "facts": [T("p6684ab"), T("p1bb163")], "ic": "tkivo"}, {"title": T("pd28bf0"), "sub": T("p168ebd"), "head": T("p4c9ca7"), "text": T("pfd350f"), "facts": [T("p65872d"), T("pf7bd7c")], "ic": "krv"}, {"title": T("pf01373"), "sub": T("pdb81ed"), "head": T("pa1fba8"), "text": T("pad4a86"), "facts": [T("p41477f"), T("p5af79d")], "ic": "izvestaj"}];
    const stepAcc = (data, key) => {
      const cur = this.state[key];
      return data.map((d, i) => {
        const on = cur === i, done = cur >= 0 && i <= cur;
        return {
          n: i + 1, tot: data.length, title: d.title, sub: d.sub, head: d.head, text: d.text, f0: d.facts[0], f1: d.facts[1],
          exp: on ? 'true' : 'false', rows: on ? '1fr' : '0fr', vis: on ? 'visible' : 'hidden', rot: on ? '180deg' : '0deg',
          dotBg: done ? '#662D91' : '#FFFFFF', dotFg: done ? '#FFFFFF' : '#662D91', dotBorder: done ? '#662D91' : '#E6DCF0',
          titleColor: on ? '#2F1544' : '#4B5363',
          hasNext: i < data.length - 1, last: i === data.length - 1,
          toggle: () => this.setState({ [key]: this.state[key] === i ? -1 : i }),
          next: () => this.setState({ [key]: Math.min(data.length - 1, i + 1) })
        };
      });
    };
    const pac = this.state.view === 'pac';
    const tab = (on) => ({ sel: on ? 'true' : 'false', bg: on ? '#662D91' : 'transparent', fg: on ? '#662D91' : '#5E5870' });
    return {
      fhTab: (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const t = Array.from(e.currentTarget.querySelectorAll('[role=tab]')), n = t[(t.indexOf(document.activeElement) + d + t.length) % t.length]; if (n) { n.focus(); n.click(); } },
      setCv: (el) => { this.cv = el; },
      pkSteps: stepAcc(pkData, 'pkStep'),
      isPac: pac, isLek: !pac,
      tabPac: tab(pac), tabLek: tab(!pac),
      panelLabel: pac ? T("p009de8") : T("p1f6005"),
      viewCls: this.state.flip ? 'fh-pb' : 'fh-pa',
      showPac: () => { if (!pac) this.setState({ view: 'pac', flip: !this.state.flip }); },
      showLek: () => { if (pac) this.setState({ view: 'lek', flip: !this.state.flip }); }
    };
  }
}
return Strana;
});
