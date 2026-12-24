// Ponašanje mobilnog ekrana "maticne". Tekstovi: src/sadrzaj/mobilni/maticne.json (oznaka T)
FHM.strana("maticne", function (Osnova, T, C) {
class Strana extends Osnova {
  constructor(props) { super(props); this.state = { pack: 0, toti: false, prenat: false, open: -1, step: -1, week: 30, wflip: false, bq: 0, seen: [0], bflip: false }; }
  renderVals() {
    const eur = (n) => {
      const fixed = (Math.round(n * 100) / 100).toFixed(2);
      let [i, d] = fixed.split('.');
      i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      return (d === '00' ? i : i + ',' + d) + ' €';
    };
    const packData = C.paketi;
    const pk = this.state.pack, toti = this.state.toti, prenat = this.state.prenat;
    const packs = packData.map((p, i) => ({
      years: String(p.years), priceText: eur(p.price),
      pressed: i === pk ? 'true' : 'false',
      bg: i === pk ? '#662D91' : '#FFFFFF', fg: i === pk ? '#FFFFFF' : '#2F1544', border: i === pk ? '#662D91' : '#E2D6EE',
      pick: () => { if (this.state.pack !== i) this.setState({ pack: i }); }
    }));
    const sp = packData[pk];
    // Popust 300 € na osnovnu cenu paketa, uz prenatalni test urađen kod nas
    const total = sp.price - (prenat ? C.popust : 0) + (toti ? C.toti : 0);
    const summary = { title: T("ped4bb2") + sp.years + T("p81e327") + (toti ? T("p47eead") : ''), total: eur(total), monthly: eur(total / C.brojRata) };

    const faqData = [
      { q: T("p99dad5"), a: T("pacfd4c") },
      { q: T("p4341ed"), a: T("p019605") },
      { q: T("p2fadb6"), a: T("pf1e7bc") },
      { q: T("paa1d87"), a: T("pc39211") },
      { q: T("pd04858"), a: T("p70767c") },
      { q: T("p64f725"), a: T("p53f164") },
      { q: T("pd12eeb"), a: T("pa75caf") }
    ];
    const op = this.state.open;
    const faqs = faqData.map((f, i) => ({
      q: f.q, a: f.a,
      expanded: i === op ? 'true' : 'false',
      rows: i === op ? '1fr' : '0fr',
      rot: i === op ? '45deg' : '0deg',
      toggle: () => this.setState({ open: this.state.open === i ? -1 : i })
    }));

    const bData = [
      { q: T("p3c6c20"), big: T("p345658"), cap: T("p14a7fb"), a: T("pf460d3") },
      { q: T("pf4b587"), big: T("p4a241c"), cap: T("p9ae1c1"), a: T("p994490") },
      { q: T("p8bc238"), big: T("p255e13"), cap: T("p7a403f"), a: T("p62aa76") },
      { q: T("pd02783"), big: 'HTA', cap: T("pe75a96"), a: T("p4c27e0") },
      { q: T("p89abd4"), big: T("p4997c2"), cap: T("p00c7ee"), a: T("pe8abf0") },
      { q: T("p597855"), big: T("pa0bef2"), cap: T("pd47206"), a: T("p7bd8bb") }
    ];
    const bq = this.state.bq, seen = this.state.seen;
    // "Pročitano" raste samo kada korisnik klikne na pitanje ili na "Sledeće pitanje"
    const pickB = (i) => { if (this.state.bq !== i) this.setState({ bq: i, bflip: !this.state.bflip, seen: this.state.seen.includes(i) ? this.state.seen : this.state.seen.concat(i) }); };
    const bqs = bData.map((d, i) => {
      const on = i === bq, was = seen.includes(i);
      return {
        q: d.q, pressed: on ? 'true' : 'false', seen: was,
        bg: on ? '#F5F1FA' : 'transparent', fg: on ? '#2F1544' : '#4B5363',
        box: was ? '#662D91' : '#C5B5D9', boxBg: was ? '#662D91' : '#FFFFFF',
        pick: () => pickB(i)
      };
    });

    const stepData = [
      { when: T("pa69a3b"), title: T("p61423e"), head: T("pf2f9ec"), text: T("p5b7dc9"), facts: [T("p96c012"), T("p1e81d2")] },
      { when: T("pc8990b"), title: T("pe0c87c"), head: T("p61876e"), text: T("ped56b7"), facts: [T("p429173"), T("p9e5f1a")] },
      { when: T("paad6d6"), title: T("p0fd066"), head: T("pcdcea1"), text: T("p71bf2d"), facts: [T("padae4d"), T("p92e3b5")] },
      { when: T("p8da221"), title: T("p4a8a06"), head: T("pb96edd"), text: T("pf13b68"), facts: [T("p8a3ed7"), T("pea0e5a")] },
      { when: T("pae5aa5"), title: T("p2fd41e"), head: T("pecf49f"), text: T("p525e6c"), facts: [T("p4302e7"), T("pb557ba")] },
      { when: T("p77a697"), title: T("p009843"), head: T("pcda53f"), text: T("p0a7085"), facts: [T("p672ad4"), T("pcce490")] }
    ];
    const si = this.state.step;
    const steps = stepData.map((d, i) => ({
      n: i + 1, when: d.when, title: d.title, head: d.head, text: d.text, f1: d.facts[0], f2: d.facts[1],
      expanded: i === si ? 'true' : 'false', rows: i === si ? '1fr' : '0fr', rot: i === si ? '45deg' : '0deg',
      dotBg: i === si ? '#662D91' : '#FFFFFF', dotFg: i === si ? '#FFFFFF' : '#662D91', dotBorder: i === si ? '#662D91' : '#DCCDEB',
      ring: i === si ? '0 0 0 6px #ECE3F5' : 'none', titleColor: i === si ? '#2F1544' : '#4B5363',
      toggle: () => this.setState({ step: this.state.step === i ? -1 : i })
    }));

    // Rok za odluku: ista logika kao na desktopu
    const w = this.state.week;
    const setW = (n) => { const v = Math.max(12, Math.min(42, n)); if (v !== this.state.week) this.setState({ week: v, wflip: !this.state.wflip }); };
    const left = Math.max(0, 40 - w);
    const nedelja = (n) => (n % 10 === 1 && n % 100 !== 11) ? 'nedelja' : ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) ? 'nedelje' : 'nedelja';
    let wk;
    if (w < 20) wk = { title: T("p679b59"), text: T("pc28c6a") + left + ' ' + nedelja(left) + '. Mnogi roditelji odluku donose u drugom trimestru, posle besplatnih konsultacija.' };
    else if (w < 32) wk = { title: T("p3335c0"), text: T("pc28c6a") + left + ' ' + nedelja(left) + '. Uporedite ponude bez žurbe, a set preuzmite na vreme, najbolje do 36. nedelje.' };
    else if (w < 36) wk = { title: T("pd0f8f2"), text: T("pc28c6a") + left + ' ' + nedelja(left) + '. Ugovor i set treba da budu spremni pre 36. nedelje, jer porođaj može da počne i ranije.' };
    else if (w < 38) wk = { title: T("p8b46fb"), text: T("pc28c6a") + left + ' ' + nedelja(left) + T("pad7915") };
    else wk = { title: T("p6b34cc"), text: T("pe6e4e2") };

    return {
      setPut: FHM.put,
      packs, summary, faqA: faqs.slice(0, 4), faqB: faqs.slice(4), bank: bData.map((q, i) => ({ ...q, odg: [T("p6867a9"), T("pa76353"), T("pd7c652"), T("p4598e1"), T("pf86ce5"), T("pfc6a3c")][i] })), yes: true, wKasno: w >= 38, wNaVreme: w < 38, wStop: 'calc(14px + (100% - 28px) * ' + ((w - 12) / 30).toFixed(3) + ')', paketText: summary.title,
      bqs, ba: { q: bData[bq].q, big: bData[bq].big, cap: bData[bq].cap, a: bData[bq].a, n: bq + 1 },
      bCls: this.state.bflip ? 'fh-pb' : 'fh-pa',
      seenText: T("p1a8bc8") + seen.length + T("p5f4800"),
      bNext: () => pickB((bq + 1) % 6),
      steps,
      week: String(w), wk,
      wSlide: (e) => setW(parseInt(e.target.value, 10)),
      wkCls: this.state.wflip ? 'fh-pb' : 'fh-pa',
      wMinus: () => setW(w - 1), wPlus: () => setW(w + 1),
      totiOn: toti ? 'true' : 'false',
      toggleBg: toti ? '#662D91' : '#8E80A3',
      knobLeft: toti ? '26px' : '4px',
      toggleToti: () => this.setState({ toti: !this.state.toti }),
      prenatOn: prenat ? 'true' : 'false', prenatYes: prenat,
      prenatBg: prenat ? '#662D91' : '#8E80A3',
      prenatKnob: prenat ? '26px' : '4px',
      togglePrenat: () => this.setState({ prenat: !this.state.prenat })
    };
  }
}
return Strana;
});
