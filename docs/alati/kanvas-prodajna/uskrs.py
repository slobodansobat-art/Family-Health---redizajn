"""Uskršnja tema "Pisanica" za kanvas prodajne stranice.
Raspored i tekstovi ostaju isti; tema menja samo ukrase i boje.

Ideja: srpska pisanica. Jaje je znak početka života (veza sa rođenjem), a narodni
ornamenti sa oslikanih jaja (vučji zubi, osmokraka zvezda, romb, tačkice, talas)
daju toplinu bez kiča. Paleta: narodna crvena, oker, krem; ljubičasta sajta ostaje glavna.

  logo            -> mala oslikana pisanica na slovu "F" (klizači: Tweaks -> Pisanica)
  traka akcije    -> crvena oznaka sa osmokrakom zvezdom + tanak friz "vučji zubi" ispod trake
  heroj           -> topla krem pozadina, velika osmokraka zvezda (jedva vidljiva, polako se okreće)
                     iza fotografije i tri pisanice pored nje
  kartice         -> oker okviri, par pisanica na uglu ponude, cene i forme
  zašto FH        -> krem pozadina i tri pisanice u nizu na gornjoj ivici
  forma           -> friz na gornjoj ivici i zlatna zvezda u pozadini
USKRS(g) vraća zamene za globalne vrednosti iz gen.py; POSLE(html, mob) dorađuje boje i dodaje frizove.
"""
import datetime, itertools, re

CRVENA = '#A8323A'
CRVENA_T = '#8A2830'
OKER = '#C8963E'
KREM = '#FAF3E8'
KREM_T = '#F2E4CC'
BELA = '#FFFFFF'

EGG = 'M20 1 C30 1 38 17 38 31 C38 43 30 51 20 51 C10 51 2 43 2 31 C2 17 10 1 20 1'
_br = itertools.count(1)


def _zig(y0, y1, korak, x0=0, x1=40):
    pts, x, gore = [f'{x0} {y1}'], x0, True
    while x <= x1:
        pts.append(f'{x:.1f} {y0 if gore else y1}')
        x += korak / 2
        gore = not gore
    pts.append(f'{x1} {y1}')
    return 'M' + ' L'.join(pts) + ' Z'


def pisanica(w, var='a', nagib=0, stil=''):
    """Oslikano jaje (viewBox 40x52). var: a = crveno, b = krem, c = oker."""
    gid = f'pis{next(_br)}'
    tacke = lambda y, boja, r=.9, od=6, do=35, k=4.8: ''.join(f'<circle cx="{x:.1f}" cy="{y}" r="{r}" fill="{boja}"></circle>' for x in [od + i * k for i in range(int((do - od) / k) + 1)])
    zvezda = lambda cx, cy, r, boja: (f'<g transform="translate({cx} {cy})"><rect x="{-r*.7:.2f}" y="{-r*.7:.2f}" width="{r*1.4:.2f}" height="{r*1.4:.2f}" fill="{boja}"></rect>'
                                      f'<rect x="{-r*.7:.2f}" y="{-r*.7:.2f}" width="{r*1.4:.2f}" height="{r*1.4:.2f}" fill="{boja}" transform="rotate(45)"></rect><circle r="{r*.32:.2f}" fill="{BELA}"></circle></g>')
    if var == 'a':
        telo = (f'<path d="{EGG}Z" fill="{CRVENA}"></path>'
                + tacke(15, KREM)
                + f'<rect x="0" y="21.5" width="40" height="10" fill="{KREM}"></rect>'
                + f'<path d="{_zig(23.5, 31.5, 5)}" fill="{CRVENA}"></path>'
                + f'<path d="M0 21.5 H40 M0 31.5 H40" stroke="{OKER}" stroke-width="1.1"></path>'
                + f'<path d="M0 40 Q5 36.5 10 40 T20 40 T30 40 T40 40" fill="none" stroke="{OKER}" stroke-width="1.4"></path>'
                + zvezda(20, 8, 2.6, KREM))
    elif var == 'b':
        telo = (f'<path d="{EGG}Z" fill="{KREM}"></path>'
                + f'<path d="M0 12 L4 9 L8 12 L12 9 L16 12 L20 9 L24 12 L28 9 L32 12 L36 9 L40 12" fill="none" stroke="{CRVENA}" stroke-width="1.3"></path>'
                + f'<rect x="0" y="19.5" width="40" height="13" fill="{CRVENA}"></rect>'
                + zvezda(20, 26, 4.4, OKER) + zvezda(8.5, 26, 2.6, KREM) + zvezda(31.5, 26, 2.6, KREM)
                + tacke(41, CRVENA, 1.1, 8, 33, 5))
    else:
        romb = ''.join(f'<path d="M{x} 21 L{x+4.6} 26 L{x} 31 L{x-4.6} 26 Z" fill="{CRVENA}"></path><circle cx="{x}" cy="26" r="1.1" fill="{KREM}"></circle>' for x in (2, 11, 20, 29, 38))
        telo = (f'<path d="{EGG}Z" fill="{OKER}"></path>'
                + tacke(11, KREM, .85, 12, 29, 4.2)
                + f'<path d="M0 18.5 H40 M0 33.5 H40" stroke="{CRVENA_T}" stroke-width="1.2"></path>'
                + romb
                + f'<path d="{_zig(39, 44, 6)}" fill="{CRVENA_T}"></path>')
    sjaj = '<path d="M11 10 Q13 5.5 17.5 3.8" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"></path>'
    obris = f'<path d="{EGG}Z" fill="none" stroke="#000000" stroke-opacity=".08" stroke-width="1"></path>'
    return (f'<svg viewBox="0 0 40 52" width="{w}" height="{round(w * 1.3)}" aria-hidden="true" style="display: block; overflow: visible; transform: rotate({nagib}deg);{stil}">'
            f'<defs><clipPath id="{gid}"><path d="{EGG}Z"></path></clipPath></defs><g clip-path="url(#{gid})">{telo}</g>{sjaj}{obris}</svg>')


