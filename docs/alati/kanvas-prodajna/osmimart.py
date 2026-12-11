"""Tema za 8. mart "Lale" za kanvas prodajne stranice.
Raspored i tekstovi ostaju isti; tema menja samo ukrase i boje.

Ideja: ljubičasta je zvanična boja Dana žena (uz zelenu i belu), a to je već boja Family Health-a.
Zato pozadine ostaju ljubičaste, a tema dodaje lale (cveće koje se kod nas daje za 8. mart),
zelene okvire i jedan crtež lale tankom linijom, kao potpis.

  logo            -> mala lala koja "raste" odmah posle TM (klizači: Tweaks -> Lala)
  traka akcije    -> roze oznaka sa lalom
  heroj           -> velika lala nacrtana jednom tankom linijom iza fotografije, buket od tri lale pored nje
  ponuda i cena   -> po jedna lala položena preko ugla kartice; zeleni okviri
  zašto FH        -> tri lale u nizu na gornjoj ivici, kao mala leja
  forma           -> buket na uglu kartice, lala tankom linijom u pozadini
OSMI(g) vraća zamene za globalne vrednosti iz gen.py.
"""
import datetime, re

ROZE, ROZE_T, ROZE_S = '#E25C84', '#C2456C', '#F4A3BA'
KORAL, KORAL_T = '#F08A6C', '#D96E52'
BELA, BELA_T = '#FFF7F9', '#E9C9D3'
LJUB, LJUB_T = '#8E5BB8', '#6E3F96'
ZELENA, ZELENA_T, ZELENA_S = '#5E9C6E', '#3F7A52', '#8FC09A'

BOJE = {'roze': (ROZE, ROZE_T), 'koral': (KORAL, KORAL_T), 'bela': (BELA, BELA_T), 'ljub': (LJUB, LJUB_T)}


def cvet(boja, cx=20, cy=8, s=1.0):
    """Glava lale (čašica od tri latice)."""
    b, t = BOJE[boja]
    obris = f' stroke="{BELA_T}" stroke-width=".8"' if boja == 'bela' else ''
    p = lambda d: d  # pomoćno, radi čitljivosti
    return (f'<g transform="translate({cx} {cy}) scale({s})">'
            f'<path d="M-10 6 C-10 18 -6 26 0 26 C6 26 10 18 10 6 L5 11 L0 0 L-5 11 Z" fill="{b}"{obris}></path>'
            f'<path d="M0 0 L-5 11 C-5 19 -3 24 0 26 C3 24 5 19 5 11 Z" fill="{t}" fill-opacity=".55"></path>'
            f'<path d="M-7 9 C-7 15 -5 20 -3 22" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"></path></g>')


def lala(w, boja='roze', nagib=0, stil='', list_desno=True):
    """Jedna lala sa stabljikom i listovima (viewBox 40x80; dno crteža = zemlja)."""
    lis = (f'<path d="M19.5 76 C9 66 6 54 8 45 C14 53 18 63 19.5 76 Z" fill="{ZELENA}"></path>'
           + (f'<path d="M20.5 72 C30 63 33 55 32 48 C26 54 22 62 20.5 72 Z" fill="{ZELENA_T}"></path>' if list_desno else ''))
    return (f'<svg viewBox="0 0 40 80" width="{w}" height="{round(w * 2)}" aria-hidden="true" style="display: block; overflow: visible; transform: rotate({nagib}deg); transform-origin: 50% 100%;{stil}">'
            f'<path d="M20 79 C20 62 19 48 20 33" fill="none" stroke="{ZELENA_T}" stroke-width="2.4" stroke-linecap="round"></path>'
            + lis + cvet(boja, 20, 8) + '</svg>')


def buket(w, mašna=LJUB, stil=''):
    """Tri lale vezane trakom (viewBox 90x110)."""
    def stabljika(x0, y0, x1, y1):
        return f'<path d="M{x0} {y0} Q{(x0 + x1) / 2 + (x1 - x0) * .1:.1f} {(y0 + y1) / 2:.1f} {x1} {y1}" fill="none" stroke="{ZELENA_T}" stroke-width="2.4" stroke-linecap="round"></path>'
    return (f'<svg viewBox="0 0 90 110" width="{w}" height="{round(w * 110 / 90)}" aria-hidden="true" style="display: block; overflow: visible;{stil}">'
            + stabljika(45, 106, 22, 34) + stabljika(45, 106, 46, 26) + stabljika(45, 106, 68, 36)
            + f'<path d="M44 100 C30 92 24 78 26 66 C34 74 40 86 44 100 Z" fill="{ZELENA}"></path>'
            + f'<path d="M46 98 C60 90 66 78 64 68 C56 76 50 86 46 98 Z" fill="{ZELENA_T}"></path>'
            + f'<g transform="rotate(-16 22 34)">{cvet("koral", 22, 8, .95)}</g>'
            + f'<g transform="rotate(16 68 36)">{cvet("bela", 68, 10, .95)}</g>'
            + cvet('roze', 46, 0, 1.05)
            + f'<path d="M36 84 Q45 88 54 84 L54 90 Q45 94 36 90 Z" fill="{mašna}"></path>'
            + f'<path d="M45 87 C38 80 30 82 33 88 C36 92 41 89 45 87 Z M45 87 C52 80 60 82 57 88 C54 92 49 89 45 87 Z" fill="{mašna}"></path>'
            + f'<path d="M44 89 L38 102 M46 89 L52 101" stroke="{mašna}" stroke-width="2.2" stroke-linecap="round"></path>'
            + f'<circle cx="45" cy="87.5" r="2.4" fill="{mašna}"></circle></svg>')


