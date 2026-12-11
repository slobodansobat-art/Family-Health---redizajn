"""Tema za 8. mart "Ruže" za kanvas prodajne stranice.
Raspored i tekstovi ostaju isti; tema menja samo ukrase i boje.

Ideja: ruže i mašne, kao poklon za Dan žena. Crvena je slobodno korišćena (ruže, mašne, traka akcije),
pozadine su nežno roze umesto bledoljubičaste, a ljubičasta sajta ostaje na dugmadima i naslovima.

  logo            -> crvena ruža sa malom mašnom odmah posle TM (klizači: Tweaks -> Ruža)
  traka akcije    -> crvena oznaka sa mašnom
  heroj           -> ruža nacrtana tankom linijom iza fotografije, buket ruža u papiru sa velikom mašnom pored nje
  ponuda i cena   -> po jedna ruža sa mašnom položena preko ugla kartice; roze okviri
  zašto FH        -> traka sa velikom mašnom i dve ruže na gornjoj ivici okvira (kao poklon)
  forma           -> mali buket na uglu kartice, ruža tankom linijom u pozadini
OSMI(g) vraća zamene za globalne vrednosti iz gen.py.
"""
import datetime

CRV, CRV_T, CRV_S = '#C21E3A', '#8E1328', '#E8566C'
ROZE, ROZE_T, ROZE_S = '#E77A8E', '#C9566C', '#F6B8C4'
BELA, BELA_T = '#FFF5F6', '#EBC6CE'
LIST, LIST_T = '#4E8A5C', '#2F6040'
PAPIR, PAPIR_T = '#F6E7DC', '#E4CDBD'

BOJE = {'crvena': (CRV, '#A3172F', '#EA6478', '#7A0F22'), 'roze': (ROZE, '#CF5F77', '#F8C2CC', '#B44B62'), 'bela': (BELA, '#F2DCE1', '#FFFFFF', '#E3C3CB')}


def glava(boja='crvena', cx=0, cy=0, s=1.0, rot=0):
    """Cvet ruže spreda: pupoljak u sredini, latica koja ga obavija, spoljne latice sa svetlim ivicama."""
    b, t, sv, d = BOJE[boja]
    obris = f' stroke="{BELA_T}" stroke-width=".5"' if boja == 'bela' else ''
    return (f'<g transform="translate({cx} {cy}) rotate({rot}) scale({s})">'
            f'<path d="M-3 9 C-7 10 -10 13 -12 13 C-9 10.5 -7 9 -5 7.5 Z M3 9 C7 10 10 13 12 13 C9 10.5 7 9 5 7.5 Z M-1.5 10 L0 15.5 L1.5 10 Z" fill="{LIST}"></path>'
            f'<path d="M-12 -5 C-14.5 4 -8.5 12 0 12 C8.5 12 14.5 4 12 -5 C10 -10 -10 -10 -12 -5 Z" fill="{d}"></path>'
            f'<path d="M-11 -4 C-13 -12 -6 -15 -2 -12 C0 -15 3 -15.5 5 -13 C9 -15 14 -11 11 -4 Z" fill="{d}"{obris}></path>'
            f'<path d="M-6.5 -5 C-7.5 -12 6.5 -13 6.5 -6 C6.5 0 3 3.5 0 3.5 C-3.5 3.5 -6.5 0 -6.5 -5 Z" fill="{t}"></path>'
            f'<path d="M-3 -10.5 C-1 -8.5 1.5 -8.5 3.8 -10.8" fill="none" stroke="{d}" stroke-width="1" stroke-linecap="round"></path>'
            f'<path d="M-6.5 -6 C-3 -2.5 3 -3 6.5 -7.5 C6.5 -1 2.5 3.5 -1 3.5 C-4.5 3 -6.8 -1 -6.5 -6 Z" fill="{b}"></path>'
            f'<path d="M-6.5 -6 C-3 -2.5 3 -3 6.5 -7.5" fill="none" stroke="{sv}" stroke-width="1" stroke-linecap="round"></path>'
            f'<path d="M-12 -5 C-14.5 4 -8.5 12 0 12 C-5.5 7.5 -7.5 1 -6 -5.5 C-8 -7 -10.5 -7 -12 -5 Z" fill="{b}"{obris}></path>'
            f'<path d="M12 -5 C14.5 4 8.5 12 0 12 C5.5 7.5 7.5 1 6 -5.5 C8 -7 10.5 -7 12 -5 Z" fill="{t}"{obris}></path>'
            f'<path d="M-12 -5 C-10.5 -7 -8 -7 -6 -5.5" fill="none" stroke="{sv}" stroke-width="1.1" stroke-linecap="round"></path>'
            f'<path d="M12 -5 C10.5 -7 8 -7 6 -5.5" fill="none" stroke="{sv}" stroke-opacity=".7" stroke-width="1.1" stroke-linecap="round"></path>'
            f'<path d="M-8 3.5 C-6 10.5 6 10.5 8 3.5 C4.5 6.5 -4.5 6.5 -8 3.5 Z" fill="{b}"></path>'
            f'<path d="M-8 3.5 C-4.5 6.5 4.5 6.5 8 3.5" fill="none" stroke="{sv}" stroke-width="1" stroke-linecap="round"></path>'
            '</g>')


