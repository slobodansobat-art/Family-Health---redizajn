// Oznake u tekstovima ({cenaTrio}, {rataMaticne}, {telefon}...) -> prave vrednosti.
// Spisak je u scripts/mobilni/crtaj.js, podaci(); isti je za desktop i telefon.
import { podaci } from "./mobilni/crtaj.js";
export function popuniOznake(x, oznake = podaci().oznake) {
  if (typeof x === "string") return x.replace(/\{(\w+)\}/g, (c, o) => oznake[o] ?? c);
  if (Array.isArray(x)) return x.map((y) => popuniOznake(y, oznake));
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, popuniOznake(v, oznake)]));
  return x;
}