def lala_linija(size, boja, prozirnost):
    """Velika lala nacrtana tankom linijom (viewBox 100x160), kao potpis teme."""
    return (f'<svg viewBox="0 0 100 160" width="{size}" height="{round(size * 1.6)}" aria-hidden="true" style="display: block; opacity: {prozirnost};">'
            f'<g fill="none" stroke="{boja}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">'
            '<path d="M30 40 C30 62 38 74 50 74 C62 74 70 62 70 40 L60 50 L50 28 L40 50 Z"></path>'
            '<path d="M50 28 C46 40 44 50 46 60"></path>'
            '<path d="M50 74 C50 100 48 126 50 158"></path>'
            '<path d="M50 140 C34 128 26 108 28 92 C40 104 48 120 50 140"></path>'
            '<path d="M50 118 C62 108 70 96 70 84 C60 92 53 104 50 118"></path>'
            '<path d="M72 30 C74 22 78 18 84 16"></path><circle cx="86" cy="15" r="1.6"></circle>'
            '</g></svg>')


def OSMI(g):
    class Logo:
        def format(self, l, t, w):
            k = 1.0 if w >= 30 else .78
            return (f'<span aria-hidden="true" style="position: absolute; left: calc(100% + {round(1 * k)}px); top: {round(-16 * k)}px; transform: {{{{kapaT}}}}; transform-origin: 50% 100%; pointer-events: none;">'
                    + lala(round(24 * k), 'roze', 0) + '</span>')

    def ikonica(size, color, sw=2):
        # mala lala za oznaku u traci (bela, na roze oznaci)
        return (f'<svg width="{size}" height="{size}" viewBox="-12 -12 24 24" fill="currentColor" aria-hidden="true">'
                '<path d="M-7 -6 C-7 2 -4 7 0 7 C4 7 7 2 7 -6 L3.5 -3 L0 -10 L-3.5 -3 Z"></path>'
                '<path d="M0 7 V12" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>')

    def ukras(kljuc):
        if kljuc == 'hero-d':
            return (f'<div style="position: absolute; left: 77%; top: 2%;">{lala_linija(250, LJUB, .22)}</div>'
                    f'<div style="position: absolute; left: 84%; top: 58%;">{buket(132)}</div>')
        if kljuc == 'hero-m':
            return f'<div style="position: absolute; right: -30px; top: 27%;">{lala_linija(150, LJUB, .2)}</div>'
        return f'<div style="position: absolute; left: -30px; bottom: -40px;">{lala_linija(260, "#E7D3F2", .45)}</div>'

    class Ugao:
        """Ponuda i cena: po jedna lala položena preko ugla; forma (treći poziv na stranici): buket."""
        n = 0

        def format(self, t, r, w):
            Ugao.n += 1
            if Ugao.n % 3 == 0:
                bw = round(w * 1.25)
                return (f'<span aria-hidden="true" style="position: absolute; top: {-round(bw * 110 / 90 * .72)}px; right: {r - 6}px;">'
                        + buket(bw) + '</span>')
            lw = round(w * .5)
            boja = 'koral' if Ugao.n % 3 == 1 else 'roze'
            return (f'<span aria-hidden="true" style="position: absolute; top: {t - round(lw * 1.1)}px; right: {r + 4}px;">'
                    + lala(lw, boja, 32, list_desno=False) + '</span>')

    def u_nizu(W, n, dub, gid, r=1.0):
        """Tri lale u nizu na gornjoj ivici okvira, kao mala leja (umesto lampica)."""
        return ('<div style="display: flex; align-items: flex-end; gap: 2px; transform: translateY(calc(-100% + 3px));">'
                + lala(round(31 * r), 'koral', -8) + lala(round(39 * r), 'roze', 0) + lala(round(30 * r), 'bela', 9) + '</div>')

    AK = dict(g['AK'], naziv='Akcija za 8. mart', vaziDo='2027-03-15')
    return {
        'KAPA': Logo(), 'pahulja': ikonica, 'sneg': ukras,
        'SNEG_D': 'hero-d', 'SNEG_M': 'hero-m', 'SNEG_F': 'forma',
        'GRANCICA': Ugao(), 'ZLATO': ZELENA_S, 'ZLATO_SVETLO': '#D7EADB',
        'lampice': u_nizu,
        'AK': AK, 'AKON': True, 'OZN_PONUDE': AK['naziv'],
        'TEMA_D': 'PredlogOsmiMart',
        # traka broji dane kao da se stranica gleda tokom kampanje
        'TEMA_DANAS': datetime.date(2027, 3, 1),
        'POSLE': posle,
    }


def posle(html, mob):
    # oznaka u traci: roze (boja lale) sa belim slovima; pozadine ostaju ljubičaste (boja Dana žena)
    html = html.replace('background: #D8B878; color: #140B1C;', f'background: {ROZE}; color: #FFFFFF;')
    return html
