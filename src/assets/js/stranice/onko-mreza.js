/* =============================================================================
   ONKO MREŽA: animacija u uvodu Onkogenetike i na početnoj, nacrtana na <canvas>
   -----------------------------------------------------------------------------
   Belo jezgro, niti i tačke koje se izviju iz sredine; zatim prsten polako
   prelazi sa tačke na tačku. T = x, y, veličina, boja, ima li nit.
   Isti crtež je na kanvasu (desktop i mobilni). Kad je u uređaju uključeno
   "smanji pokrete", prikazuje se mirna slika.
   Oznake: src/_includes/sekcije/onkogenetika/hero.njk i pocetna/hero.njk
   (data-onko-mreza). Na početnoj ponovni ulazak pokreće pocetna.js.
   ========================================================================== */
(function () {
  "use strict";
  var cv = document.querySelector("[data-onko-mreza]");
  if (!cv || !cv.getContext) return;

  function crtajMrezu(cv) {
    var T = [[-41,74,2,1,1],[137,53,2,1,1],[-1,160,2,0,1],[-109,-117,2,0,1],[34,164,3,0,1],[82,73,3,1,1],[-63,-20,2,0,1],[-191,-41,6,0,1],[-2,81,3,1,1],[127,-129,4,0,1],[-168,93,3,3,1],[-93,-168,9,0,1],[-132,-89,6,1,1],[-172,27,2,0,1],[-132,115,2,2,1],[52,33,4,3,1],[125,-72,3,2,1],[-50,-110,3,3,1],[17,104,6,0,1],[130,2,4,0,1],[-54,-142,9,1,1],[41,-209,7,2,1],[142,107,2,3,1],[-62,33,9,1,1],[51,61,4,0,1],[39,124,4,0,1],[97,98,6,2,1],[113,142,4,3,1],[62,217,4,2,1],[-70,76,7,0,1],[-149,-129,3,3,1],[18,142,4,1,1],[-90,7,9,0,1],[-20,-116,4,1,1],[-120,25,6,0,1],[0,-141,3,2,1],[174,-60,6,3,1],[29,77,3,0,1],[126,170,6,0,1],[139,-154,3,1,1],[-192,0,4,0,1],[174,71,6,0,1],[50,-52,3,0,0],[26,-162,3,2,0],[-24,-154,4,0,0],[125,89,3,3,0],[162,-26,3,0,0],[53,-137,3,0,0],[78,-59,6,2,0],[-19,62,3,0,0],[-47,-82,5,0,0],[47,97,4,1,0],[214,91,3,1,0],[190,46,4,3,0],[-102,-201,5,2,0],[159,-132,7,0,0]];
    var dpr = 2, ctx = cv.getContext('2d'), W = 0, H = 0;
    function fit() { dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3); W = cv.offsetWidth; H = cv.offsetHeight; cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr)); }
    fit();
    function rgba(b, a) { return 'rgba(' + b + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')'; }
    function meko(x) { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); }
    function kugla(svetlo, sredina, senka) {
      var s = 48, c = document.createElement('canvas'); c.width = c.height = s * 2; var g = c.getContext('2d');
      var gr = g.createRadialGradient(s * 0.7, s * 0.66, s * 0.04, s * 0.96, s * 0.96, s * 0.96);
      gr.addColorStop(0, svetlo); gr.addColorStop(0.48, sredina); gr.addColorStop(1, senka);
      g.fillStyle = gr; g.beginPath(); g.arc(s, s, s * 0.94, 0, 6.2832); g.fill(); return c;
    }
    var K = [kugla('#FFFFFF', '#F1EAF8', '#A996C4'), kugla('#FFFFFF', '#D6C8EA', '#6E4A99'), kugla('#F7F0FF', '#B790DD', '#5A2F86'), kugla('#FFF6F9', '#E6C2D3', '#8A4A70')];
    var KZ = kugla('#FFFBEF', '#F0C877', '#9A6A1E'), SJ = ['236,228,246', '197,181,217', '183,144,221', '230,194,211'], ZL = '240,200,119';
    // Izlazak iz jezgra: svaka tačka ima svoj trenutak, brzinu, smer i nagib putanje, pa se ne kreću kao jedan krug.
    // Krajnja mesta su ista za sve (kad je e = 1, sva odstupanja nestaju).
    function sl(i, k) { var x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }
    var P = T.map(function (q, i) {
      var r = Math.sqrt(q[0] * q[0] + q[1] * q[1]), a = Math.atan2(q[1], q[0]), kas = 0.25 + 1.35 * sl(i, 1);
      return { r: r, a: a, v: q[2], k: q[3], nit: q[4], z: Math.sin(i * 12.9898) * 0.9, f: (i * 2.399) % 6.283, kas: kas, tr: 4.35 - kas - 0.7 * sl(i, 2), spin: (sl(i, 3) < 0.3 ? -1 : 1) * (1.7 + 4.6 * sl(i, 4)), osa: 6.283 * sl(i, 5), sp: 0.25 + 0.5 * sl(i, 6), tal: 0.35 + 0.5 * sl(i, 7), zl: 0 };
    });
    var izbor = []; P.forEach(function (p, i) { if (p.nit && p.v >= 5 && p.r > 85 && T.every(function (q, j) { return j === i || Math.hypot(q[0] - T[i][0], q[1] - T[i][1]) > p.v + q[2] + 17; })) izbor.push(i); });
    izbor.sort(function (x, y) { return (x * 7) % 11 - (y * 7) % 11; });
    var ULAZ = 3.4, KRUG = 4.6, raf = 0, t0 = performance.now(), stalo = false;
    var mirno = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function crtaj(now) {
      var t = (now - t0) / 1000, i, p, g;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2, s = Math.min(H / 2 - 8, W / 2 - 10) / 240, okret = t * 0.045, nj = Math.sin(t * 0.22) * 0.3;
      // Mesto tačke; e je koliko se odvila iz sredine
      function mesto(p, e) {
        var o = 1 - e, a = p.a - p.spin * o + p.tal * Math.sin(e * 7 + p.f) * o + okret;
        var r = p.r * e * (1 + 0.018 * Math.sin(t * 0.8 + p.f) + p.tal * 1.5 * e * o * Math.sin(e * 9 + p.f * 2)), z = p.z * r * 0.55;
        var x = Math.cos(a) * r, y = Math.sin(a) * r, co = Math.cos(p.osa), si = Math.sin(p.osa), sp = (y * co - x * si) * p.sp * o * (1 + e);
        x += sp * si; y += Math.cos(t * 0.6 + p.f) * 1.6 * e - sp * co;
        var x2 = x * Math.cos(nj) + z * Math.sin(nj), z2 = z * Math.cos(nj) - x * Math.sin(nj), d = 1 + z2 / 900;
        return { x: cx + x2 * s * d, y: cy + y * s * d, d: d, z: z2 };
      }
      // Koja je tačka sada izdvojena prstenom
      var tk = t - ULAZ - 1.4, ko = -1, u = 0;
      if (tk > 0) { ko = izbor[Math.floor(tk / KRUG) % izbor.length]; u = tk % KRUG; }
      var pali = ko >= 0 ? meko(u / 0.9) * (1 - meko((u - KRUG + 0.9) / 0.9)) : 0;
      var M = P.map(function (p, i) { var e = meko((t - p.kas) / p.tr), m = mesto(p, e); m.e = e; m.i = i; return m; });
      // Blag sjaj iza svega
      var ul = meko(t / 1.6);
      g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 235 * s); g.addColorStop(0, rgba('162,123,201', 0.26 * ul)); g.addColorStop(0.5, rgba('130,90,175', 0.09 * ul)); g.addColorStop(1, rgba('130,90,175', 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 235 * s, 0, 6.2832); ctx.fill();
      // Niti: izrastu iz jezgra kad tačka stigne na mesto, pa njima povremeno prođe svetlo
      ctx.lineCap = 'round';
      for (i = 0; i < P.length; i++) {
        p = P[i]; if (!p.nit) continue; var m = M[i], n = meko((t - p.kas - p.tr * 0.7) / 1.5); if (n <= 0) continue;
        var ex = cx + (m.x - cx) * n, ey = cy + (m.y - cy) * n, zz = i === ko ? pali : 0;
        g = ctx.createLinearGradient(cx, cy, m.x, m.y); g.addColorStop(0, rgba('255,255,255', 0.3)); g.addColorStop(1, rgba(SJ[p.k], 0.13));
        ctx.strokeStyle = g; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
        if (zz > 0) { ctx.strokeStyle = rgba(ZL, 0.6 * zz); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke(); }
        var h = (t * 0.16 + p.f) % 1.9; if (i === ko) h = (u - 1.1) / 1.3;
        if (n >= 1 && h > 0 && h < 1) {
          var q1 = 1 - meko(h), q2 = Math.min(1, q1 + 0.13), al = Math.sin(h * Math.PI) * (i === ko ? 0.95 : 0.5), bo = i === ko ? '255,236,196' : '255,255,255';
          var ax = cx + (m.x - cx) * q1, ay = cy + (m.y - cy) * q1, bx = cx + (m.x - cx) * q2, by = cy + (m.y - cy) * q2;
          g = ctx.createLinearGradient(ax, ay, bx, by); g.addColorStop(0, rgba(bo, al)); g.addColorStop(1, rgba(bo, 0));
          ctx.strokeStyle = g; ctx.lineWidth = i === ko ? 2 : 1.3; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
        }
      }
      // Tačke, od najdaljih ka najbližim, sa mekim tragom dok se izvijaju
      M.slice().sort(function (a, b) { return a.z - b.z; }).forEach(function (m) {
        var p = P[m.i]; if (m.e <= 0.002) return;
        var zz = m.i === ko ? pali : 0, vel = Math.max(1.7, p.v * s * 1.22) * m.d * (0.35 + 0.65 * m.e) * (1 + 0.16 * zz), vid = Math.min(1, m.e * 5) * Math.max(0.5, Math.min(1, 0.84 + m.z / 420));
        if (m.e < 0.995) {
          var pre = m; ctx.lineCap = 'butt';
          for (var k = 1; k <= 9; k++) {
            var e2 = meko((t - k * 0.04 - p.kas) / p.tr), w = mesto(p, e2);
            ctx.strokeStyle = rgba(SJ[p.k], 0.34 * vid * (1 - k / 10)); ctx.lineWidth = Math.max(0.5, vel * 1.3 * (1 - k / 10)); ctx.beginPath(); ctx.moveTo(pre.x, pre.y); ctx.lineTo(w.x, w.y); ctx.stroke(); pre = w;
          }
          ctx.lineCap = 'round';
        }
        if (p.v >= 5 || zz > 0) {
          var rs = vel * (2.6 + zz); g = ctx.createRadialGradient(m.x, m.y, vel * 0.6, m.x, m.y, rs);
          g.addColorStop(0, zz > 0.02 ? rgba(ZL, 0.2 + 0.4 * zz) : rgba(SJ[p.k], 0.22 * vid)); g.addColorStop(1, rgba(zz > 0.02 ? ZL : SJ[p.k], 0));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(m.x, m.y, rs, 0, 6.2832); ctx.fill();
        }
        ctx.globalAlpha = vid; ctx.drawImage(K[p.k], m.x - vel, m.y - vel, vel * 2, vel * 2);
        if (zz > 0) { ctx.globalAlpha = zz; ctx.drawImage(KZ, m.x - vel, m.y - vel, vel * 2, vel * 2); }
        ctx.globalAlpha = 1;
        if (zz > 0) {
          ctx.strokeStyle = rgba('255,236,196', 0.85 * zz); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(m.x, m.y, vel + 6 + 12 * (1 - meko(u / 0.9)), 0, 6.2832); ctx.stroke();
        }
      });
      // Jezgro
      var j = meko(t / 1.1), rj = 11 * s * 1.25 * j * (1 + 0.025 * Math.sin(t * 1.5));
      if (j > 0) {
        g = ctx.createRadialGradient(cx, cy, rj * 0.5, cx, cy, rj * 4); g.addColorStop(0, rgba('255,255,255', 0.42 * j)); g.addColorStop(1, rgba('214,196,240', 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rj * 4, 0, 6.2832); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx, cy, rj, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = rgba('255,255,255', 0.32 * j); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, rj * 1.85, 0, 6.2832); ctx.stroke();
        var od = ko >= 0 ? (u - 2.3) / 1.3 : -1;
        if (od > 0 && od < 1) { ctx.strokeStyle = rgba('255,236,196', 0.5 * (1 - od)); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(cx, cy, rj * (1.85 + 2.2 * (1 - Math.pow(1 - od, 3))), 0, 6.2832); ctx.stroke(); }
      }
      if (!mirno && !stalo) raf = requestAnimationFrame(crtaj);
    }
    function stoji() { crtaj(t0 + 7000); }
    var ro = window.ResizeObserver ? new ResizeObserver(function () { fit(); if (mirno) stoji(); }) : null;
    if (ro) ro.observe(cv);
    function vidljivost() { cancelAnimationFrame(raf); if (!document.hidden && !mirno && !stalo) raf = requestAnimationFrame(crtaj); }
    document.addEventListener('visibilitychange', vidljivost);
    // Desktop: ulazak se ponovi kad miš uđe u uvod, ali tek kad se prethodni završi
    cv.ponovo = function () { if (!mirno && performance.now() - t0 > (ULAZ + 3) * 1000) t0 = performance.now(); };
    if (mirno) stoji(); else raf = requestAnimationFrame(crtaj);
    return function () { stalo = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); document.removeEventListener('visibilitychange', vidljivost); };
  }

  crtajMrezu(cv);
  // Ulazak se ponovi kad miš uđe u uvod (tek kad se prethodni završi)
  var uvod = cv.closest(".onko-hero");
  if (uvod) uvod.addEventListener("mouseenter", function () { if (cv.ponovo) cv.ponovo(); });
})();
