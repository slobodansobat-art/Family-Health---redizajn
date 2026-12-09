/* =============================================================================
   ONKO ANALIZA (šablon stranice, uzor: Cancer Precision)
   -----------------------------------------------------------------------------
   1. Tabovi "Za lekare" / "Za pacijente" rade preko glavni.js (data-tabovi).
      Ovde je samo dopuna: promena taba kada je traka sa tabovima prilepljena
      uz vrh vraća stranicu na početak izabranog panela.
   2. Animacija u heru: Cancer Precision ima poređenje genetskog zapisa ("niz"),
      ostale analize svoju (hero.animacijaVrsta, vidi 2b); isključuje se poljem
      hero.animacija = false u analizi.
   Oznake: src/_includes/sekcije/analiza/
   ========================================================================== */
(function () {
  "use strict";

  var smanjiPokrete = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mobilni = (window.FH && FH.mobilni) || window.matchMedia("(max-width: 959px)");

  /* --- 1. Povratak na početak panela posle promene taba ------------------- */
  function pokreniTabove() {
    var telo = document.querySelector(".analiza__telo[data-tabovi]");
    if (!telo) return;
    telo.addEventListener("tab-izabran", function () {
      var vrh = telo.getBoundingClientRect().top;
      if (vrh < 0) {
        window.scrollTo({ top: window.scrollY + vrh, behavior: smanjiPokrete.matches ? "auto" : "smooth" });
      }
    });
  }

  /* --- 2. Animacija u heru: poređenje zapisa (kao u skici) ---------------- */
  // Parovi redova slova (zdravo tkivo iznad, tumor ispod) polako klize; gde se
  // slova razlikuju (mutacija), slovo tumora zasvetli, a nišan se zaključa na njega.
  // Podešavanja iz skice: desktop i telefon.
  var OPCIJE_DESKTOP = { parova: 5, slovo: 17, brzina: 1 };
  var OPCIJE_MOBILNI = { parova: 4, slovo: 13, brzina: 0.8, od: 0.62 };
  var SLOVA = "ACGT", N = 72;   // azbuka i dužina jednog reda (red se ponavlja ukrug)

  function slucajno(a, b) { return a + Math.random() * (b - a); }

  // Pravi crtež za data podešavanja; vraća funkciju crtaj(ctx, t, W, H)
  function napraviNiz(o) {
    var parovi = [];
    for (var p = 0; p < o.parova; p++) {
      var d = p % 2 ? slucajno(0.25, 0.55) : slucajno(0.65, 1);   // "dubina": bliži redovi su veći i svetliji
      var zd = [], tu = [], mu = {};
      for (var i = 0; i < N; i++) zd.push(SLOVA[Math.floor(Math.random() * 4)]);
      for (var j = 0; j < N; j++) tu.push(zd[j]);
      var broj = 2 + Math.floor(Math.random() * 2);
      for (var m = 0; m < broj; m++) {
        var k = Math.floor(slucajno(2, N - 2));
        tu[k] = SLOVA[(SLOVA.indexOf(zd[k]) + 1 + Math.floor(Math.random() * 3)) % 4];
        mu[k] = true;
      }
      parovi.push({ zd: zd, tu: tu, mu: mu, d: d, v: o.brzina * (6 + 8 * d), f: slucajno(0, 1) });
    }
    var nisan = null, sledeci = 0.8;

    return function crtaj(ctx, t, W, H) {
      ctx.clearRect(0, 0, W, H);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      var red = H / (o.parova + 0.4), mete = [];
      // Ako je okvir nizak, slova se smanje toliko da i donji red (sa sjajem mutacije) stane u okvir
      var skala = 1;
      for (var r = 0; r < parovi.length; r++) {
        var v0 = o.slovo * (0.7 + 0.45 * parovi[r].d);
        skala = Math.min(skala, (H - red * (r + 0.7)) / (v0 * 2.85));
      }
      skala = Math.max(0.4, skala);
      for (var p = 0; p < parovi.length; p++) {
        var pr = parovi[p];
        var vel = o.slovo * skala * (0.7 + 0.45 * pr.d), korak = vel * 1.45, duz = N * korak;
        var y0 = red * (p + 0.7), razmak = vel * 1.35;
        var pom = (pr.f * duz + t * pr.v) % duz;
        ctx.font = "500 " + vel.toFixed(1) + "px 'IBM Plex Sans', system-ui, sans-serif";
        for (var i = 0; i < N; i++) {
          var x = ((i * korak - pom) % duz + duz) % duz - korak;
          if (x < -korak || x > W + korak) continue;
          var a = 0.09 + 0.25 * pr.d;
          if (pr.mu[i]) {
            // Mutacija: zlatna linija između slova, sjaj i zlatno slovo tumora
            var sj = 0.65 + 0.35 * Math.sin(t * 1.5 + i);
            ctx.strokeStyle = "rgba(240,200,119," + (0.35 * sj).toFixed(3) + ")"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(x, y0 + vel * 0.55); ctx.lineTo(x, y0 + razmak - vel * 0.55); ctx.stroke();
            var g = ctx.createRadialGradient(x, y0 + razmak, 0, x, y0 + razmak, vel * 1.4);
            g.addColorStop(0, "rgba(240,200,119," + (0.32 * sj * pr.d).toFixed(3) + ")"); g.addColorStop(1, "rgba(240,200,119,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y0 + razmak, vel * 1.4, 0, 6.283); ctx.fill();
            ctx.fillStyle = "rgba(220,208,232," + Math.min(1, a + 0.15).toFixed(3) + ")"; ctx.fillText(pr.zd[i], x, y0);
            ctx.fillStyle = "rgba(246,214,148," + Math.min(1, 0.55 + 0.45 * pr.d).toFixed(3) + ")"; ctx.fillText(pr.tu[i], x, y0 + razmak);
            if (pr.d > 0.55) mete.push({ p: p, i: i, x: x, y: y0 + razmak, vel: vel });
          } else {
            ctx.fillStyle = "rgba(197,181,217," + a.toFixed(3) + ")"; ctx.fillText(pr.zd[i], x, y0);
            ctx.fillStyle = "rgba(222,178,202," + a.toFixed(3) + ")"; ctx.fillText(pr.tu[i], x, y0 + razmak);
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
          ctx.strokeStyle = "rgba(255,236,196," + al.toFixed(3) + ")"; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(cilj.x, cilj.y, rr, 0, 6.283); ctx.stroke();
          ctx.beginPath();
          for (var q = 0; q < 4; q++) {
            var u = q * Math.PI / 2;
            ctx.moveTo(cilj.x + Math.cos(u) * (rr + 3), cilj.y + Math.sin(u) * (rr + 3));
            ctx.lineTo(cilj.x + Math.cos(u) * (rr + 9), cilj.y + Math.sin(u) * (rr + 9));
          }
          ctx.stroke();
        }
      }
      if (!nisan && t > sledeci) {
        // Kandidati: mete u sredini okvira, čiji ceo nišan (i najveći, na početku) staje u okvir
        var kand = mete.filter(function (m) {
          var R = m.vel * 2.6 + 10;
          return m.x > W * (o.od || 0.3) && m.x < W * 0.86 && m.x + R < W && m.y - R > 0 && m.y + R < H;
        });
        if (kand.length) {
          var iz = kand[Math.floor(Math.random() * kand.length)];
          nisan = { p: iz.p, i: iz.i, t: t }; sledeci = t + 4.2;
        }
      }
    };
  }


  /* --- 2b. Animacije ostalih analiza ---------------------------------------
     Svaka analiza ima svoju animaciju (polje hero.animacijaVrsta u analizi):
       "niz"        poređenje zapisa (Cancer Precision, podrazumevano)
       "krv"        Cancer Detect: krvni sud, fragmenti DNK; nišan na tumorskoj DNK
       "paneli"     Cancer Essential: ciljani geni po redovima, skener, pogodak
       "kontrole"   MRD praćenje: kontrole kroz vreme, otkriće pre snimanja
       "konzilijum" Cancer Advice: nalazi stižu do konzilijuma, zajednička preporuka
     Sve koriste istu paletu kao "niz" (lavanda, roze, zlatna za "pogodak").
     Mirne slike (smanjeni pokreti) dobijaju se istim crtanjem u trenucima 1 i 2,6 s
     (za "kontrole" u trenutku kada je grafikon ceo). */
  var BOJA = { lav: "197,181,217", roze: "222,178,202", zlato: "240,200,119", zlatoSv: "246,214,148", sjaj: "255,236,196" };
  function rgba(b, a) { return "rgba(" + b + "," + Math.max(0, Math.min(1, a)).toFixed(3) + ")"; }
  function font(vel, tezina) { return (tezina || 500) + " " + vel.toFixed(1) + "px 'IBM Plex Sans', system-ui, sans-serif"; }
  // Nišan iz "niza": krug koji se steže + četiri crtice; s = 0..1 ulaz, izlaz = 0..1 nestajanje
  function nisanKrug(ctx, x, y, r0, s, izlaz) {
    var e = 1 - Math.pow(1 - Math.min(1, s), 3);
    var rr = r0 * (2.2 - 1.2 * e), al = (0.25 + 0.6 * e) * (1 - izlaz);
    ctx.strokeStyle = rgba(BOJA.sjaj, al); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.283); ctx.stroke();
    ctx.beginPath();
    for (var q = 0; q < 4; q++) {
      var u = q * Math.PI / 2;
      ctx.moveTo(x + Math.cos(u) * (rr + 3), y + Math.sin(u) * (rr + 3));
      ctx.lineTo(x + Math.cos(u) * (rr + 9), y + Math.sin(u) * (rr + 9));
    }
    ctx.stroke();
  }
  function zaobljen(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  // Cancer Detect: krvni sud sa zrncima krvi i fragmentima DNK; tumorska DNK zasvetli zlatno
  function napraviKrv(o) {
    var M = o.mobilni, zrnca = [], fragmenti = [];
    for (var i = 0; i < (M ? 44 : 84); i++) {
      zrnca.push({ x: Math.random(), traka: slucajno(-1, 1), r: slucajno(4, 8) * (M ? 0.85 : 1), d: slucajno(0.3, 1), f: slucajno(0, 6.28), ugao: slucajno(-0.6, 0.6) });
    }
    for (var j = 0; j < (M ? 9 : 14); j++) {
      fragmenti.push({ x: j / (M ? 9 : 14) + slucajno(-0.03, 0.03), traka: slucajno(-0.7, 0.7), d: slucajno(0.55, 1), f: slucajno(0, 6.28), tumor: j % 4 === 1 });
    }
    var nisan = null, sledeci = 1.2;
    return function crtaj(ctx, t, W, H) {
      ctx.clearRect(0, 0, W, H);
      var sredina = function (x) { return H * 0.5 + Math.sin(x / W * 5.2 + t * 0.25) * H * 0.04; };
      var pola = H * (M ? 0.44 : 0.42);
      // Zidovi suda i blaga ispuna
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, rgba(BOJA.roze, 0)); g.addColorStop(0.5, rgba(BOJA.roze, 0.06)); g.addColorStop(1, rgba(BOJA.roze, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      for (var x = 0; x <= W; x += 8) ctx.lineTo(x, sredina(x) - pola);
      for (var x2 = W; x2 >= 0; x2 -= 8) ctx.lineTo(x2, sredina(x2) + pola);
      ctx.closePath(); ctx.fill();
      [-1, 1].forEach(function (z) {
        ctx.strokeStyle = rgba(BOJA.lav, 0.22); ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (var x3 = 0; x3 <= W; x3 += 8) { var y = sredina(x3) + z * pola; if (x3) ctx.lineTo(x3, y); else ctx.moveTo(x3, y); }
        ctx.stroke();
      });
      var tok = function (el, brzina) { return ((el.x * (W + 80) + t * brzina) % (W + 80)) - 40; };
      // Zrnca krvi: diskovi sa svetlijim obodom
      for (var k = 0; k < zrnca.length; k++) {
        var z = zrnca[k], zx = tok(z, 22 + 26 * z.d), zy = sredina(zx) + z.traka * pola * 0.82 + Math.sin(t * 1.1 + z.f) * 3;
        ctx.save(); ctx.translate(zx, zy); ctx.rotate(z.ugao + Math.sin(t * 0.6 + z.f) * 0.3);
        ctx.fillStyle = rgba(BOJA.roze, 0.08 + 0.2 * z.d);
        ctx.beginPath(); ctx.ellipse(0, 0, z.r, z.r * 0.62, 0, 0, 6.283); ctx.fill();
        ctx.fillStyle = rgba(BOJA.roze, 0.04 + 0.08 * z.d);
        ctx.beginPath(); ctx.ellipse(0, 0, z.r * 0.45, z.r * 0.28, 0, 0, 6.283); ctx.fill();
        ctx.restore();
      }
      // Fragmenti DNK: kratka dvostruka spirala; tumorska DNK je zlatna
      var mete = [], duz = M ? 30 : 42, amp = M ? 4 : 5.5;
      for (var m = 0; m < fragmenti.length; m++) {
        var fr = fragmenti[m], fx = tok(fr, 30 + 18 * fr.d), fy = sredina(fx) + fr.traka * pola * 0.6 + Math.sin(t * 0.9 + fr.f) * 4;
        var boja = fr.tumor ? BOJA.zlato : BOJA.lav, al = fr.tumor ? 0.8 : 0.28 + 0.25 * fr.d;
        if (fr.tumor) {
          var sj = ctx.createRadialGradient(fx, fy, 0, fx, fy, duz * 0.9);
          sj.addColorStop(0, rgba(BOJA.zlato, 0.22)); sj.addColorStop(1, rgba(BOJA.zlato, 0));
          ctx.fillStyle = sj; ctx.beginPath(); ctx.arc(fx, fy, duz * 0.9, 0, 6.283); ctx.fill();
        }
        ctx.lineWidth = 1.4;
        for (var s2 = 0; s2 < 2; s2++) {
          ctx.strokeStyle = rgba(boja, al);
          ctx.beginPath();
          for (var u = 0; u <= duz; u += 2) {
            var py = fy + Math.sin(u / duz * 6.283 * 1.3 + t * 2 + fr.f + s2 * Math.PI) * amp;
            if (u) ctx.lineTo(fx - duz / 2 + u, py); else ctx.moveTo(fx - duz / 2 + u, py);
          }
          ctx.stroke();
        }
        ctx.strokeStyle = rgba(boja, al * 0.6); ctx.lineWidth = 1;
        for (var u2 = 3; u2 < duz; u2 += 6) {
          var ff = u2 / duz * 6.283 * 1.3 + t * 2 + fr.f;
          ctx.beginPath(); ctx.moveTo(fx - duz / 2 + u2, fy + Math.sin(ff) * amp); ctx.lineTo(fx - duz / 2 + u2, fy + Math.sin(ff + Math.PI) * amp); ctx.stroke();
        }
        if (fr.tumor) mete.push({ i: m, x: fx, y: fy });
      }
      // Nišan prati tumorsku DNK dok prolazi sredinom okvira
      var r0 = M ? 14 : 19;
      if (nisan) {
        var cilj = null;
        for (var c = 0; c < mete.length; c++) if (mete[c].i === nisan.i) cilj = mete[c];
        if (!cilj || t - nisan.t > 3.6 || cilj.x > W * 0.94) nisan = null;
        else nisanKrug(ctx, cilj.x, cilj.y, r0, (t - nisan.t) / 0.9, Math.max(0, (t - nisan.t - 3) / 0.6));
      }
      if (!nisan && t > sledeci) {
        var kand = mete.filter(function (m2) { return m2.x > W * (o.od || 0.35) && m2.x < W * 0.7; });
        if (kand.length) { nisan = { i: kand[0].i, t: t }; sledeci = t + 4.4; }
      }
    };
  }

  // Cancer Essential: ciljani geni u redovima; skener prolazi, pogođeni gen zasvetli zlatno
  var GENI = ["EGFR", "KRAS", "BRAF", "ALK", "ROS1", "ERBB2", "PIK3CA", "NRAS", "MET", "RET", "NTRK1", "BRCA1",
              "BRCA2", "KIT", "PDGFRA", "IDH1", "FGFR2", "ESR1", "AKT1", "MAP2K1", "TP53", "PTEN", "IDH2", "FGFR3"];
  function napraviPanele(o) {
    var M = o.mobilni, redovi = [], br = M ? 3 : 4;
    for (var r = 0; r < br; r++) {
      var geni = GENI.slice(r * 6).concat(GENI.slice(0, r * 6)).slice(0, 12);
      redovi.push({ geni: geni, d: r % 2 ? slucajno(0.35, 0.55) : slucajno(0.7, 1), f: slucajno(0, 1), smer: r % 2 ? -1 : 1 });
    }
    var pogodak = null, sledeci = 1.4;
    return function crtaj(ctx, t, W, H) {
      ctx.clearRect(0, 0, W, H);
      var visRed = H / (br + 0.3), mete = [];
      var skener = ((t / (M ? 5 : 6)) % 1) * (W * 1.3) - W * 0.15;
      for (var r = 0; r < redovi.length; r++) {
        var rd = redovi[r], vel = (M ? 11 : 14) * (0.8 + 0.3 * rd.d), vis = vel * 2, y = visRed * (r + 0.65);
        ctx.font = font(vel, 600);
        var sirine = rd.geni.map(function (g) { return ctx.measureText(g).width + vel * 1.6; });
        var razmak = vel * 1.1, duz = sirine.reduce(function (a, b) { return a + b + razmak; }, 0);
        var pom = ((rd.f * duz + t * rd.smer * (8 + 10 * rd.d)) % duz + duz) % duz;
        for (var kopija = -1; kopija <= 1; kopija++) {
          var x = kopija * duz - pom;
          for (var i = 0; i < rd.geni.length; i++) {
            var w = sirine[i];
            if (x + w > -20 && x < W + 20) {
              var id = r + ":" + i, pog = pogodak && pogodak.id === id;
              var blizu = Math.max(0, 1 - Math.abs(x + w / 2 - skener) / (W * 0.12));
              var al = 0.1 + 0.22 * rd.d + 0.35 * blizu * rd.d;
              zaobljen(ctx, x, y - vis / 2, w, vis, vis / 2);
              if (pog) {
                var e = Math.min(1, (t - pogodak.t) / 0.6), izl = Math.max(0, (t - pogodak.t - 3.2) / 0.6);
                ctx.fillStyle = rgba(BOJA.zlato, (0.18 + 0.2 * e) * (1 - izl)); ctx.fill();
                ctx.strokeStyle = rgba(BOJA.zlato, (0.5 + 0.4 * e) * (1 - izl)); ctx.lineWidth = 1.4; ctx.stroke();
                ctx.fillStyle = rgba(BOJA.zlatoSv, 0.6 + 0.4 * e * (1 - izl));
                pogodak.x = x + w / 2; pogodak.y = y; pogodak.w = w; pogodak.h = vis;
              } else {
                ctx.strokeStyle = rgba(BOJA.lav, al); ctx.lineWidth = 1; ctx.stroke();
                ctx.fillStyle = rgba(BOJA.lav, al + 0.08);
              }
              ctx.textAlign = "center"; ctx.textBaseline = "middle";
              ctx.fillText(rd.geni[i], x + w / 2, y + 0.5);
              if (rd.d > 0.6) mete.push({ id: id, x: x + w / 2, w: w, d: rd.d });
            }
            x += w + razmak;
          }
        }
      }
      // Linija skenera
      var gs = ctx.createLinearGradient(skener - 30, 0, skener + 30, 0);
      gs.addColorStop(0, rgba(BOJA.lav, 0)); gs.addColorStop(0.5, rgba(BOJA.lav, 0.12)); gs.addColorStop(1, rgba(BOJA.lav, 0));
      ctx.fillStyle = gs; ctx.fillRect(skener - 30, 0, 60, H);
      // Uglovi oko pogođenog gena
      if (pogodak && pogodak.w) {
        var s = (t - pogodak.t) / 0.8, iz = Math.max(0, (t - pogodak.t - 3.2) / 0.6);
        var e2 = 1 - Math.pow(1 - Math.min(1, s), 3), dod = 10 * (1 - e2) + 5;
        var x0 = pogodak.x - pogodak.w / 2 - dod, x1 = pogodak.x + pogodak.w / 2 + dod, y0 = pogodak.y - pogodak.h / 2 - dod, y1 = pogodak.y + pogodak.h / 2 + dod, k = 7;
        ctx.strokeStyle = rgba(BOJA.sjaj, (0.3 + 0.6 * e2) * (1 - iz)); ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x0, y0 + k); ctx.lineTo(x0, y0); ctx.lineTo(x0 + k, y0);
        ctx.moveTo(x1 - k, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + k);
        ctx.moveTo(x1, y1 - k); ctx.lineTo(x1, y1); ctx.lineTo(x1 - k, y1);
        ctx.moveTo(x0 + k, y1); ctx.lineTo(x0, y1); ctx.lineTo(x0, y1 - k);
        ctx.stroke();
        if (t - pogodak.t > 3.8 || pogodak.x < W * 0.1 || pogodak.x > W * 0.95) { pogodak = null; sledeci = t + 0.8; }
      }
      if (!pogodak && t > sledeci) {
        var kand = mete.filter(function (m) { return m.x > W * (o.od || 0.4) && m.x < W * 0.78; });
        if (kand.length) { var iz2 = kand[Math.floor(Math.random() * kand.length)]; pogodak = { id: iz2.id, t: t }; }
      }
    };
  }

  // MRD praćenje: kontrole kroz vreme; tumorska DNK u krvi otkrivena pre nego što se vidi na snimanju
  var MRD_VREDNOSTI = [0, 0, 0, 0.1, 0.2, 0.36, 0.6, 0.86];
  function napraviKontrole(o) {
    var M = o.mobilni, CIKLUS = 12;
    return function crtaj(ctx, t, W, H) {
      ctx.clearRect(0, 0, W, H);
      var faza = o.mirno ? 0.8 : ((t + CIKLUS * 0.22) % CIKLUS) / CIKLUS;
      var prov = faza < 0.06 ? faza / 0.06 : faza > 0.92 ? (1 - faza) / 0.08 : 1;
      var x0 = W * (M ? 0.36 : 0.24), x1 = W * 0.97, yDno = H * 0.86, yVrh = H * 0.08;
      var n = MRD_VREDNOSTI.length, korak = (x1 - x0) / (n - 1);
      var tacka = function (i) { return { x: x0 + i * korak, y: yDno - MRD_VREDNOSTI[i] * (yDno - yVrh) }; };
      var ySnimak = yDno - 0.55 * (yDno - yVrh);
      var vel = M ? 11 : 13;
      ctx.globalAlpha = prov;
      // Mreža u pozadini (ispunjava ceo okvir, kao redovi slova u "nizu")
      ctx.strokeStyle = rgba(BOJA.lav, 0.07); ctx.lineWidth = 1;
      for (var gy = 1; gy <= 5; gy++) { var yy = yDno - gy * (yDno - yVrh) / 5; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
      for (var gx = -2; gx < n + 2; gx++) { var xx = x0 + gx * korak; ctx.beginPath(); ctx.moveTo(xx, yVrh); ctx.lineTo(xx, yDno); ctx.stroke(); }
      // Osa vremena sa kontrolama
      ctx.strokeStyle = rgba(BOJA.lav, 0.28); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, yDno); ctx.lineTo(W, yDno); ctx.stroke();
      ctx.font = font(vel, 500); ctx.textBaseline = "top"; ctx.textAlign = "center";
      // Prag snimanja (isprekidano)
      ctx.setLineDash([5, 6]); ctx.strokeStyle = rgba(BOJA.lav, 0.4);
      ctx.beginPath(); ctx.moveTo(0, ySnimak); ctx.lineTo(W, ySnimak); ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = "left"; ctx.textBaseline = "bottom"; ctx.fillStyle = rgba(BOJA.lav, 0.6);
      ctx.fillText("vidljivo na snimanju", x0 - korak * 0.4, ySnimak - 5);
      // Kriva se iscrtava kontrolu po kontrolu
      var napred = Math.min(n - 1, Math.max(0, (faza - 0.06) / 0.62 * (n - 1)));
      ctx.strokeStyle = rgba(BOJA.lav, 0.75); ctx.lineWidth = 2; ctx.lineJoin = "round";
      ctx.beginPath();
      for (var i = 0; i <= Math.floor(napred); i++) { var p = tacka(i); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
      var dela = napred - Math.floor(napred);
      if (dela > 0 && Math.floor(napred) < n - 1) {
        var a = tacka(Math.floor(napred)), b = tacka(Math.floor(napred) + 1);
        ctx.lineTo(a.x + (b.x - a.x) * dela, a.y + (b.y - a.y) * dela);
      }
      ctx.stroke();
      for (var k = 0; k < n; k++) {
        var q = tacka(k), vidi = napred >= k - 0.001;
        ctx.fillStyle = rgba(BOJA.lav, 0.25);
        ctx.beginPath(); ctx.arc(q.x, yDno, 2.5, 0, 6.283); ctx.fill();
        if (!vidi) continue;
        var otkriveno = k === 3;
        ctx.fillStyle = otkriveno ? rgba(BOJA.zlato, 1) : rgba(BOJA.lav, 0.9);
        ctx.beginPath(); ctx.arc(q.x, q.y, otkriveno ? 5 : 3.5, 0, 6.283); ctx.fill();
        if (otkriveno) {
          var od = Math.max(0, napred - 3);
          var g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, 26);
          g.addColorStop(0, rgba(BOJA.zlato, 0.35)); g.addColorStop(1, rgba(BOJA.zlato, 0));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q.x, q.y, 26, 0, 6.283); ctx.fill();
          if (!M || true) nisanKrug(ctx, q.x, q.y, M ? 7 : 9, Math.min(1, od * 1.4 + 0.2), 0);
          ctx.fillStyle = rgba(BOJA.zlatoSv, Math.min(1, od * 2));
          ctx.textAlign = "center"; ctx.textBaseline = "bottom"; ctx.font = font(vel, 600);
          ctx.fillText("MRD otkriva", q.x, q.y - (M ? 20 : 26));
        }
      }
      // Razlika: otkriveno u krvi naspram vidljivo na snimanju
      var preseci = 5 + (0.55 - MRD_VREDNOSTI[5]) / (MRD_VREDNOSTI[6] - MRD_VREDNOSTI[5]);
      if (napred >= preseci) {
        var xa = tacka(3).x, xb = x0 + preseci * korak, yz = yDno + (M ? 10 : 14), sv = Math.min(1, (napred - preseci) * 2);
        ctx.strokeStyle = rgba(BOJA.zlato, 0.8 * sv); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(xa, yz - 5); ctx.lineTo(xa, yz); ctx.lineTo(xb, yz); ctx.lineTo(xb, yz - 5); ctx.stroke();
        ctx.fillStyle = rgba(BOJA.zlatoSv, sv); ctx.font = font(vel, 600); ctx.textAlign = "center"; ctx.textBaseline = "top";
        ctx.fillText("meseci ranije", (xa + xb) / 2, yz + 4);
        ctx.strokeStyle = rgba(BOJA.lav, 0.7 * sv); ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(xb, ySnimak); ctx.lineTo(xb, yDno); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.globalAlpha = 1;
    };
  }

  // Cancer Advice: nalazi stižu do konzilijuma; lekari razmenjuju mišljenje; nastaje zajednička preporuka
  function napraviKonzilijum(o) {
    var M = o.mobilni, br = 6, nalazi = [], zvezde = [];
    for (var i = 0; i < (M ? 5 : 8); i++) nalazi.push({ f: i / (M ? 5 : 8), y: slucajno(-1, 1), d: slucajno(0.4, 1) });
    for (var z = 0; z < (M ? 18 : 36); z++) zvezde.push({ x: Math.random(), y: Math.random(), v: slucajno(2, 5), f: slucajno(0, 6.28), r: slucajno(0.7, 1.6) });
    var CIKLUS = 7;
    return function crtaj(ctx, t, W, H) {
      ctx.clearRect(0, 0, W, H);
      var cx = W * (M ? 0.66 : 0.6), cy = H * 0.5, rx = W * (M ? 0.3 : 0.33), ry = H * 0.4;
      // Sazvežđe u pozadini: tačke koje plove i tanke niti između bliskih
      var tz = [];
      for (var zi = 0; zi < zvezde.length; zi++) {
        var zv = zvezde[zi], zx = zv.x * W + Math.sin(t * 0.2 + zv.f) * 8, zy = ((zv.y * H - t * zv.v) % H + H) % H;
        tz.push([zx, zy]);
        ctx.fillStyle = rgba(BOJA.lav, 0.18 + 0.2 * (0.5 + 0.5 * Math.sin(t + zv.f))); ctx.beginPath(); ctx.arc(zx, zy, zv.r, 0, 6.283); ctx.fill();
      }
      ctx.lineWidth = 0.6;
      for (var za = 0; za < tz.length; za++) for (var zb = za + 1; zb < tz.length; zb++) {
        var ddx = tz[za][0] - tz[zb][0], ddy = tz[za][1] - tz[zb][1], dd = ddx * ddx + ddy * ddy;
        if (dd < 5000) { ctx.strokeStyle = rgba(BOJA.lav, 0.1 * (1 - dd / 5000)); ctx.beginPath(); ctx.moveTo(tz[za][0], tz[za][1]); ctx.lineTo(tz[zb][0], tz[zb][1]); ctx.stroke(); }
      }
      var lekari = [];
      for (var i = 0; i < br; i++) {
        var u = -Math.PI / 2 + i * 6.283 / br + t * 0.04;
        lekari.push({ x: cx + Math.cos(u) * rx, y: cy + Math.sin(u) * ry });
      }
      var faza = (t % CIKLUS) / CIKLUS, saglasje = Math.max(0, Math.sin(Math.max(0, faza - 0.62) / 0.38 * Math.PI));
      // Veze između lekara (razgovor) i do slučaja u sredini
      for (var a = 0; a < br; a++) {
        var A = lekari[a], B = lekari[(a + 1) % br];
        ctx.strokeStyle = rgba(BOJA.lav, 0.12); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        ctx.strokeStyle = saglasje > 0 ? rgba(BOJA.zlato, 0.15 + 0.45 * saglasje) : rgba(BOJA.lav, 0.2);
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(cx, cy); ctx.stroke();
        // Impulsi: od slučaja ka lekaru i nazad, i između susednih lekara
        var p1 = ((t * 0.45 + a * 0.23) % 1), tam = Math.sin(p1 * Math.PI);
        var px = cx + (A.x - cx) * (a % 2 ? p1 : 1 - p1), py = cy + (A.y - cy) * (a % 2 ? p1 : 1 - p1);
        ctx.fillStyle = rgba(BOJA.lav, 0.7 * tam); ctx.beginPath(); ctx.arc(px, py, 2.2, 0, 6.283); ctx.fill();
        var p2 = ((t * 0.3 + a * 0.37) % 1);
        ctx.fillStyle = rgba(BOJA.roze, 0.55 * Math.sin(p2 * Math.PI));
        ctx.beginPath(); ctx.arc(A.x + (B.x - A.x) * p2, A.y + (B.y - A.y) * p2, 1.8, 0, 6.283); ctx.fill();
      }
      // Lekari: krug sa glavom i ramenima
      lekari.forEach(function (L, k) {
        var r = M ? 12 : 16, govori = (Math.floor(t * 0.8) % br) === k;
        ctx.fillStyle = rgba("47,21,68", 1); ctx.beginPath(); ctx.arc(L.x, L.y, r, 0, 6.283); ctx.fill();
        ctx.strokeStyle = govori ? rgba(BOJA.sjaj, 0.75) : rgba(BOJA.lav, 0.45); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(L.x, L.y, r, 0, 6.283); ctx.stroke();
        ctx.fillStyle = rgba(BOJA.lav, 0.55);
        ctx.beginPath(); ctx.arc(L.x, L.y - r * 0.22, r * 0.28, 0, 6.283); ctx.fill();
        ctx.beginPath(); ctx.ellipse(L.x, L.y + r * 0.42, r * 0.46, r * 0.26, 0, Math.PI, 0); ctx.fill();
        if (govori) {
          ctx.strokeStyle = rgba(BOJA.sjaj, 0.35); ctx.lineWidth = 1;
          var talas = (t * 0.8 % 1);
          ctx.beginPath(); ctx.arc(L.x, L.y, r + 4 + talas * 8, 0, 6.283); ctx.stroke();
        }
      });
      // Nalazi pristižu sleva do slučaja
      nalazi.forEach(function (n) {
        var p = (t * 0.09 + n.f) % 1, x = (cx - rx * 0.2) * p - 20, y = cy + n.y * ry * 0.9 * (1 - p), al = Math.sin(p * Math.PI) * (0.25 + 0.3 * n.d);
        var w = M ? 10 : 13, h = w * 1.3;
        zaobljen(ctx, x - w / 2, y - h / 2, w, h, 2); ctx.strokeStyle = rgba(BOJA.lav, al); ctx.lineWidth = 1; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - w * 0.25, y - h * 0.1); ctx.lineTo(x + w * 0.25, y - h * 0.1); ctx.moveTo(x - w * 0.25, y + h * 0.15); ctx.lineTo(x + w * 0.15, y + h * 0.15); ctx.stroke();
      });
      // Slučaj u sredini; tokom saglasja postaje zlatna preporuka sa kvačicom
      var w0 = M ? 22 : 28, h0 = w0 * 1.3;
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, w0 * 1.8);
      g.addColorStop(0, rgba(BOJA.zlato, 0.08 + 0.3 * saglasje)); g.addColorStop(1, rgba(BOJA.zlato, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, w0 * 1.8, 0, 6.283); ctx.fill();
      zaobljen(ctx, cx - w0 / 2, cy - h0 / 2, w0, h0, 4);
      ctx.fillStyle = rgba("47,21,68", 1); ctx.fill();
      ctx.strokeStyle = rgba(BOJA.lav, 0.6 * (1 - saglasje)); ctx.lineWidth = 1.4; ctx.stroke();
      ctx.strokeStyle = rgba(BOJA.zlato, 0.9 * saglasje); ctx.stroke();
      ctx.strokeStyle = rgba(BOJA.lav, 0.5 * (1 - saglasje)); ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (var l = 0; l < 3; l++) { ctx.moveTo(cx - w0 * 0.28, cy - h0 * 0.2 + l * h0 * 0.18); ctx.lineTo(cx + w0 * (l === 2 ? 0.1 : 0.28), cy - h0 * 0.2 + l * h0 * 0.18); }
      ctx.stroke();
      if (saglasje > 0) {
        ctx.strokeStyle = rgba(BOJA.zlatoSv, saglasje); ctx.lineWidth = 2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(cx - w0 * 0.24, cy + h0 * 0.05); ctx.lineTo(cx - w0 * 0.04, cy + h0 * 0.22); ctx.lineTo(cx + w0 * 0.28, cy - h0 * 0.16); ctx.stroke();
        ctx.lineCap = "butt";
      }
    };
  }

  // Pokreće crtež na <canvas>: oštrina (devicePixelRatio), promena veličine,
  // pauza van vidnog polja i u skrivenoj kartici, miran kadar uz smanjene pokrete.
  function pokreniPlatno(platno, napravi, opcije, mirniKadrovi) {
    var ctx = platno.getContext && platno.getContext("2d");
    if (!ctx) return;
    var dpr = 1, W = 0, H = 0, crtaj = null;
    var raf = 0, t = 0, poslednje = 0, uVidu = true;

    function izmeri() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var r = platno.getBoundingClientRect();
      W = r.width; H = r.height;
      platno.width = Math.max(1, Math.round(W * dpr));
      platno.height = Math.max(1, Math.round(H * dpr));
    }
    function nacrtaj(vreme) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); crtaj(ctx, vreme, W, H); }
    function mirnaSlika() {
      // Miran kadar kao u skici (više poziva da se npr. nišan zaključa)
      crtaj = napravi(opcije());
      mirniKadrovi.forEach(nacrtaj);
    }
    function radi() { return !smanjiPokrete.matches && uVidu && !document.hidden; }
    function kadar(sad) {
      raf = 0;
      t += Math.min(0.1, Math.max(0, (sad - poslednje) / 1000));   // posle pauze nema skoka
      poslednje = sad;
      nacrtaj(t);
      if (radi()) raf = requestAnimationFrame(kadar);
    }
    function osvezi() {
      if (radi()) {
        if (!raf) { poslednje = performance.now(); raf = requestAnimationFrame(kadar); }
      } else {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        if (smanjiPokrete.matches) mirnaSlika();
      }
    }
    function iznova() { crtaj = napravi(opcije()); t = 0; if (!radi()) osvezi(); else nacrtaj(t); }

    izmeri();
    crtaj = napravi(opcije());
    if ("ResizeObserver" in window) {
      new ResizeObserver(function () { izmeri(); if (smanjiPokrete.matches) mirnaSlika(); else nacrtaj(t); }).observe(platno);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (stavke) { uVidu = stavke[0].isIntersecting; osvezi(); }).observe(platno);
    }
    document.addEventListener("visibilitychange", osvezi);
    if (smanjiPokrete.addEventListener) smanjiPokrete.addEventListener("change", osvezi);
    if (mobilni.addEventListener) mobilni.addEventListener("change", iznova);   // druga podešavanja za telefon
    osvezi();
  }

  var VRSTE = { krv: napraviKrv, paneli: napraviPanele, kontrole: napraviKontrole, konzilijum: napraviKonzilijum };
  function pokreniNiz() {
    var platno = document.querySelector("[data-analiza-niz]");
    if (!platno) return;
    var vrsta = VRSTE[platno.getAttribute("data-analiza-niz")];
    if (vrsta) {
      pokreniPlatno(platno, vrsta, function () {
        return { mobilni: mobilni.matches, od: mobilni.matches ? 0.5 : 0.35, mirno: smanjiPokrete.matches };
      }, [1, 2.6]);
      return;
    }
    pokreniPlatno(platno, napraviNiz, function () {
      return mobilni.matches ? OPCIJE_MOBILNI : OPCIJE_DESKTOP;
    }, [1, 2.6]);
  }

  pokreniTabove();
  pokreniNiz();
})();