def list_ruze(x, y, rot, s=1.0, boja=LIST):
    """Nazubljen list ruže sa srednjom žilom."""
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'
            f'<path d="M0 0 C2 -2.5 4 -4 6 -4.3 L7 -5.3 L8 -4.4 C10 -4.4 12 -3 13.5 -1.5 L15 -1.8 L15 0 C12.5 3.8 6 5 0 0 Z" fill="{boja}"></path>'
            '<path d="M0.5 0 C5 -.8 10 -.8 14.5 -.3" fill="none" stroke="#FFFFFF" stroke-opacity=".3" stroke-width=".7"></path></g>')


def masna(cx, cy, s, boja=CRV, tamna=CRV_T, krajevi=True):
    """Mašna: dve petlje, čvor i (po izboru) dva kraja trake."""
    k = (f'<path d="M-1.5 1.5 L-6 13 L-3.5 12 L-2 14.5 L0 2 Z" fill="{tamna}"></path>'
         f'<path d="M1.5 1.5 L6 13 L3.5 12 L2 14.5 L0 2 Z" fill="{boja}"></path>') if krajevi else ''
    return (f'<g transform="translate({cx} {cy}) scale({s})">{k}'
            f'<path d="M0 0 C-4 -7 -13 -8 -12 -1.5 C-11 4 -4 3 0 0 Z" fill="{boja}"></path>'
            f'<path d="M0 0 C4 -7 13 -8 12 -1.5 C11 4 4 3 0 0 Z" fill="{boja}"></path>'
            f'<path d="M0 0 C-3 -3 -8 -4 -9 -2" fill="none" stroke="{tamna}" stroke-width="1" stroke-opacity=".6" stroke-linecap="round"></path>'
            f'<path d="M0 0 C3 -3 8 -4 9 -2" fill="none" stroke="{tamna}" stroke-width="1" stroke-opacity=".6" stroke-linecap="round"></path>'
            f'<ellipse cx="0" cy="0" rx="2.6" ry="2.9" fill="{tamna}"></ellipse></g>')


def ruza(w, boja='crvena', nagib=0, stil='', sa_masnom=False, boja_masne=ROZE):
    """Jedna ruža sa stabljikom, trnjem i listovima (viewBox 40x90; dno crteža = kraj stabljike)."""
    trn = lambda x, y, d: f'<path d="M{x} {y} l{2.6 * d} -1.6 l-{2.6 * d} -.8 Z" fill="{LIST_T}"></path>'
    m = masna(20, 52, .62, boja_masne, ROZE_T if boja_masne == ROZE else CRV_T) if sa_masnom else ''
    return (f'<svg viewBox="0 0 40 90" width="{w}" height="{round(w * 90 / 40)}" aria-hidden="true" style="display: block; overflow: visible; transform: rotate({nagib}deg); transform-origin: 50% 100%;{stil}">'
            f'<path d="M20 89 C21 72 19 52 20 30" fill="none" stroke="{LIST_T}" stroke-width="2.2" stroke-linecap="round"></path>'
            + trn(20.3, 70, 1) + trn(19.8, 58, -1) + trn(20.2, 44, 1)
            + list_ruze(20, 64, -150, 1.0) + list_ruze(20.5, 46, -25, .9, LIST_T)
            + glava(boja, 20, 18, 1.3) + m + '</svg>')