def rozeta(size, boja, prozirnost=1.0, okret=False):
    """Osmokraka zvezda sa cvetom u sredini (narodni motiv), za pozadinu."""
    latice = ''.join(f'<path d="M0 -6 C7 -14 7 -24 0 -32 C-7 -24 -7 -14 0 -6 Z" transform="rotate({k*45})"></path>' for k in range(8))
    tackice = ''.join(f'<circle cx="0" cy="-41" r="1.8" transform="rotate({k*22.5})"></circle>' for k in range(16))
    return (f'<svg viewBox="-50 -50 100 100" width="{size}" height="{size}" aria-hidden="true" class="{"fh-roz" if okret else ""}" style="display: block; opacity: {prozirnost};">'
            f'<g fill="none" stroke="{boja}" stroke-width="1.4"><rect x="-33" y="-33" width="66" height="66"></rect><rect x="-33" y="-33" width="66" height="66" transform="rotate(45)"></rect>'
            f'<circle r="46" stroke-dasharray="1.5 4"></circle></g><g fill="{boja}" fill-opacity=".55">{latice}</g><g fill="{boja}">{tackice}<circle r="4.5"></circle></g></svg>')


def friz(h, boja_zub, boja_tacka, pozadina='transparent', gid=None):
    """Tanak friz "vučji zubi" preko cele širine (SVG pattern)."""
    gid = gid or f'friz{next(_br)}'
    return (f'<svg width="100%" height="{h}" aria-hidden="true" style="display: block; background: {pozadina};">'
            f'<defs><pattern id="{gid}" width="{h*1.4:.1f}" height="{h}" patternUnits="userSpaceOnUse">'
            f'<path d="M0 {h} L{h*.7:.1f} {h*.25:.1f} L{h*1.4:.1f} {h} Z" fill="{boja_zub}"></path>'
            f'<circle cx="0" cy="{h*.3:.1f}" r="{h*.11:.1f}" fill="{boja_tacka}"></circle></pattern></defs>'
            f'<rect width="100%" height="{h}" fill="url(#{gid})"></rect></svg>')


ZEKA = '#F4ECE0'      # krzno (toplo belo)
ZEKA_T = '#E6D9C4'    # dalje uvo i senka
ZEKA_O = '#CDB896'    # tanak obris, da se vidi na krem pozadini
ROZE = '#E8A6B0'


