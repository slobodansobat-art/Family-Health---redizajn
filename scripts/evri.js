// Iznos u evrima: 1980 -> "1.980 €", 163.33 -> "163,33 €"
export function formatirajEvre(iznos) {
  const broj = Number(iznos);
  if (!isFinite(broj)) return String(iznos ?? "");
  const zaokruzen = Math.round(broj * 100) / 100;
  const [ceo, dec] = zaokruzen.toFixed(2).split(".");
  const saTackama = ceo.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (dec === "00" ? saTackama : `${saTackama},${dec}`) + "\u00a0€";
}
