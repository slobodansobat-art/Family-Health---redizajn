"""Uskršnja tema za kanvas prodajne stranice (isti raspored kao novogodišnja, drugi ukrasi).
USKRS(g) vraća zamene za globalne vrednosti iz gen.py.

  kapica na logu      -> crveno jaje sa tankom šarom (isti klizači za nagib i položaj)
  pahulje u heroju    -> latice koje polako padaju (roze, bele, bledožute, lila)
  imela na karticama  -> grančica vrbe sa macama (Vrbica)
  zlatni okviri       -> bledozeleni (prolećni) okviri
  lampice u razlozima -> grančica sa sitnim obojenim jajima koja se blago njišu
  ikonica u traci     -> cvet
"""
import datetime, math

CRVENA = '#B23A48'
SARA = '#F3E3B8'
JAJA = ['#B23A48', '#F2B8C6', '#A9CDB4', '#F1D98B', '#C5B5D9']


class Vece:
    """Grančica vrbe je tanja od imele, pa je crtamo za trećinu veću na istom mestu."""
    def __init__(self, s): self.s = s
    def format(self, t, r, w): return self.s.format(t=round(t * 1.35), r=r, w=round(w * 1.35))


def USKRS(g):
    e = g['e']

    jaje = ('<svg viewBox="0 0 40 34" aria-hidden="true" style="position: absolute; left: {l}px; top: {t}px; width: {w}px; height: auto; transform: {{{{kapaT}}}}; transform-origin: 50% 70%; overflow: visible;">'
            f'<path d="M20 3 C27.5 3 32 13.5 32 20.5 C32 27.5 26.8 32 20 32 C13.2 32 8 27.5 8 20.5 C8 13.5 12.5 3 20 3 Z" fill="{CRVENA}"></path>'
            f'<path d="M8.7 17.6 Q11.4 15.2 14.1 17.6 T19.5 17.6 T24.9 17.6 T31.3 17.6" fill="none" stroke="{SARA}" stroke-width="1.5" stroke-linecap="round"></path>'
            f'<path d="M8.4 23.2 H31.6" fill="none" stroke="{SARA}" stroke-width="1" stroke-opacity=".8"></path>'
            f'<circle cx="14.5" cy="27.4" r="1" fill="{SARA}"></circle><circle cx="20" cy="28.2" r="1" fill="{SARA}"></circle><circle cx="25.5" cy="27.4" r="1" fill="{SARA}"></circle>'
            f'<circle cx="17" cy="11" r=".9" fill="{SARA}"></circle><circle cx="23" cy="11" r=".9" fill="{SARA}"></circle>'
            '<path d="M14.2 9.4 Q15.8 6.3 18.6 5.4" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"></path></svg>')

    def cvet(size, color, sw=2):
        latice = ''.join(f'<ellipse cx="12" cy="6.6" rx="3.3" ry="4.6" transform="rotate({k * 72} 12 12)"></ellipse>' for k in range(5))
        return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="{color}" aria-hidden="true">{latice}'
                '<circle cx="12" cy="12" r="2.6" fill="#FFFFFF" fill-opacity=".55"></circle></svg>')

    def latica(size, color):
        return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" aria-hidden="true">'
                f'<path d="M12 2 C17.5 6.5 18 14 12 22 C6 14 6.5 6.5 12 2 Z" fill="{color}"></path>'
                '<path d="M12 5 V18" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="1" stroke-linecap="round"></path></svg>')

    def latice(items):
        """Latice koje polako padaju (zamena za pahulje)."""
        return ''.join(f'<span class="fh-pah" style="left: {l}%; animation-duration: {d}s; animation-delay: -{dl}s;">{latica(s, c)}</span>' for l, s, c, d, dl, sw in items)

    boje = {'#C5B5D9': '#F2B8C6', '#FFFFFF': '#FFFFFF', '#DCCDEB': '#F1D98B', '#A27BC9': '#C5B5D9'}
    prevedi = lambda lista: [(l, round(s * 1.3), boje.get(c, c), d, dl, sw) for l, s, c, d, dl, sw in lista]
    forma = [(l, round(s * 1.3), ('#F2B8C6' if c == '#DCCDEB' else c), d, dl, sw) for l, s, c, d, dl, sw in g['SNEG_F']]

    macica = lambda x, y, ugao, k=1.0: (f'<g transform="rotate({ugao} {x} {y})"><ellipse cx="{x}" cy="{y}" rx="{4.4 * k:.1f}" ry="{2.7 * k:.1f}" fill="#EEEAE4" stroke="#CFC6BB" stroke-width=".8"></ellipse>'
                                         f'<ellipse cx="{x - 3.6 * k:.1f}" cy="{y}" rx="{1.3 * k:.1f}" ry="{1.6 * k:.1f}" fill="#8B6A4E"></ellipse></g>')
    vrbica = ('<svg viewBox="0 0 60 40" aria-hidden="true" style="position: absolute; top: {t}px; right: {r}px; width: {w}px; height: auto; transform: rotate(8deg); overflow: visible;">'
              '<path d="M5 36 C18 29 34 20 57 4" fill="none" stroke="#7A5A3F" stroke-width="2.4" stroke-linecap="round"></path>'
              '<path d="M30 21.5 C33 14 38 10.5 45 8.5" fill="none" stroke="#7A5A3F" stroke-width="1.8" stroke-linecap="round"></path>'
              + macica(17, 28.5, -30, 1.45) + macica(29, 21, -34, 1.45) + macica(42, 12.5, -38, 1.35) + macica(53, 6, -42, 1.15) + macica(41, 7.5, -16, 1.15)
              # mala crvena mašna na dnu grančice
              + f'<path d="M8 34 C3 29 1 35 6.5 36.5 Z" fill="{CRVENA}"></path><path d="M8 34 C12 28.5 15 33.5 9.5 36.5 Z" fill="{CRVENA}"></path>'
              + '<path d="M7.6 35.4 L4.5 41" stroke="#B23A48" stroke-width="1.6" stroke-linecap="round"></path><path d="M8.6 35.6 L10.5 41.5" stroke="#9A2E3B" stroke-width="1.6" stroke-linecap="round"></path>'
              + '<circle cx="8.2" cy="35.2" r="1.7" fill="#9A2E3B"></circle>'
              + '</svg>')

    def jaja_na_grani(W, n, dub, gid, r=1.0):
        """Tanka grančica vrbe sa sitnim obojenim jajima koja se blago njišu (zamena za lampice)."""
        def t2(t):
            x0, y0, x1, y1, x2, y2, x3, y3 = 0, 4, W * .3, dub, W * .65, dub * .2, W, dub * .55
            x = (1-t)**3*x0 + 3*(1-t)**2*t*x1 + 3*(1-t)*t**2*x2 + t**3*x3
            y = (1-t)**3*y0 + 3*(1-t)**2*t*y1 + 3*(1-t)*t**2*y2 + t**3*y3
            return x, y
        d = f'M0 4 C{W*.3:.1f} {dub:.1f} {W*.65:.1f} {dub*.2:.1f} {W} {dub*.55:.1f}'
        out = [f'<path d="{d}" fill="none" stroke="#8B6A4E" stroke-width="{1.4 * r:.1f}" stroke-linecap="round"></path>']
        broj = max(3, round(n * .7))
        for i in range(broj):
            x, y = t2((i + .5) / broj)
            # maca na grani između jaja
            mx, my = t2((i + 1) / broj) if i < broj - 1 else t2(.02)
            out.append(f'<ellipse cx="{mx:.1f}" cy="{my - 2.4 * r:.1f}" rx="{3.2 * r:.1f}" ry="{2 * r:.1f}" transform="rotate(-25 {mx:.1f} {my - 2.4 * r:.1f})" fill="#EEEAE4" stroke="#CFC6BB" stroke-width=".7"></ellipse>')
            duz = (10 + (i % 2) * 9) * r
            bo = JAJA[i % len(JAJA)]
            rx, ry = 5.2 * r, 6.8 * r
            cy = y + duz + ry
            out.append(f'<g class="fh-ljulj" style="transform-origin: {x:.1f}px {y:.1f}px; animation-delay: -{(i * .9) % 3.6:.1f}s;">'
                       f'<path d="M{x:.1f} {y:.1f} V{y + duz:.1f}" stroke="#B69550" stroke-width=".9"></path>'
                       f'<ellipse cx="{x:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{bo}"></ellipse>'
                       f'<path d="M{x - rx + .6:.1f} {cy:.1f} Q{x - rx / 2:.1f} {cy - 1.8 * r:.1f} {x:.1f} {cy:.1f} T{x + rx - .6:.1f} {cy:.1f}" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="{1 * r:.1f}"></path>'
                       f'<circle cx="{x - rx * .35:.1f}" cy="{cy - ry * .45:.1f}" r="{1.1 * r:.1f}" fill="#FFFFFF" fill-opacity=".45"></circle></g>')
        return f'<svg viewBox="0 0 {W} {dub + 40 * r:.0f}" width="{W}" height="{dub + 40 * r:.0f}" aria-hidden="true" style="display: block; overflow: visible;">' + ''.join(out) + '</svg>'

    AK = dict(g['AK'], naziv='Uskršnja akcija', vaziDo='2027-05-09')
    css = (g['CSS'] + '\n@keyframes fh-ljulj{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}'
           '\n.fh-ljulj{animation:fh-ljulj 3.6s ease-in-out infinite}'
           '\n@media (prefers-reduced-motion: reduce){.fh-ljulj{animation:none}}')
    return {
        'KAPA': jaje, 'pahulja': cvet, 'sneg': latice,
        'SNEG_D': prevedi(g['SNEG_D']), 'SNEG_M': prevedi(g['SNEG_M']), 'SNEG_F': forma,
        'GRANCICA': Vece(vrbica), 'ZLATO': '#9CC5A8', 'ZLATO_SVETLO': '#D3E7D9',
        'lampice': jaja_na_grani, 'CSS': css,
        'AK': AK, 'AKON': True, 'OZN_PONUDE': AK['naziv'],
        'TEMA_D': 'PredlogUskrs',
        # traka broji dane kao da se stranica gleda tokom kampanje (pravoslavni Uskrs 2027: 2. maj)
        'TEMA_DANAS': datetime.date(2027, 4, 19),
    }