def zeka_sedi(w, nagib=0, stil=''):
    """Zeka sedi bočno, okrenut ulevo; crvena mašnica oko vrata i oker zvezdica na butini (narodni detalj)."""
    o = f'stroke="{ZEKA_O}" stroke-width="1"'
    return (f'<svg viewBox="0 0 60 64" width="{w}" height="{round(w * 64 / 60)}" aria-hidden="true" style="display: block; overflow: visible; transform: rotate({nagib}deg);{stil}">'
            f'<ellipse cx="28" cy="10" rx="3.8" ry="11.5" transform="rotate(14 28 10)" fill="{ZEKA_T}" {o}></ellipse>'
            f'<path d="M14 61 C4 61 3 47 10 37 C16 29 31 27 41 33 C51 39 55 51 51 59 C49 62.5 41 62.5 37 61 Z" fill="{ZEKA}" {o}></path>'
            f'<ellipse cx="38" cy="50" rx="10" ry="9" fill="{ZEKA_T}" fill-opacity=".55"></ellipse>'
            f'<circle cx="52" cy="50" r="5.2" fill="#FFFFFF" {o}></circle>'
            f'<ellipse cx="20" cy="9" rx="4.2" ry="12.5" transform="rotate(-10 20 9)" fill="{ZEKA}" {o}></ellipse>'
            f'<ellipse cx="20" cy="10" rx="1.9" ry="9" transform="rotate(-10 20 10)" fill="{ROZE}" fill-opacity=".7"></ellipse>'
            f'<ellipse cx="17" cy="26" rx="11.5" ry="10.2" fill="{ZEKA}" {o}></ellipse>'
            f'<circle cx="12.6" cy="23.6" r="1.4" fill="#3B2A2A"></circle><circle cx="12.2" cy="23.1" r=".45" fill="#FFFFFF"></circle>'
            f'<ellipse cx="6.2" cy="27.6" rx="1.4" ry="1.1" fill="{ROZE}"></ellipse>'
            f'<path d="M7 29.5 Q9 31 11 29.8" fill="none" stroke="{ZEKA_O}" stroke-width=".8" stroke-linecap="round"></path>'
            f'<ellipse cx="16" cy="59.5" rx="5.5" ry="3" fill="{ZEKA}" {o}></ellipse>'
            f'<path d="M11 34.5 Q18 37.5 25 34.5" fill="none" stroke="{CRVENA}" stroke-width="2.2" stroke-linecap="round"></path>'
            f'<path d="M24 35 l4 -3 l.6 4.6 Z M24 35 l4.4 2.4 l-3.4 2.6 Z" fill="{CRVENA}"></path>'
            f'<g transform="translate(37 47)"><rect x="-3" y="-3" width="6" height="6" fill="{OKER}"></rect><rect x="-3" y="-3" width="6" height="6" fill="{OKER}" transform="rotate(45)"></rect><circle r="1.2" fill="{ZEKA}"></circle></g>'
            '</svg>')


def zeka_viri(w):
    """Zeka viri preko ivice: glava, uši i šapice na ivici (donja ivica crteža = ivica okvira)."""
    o = f'stroke="{ZEKA_O}" stroke-width="1"'
    return (f'<svg viewBox="0 0 60 58" width="{w}" height="{round(w * 58 / 60)}" aria-hidden="true" style="display: block; overflow: visible;">'
            f'<ellipse cx="22" cy="15" rx="5" ry="15" transform="rotate(-12 22 15)" fill="{ZEKA}" {o}></ellipse>'
            f'<ellipse cx="22" cy="16" rx="2.3" ry="11" transform="rotate(-12 22 16)" fill="{ROZE}" fill-opacity=".7"></ellipse>'
            f'<ellipse cx="39" cy="15" rx="5" ry="15" transform="rotate(16 39 15)" fill="{ZEKA}" {o}></ellipse>'
            f'<ellipse cx="39" cy="16" rx="2.3" ry="11" transform="rotate(16 39 16)" fill="{ROZE}" fill-opacity=".7"></ellipse>'
            f'<ellipse cx="30.5" cy="40" rx="16.5" ry="14.5" fill="{ZEKA}" {o}></ellipse>'
            f'<circle cx="24.5" cy="37.5" r="1.7" fill="#3B2A2A"></circle><circle cx="36.5" cy="37.5" r="1.7" fill="#3B2A2A"></circle>'
            f'<circle cx="24" cy="36.9" r=".5" fill="#FFFFFF"></circle><circle cx="36" cy="36.9" r=".5" fill="#FFFFFF"></circle>'
            f'<path d="M28.6 42.6 L32.4 42.6 L30.5 44.6 Z" fill="{ROZE}"></path>'
            f'<path d="M30.5 44.6 V46.2 M30.5 46.2 Q28.6 47.6 27.2 46.6 M30.5 46.2 Q32.4 47.6 33.8 46.6" fill="none" stroke="{ZEKA_O}" stroke-width=".8" stroke-linecap="round"></path>'
            f'<circle cx="20.5" cy="43.5" r="2.6" fill="{ROZE}" fill-opacity=".35"></circle><circle cx="40.5" cy="43.5" r="2.6" fill="{ROZE}" fill-opacity=".35"></circle>'
            f'<ellipse cx="19" cy="55" rx="6.5" ry="3.6" fill="{ZEKA}" {o}></ellipse><ellipse cx="42" cy="55" rx="6.5" ry="3.6" fill="{ZEKA}" {o}></ellipse>'
            f'<path d="M16.5 54.5 v2 M19 54 v2.4 M21.5 54.5 v2 M39.5 54.5 v2 M42 54 v2.4 M44.5 54.5 v2" stroke="{ZEKA_O}" stroke-width=".7" stroke-linecap="round"></path>'
            '</svg>')


