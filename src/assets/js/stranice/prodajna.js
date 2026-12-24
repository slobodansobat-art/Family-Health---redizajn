// Prodajna stranica (kampanje): tri male stvari, bez spoljnih biblioteka.
(function () {
  var smanjenoKretanje = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Skriveno polje "izvor" u formi: odakle je posetilac došao (UTM parametri
  //    iz linka oglasa), da se u prijavi vidi koja kampanja je dovela upit.
  var izvor = document.querySelector("[data-lp-izvor]");
  if (izvor) {
    var p = new URLSearchParams(window.location.search);
    var delovi = [];
    ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) {
      if (p.get(k)) delovi.push(k.replace("utm_", "") + ": " + p.get(k));
    });
    if (!delovi.length && p.get("fbclid")) delovi.push("source: facebook");
    izvor.value = delovi.join(", ").slice(0, 300);
  }

  // 2. Proces u 5 koraka: linija se puni dok se skroluje, a ikonica se "pali"
  //    kad je linija stigne. Telefon: linija ide nadole i prati skrol (do 65%
  //    visine ekrana). Desktop: koraci su u redu, linija se puni sleva nadesno
  //    dok red prolazi kroz donju trećinu ekrana. Poslednja upaljena ikonica pulsira.
  var koraci = document.querySelector("[data-lp-koraci]");
  if (koraci) {
    var ikone = Array.prototype.slice.call(koraci.querySelectorAll(".lp-korak__ikonica"));
    var zakazano = false;
    var centar = function (el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    var osvezi = function () {
      zakazano = false;
      if (ikone.length < 2) return;
      var uspravno = getComputedStyle(koraci).flexDirection === "column";
      var prvi = centar(ikone[0]), poslednji = centar(ikone[ikone.length - 1]);
      var granica = window.innerHeight * 0.65;
      var duzina;
      if (uspravno) {
        var ukupno = poslednji.y - prvi.y;
        duzina = Math.max(0, Math.min(ukupno, granica - prvi.y));
        ikone.forEach(function (ik) { ik.classList.toggle("je-upaljena", centar(ik).y - prvi.y <= duzina + 1); });
      } else {
        var sirina = poslednji.x - prvi.x;
        var napredak = Math.max(0, Math.min(1, (granica - prvi.y) / (window.innerHeight * 0.3)));
        duzina = napredak * sirina;
        ikone.forEach(function (ik) { ik.classList.toggle("je-upaljena", centar(ik).x - prvi.x <= duzina + 1); });
      }
      koraci.style.setProperty("--lp-popuna", duzina + "px");
      var upaljene = ikone.filter(function (ik) { return ik.classList.contains("je-upaljena"); });
      ikone.forEach(function (ik) { ik.classList.toggle("je-aktivna", ik === upaljene[upaljene.length - 1]); });
    };
    var zakazi = function () { if (!zakazano) { zakazano = true; window.requestAnimationFrame(osvezi); } };
    koraci.classList.add("lp-koraci--ziv");
    osvezi();
    window.addEventListener("scroll", zakazi, { passive: true });
    window.addEventListener("resize", zakazi);
  }

  // 3. Razlozi na telefonu: slajder. Kartice se prevlače (CSS scroll-snap);
  //    tačke i strelice pokazuju gde smo i pomeraju za jednu karticu.
  var slajder = document.querySelector("[data-lp-slajder]");
  var kontrole = document.querySelector("[data-lp-slajder-kontrole]");
  if (slajder && kontrole) {
    var kartice = Array.prototype.slice.call(slajder.children);
    var tacke = Array.prototype.slice.call(kontrole.querySelectorAll("[data-lp-tacka]"));
    var nazad = kontrole.querySelector("[data-lp-nazad]");
    var napred = kontrole.querySelector("[data-lp-napred]");
    var trenutna = 0;
    var idiNa = function (i) {
      var k = kartice[Math.max(0, Math.min(kartice.length - 1, i))];
      var pomak = parseFloat(getComputedStyle(slajder).paddingLeft) || 0;
      slajder.scrollTo({ left: k.offsetLeft - pomak, behavior: smanjenoKretanje ? "auto" : "smooth" });
    };
    var obelezi = function () {
      var korak = kartice.length > 1 ? kartice[1].offsetLeft - kartice[0].offsetLeft : 1;
      var kraj = slajder.scrollWidth - slajder.clientWidth;
      trenutna = slajder.scrollLeft >= kraj - 2 ? kartice.length - 1 : Math.round(slajder.scrollLeft / korak);
      tacke.forEach(function (t, i) { t.setAttribute("aria-current", i === trenutna ? "true" : "false"); });
      nazad.disabled = slajder.scrollLeft <= 2;
      napred.disabled = slajder.scrollLeft >= kraj - 2;
    };
    tacke.forEach(function (t, i) { t.addEventListener("click", function () { idiNa(i); }); });
    nazad.addEventListener("click", function () { idiNa(trenutna - 1); });
    napred.addEventListener("click", function () { idiNa(trenutna + 1); });
    slajder.addEventListener("scroll", function () { window.requestAnimationFrame(obelezi); }, { passive: true });
    kontrole.hidden = false;
    obelezi();
  }

  // 4. Razlozi na desktopu: kartice ulaze jedna za drugom kad sekcija dođe na
  //    ekran (umesto rednih brojeva). Na telefonu je slajder, pa se ne radi.
  var mreza = document.querySelector("[data-lp-slajder]");
  if (mreza && !smanjenoKretanje && "IntersectionObserver" in window && window.matchMedia("(min-width: 960px)").matches) {
    mreza.classList.add("lp-otkrij");
    var posmatrac = new IntersectionObserver(function (unosi) {
      unosi.forEach(function (u) {
        if (u.isIntersecting) { mreza.classList.add("je-vidljivo"); posmatrac.disconnect(); }
      });
    }, { threshold: 0.2 });
    posmatrac.observe(mreza);
  }

  // 5. Traka sa akcijom: koliko je dana ostalo do isteka (rok iz CMS-a, "gggg-mm-dd").
  //    Posle isteka traka i oznake akcije nestaju (i kad sajt nije ponovo izrađen).
  var rok = document.querySelector("[data-lp-rok]");
  if (rok) {
    var d = rok.getAttribute("data-lp-rok").split("-").map(Number);
    var kraj = new Date(d[0], d[1] - 1, d[2], 23, 59, 59);
    var danas = new Date();
    var dana = Math.floor((new Date(kraj.getFullYear(), kraj.getMonth(), kraj.getDate()) - new Date(danas.getFullYear(), danas.getMonth(), danas.getDate())) / 86400000);
    if (dana < 0) document.querySelectorAll("[data-bez-akcije]").forEach(function (e) { e.textContent = e.getAttribute("data-bez-akcije"); });
    if (dana < 0) document.querySelectorAll(".lp-akcija, .lp-oznaka-akcije").forEach(function (e) { e.remove(); });
    else if (dana === 0) rok.textContent += " · ističe danas";
    else if (dana > 0) rok.textContent += " · još " + dana + (dana % 10 === 1 && dana % 100 !== 11 ? " dan" : " dana");
  }
})();
