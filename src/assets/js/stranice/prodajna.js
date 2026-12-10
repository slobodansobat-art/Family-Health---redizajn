// Prodajna stranica (kampanje): u skriveno polje "izvor" forme upisuje odakle je
// posetilac došao (UTM parametri iz linka oglasa), da se u prijavi vidi koja
// kampanja je dovela upit. Bez UTM parametara polje ostaje prazno.
(function () {
  var polje = document.querySelector("[data-lp-izvor]");
  if (!polje) return;
  var p = new URLSearchParams(window.location.search);
  var delovi = [];
  ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) {
    if (p.get(k)) delovi.push(k.replace("utm_", "") + ": " + p.get(k));
  });
  if (!delovi.length && p.get("fbclid")) delovi.push("source: facebook");
  polje.value = delovi.join(", ").slice(0, 300);
})();