def USKRS(g):
    def logo_trava(k):
        """Vlati trave levo i desno od loga; u desnom busenu je uglavljena pisanica.
        k = 1 na desktopu, 0,75 na telefonu. Pisanica i dalje sluša klizače (Tweaks -> Pisanica)."""
        def busen(blades, sirina, visina):
            out = []
            for x, h, nag, deb, boja in blades:
                y0 = visina
                out.append(f'<path d="M{x - deb:.1f} {y0} Q{x - deb * .3 + nag * .4:.1f} {y0 - h * .55:.1f} {x + nag:.1f} {y0 - h:.1f} '
                           f'Q{x + deb * .5 + nag * .35:.1f} {y0 - h * .5:.1f} {x + deb:.1f} {y0} Z" fill="{boja}"></path>')
            return (f'<svg viewBox="0 0 {sirina} {visina}" width="{round(sirina * k)}" height="{round(visina * k)}" aria-hidden="true" style="display: block; overflow: visible;">'
                    + ''.join(out) + '</svg>')
        T1, T2, T3 = '#5E8C43', '#7FA65A', '#A6C47C'
        levo = busen([(6, 15, -5, 2.2, T2), (11, 22, -7, 2.4, T1), (15, 17, 1, 2.2, T3), (19, 25, 4, 2.4, T1), (24, 16, 7, 2.2, T2), (28, 11, 6, 2, T3)], 32, 26)
        iza = busen([(4, 16, -4, 2.2, T1), (9, 22, -3, 2.4, T2), (27, 24, 4, 2.4, T1), (32, 17, 6, 2.2, T3), (36, 12, 7, 2, T2)], 40, 26)
        ispred = busen([(6, 11, 3, 2.2, T3), (12, 15, -2, 2.4, T2), (17, 12, 3, 2.2, T1), (22, 16, -1, 2.4, T3), (27, 13, 5, 2.4, T2), (32, 9, -3, 2, T1)], 40, 26)
        jaje = pisanica(round(19 * k), 'a')
        vrh = round(8 * k)
        return (f'<span aria-hidden="true" style="position: absolute; left: {-27 if k == 1 else -15}px; top: {vrh}px; pointer-events: none;">{levo}</span>'
                f'<span aria-hidden="true" style="position: absolute; left: calc(100% + {1 if k == 1 else 2}px); top: {vrh}px; width: {round(40 * k)}px; height: {round(26 * k)}px; pointer-events: none;">'
                f'<span style="position: absolute; left: 0; top: 0;">{iza}</span>'
                f'<span style="position: absolute; left: {round(11 * k)}px; top: {round(-1 * k)}px; transform: {{{{kapaT}}}}; transform-origin: 50% 90%;">{jaje}</span>'
                f'<span style="position: absolute; left: 0; top: 0;">{ispred}</span></span>')

    class Logo:
        def format(self, l, t, w):
            return logo_trava(1.0 if w >= 30 else .75)

    def ikonica(size, color, sw=2):
        # osmokraka zvezda za oznaku u traci (bela, na crvenoj oznaci)
        return (f'<svg width="{size}" height="{size}" viewBox="-12 -12 24 24" fill="currentColor" aria-hidden="true">'
                '<rect x="-7" y="-7" width="14" height="14"></rect><rect x="-7" y="-7" width="14" height="14" transform="rotate(45)"></rect>'
                f'<circle r="3" fill="{CRVENA}"></circle></svg>')

    def ukras(kljuc):
        if kljuc == 'hero-d':
            return (f'<div style="position: absolute; right: 2%; top: 12%;">{rozeta(620, CRVENA, .07, True)}</div>'
                    '<div style="position: absolute; left: 86%; top: 69%; display: flex; align-items: flex-end;">'
                    + zeka_sedi(74) + pisanica(40, 'b', 10, ' margin-left: -14px;') + '</div>')
        if kljuc == 'hero-m':
            # telefon: samo zvezda iza fotografije (par pisanica je već na kartici sa ponudom odmah ispod)
            return f'<div style="position: absolute; right: -90px; top: 31%;">{rozeta(360, CRVENA, .07, True)}</div>'
        # forma (isti ukras na desktopu i telefonu): zlatna zvezda u donjem levom uglu
        return f'<div style="position: absolute; left: -190px; bottom: -210px;">{rozeta(440, "#E9C98A", .35, True)}</div>'

    class Ugao:
        """Gornji desni ugao kartice: par pisanica na ponudi i ceni, zeka na formi (treći poziv na stranici)."""
        n = 0
        def format(self, t, r, w):
            Ugao.n += 1
            if Ugao.n % 3 == 0:
                zw = round(w * .9)
                return (f'<span aria-hidden="true" style="position: absolute; top: {-round(zw * 64 / 60) + 5}px; right: {r + 4}px;">'
                        + zeka_sedi(zw) + '</span>')
            v = round(w * .5)
            return (f'<span aria-hidden="true" style="position: absolute; top: {t - 6}px; right: {r}px; display: flex; align-items: flex-end;">'
                    + pisanica(v, 'c', -12) + pisanica(round(v * 1.2), 'a', 8, ' margin-left: -4px;') + '</span>')

    def u_nizu(W, n, dub, gid, r=1.0):
        """Zeka viri preko gornje ivice okvira, pored njega jedna pisanica (umesto lampica)."""
        return ('<div style="display: flex; align-items: flex-end; gap: 6px; transform: translateY(calc(-100% + 5px));">'
                + zeka_viri(round(66 * r)) + pisanica(round(34 * r), 'c', 12, ' margin-bottom: -4px;') + '</div>')

    AK = dict(g['AK'], naziv='Uskršnja akcija', vaziDo='2027-05-09')
    css = (g['CSS'] + '\n@keyframes fh-roz{to{transform:rotate(360deg)}}'
           '\n.fh-roz{animation:fh-roz 240s linear infinite;transform-origin:50% 50%}'
           '\n@media (prefers-reduced-motion: reduce){.fh-roz{animation:none}}')
    return {
        'KAPA': Logo(), 'pahulja': ikonica, 'sneg': ukras,
        'SNEG_D': 'hero-d', 'SNEG_M': 'hero-m', 'SNEG_F': 'forma',
        'GRANCICA': Ugao(), 'ZLATO': OKER, 'ZLATO_SVETLO': '#EAD9B8',
        'lampice': u_nizu, 'CSS': css,
        'AK': AK, 'AKON': True, 'OZN_PONUDE': AK['naziv'],
        'TEMA_D': 'PredlogUskrs',
        # traka broji dane kao da se stranica gleda tokom kampanje (pravoslavni Uskrs 2027: 2. maj)
        'TEMA_DANAS': datetime.date(2027, 4, 19),
        'POSLE': posle,
    }


