// Mali HTML parser za šablone mobilnih ekrana (src/mobilni/*.html).
// Čvor je običan tekst (string) ili niz: [ime, { atributi }, [deca]].
// Šabloni su uredno zatvoreni, pa nije potreban ceo HTML parser.
const BEZ_KRAJA = new Set(["area", "br", "col", "hr", "img", "input", "link", "meta", "source", "wbr"]);

export function parsiraj(html) {
  const koren = ["#", {}, []];
  const stek = [koren];
  let i = 0;
  while (i < html.length) {
    if (html.startsWith("<!--", i)) { i = html.indexOf("-->", i) + 3; continue; }
    if (html[i] === "<" && /[a-zA-Z/]/.test(html[i + 1])) {
      if (html[i + 1] === "/") {
        const k = html.indexOf(">", i);
        const ime = html.slice(i + 2, k).trim();
        const cvor = stek.pop();
        if (cvor[0] !== ime) throw new Error(`Pogrešno zatvoren tag: </${ime}>, očekivan </${cvor[0]}> oko: ${html.slice(i - 80, i + 20)}`);
        i = k + 1;
        continue;
      }
      const m = /^<([a-zA-Z][\w-]*)/.exec(html.slice(i, i + 60));
      const atributi = {};
      let j = i + m[0].length;
      let sam = false;
      for (;;) {
        while (/\s/.test(html[j])) j++;
        if (html[j] === ">") { j++; break; }
        if (html[j] === "/" && html[j + 1] === ">") { sam = true; j += 2; break; }
        let a = j;
        while (!/[\s=>/]/.test(html[j])) j++;
        const ime = html.slice(a, j);
        if (html[j] === "=") {
          const nav = html[j + 1];
          const k = html.indexOf(nav, j + 2);
          atributi[ime] = html.slice(j + 2, k);
          j = k + 1;
        } else atributi[ime] = "";
      }
      const cvor = [m[1], atributi, []];
      stek[stek.length - 1][2].push(cvor);
      if (!sam && !BEZ_KRAJA.has(m[1])) stek.push(cvor);
      i = j;
      continue;
    }
    let k = html.indexOf("<", i + 1);
    if (k < 0) k = html.length;
    stek[stek.length - 1][2].push(html.slice(i, k));
    i = k;
  }
  if (stek.length !== 1) throw new Error("Nezatvoren tag: " + stek[stek.length - 1][0]);
  return koren[2];
}

export function uTekst(cvorovi) {
  return cvorovi.map((c) => {
    if (typeof c === "string") return c;
    const [ime, at, deca] = c;
    const a = Object.entries(at).map(([k, v]) => (v === "" ? ` ${k}` : ` ${k}="${v}"`)).join("");
    return BEZ_KRAJA.has(ime) ? `<${ime}${a}>` : `<${ime}${a}>${uTekst(deca)}</${ime}>`;
  }).join("");
}

export { BEZ_KRAJA };
