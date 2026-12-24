// Sadržaj svih stranica. Svaka stranica ima svoj JSON u src/sadrzaj/stranice.
// U šablonu: stranice.harmony.hero.naslov  (harmony = ime fajla harmony.json)
// Cene imaju jedan izvor: testovi u trudnoca.json (testovi.paketi), matične ćelije u
// maticne-celije.json (paketi). Ostale stranice ih dobijaju ovde ili kroz oznake {cenaTrio}.
import fs from "node:fs";
import path from "node:path";
import { popuniOznake } from "../../scripts/oznake.js";

const FOLDER = "src/sadrzaj/stranice";

export default () => {
  const stranice = {};
  for (const fajl of fs.readdirSync(FOLDER).filter((f) => f.endsWith(".json"))) {
    const kljuc = path.basename(fajl, ".json").replace(/-([a-z])/g, (_, s) => s.toUpperCase());
    stranice[kljuc] = popuniOznake(JSON.parse(fs.readFileSync(path.join(FOLDER, fajl), "utf8")));
  }
  const cena = (naziv) => stranice.trudnoca.testovi.paketi.find((p) => p.naziv === naziv).cena;
  for (const p of stranice.harmony.paketi.stavke) p.cena = cena(p.naziv.replace("Harmony ", ""));
  stranice.symphony.cena.cena = cena("Symphony");
  const mc = stranice.maticneCelije.paketi, kartica = stranice.trudnoca.maticne.kartica;
  kartica.cena = mc.stavke[0].cena;
  kartica.brojRata = mc.obracun.brojRata;
  kartica.popust = mc.prenatalni.popust;
  // Akcija kojoj je prošao rok ("vaziDo", uključivo) više se ne prikazuje
  const akcija = stranice.cuvanjeMaticnihCelija.akcija;
  const danas = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Belgrade" }).format(new Date());
  if (akcija.vaziDo && akcija.vaziDo < danas) akcija.ukljuceno = false;
  return stranice;
};
