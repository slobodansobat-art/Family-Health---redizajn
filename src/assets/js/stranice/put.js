// Linija sa tačkama koja se puni pri skrolovanju (isto ponašanje kao koraci na
// prodajnoj stranici). Radi na svakoj listi sa atributom data-put; tačke
// imaju klasu .put-tacka. Stil: css/komponente/put.css
(function () {
  document.querySelectorAll("[data-put]").forEach(function (lista) {
    var tacke = Array.prototype.slice.call(lista.querySelectorAll(".put-tacka"));
    if (tacke.length < 2) return;
    var linija = document.createElement("span");
    linija.className = "put-linija";
    tacke[0].appendChild(linija);
    var zakazano = false;
    var centar = function (el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    var osvezi = function () {
      zakazano = false;
      var a = centar(tacke[0]), z = centar(tacke[tacke.length - 1]);
      var granica = window.innerHeight * 0.65;
      var uspravno = z.y - a.y > z.x - a.x;
      // Uspravno: linija prati 65% visine ekrana. Vodoravno: puni se dok red prolazi kroz donji deo ekrana.
      var duzina = uspravno
        ? Math.max(0, Math.min(z.y - a.y, granica - a.y))
        : (z.x - a.x) * Math.max(0, Math.min(1, (granica - a.y) / (window.innerHeight * 0.3)));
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
  });
})();
