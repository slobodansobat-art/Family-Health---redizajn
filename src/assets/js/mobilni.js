/* =============================================================================
   MOBILNI EKRANI: pokretač
   -----------------------------------------------------------------------------
   Učitava se samo na telefonu. HTML ekrana je već na stranici; ovde se oživljavaju
   samo delovi koji se menjaju (data-ostrvo): vodič, klizači, filteri, animacije.
   Ponašanje svakog ekrana je u js/mobilni/<strana>.js:
     state          trenutno stanje (izabrano, otvoreno...)
     renderVals()   vrednosti za {{ ... }} u šablonu
     setState({})   menja stanje i ponovo iscrtava samo ono što se promenilo
   ========================================================================== */
(function () {
  "use strict";
  var SVG = "http://www.w3.org/2000/svg";

  function Osnova(p) { this.props = p || {}; this.state = {}; }
  Osnova.prototype.setState = function (novo, posle) {
    var d = typeof novo === "function" ? novo(this.state) : novo;
    this.state = Object.assign({}, this.state, d);
    if (this._crtaj) this._crtaj();
    if (posle) posle();
  };

  // --- Vrednosti iz šablona ---------------------------------------------------
  function put(e, op) {
    return e.trim().split(".").reduce(function (v, k) { return v == null ? undefined : v[k]; }, op);
  }
  var CELA = /^\s*\{\{([^}]*)\}\}\s*$/;
  function vrednost(s, op) {
    if (s.indexOf("{{") < 0) return s;
    var m = CELA.exec(s);
    if (m) return put(m[1], op);
    return s.replace(/\{\{([^}]*)\}\}/g, function (_, e) { var v = put(e, op); return v == null ? "" : v; });
  }

  // --- Šablon -> opis čvorova (bez diranja stranice) -----------------------------
  function opisi(cv, op, k, out) {
    cv.forEach(function (c, i) {
      var kljuc = k + "." + i;
      if (typeof c === "string") {
        var t = vrednost(c, op);
        out.push({ k: kljuc, t: t == null || t === false ? "" : String(t) });
        return;
      }
      if (c[0] === "sc-if") { if (vrednost(c[1].value, op)) opisi(c[2], op, kljuc, out); return; }
      if (c[0] === "sc-for") {
        (vrednost(c[1].list, op) || []).forEach(function (x, n) {
          var o = Object.create(op); o[c[1].as] = x;
          opisi(c[2], o, kljuc + "#" + n, out);
        });
        return;
      }
      var a = {};
      for (var ime in c[1]) a[ime] = vrednost(c[1][ime], op);
      var deca = [];
      opisi(c[2], op, "", deca);
      out.push({ k: kljuc, n: c[0], a: a, d: deca });
    });
    return out;
  }

  // --- Opis -> elementi -----------------------------------------------------------
  function dogadjaj(ime, el) {
    var d = ime.slice(2).toLowerCase();
    if (d === "change" && (el.tagName === "TEXTAREA" || el.tagName === "INPUT" && !/checkbox|radio/.test(el.type))) return "input";
    return d;
  }
  function postavi(el, ime, v, staro) {
    if (ime === "ref") { if (staro === undefined && typeof v === "function") v(el); return; }
    if (/^on[A-Z]/.test(ime)) {
      var d = dogadjaj(ime, el);
      if (!el._sl) el._sl = {};
      if (!el._sl[d]) el.addEventListener(d, function (e) { var f = el._sl[d]; if (f) f.call(el, e); });
      el._sl[d] = v || null;
      if (!v) el._sl[d] = function () {};
      return;
    }
    if (ime === "value" && /INPUT|SELECT|TEXTAREA/.test(el.tagName)) {
      if (el.type === "hidden" || el.type === "range") el.setAttribute("value", v == null ? "" : v);
      if (String(el.value) !== String(v == null ? "" : v)) el.value = v == null ? "" : v;
      return;
    }
    if (v === staro) return;
    if (v === false || v == null) el.removeAttribute(ime);
    else el.setAttribute(ime, v === true ? "" : v);
  }
  function napravi(o, svg) {
    if (o.t !== undefined) return (o.el = document.createTextNode(o.t));
    var uSvg = svg || o.n === "svg";
    var el = uSvg ? document.createElementNS(SVG, o.n) : document.createElement(o.n);
    o.el = el; o.s = uSvg;
    if (o.a.type) el.setAttribute("type", o.a.type);
    var posle = [];
    for (var ime in o.a) { if (ime === "ref" || ime === "value") posle.push(ime); else postavi(el, ime, o.a[ime]); }
    o.d.forEach(function (c) { el.appendChild(napravi(c, uSvg && o.n !== "foreignObject")); });
    posle.sort().reverse().forEach(function (i) { postavi(el, i, o.a[i]); });
    return el;
  }
  function uskladi(staro, novo) {
    novo.el = staro.el; novo.s = staro.s;
    if (novo.t !== undefined) { if (staro.t !== novo.t) novo.el.data = novo.t; return; }
    for (var ime in staro.a) if (!(ime in novo.a)) postavi(novo.el, ime, null, staro.a[ime]);
    var vr;
    for (ime in novo.a) { if (ime === "value") { vr = true; continue; } postavi(novo.el, ime, novo.a[ime], staro.a[ime] === undefined ? null : staro.a[ime]); }
    deca(novo.el, staro.d, novo.d, novo.s && novo.n !== "foreignObject");
    if (vr) postavi(novo.el, "value", novo.a.value, staro.a.value);
  }
  function deca(el, staro, novo, svg) {
    var mapa = {};
    staro.forEach(function (s) { mapa[s.k] = s; });
    var ostaju = {};
    novo.forEach(function (n) { var s = mapa[n.k]; if (s && s.n === n.n) ostaju[n.k] = true; });
    staro.forEach(function (s) { if (!ostaju[s.k] && s.el.parentNode === el) el.removeChild(s.el); });
    var pre = null;
    novo.forEach(function (n) {
      var s = ostaju[n.k] && mapa[n.k];
      if (s) uskladi(s, n); else napravi(n, svg);
      var sled = pre ? pre.nextSibling : (staro.length || el.firstChild ? el.firstChild : null);
      // čvorovi koje je dodala animacija (linija, tačke) ostaju gde jesu
      if (n.el.parentNode !== el) el.insertBefore(n.el, sled);
      pre = n.el;
    });
  }

  /* --- Linija sa tačkama ------------------------------------------------------
     Puni se dok se skroluje (do 65% visine ekrana) i boji tačku kad stigne do nje.
     data-osnova  boja tanke linije ispod   ·   data-sam  puni se sama (Hvala)   */
  function linija(ol) {
    if (!ol) return;
    var tacke, pocetak = 0, zakazano = false, mirno = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function deo(klasa) {
      var e = tacke[0].querySelector("." + klasa);
      if (!e) { e = document.createElement("span"); e.className = klasa; e.setAttribute("aria-hidden", "true"); tacke[0].appendChild(e); }
      return e;
    }
    function crtaj(sad) {
      zakazano = false;
      if (!ol.isConnected) { removeEventListener("scroll", zakazi); removeEventListener("resize", zakazi); return; }
      tacke = Array.prototype.slice.call(ol.querySelectorAll(".fh-pt"));
      if (tacke.length < 2) return;
      var cen = tacke.map(function (t) { var r = t.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      var a = cen[0], z = cen[cen.length - 1], dole = z.y - a.y > z.x - a.x;
      var granica = innerHeight * 0.65, uk = dole ? z.y - a.y : z.x - a.x;
      var d = dole ? Math.max(0, Math.min(uk, granica - a.y)) : uk * Math.max(0, Math.min(1, (granica - a.y) / (innerHeight * 0.3)));
      if (ol.dataset.sam) {
        if (!pocetak && granica >= a.y) pocetak = sad;
        var p = !pocetak ? 0 : mirno ? 1 : Math.min(1, (sad - pocetak) / 1800);
        d = uk * p;
        if (pocetak && p < 1) zakazi();
      }
      var pola = tacke[0].offsetWidth / 2, duz = Math.max(0, d - pola);
      if (ol.dataset.osnova) deo("fh-po").style.cssText = "background:" + ol.dataset.osnova + ";" + (dole ? "left:50%;margin-left:-.5px;width:1px;top:50%;height:" : "top:50%;margin-top:-.5px;height:1px;left:50%;width:") + uk + "px";
      deo("fh-pl").style.cssText = dole ? "left:50%;margin-left:-1px;width:2px;top:calc(50% + " + pola + "px);height:" + duz + "px" : "top:50%;margin-top:-1px;height:2px;left:calc(50% + " + pola + "px);width:" + duz + "px";
      var zadnja = -1;
      tacke.forEach(function (t, i) {
        var on = granica >= a.y && (dole ? cen[i].y - a.y : cen[i].x - a.x) <= d + 1;
        t.classList.toggle("je-on", on);
        if (on) zadnja = i;
      });
      tacke.forEach(function (t, i) { t.classList.toggle("je-akt", i === zadnja); });
    }
    function zakazi() { if (!zakazano) { zakazano = true; requestAnimationFrame(crtaj); } }
    addEventListener("scroll", zakazi, { passive: true });
    addEventListener("resize", zakazi);
    zakazi();
  }

  window.FHM = {
    put: linija,
    strana: function (ime, f) {
      var koren = document.querySelector('[data-mob="' + ime + '"]');
      var pod = document.getElementById("mob-podaci");
      if (!koren || !pod) return;
      pod = JSON.parse(pod.textContent);
      var Strana = f(Osnova, function (id) { return pod.T[id]; }, pod.C);
      var s = new Strana({});
      var staro = [];
      function opis() { var op = s.renderVals(); return pod.ostrva.map(function (o, i) { return opisi([o], op, "o" + i, [])[0]; }); }
      staro = opis();
      staro.forEach(function (o, i) {
        var mesto = koren.querySelector('[data-ostrvo="' + i + '"]');
        if (mesto) mesto.replaceWith(napravi(o, mesto.namespaceURI === SVG && mesto.tagName !== "svg"));
      });
      s._crtaj = function () {
        var novo = opis();
        novo.forEach(function (n, i) { uskladi(staro[i], n); });
        staro = novo;
        if (s.componentDidUpdate) s.componentDidUpdate();
      };
      if (s.componentDidMount) s.componentDidMount();
      // Adresa sa sidrom (#kontakt): deo je možda upravo ponovo napravljen
      if (location.hash.length > 1) { var c = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (c) c.scrollIntoView(); }
    }
  };
})();
