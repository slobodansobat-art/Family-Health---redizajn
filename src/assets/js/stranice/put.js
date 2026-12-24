// Linija sa tačkama koja se puni pri skrolovanju (isto ponašanje kao koraci na
// prodajnoj stranici). Radi na svakoj listi sa atributom data-put; tačke
// imaju klasu .put-tacka. Stil: css/komponente/put.css
// Dodatne reči u data-put:
//   osnova   skripta crta i osnovnu tanku liniju (stranica nema svoju)
//   sam      linija se napuni sama čim se lista vidi (stranice Hvala, gde se malo skroluje)
//   mobilni  samo na telefonu i tabletu (ispod 960px)
(function () {
  document.querySelectorAll("[data-put]").forEach(function (lista) {
    var tacke = Array.prototype.slice.call(lista.querySelectorAll(".put-tacka"));
    if (tacke.length < 2) return;
    var linija = document.createElement("span");
    linija.className = "put-linija";
    var rezim = " " + lista.getAttribute("data-put") + " ";
    var samo = rezim.indexOf(" sam ") >= 0, uzak = rezim.indexOf(" mobilni ") >= 0 ? window.matchMedia("(max-width: 959px)") : null;
    var mirno = window.matchMedia("(prefers-reduced-motion: reduce)").matches, pocetak = 0;
    var osnova = null;
    if (rezim.indexOf(" osnova ") >= 0) { osnova = document.createElement("span"); osnova.className = "put-osnova"; tacke[0].appendChild(osnova); }
    tacke[0].appendChild(linija);
    var zakazano = false;
    var centar = function (el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    var osvezi = function () {
      zakazano = false;
      if (uzak && !uzak.matches) {
        linija.style.cssText = "display:none"; if (osnova) osnova.style.cssText = "display:none";
        tacke.forEach(function (t) { t.classList.remove("je-upaljena", "je-aktivna"); });
        return;
      }
      var a = centar(tacke[0]), z = centar(tacke[tacke.length - 1]);
      var granica = window.innerHeight * 0.65;
      var uspravno = z.y - a.y > z.x - a.x;
      // Uspravno: linija prati 65% visine ekrana. Vodoravno: puni se dok red prolazi kroz donji deo ekrana.
      var duzina = uspravno
        ? Math.max(0, Math.min(z.y - a.y, granica - a.y))
        : (z.x - a.x) * Math.max(0, Math.min(1, (granica - a.y) / (window.innerHeight * 0.3)));
      var ukupno = uspravno ? z.y - a.y : z.x - a.x;
      if (samo) {
        if (!pocetak && granica >= a.y) pocetak = performance.now();
        var deo = !pocetak ? 0 : mirno ? 1 : Math.min(1, (performance.now() - pocetak) / 1800);
        duzina = ukupno * deo;
        if (pocetak && deo < 1) zakazi();
      }
      if (osnova) osnova.style.cssText = uspravno
        ? "left:50%;margin-left:-.5px;width:1px;top:50%;height:" + ukupno + "px"
        : "top:50%;margin-top:-.5px;height:1px;left:50%;width:" + ukupno + "px";
      var ivica = tacke[0].offsetWidth / 2, px = Math.max(0, duzina - ivica) + "px";
      linija.style.cssText = uspravno
        ? "left:50%;margin-left:-1px;width:2px;top:calc(50% + " + ivica + "px);height:" + px
        : "top:50%;margin-top:-1px;height:2px;left:calc(50% + " + ivica + "px);width:" + px;
      var zadnja = -1;
      tacke.forEach(function (t, i) {
        var c = centar(t), upaljena = granica >= a.y && (uspravno ? c.y - a.y : c.x - a.x) <= duzina + 1;
        t.classList.toggle("je-upaljena", upaljena);
        if (upaljena) zadnja = i;
      });
      tacke.forEach(function (t, i) { t.classList.toggle("je-aktivna", i === zadnja); });
    };
    var zakazi = function () { if (!zakazano) { zakazano = true; window.requestAnimationFrame(osvezi); } };
    osvezi();
    window.addEventListener("scroll", zakazi, { passive: true });
    window.addEventListener("resize", zakazi);
    window.addEventListener("load", zakazi);
    // visina se menja kad se korak otvori ili zatvori
    if (window.ResizeObserver) new ResizeObserver(zakazi).observe(lista);
  });
})();
