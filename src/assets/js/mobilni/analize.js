// Ponašanje mobilnog ekrana "analize". Tekstovi: src/sadrzaj/mobilni/analize.json (oznaka T)
FHM.strana("analize", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) {
    super(props);
    // Link sa druge stranice može da preselektuje filter: /onkogenetika/analize/#cilj-pra
    let goal = 'all';
    try { const m = (window.location.hash || '').match(/cilj-([a-z]+)/); if (m && ['ter', 'bez', 'pra', 'nas', 'imu', 'tum'].includes(m[1])) goal = m[1]; } catch (e) {}
    this.state = { goal, sample: 'all', query: '' };
  }
  componentDidMount() { if (this.cv) this.zaustaviDNK = this.crtajDNK(this.cv, { R: 25, cx: 0.5, cy: 0.5, duzina: 3.2, zavoja: 4.6, nagib: 1.47, brzina: 0.28, korak: 2.4, rb: 3, bokeh: 8, iskre: 16, mut: [9, 24] }); }
  componentWillUnmount() { if (this.zaustaviDNK) this.zaustaviDNK(); }
  // DNK lanac na <canvas>: verzija za onkogenetiku (lavanda i ruža, sporija,
  // pojedini parovi baza tiho zasvetle toplom bojom kao "mutacija")
  crtajDNK(cv, o) {
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var ctx = cv.getContext('2d');
  var W = 0, H = 0;
  function fit() { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr)); }
  fit();
  function kugla(svetlo, sredina, senka, sjaj) {
    var s = 64, c = document.createElement('canvas'); c.width = c.height = s * 2;
    var g = c.getContext('2d');
    var gr = g.createRadialGradient(s, s, s * 0.3, s, s, s); gr.addColorStop(0, sjaj); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, s * 2, s * 2);
    gr = g.createRadialGradient(s - s * 0.16, s - s * 0.16, s * 0.03, s, s, s * 0.42);
    gr.addColorStop(0, svetlo); gr.addColorStop(0.5, sredina); gr.addColorStop(1, senka);
    g.fillStyle = gr; g.beginPath(); g.arc(s, s, s * 0.42, 0, Math.PI * 2); g.fill();
    return c;
  }
  var K = {
    a: kugla('#FFFFFF', '#D6C8EA', '#6E4A99', 'rgba(197,181,217,0.28)'),
    b: kugla('#FFF6F9', '#E6C2D3', '#7A3D63', 'rgba(230,194,211,0.24)'),
    pa: kugla('#F7F0FF', '#B790DD', '#4E2477', 'rgba(162,123,201,0.20)'),
    pb: kugla('#FFF2F7', '#D6A1BC', '#6A2C52', 'rgba(214,161,188,0.18)'),
    m: kugla('#FFFBEF', '#F0C877', '#9A6A1E', 'rgba(240,200,119,0.50)')
  };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  var bokeh = [], iskre = [];
  for (var i = 0; i < o.bokeh; i++) bokeh.push({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(4, 20), a: rnd(0.04, 0.11), v: rnd(3, 8), f: rnd(0, 6.28), roza: Math.random() < 0.4 });
  for (var j = 0; j < o.iskre; j++) iskre.push({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(0.6, 1.5), v: rnd(2, 6), f: rnd(0, 6.28), s: rnd(0.5, 1.4) });
  var raf = 0, t0 = performance.now(), stalo = false;
  var mirno = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function crtaj(now) {
    var t = (now - t0) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < bokeh.length; i++) {
      var b = bokeh[i]; var y = ((b.y * H - t * b.v) % (H + 60) + H + 60) % (H + 60) - 30; var x = b.x * W + Math.sin(t * 0.25 + b.f) * 10;
      var g = ctx.createRadialGradient(x, y, 0, x, y, b.r);
      g.addColorStop(0, b.roza ? 'rgba(230,194,211,' + b.a + ')' : 'rgba(197,181,217,' + b.a + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, b.r, 0, 6.283); ctx.fill();
    }
    var pts = [];
    for (var k = 0; k < iskre.length; k++) {
      var p = iskre[k]; var py = ((p.y * H - t * p.v) % (H + 20) + H + 20) % (H + 20) - 10; var px = p.x * W + Math.sin(t * 0.2 + p.f) * 6;
      var al = 0.2 + 0.45 * (0.5 + 0.5 * Math.sin(t * p.s + p.f)); pts.push([px, py]);
      ctx.fillStyle = 'rgba(255,255,255,' + al.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(px, py, p.r, 0, 6.283); ctx.fill();
    }
    ctx.lineWidth = 0.6;
    for (var m = 0; m < pts.length; m++) for (var n = m + 1; n < pts.length; n++) {
      var dx = pts[m][0] - pts[n][0], dy = pts[m][1] - pts[n][1], d2 = dx * dx + dy * dy;
      if (d2 < 5600) { ctx.strokeStyle = 'rgba(220,208,232,' + (0.12 * (1 - d2 / 5600)).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(pts[m][0], pts[m][1]); ctx.lineTo(pts[n][0], pts[n][1]); ctx.stroke(); }
    }
    ctx.globalCompositeOperation = 'source-over';
    var L = H * o.duzina, P = L / o.zavoja, R = o.R, al2 = o.nagib;
    var dX = Math.sin(al2), dY = Math.cos(al2), nX = Math.cos(al2), nY = -Math.sin(al2);
    // Lanac uvek staje ceo u svoj okvir, bez obzira na visinu i širinu uvoda (nikad nije odsečen)
    var ivica = R + o.rb * 2.5;
    L = Math.min(L, (W - 2 * ivica - 8) / Math.max(Math.abs(dX), 0.05), (H - 2 * ivica - 8) / Math.max(Math.abs(dY), 0.05));
    var hx = Math.abs(dX) * L / 2 + ivica, hy = Math.abs(dY) * L / 2 + ivica;
    var cx = Math.min(Math.max(W * o.cx, hx), W - hx), cy = Math.min(Math.max(H * o.cy, hy), H - hy);
    var x0 = cx - dX * L / 2, y0 = cy - dY * L / 2;
    var w = t * o.brzina, zleb = 2.35;
    var puls = 0.7 + 0.3 * Math.sin(t * 1.4);
    var stvari = [];
    function tacka(s, faza) {
      var f = 2 * Math.PI * s / P + w + faza; var lat = R * Math.cos(f), z = Math.sin(f);
      return { x: x0 + dX * s + nX * lat, y: y0 + dY * s + nY * lat, z: z };
    }
    function dubina(z) { return 0.62 + 0.38 * (z + 1) / 2; }
    for (var s = 0; s <= L; s += o.korak) {
      var A = tacka(s, 0), B = tacka(s, zleb);
      stvari.push({ z: A.z, k: K.a, x: A.x, y: A.y, r: o.rb * dubina(A.z), a: 0.3 + 0.7 * (A.z + 1) / 2 });
      stvari.push({ z: B.z, k: K.b, x: B.x, y: B.y, r: o.rb * dubina(B.z), a: 0.3 + 0.7 * (B.z + 1) / 2 });
    }
    var korakBaza = P / 10.5, pi = 0;
    for (var s2 = korakBaza / 2; s2 < L; s2 += korakBaza, pi++) {
      var A2 = tacka(s2, 0), B2 = tacka(s2, zleb);
      var mut = o.mut.indexOf(pi) !== -1;
      for (var q = 1; q <= 6; q++) {
        var u = q / 7, z = A2.z + (B2.z - A2.z) * u;
        stvari.push({ z: z - 0.05, k: mut ? K.m : (u < 0.5 ? K.pa : K.pb), x: A2.x + (B2.x - A2.x) * u, y: A2.y + (B2.y - A2.y) * u, r: o.rb * (mut ? 0.8 : 0.68) * dubina(z), a: (0.25 + 0.6 * (z + 1) / 2) * (mut ? 0.55 + 0.45 * puls : 1), sp: true });
      }
      stvari.push({ z: (A2.z + B2.z) / 2 - 0.1, linija: true, A: A2, B: B2, mut: mut });
    }
    stvari.sort(function (p, q) { return p.z - q.z; });
    for (var i2 = 0; i2 < stvari.length; i2++) {
      var e = stvari[i2];
      if (e.linija) {
        var gl = ctx.createLinearGradient(e.A.x, e.A.y, e.B.x, e.B.y);
        var aa = 0.2 + 0.42 * (e.z + 1) / 2;
        if (e.mut) { var am = aa * (0.6 + 0.5 * puls); gl.addColorStop(0, 'rgba(240,200,119,' + am + ')'); gl.addColorStop(0.5, 'rgba(255,240,205,' + am + ')'); gl.addColorStop(1, 'rgba(240,200,119,' + am + ')'); }
        else { gl.addColorStop(0, 'rgba(197,170,230,' + aa + ')'); gl.addColorStop(0.5, 'rgba(255,255,255,' + aa * 0.55 + ')'); gl.addColorStop(1, 'rgba(222,170,196,' + aa + ')'); }
        ctx.strokeStyle = gl; ctx.lineWidth = o.rb * 1.05 * dubina(e.z); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(e.A.x, e.A.y); ctx.lineTo(e.B.x, e.B.y); ctx.stroke();
      } else {
        var vel = e.r / 0.42 * 2; ctx.globalAlpha = Math.min(1, e.a);
        ctx.drawImage(e.k, e.x - vel / 2, e.y - vel / 2, vel, vel);
        ctx.globalAlpha = 1;
      }
    }
    if (!mirno && !stalo) raf = requestAnimationFrame(crtaj);
  }
  var ro = window.ResizeObserver ? new ResizeObserver(function () { fit(); if (mirno) crtaj(t0 + 1500); }) : null;
  if (ro) ro.observe(cv);
  function vidljivost() { if (document.hidden) { cancelAnimationFrame(raf); } else if (!mirno && !stalo) { raf = requestAnimationFrame(crtaj); } }
  document.addEventListener('visibilitychange', vidljivost);
  if (mirno) crtaj(t0 + 1500); else raf = requestAnimationFrame(crtaj);
  return function zaustavi() { stalo = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); document.removeEventListener('visibilitychange', vidljivost); };
  }
  renderVals() {
    const goalDefs = [
      ['all', T("p80a504")], ['ter', T("pdb38ff")], ['bez', T("pb979e4")], ['pra', T("p357d0d")],
      ['nas', T("p91e289")], ['imu', T("p97e343")], ['tum', T("p16d1b2")]
    ];
    const goalName = Object.fromEntries(goalDefs);
    const data = [
      { name: 'Cancer Precision', goals: ['ter'], what: T("p2cb6b7"), tissue: true, blood: true, sample: T("pef3433"), time: T("p49e459"), page: '/onkogenetika/analize/cancer-precision/' },
      { name: 'Cancer Essential', goals: ['ter'], what: T("p2392ab"), tissue: true, blood: false, sample: T("pe91bba"), time: T("pb01ec1"), page: '/onkogenetika/analize/cancer-essential/' },
      { name: T("p0cdda3"), goals: ['ter'], what: T("p3d8a94"), tissue: true, blood: true, sample: T("pef3433"), time: T("p49e459"), page: '/onkogenetika/analize/cancer-precision/#double-best' },
      { name: 'Cancer Detect', goals: ['bez', 'pra'], what: T("p9d31b0"), tissue: false, blood: true, sample: T("p2f3d83"), time: T("p49e459"), page: '/onkogenetika/analize/cancer-detect/' },
      { name: 'MRD praćenje', goals: ['pra'], what: T("pfb5663"), tissue: true, blood: true, sample: T("p3226bf"), time: T("pbbdc8d"), page: '/onkogenetika/analize/mrd-pracenje/' },
      { name: 'Nasledni tumori, genetski panel', goals: ['nas'], what: T("p013f8b"), tissue: false, blood: true, sample: T("p4f97bb"), time: '[potvrditi]' },
      { name: 'Cancer Neo', goals: ['imu'], what: T("p797ade"), tissue: true, blood: true, sample: T("pef3433"), time: T("p49e459"), page: '/onkogenetika/cancer-neo/' },
      { name: 'Cancer Advice', goals: ['tum'], what: T("pd8e2e5"), tissue: false, blood: false, sample: T("p98b242"), time: T("p3b4eb3"), page: '/onkogenetika/analize/cancer-advice/' },
      { name: T("p540201"), goals: ['ter'], what: T("p2e938b"), tissue: true, blood: false, sample: T("pbacf29"), time: '[potvrditi]' }
    ];
    const { goal, sample } = this.state;
    const bezKv = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'dj');
    // Pretraga: bez kvačica, po delu reči (dojke = dojka), i po organima i vrsti analize
    const KLJ = { 'Cancer Precision': T("p32f560"), 'Cancer Essential': T("p3c1b94"), 'Cancer Detect': T("p1c8124"), 'MRD praćenje': T("p5de565"), 'Cancer Neo': T("pb8ad0f"), 'Cancer Advice': T("pfb113b"), 'Nasledni tumori, genetski panel': T("p1d6f15") };
    const reci = bezKv(this.state.query).split(/[^a-z0-9]+/).filter(Boolean).map((x) => x.length > 4 ? x.slice(0, -1) : x);
    const pogodak = (d) => { const h = bezKv(d.name + ' ' + d.what + ' ' + d.sample + ' ' + d.goals.map((g) => goalName[g]).join(' ') + ' ' + (KLJ[d.name] || '')).split(/[^a-z0-9]+/); return reci.every((x) => h.some((y) => y.startsWith(x))); };
    const shown = data.filter((d) =>
      (goal === 'all' || d.goals.includes(goal)) &&
      (sample === 'all' || (sample === 'tk' ? d.tissue : d.blood)) &&
      pogodak(d)
    );
    const tests = shown.map((d) => ({
      ...d, goalLabel: goalName[d.goals[0]], premium: !!d.premium,
      hasPage: !!d.page, noPage: !d.page, page: d.page || '#kontakt',
      bg: d.premium ? '#FAF7F2' : '#FFFFFF', border: d.premium ? '#D8B878' : '#E6DCF0', line: d.premium ? '#EADFC8' : '#ECE6F2',
      btnBg: d.premium ? '#140B1C' : '#662D91', btnFg: d.premium ? '#F3E6C8' : '#FFFFFF'
    }));
    const chip = (on) => ({ pressed: on ? 'true' : 'false', bg: on ? '#2F1544' : '#FFFFFF', fg: on ? '#FFFFFF' : '#2F1544', border: on ? '#2F1544' : '#DCCDEB' });
    const goals = goalDefs.map(([k, label]) => ({ label, ...chip(goal === k), pick: () => { if (this.state.goal !== k) this.setState({ goal: k }); } }));
    const samples = [['all', T("p2a75d6")], ['tk', T("pfaed3f")], ['kr', T("p4f97bb")]].map(([k, label]) => ({ label, ...chip(sample === k), pick: () => { if (this.state.sample !== k) this.setState({ sample: k }); } }));
    const n = tests.length;
    return {
      setCv: (el) => { this.cv = el; },
      goals, samples, tests, none: n === 0, query: this.state.query,
      countText: T("p15d39c") + n + T("p597065") + data.length + T("p7495d8"),
      setQuery: (e) => this.setState({ query: e.target.value }),
      reset: () => this.setState({ goal: 'all', sample: 'all', query: '' })
    };
  }
}
return Strana;
});