def buket(w, stil='', masna_boja=CRV):
    """Buket ruža umotan u papir, sa velikom mašnom (viewBox 100x124)."""
    lis = (list_ruze(30, 40, -160, 1.3) + list_ruze(70, 40, -20, 1.3, LIST_T)
           + list_ruze(40, 20, -120, 1.0, LIST_T) + list_ruze(62, 18, -60, 1.0))
    glave = (glava('roze', 33, 35, 1.15, -12) + glava('bela', 67, 34, 1.1, 14) + glava('crvena', 50, 22, 1.35)
             + glava('crvena', 40, 46, 1.1, -6) + glava('crvena', 60, 46, 1.1, 8))
    papir = (f'<path d="M18 48 C30 56 70 56 82 48 L58 118 C54 122 46 122 42 118 Z" fill="{PAPIR}"></path>'
             f'<path d="M18 48 L42 118 C38 114 30 80 18 48 Z" fill="{PAPIR_T}"></path>'
             f'<path d="M82 48 L58 118 C62 114 70 80 82 48 Z" fill="{PAPIR_T}" fill-opacity=".7"></path>'
             f'<path d="M50 56 L50 116" stroke="{PAPIR_T}" stroke-width="1"></path>')
    return (f'<svg viewBox="0 0 100 124" width="{w}" height="{round(w * 1.24)}" aria-hidden="true" style="display: block; overflow: visible;{stil}">'
            + lis + glave + papir + masna(50, 86, 1.45, masna_boja, CRV_T) + '</svg>')


def ruza_linija(size, boja, prozirnost):
    """Ruža nacrtana tankom linijom (viewBox 100x170), kao potpis teme."""
    return (f'<svg viewBox="0 0 100 170" width="{size}" height="{round(size * 1.7)}" aria-hidden="true" style="display: block; opacity: {prozirnost};">'
            f'<g fill="none" stroke="{boja}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">'
            '<g transform="translate(50 42) scale(2.2)" stroke-width=".45">'
            '<path d="M-12 -5 C-14.5 4 -8.5 12 0 12 C8.5 12 14.5 4 12 -5"></path>'
            '<path d="M-11 -4 C-13 -12 -6 -15 -2 -12 C0 -15 3 -15.5 5 -13 C9 -15 14 -11 11 -4"></path>'
            '<path d="M-6.5 -5 C-7.5 -12 6.5 -13 6.5 -6 C6.5 0 3 3.5 0 3.5 C-3.5 3.5 -6.5 0 -6.5 -5 Z"></path>'
            '<path d="M-6.5 -6 C-3 -2.5 3 -3 6.5 -7.5"></path><path d="M-3 -10.5 C-1 -8.5 1.5 -8.5 3.8 -10.8"></path>'
            '<path d="M0 12 C-5.5 7.5 -7.5 1 -6 -5.5"></path><path d="M0 12 C5.5 7.5 7.5 1 6 -5.5"></path>'
            '<path d="M-8 3.5 C-4.5 6.5 4.5 6.5 8 3.5"></path>'
            '<path d="M-3 9 C-7 10 -10 13 -12 13 M3 9 C7 10 10 13 12 13"></path></g>'
            '<path d="M50 68 C52 100 48 130 50 166"></path>'
            '<path d="M50 110 C38 106 28 96 26 86 C36 88 46 96 50 110"></path><path d="M26 86 C34 94 42 100 50 108"></path>'
            '<path d="M50 132 C62 128 72 118 74 108 C64 110 54 118 50 132"></path>'
            '<path d="M51 92 l4 -2.4 M49 120 l-4 -2.4 M50.6 148 l4 -2.4"></path>'
            '</g></svg>')


