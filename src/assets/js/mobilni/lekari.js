// Ponašanje mobilnog ekrana "lekari". Tekstovi: src/sadrzaj/mobilni/lekari.json (oznaka T)
FHM.strana("lekari", function (Osnova, T, C) {
class Strana extends Osnova {
  componentDidMount() { if (this.cv) this.zaustavi = this.crtajKrv(this.cv, { broj: 12, frag: 4, vel: 17, brzina: 0.7, skala: 0.9 }); }
  componentWillUnmount() { if (this.zaustavi) this.zaustavi(); }
  // Krvna zrnca na <canvas>: crvena krvna zrnca polako plove i okreću se,
  // a među njima svetlucaju sitni delovi DNK (tečna biopsija)
  crtajKrv(cv, o) {
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var ctx = cv.getContext('2d');
  var W = 0, H = 0;
  function fit() { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr)); }
  fit();
  // Unapred nacrtano zrnce: disk sa svetlijim obodom i udubljenim središtem
  function zrnce(obod, sredina, dno, sjaj) {
    var s = 64, c = document.createElement('canvas'); c.width = c.height = s * 2;
    var g = c.getContext('2d');
    var gr = g.createRadialGradient(s, s, s * 0.6, s, s, s); gr.addColorStop(0, sjaj); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, s * 2, s * 2);
    gr = g.createRadialGradient(s, s, 0, s, s, s * 0.78);
    gr.addColorStop(0, dno); gr.addColorStop(0.42, sredina); gr.addColorStop(0.8, obod); gr.addColorStop(0.93, sredina); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(s, s, s * 0.78, 0, Math.PI * 2); g.fill();
    gr = g.createRadialGradient(s - s * 0.3, s - s * 0.34, 0, s - s * 0.3, s - s * 0.34, s * 0.36);
    gr.addColorStop(0, 'rgba(255,235,242,0.32)'); gr.addColorStop(1, 'rgba(255,235,242,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(s, s, s * 0.78, 0, Math.PI * 2); g.fill();
    return c;
  }
  var Z = [zrnce('#D98AA8', '#A9567A', '#6E2C4C', 'rgba(217,138,168,0.16)'), zrnce('#C995C9', '#8E5A97', '#55306A', 'rgba(201,149,201,0.14)')];
  function rnd(a, b) { return a + Math.random() * (b - a); }
  var cel = [], frag = [];
  for (var i = 0; i < o.broj; i++) {
    var d = Math.pow(Math.random(), 1.4);
    cel.push({ x: rnd(0, 1), y: rnd(0.04, 0.96), d: d, r: o.vel * (0.45 + 0.75 * d), v: (6 + 16 * d) * o.brzina, ug: rnd(0, 6.28), vu: rnd(-0.12, 0.12), ob: rnd(0, 6.28), vo: rnd(0.15, 0.4), f: rnd(0, 6.28), k: Math.random() < 0.72 ? 0 : 1 });
  }
  cel.sort(function (a, b) { return a.d - b.d; });
  for (var j = 0; j < o.frag; j++) frag.push({ x: rnd(0, 1), y: rnd(0.08, 0.92), v: rnd(8, 18) * o.brzina, ug: rnd(0, 6.28), vu: rnd(-0.3, 0.3), f: rnd(0, 6.28), l: rnd(10, 16) * o.skala, zl: Math.random() < 0.5 });
  var raf = 0, t0 = performance.now(), stalo = false;
  var mirno = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function crtaj(now) {
    var t = (now - t0) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var span = W + 160;
    for (var i = 0; i < cel.length; i++) {
      var c = cel[i];
      var x = ((c.x * span + t * c.v) % span) - 80, y = c.y * H + Math.sin(t * 0.3 + c.f) * 14 * c.d;
      var nag = Math.abs(Math.cos(c.ob + t * c.vo)) * 0.82 + 0.18;
      var vel = c.r * 2.56;
      ctx.save(); ctx.translate(x, y); ctx.rotate(c.ug + t * c.vu); ctx.scale(1, nag);
      ctx.globalAlpha = 0.22 + 0.6 * c.d;
      ctx.drawImage(Z[c.k], -vel / 2, -vel / 2, vel, vel);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'lighter';
    for (var k = 0; k < frag.length; k++) {
      var p = frag[k];
      var fx = ((p.x * span + t * p.v) % span) - 80, fy = p.y * H + Math.sin(t * 0.5 + p.f) * 10;
      var pul = 0.55 + 0.45 * Math.sin(t * 1.3 + p.f);
      var boja = p.zl ? '240,200,119' : '214,196,240';
      var g = ctx.createRadialGradient(fx, fy, 0, fx, fy, p.l * 1.2);
      g.addColorStop(0, 'rgba(' + boja + ',' + (0.22 * pul).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + boja + ',0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy, p.l * 1.2, 0, 6.283); ctx.fill();
      ctx.save(); ctx.translate(fx, fy); ctx.rotate(p.ug + t * p.vu);
      ctx.lineWidth = 1.1 * o.skala; ctx.lineCap = 'round';
      for (var st = 0; st < 2; st++) {
        ctx.strokeStyle = 'rgba(' + boja + ',' + (0.5 + 0.45 * pul).toFixed(3) + ')';
        ctx.beginPath();
        for (var u = 0; u <= 12; u++) { var sx = -p.l / 2 + p.l * u / 12, sy = Math.sin(u / 12 * 6.283 * 1.5 + st * 3.14) * 2.2 * o.skala; if (u) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy); }
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalCompositeOperation = 'source-over';
    if (!mirno && !stalo) raf = requestAnimationFrame(crtaj);
  }
  var ro = window.ResizeObserver ? new ResizeObserver(function () { fit(); if (mirno) crtaj(t0 + 1500); }) : null;
  if (ro) ro.observe(cv);
  function vidljivost() { if (document.hidden) { cancelAnimationFrame(raf); } else if (!mirno && !stalo) { raf = requestAnimationFrame(crtaj); } }
  document.addEventListener('visibilitychange', vidljivost);
  if (mirno) crtaj(t0 + 1500); else raf = requestAnimationFrame(crtaj);
  return function zaustavi() { stalo = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); document.removeEventListener('visibilitychange', vidljivost); };
  }
  renderVals() { return {
      setPut: FHM.put, setCv: (el) => { this.cv = el; } }; }
}
return Strana;
});
