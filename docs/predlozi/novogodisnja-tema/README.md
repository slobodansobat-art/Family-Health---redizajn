# Predlog: novogodišnja tema (odloženo za kasniju fazu)

Status: **odloženo** (odluka 10. decembra 2026). Nije na sajtu; postoji samo kao predlog na kanvasu,
na posebnoj stranici kanvasa „Novogodišnja tema” (ekrani `PredlogNovaGodina` i `MobilePredlogNovaGodina`).
Kopije ta dva ekrana, onakve kakve su odobrene na kanvasu, su u ovom folderu.

## Šta tema sadrži (prikazano na prodajnoj stranici /cuvanje-maticnih-celija/)

- **Kapica na logu**: crvena (#B23A48), sedi na gornjem levom ćošku slova „F”, nagnuta ulevo,
  kićanka visi levo ispred loga. Položaj koji je Slobodan namestio:
  - desktop (logo 40 px): `left: -19px; top: -21px; width: 34px`, unutar `span`-a sa tekstom loga, nagib −35°
  - mobilni (logo 30 px): `left: -15px; top: -17px; width: 26px`, nagib −35°
  - transformacija: `scaleX(-1) rotate(35deg)` (ogledalo, pa nagib), `transform-origin: 50% 70%`
  - zaglavlje je u temi 12 px više (desktop `padding-top: 30px`, mobilni `24px`) da kapica ne udara u traku sa akcijom
- **Pahulje umesto mehurića** u heroju (bele i bledoljubičaste, polako padaju) i nekoliko jedva vidljivih u sekciji sa formom.
- **Tanki zlatni okviri** (#D8B878, svetliji #E9D7AE na karticama razloga): ponuda u heroju, kartice razloga, kartica sa cenom, forma.
- **Grančice imele** (listovi #1F7A6E/#17463F, bobice #B23A48) na ponudi u heroju i kartici sa cenom.
- **Poklončići** (ljubičasti sa zlatnom trakom, crveni sa tačkicama, krem sa crvenom trakom) pored fotografije u heroju i na uglu kartice sa formom.
- **Tople lampice** na tankoj zlatnoj žici u gornjem desnom uglu sekcije „Zašto Family Health”, blago trepere.
- U traci sa akcijom pahulja umesto zvezdice.
- Odbačeno: zelena girlanda sa kuglicama („previše kič”).
- Crvena boja samo na kapici i bobicama; sve ostalo u bojama sajta. Uz „smanjeno kretanje” pahulje i lampice miruju.

## Plan za sajt (kad se tema bude uvodila)

- U CMS-u podešavanje „Praznična tema” sa izborom i datumima od–do; tema se sama uključuje i isključuje
  (predlog za Novu godinu i Božić: 15. decembar – 14. januar).
- Važi samo za Trudnoću i bebu, Matične ćelije, Zdravo mamu i prodajnu stranicu. **Onkologija bez teme.**
- Sve se crta kodom (SVG/CSS), bez slika; ne utiče na brzinu.
- Pre uvođenja: **saglasnost direktora za kapicu na logu** (menja znak firme). Bez nje tema radi i samo sa ostalim detaljima.
- Moguće kasnije teme po istom šablonu: Materice (unutar novogodišnjeg perioda), 8. mart, Uskrs (datumi se upisuju ručno svake godine).

## Alati

`docs/alati/kanvas-prodajna/` sadrži generator kanvas ekrana prodajne stranice (`gen.py`, uz `TEMA = True`
pravi ove ekrane) i skripte za merenje visina. Pokreće se iz foldera sa kopijom kanvasa
(`gen.py <json sadržaja> <izlaz> visine.json`); putanje u `run.sh` su za radni folder sesije i treba ih prilagoditi.