def OSMI(g):
    class Logo:
        def format(self, l, t, w):
            k = 1.0 if w >= 30 else .78
            return (f'<span aria-hidden="true" style="position: absolute; left: calc(100% + {round(2 * k)}px); top: {round(-20 * k)}px; transform: {{{{kapaT}}}}; transform-origin: 50% 100%; pointer-events: none;">'
                    + ruza(round(22 * k), 'crvena', 0, sa_masnom=True) + '</span>')

    def ikonica(size, color, sw=2):
        # mašna za oznaku u traci (bela, na crvenoj oznaci)
        return (f'<svg width="{size}" height="{size}" viewBox="-13 -12 26 24" fill="currentColor" aria-hidden="true">'
                '<path d="M0 0 C-4 -7 -13 -8 -12 -1.5 C-11 4 -4 3 0 0 Z M0 0 C4 -7 13 -8 12 -1.5 C11 4 4 3 0 0 Z"></path>'
                '<path d="M-1.5 1.5 L-6 11 L-3.5 10 L-2 12 L0 2 Z M1.5 1.5 L6 11 L3.5 10 L2 12 L0 2 Z"></path><circle r="2.6"></circle></svg>')

    def ukras(kljuc):
        if kljuc == 'hero-d':
            return (f'<div style="position: absolute; left: 78%; top: 3%;">{ruza_linija(230, CRV, .2)}</div>'
                    f'<div style="position: absolute; left: 83.5%; top: 56%;">{buket(150)}</div>')
        if kljuc == 'hero-m':
            return f'<div style="position: absolute; right: -34px; top: 36%;">{ruza_linija(140, CRV, .16)}</div>'
        return f'<div style="position: absolute; left: -20px; bottom: -60px;">{ruza_linija(240, "#F6B8C4", .4)}</div>'

    class Ugao:
        """Ponuda i cena: po jedna ruža sa mašnom položena preko ugla; forma (treći poziv na stranici): mali buket."""
        n = 0

        def format(self, t, r, w):
            Ugao.n += 1
            if Ugao.n % 3 == 0:
                bw = round(w * 1.15)
                return (f'<span aria-hidden="true" style="position: absolute; top: {-round(bw * 1.24 * .62)}px; right: {r - 10}px;">'
                        + buket(bw) + '</span>')
            lw = round(w * .46)
            boja, mb = ('crvena', ROZE) if Ugao.n % 3 == 1 else ('roze', CRV)
            return (f'<span aria-hidden="true" style="position: absolute; top: {t - round(lw * 1.25)}px; right: {r + 6}px;">'
                    + ruza(lw, boja, 34, sa_masnom=True, boja_masne=mb) + '</span>')

    def poklon_traka(W, n, dub, gid, r=1.0):
        """Traka sa velikom mašnom i dve ruže na gornjoj ivici okvira, kao da je ukrašen poklon (umesto lampica)."""
        sir = round(300 * r)
        return (f'<div style="transform: translateY(calc(-100% + {round(16 * r)}px));">'
                f'<svg viewBox="0 0 300 70" width="{sir}" height="{round(70 * r)}" aria-hidden="true" style="display: block; overflow: visible;">'
                f'<path d="M0 56 C60 52 110 60 150 54 C190 48 240 58 300 54" fill="none" stroke="{CRV}" stroke-width="5" stroke-linecap="round"></path>'
                f'<path d="M0 56 C60 52 110 60 150 54 C190 48 240 58 300 54" fill="none" stroke="#FFFFFF" stroke-opacity=".25" stroke-width="1.2"></path>'
                + list_ruze(108, 50, -165, 1.5) + list_ruze(192, 48, -15, 1.5, LIST_T)
                + glava('roze', 112, 40, 1.45, -14) + glava('crvena', 188, 38, 1.55, 12)
                + masna(150, 52, 2.0, CRV, CRV_T) + '</svg></div>')

    AK = dict(g['AK'], naziv='Akcija za 8. mart', vaziDo='2027-03-15')
    return {
        'KAPA': Logo(), 'pahulja': ikonica, 'sneg': ukras,
        'SNEG_D': 'hero-d', 'SNEG_M': 'hero-m', 'SNEG_F': 'forma',
        'GRANCICA': Ugao(), 'ZLATO': '#E08A9B', 'ZLATO_SVETLO': '#F3D3DA',
        'lampice': poklon_traka,
        'AK': AK, 'AKON': True, 'OZN_PONUDE': AK['naziv'],
        'TEMA_D': 'PredlogOsmiMart',
        # traka broji dane kao da se stranica gleda tokom kampanje
        'TEMA_DANAS': datetime.date(2027, 3, 1),
        'POSLE': posle,
    }


def posle(html, mob):
    # pozadine nežno roze umesto bledoljubičaste; ljubičasta ostaje na dugmadima i naslovima
    html = html.replace('background: #F5F1FA', 'background: #FCF1F3')
    html = html.replace('background: #ECE3F5', 'background: #F7DDE3')      # mrlja oko fotografije
    html = html.replace('background: #DCCDEB; overflow: hidden', 'background: #F3D3DA; overflow: hidden')
    # oznaka u traci: crvena sa belim slovima
    html = html.replace('background: #D8B878; color: #140B1C;', f'background: {CRV}; color: #FFFFFF;')
    return html