def posle(html, mob):
    # boje: topla krem umesto bledoljubičaste pozadine (zaglavlje, heroj, "Zašto", sitne pločice)
    html = html.replace('background: #F5F1FA', f'background: {KREM}')
    html = html.replace('background: #DCCDEB; overflow: hidden', f'background: {KREM_T}; overflow: hidden')
    html = html.replace('background: #ECE3F5', 'background: #F3E6D0')   # mrlja oko fotografije
    # oznaka u traci: narodna crvena sa belim slovima
    html = html.replace('background: #D8B878; color: #140B1C;', f'background: {CRVENA}; color: #FFFFFF;')
    # friz "vučji zubi" odmah ispod trake sa akcijom
    m = re.search(r'(<div role="region" aria-label="Uskršnja akcija".*?</div></div>)', html)
    assert m
    html = html[:m.end()] + friz(8, OKER, CRVENA, '#2F1544').replace('display: block;', 'display: block; flex-shrink: 0;') + html[m.end():]
    # friz na gornjoj ivici forme (pre svega ostalog u sekciji)
    m = re.search(r'<section id="forma"[^>]*>', html)
    assert m
    html = html[:m.end()] + '<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; z-index: 1;">' + friz(10, OKER, '#F4E6C8') + '</div>' + html[m.end():]
    return html
