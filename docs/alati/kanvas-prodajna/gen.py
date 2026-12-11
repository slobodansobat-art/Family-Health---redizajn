#!/usr/bin/env python3
"""Pravi kanvas ekrane prodajne stranice za matične ćelije iz JSON-a sajta.
Upotreba: gen.py <json> <izlazni folder> [visine.json]"""
import json, sys, html, os

src, out = sys.argv[1], sys.argv[2]
vis = json.load(open(sys.argv[3])) if len(sys.argv) > 3 and os.path.exists(sys.argv[3]) else {}
D = json.load(open(src))
HVD = json.load(open(os.path.join(os.path.dirname(src), 'hvala-cuvanje.json')))
POD = json.load(open('/home/claude/familyhealth-sajt/src/sadrzaj/podesavanja.json'))
K, PRAV = POD['kontakt'], POD['pravno']
e = lambda s: html.escape(str(s), quote=True)

FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;family=Teko:wght@500&amp;display=swap">'
SERIF = "font-family: 'Newsreader', Georgia, serif;"
CSS = """body{margin:0;background:#FFFFFF}
a{color:#662D91}a:hover{color:#4E2170}
:focus-visible{outline:3px solid #662D91;outline-offset:2px}
@keyframes fh-morph{0%,100%{border-radius:58% 42% 52% 48% / 46% 56% 44% 54%}33%{border-radius:44% 56% 40% 60% / 58% 42% 58% 42%}66%{border-radius:52% 48% 62% 38% / 40% 60% 46% 54%}}
@keyframes fh-rise2{0%{top:calc(100% + 30px);transform:scale(.85);opacity:0}12%{opacity:.9}78%{opacity:.9}100%{top:-30px;transform:scale(1.1);opacity:0}}
@keyframes fh-puls{0%{box-shadow:0 0 0 0 rgba(102,45,145,.45)}70%{box-shadow:0 0 0 16px rgba(102,45,145,0)}100%{box-shadow:0 0 0 0 rgba(102,45,145,0)}}
.fh-blob{animation:fh-morph 14s ease-in-out infinite}
.fh-bub2{position:absolute;top:100%;border-radius:50%;animation:fh-rise2 linear infinite}
@keyframes fh-sneg{0%{top:-30px;opacity:0;transform:translateX(0) rotate(0deg)}10%{opacity:.95}50%{transform:translateX(18px) rotate(90deg)}90%{opacity:.95}100%{top:calc(100% + 10px);opacity:0;transform:translateX(-6px) rotate(180deg)}}
.fh-pah{position:absolute;top:-30px;display:block;line-height:0;animation:fh-sneg linear infinite}
@keyframes fh-lamp{0%,100%{opacity:.55}50%{opacity:1}}
.fh-lamp{animation:fh-lamp 3s ease-in-out infinite}
.fh-puls{animation:fh-puls 2.4s ease-out infinite}
.fh-faq-a{display:grid;transition:grid-template-rows .35s ease}
@keyframes lp-ulaz{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
.lp-ulaz{animation:lp-ulaz .7s cubic-bezier(.2,.7,.3,1) both}
.fh-kartica{transition:box-shadow .25s ease,transform .25s ease}.fh-kartica:hover{box-shadow:0 12px 34px rgba(47,21,68,.08);transform:translateY(-3px)}
.fh-cta{transition:transform .2s ease,background .2s ease}.fh-cta:hover{transform:translateY(-2px);background:#4E2170 !important}
@media (prefers-reduced-motion: reduce){.fh-blob,.fh-bub2,.fh-puls,.lp-ulaz,.fh-pah,.fh-lamp{animation:none}.fh-bub2,.fh-pah{display:none}.fh-faq-a,.fh-cta,.fh-kartica{transition:none}.fh-kartica:hover{transform:none}.fh-cta:hover{transform:none}}"""

IK = {
  'set': '<rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5h8v2"></path><path d="M12 11v5"></path><path d="M9.5 13.5h5"></path>',
  'srce': '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path>',
  'transport': '<path d="M3 6h11v10H3z"></path><path d="M14 10h4l3 3v3h-7"></path><circle cx="7" cy="18" r="2"></circle><circle cx="17" cy="18" r="2"></circle>',
  'laboratorija': '<path d="M9 3h6"></path><path d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"></path><path d="M7.5 15h9"></path>',
  'hladno': '<path d="M12 2v20"></path><path d="M4.9 6l14.2 12"></path><path d="M19.1 6L4.9 18"></path><path d="M9 4l3 2 3-2"></path><path d="M9 20l3-2 3 2"></path>',
  'lekar': '<path d="M6 3v6a4 4 0 0 0 8 0V3"></path><path d="M10 13v3a5 5 0 0 0 10 0v-2"></path><circle cx="20" cy="12" r="2"></circle>',
  'kap': '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"></path><path d="M9 14a3 3 0 0 0 3 3"></path>',
  'odeljci': '<path d="M4 4h16"></path><path d="M5 4v13a2 2 0 0 0 4 0V4"></path><path d="M10 4v13a2 2 0 0 0 4 0V4"></path><path d="M15 4v13a2 2 0 0 0 4 0V4"></path>',
  'banka': '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"></path><path d="M9 12l2 2 4-4"></path>',
  'stit': '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"></path><path d="M9 12l2 2 4-4"></path>',
}
def ik(n, size=24, color='#662D91', sw='2'):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{IK[n]}</svg>'
CHECK = lambda c='#662D91', s=18: f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0; margin-top: 3px;"><path d="M5 12l5 5 9-10"></path></svg>'
PHONE = lambda c='#2F1544', s=18: f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path></svg>'
NOTE = 'font-size: 13px; color: #8A6A2E;'

Z, H, P, PR, R, U, C, Q, F = (D[k] for k in ('zaglavlje', 'hero', 'proces', 'prilika', 'razlozi', 'uslovi', 'cena', 'pitanja', 'forma'))
PO = {'adresa': K['adresa'] + ', ' + K['mesto'], 'radnoVreme': K['radnoVreme'], 'mejl': K['email'], 'pravno': '© 2026 Family Health · ' + PRAV['futerRed']}
TELEFONI = [{'tekst': K['telefon'], 'link': K['telefonLink']}, {'tekst': K['mobilni'], 'link': K['mobilniLink']}]
IMG = 'assets/' + os.path.basename(H['slika'])
AK = D.get('akcija') or {}
AKON = bool(AK.get('ukljuceno') and AK.get('naziv'))
OZN_PONUDE = AK['naziv'] if AKON else H['ponuda']['oznaka']

def akcija_traka(mob):
    if not AKON:
        return ''
    import datetime
    rok = ''
    if AK.get('vaziDo'):
        y, m, d = map(int, AK['vaziDo'].split('-'))
        meseci = ["januara", "februara", "marta", "aprila", "maja", "juna", "jula", "avgusta", "septembra", "oktobra", "novembra", "decembra"]
        dana = (datetime.date(y, m, d) - (TEMA_DANAS or datetime.date.today())).days
        dod = '' if dana < 0 else (' · ističe danas' if dana == 0 else f' · još {dana} ' + ('dan' if dana % 10 == 1 and dana % 100 != 11 else 'dana'))
        rok = f'<span style="color: #DCD0E8;">važi do {d}. {meseci[m - 1]} {y}.{dod}</span>'
    zvezda = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z"></path></svg>'
    if TEMA:
        zvezda = pahulja(14, '#140B1C', 2.2)
    naziv = f'<span style="display: inline-flex; align-items: center; gap: 6px; padding: {"3px 10px" if mob else "4px 12px"}; border-radius: 999px; background: #D8B878; color: #140B1C; font-size: {11 if mob else 12}px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase;">{zvezda}{e(AK["naziv"])}</span>'
    tekst = f'<span style="color: #FFFFFF; font-weight: 500;{" flex-basis: 100%;" if mob else ""}">{e(AK.get("tekst", ""))}</span>' if AK.get('tekst') else ''
    link = '' if mob or not AK.get('dugme') else f'<a href="#forma" style="color: #D8B878; font-weight: 600; text-decoration: none; white-space: nowrap;">{e(AK["dugme"])} →</a>'
    return (f'<div role="region" aria-label="{e(AK["naziv"])}" style="background: #2F1544; color: #DCD0E8; font-size: {13 if mob else 14}px;">'
            f'<div style="max-width: 1240px; margin: 0 auto; padding: {"9px 16px" if mob else "10px 24px"}; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: {"4px 10px" if mob else "6px 16px"}; text-align: center;">{naziv}{tekst}{rok}{link}</div></div>')

def oznaka_hero(mob):
    if AKON:
        return f'<span style="display: inline-block; padding: 3px 10px; margin-right: 4px; border-radius: 999px; background: #662D91; color: #FFFFFF; font-weight: 600; font-size: {12 if mob else 13}px;">{e(AK["naziv"])}</span> {e(H["ponuda"]["trajanje"])}'
    return f'<strong style="color: #2F1544;">{e(H["ponuda"]["oznaka"])}</strong> · {e(H["ponuda"]["trajanje"])}' 
POZ = json.load(open(os.path.join(os.path.dirname(os.path.abspath(src)), 'pozicije.json'))) if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(src)), 'pozicije.json')) else {}

def vremenska_linija(mob):
    """Tri faze na jednoj liniji: pre (vi ste ovde), porođaj (istaknut prozor), posle (izbledelo)."""
    TH = 64 if mob else 84          # visina reda sa tačkama
    PT = 14 if mob else 18          # gornji razmak u koloni
    top = PT + TH // 2 - 1
    out = []
    faze = PR['faze']
    ist = next((i for i, f in enumerate(faze) if f['istaknuto']), 1)
    for i, f in enumerate(faze):
        tag = f'<span style="position: absolute; top: 0; left: 50%; transform: translateX(-50%); white-space: nowrap; padding: 3px 10px; border-radius: 999px; background: #2F1544; color: #FFFFFF; font-size: {11 if mob else 12}px; font-weight: 600; z-index: 3;">{e(f["oznaka"])}</span>' if f.get('oznaka') else ''
        if i == ist:
            vel = TH
            tacka = f'<span class="fh-puls" style="width: {vel}px; height: {vel}px; border-radius: 50%; background: #662D91; color: #FFFFFF; display: flex; align-items: center; justify-content: center; position: relative; z-index: 2;">{ik("srce", 26 if mob else 32, "#FFFFFF")}</span>'
            li_st = 'background: #F5F1FA; border-radius: 24px;'
            naz = f'<span style="{SERIF} font-size: {20 if mob else 26}px; line-height: 1.1; color: #662D91;">{e(f["naziv"])}</span>'
            op = f'<span style="font-size: {13 if mob else 15}px; color: #2F1544; font-weight: 500;">{e(f["tekst"])}</span>'
        else:
            pre = i < ist
            tacka = f'<span style="width: 18px; height: 18px; border-radius: 50%; box-sizing: border-box; background: {"#FFFFFF" if pre else "#E6E0EE"}; border: {"4px solid #A27BC9" if pre else "0"}; position: relative; z-index: 2;"></span>'
            li_st = '' if pre else 'opacity: .6;'
            naz = f'<span style="{SERIF} font-size: {17 if mob else 21}px; line-height: 1.15; color: #2F1544;">{e(f["naziv"])}</span>'
            op = f'<span style="font-size: {13 if mob else 15}px; color: #4B5363;">{e(f["tekst"])}</span>'
        out.append(f'<li style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; padding: {PT}px {6 if mob else 12}px {16 if mob else 22}px; {li_st}"><span style="height: {TH}px; width: 100%; display: flex; align-items: center; justify-content: center; position: relative; margin-bottom: 4px;">{tag}{tacka}</span>{naz}{op}</li>')
    return (f'<div style="position: relative; {"margin-top: 22px;" if mob else "flex: 1.05 1 0; min-width: 0;"}">'
            f'<span aria-hidden="true" style="position: absolute; left: 15.9%; right: 50%; top: {top}px; border-top: 2px solid #C5B5D9; z-index: 1;"></span>'
            f'<span aria-hidden="true" style="position: absolute; left: 50%; right: 15.9%; top: {top}px; border-top: 2px dashed #DCD0E8; z-index: 1;"></span>'
            f'<ol style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1.15fr 1fr; align-items: stretch;">{"".join(out)}</ol></div>')

def korak_anim(kljuc, ose, duz):
    """CSS za canvas: linija se ravnomerno puni, ikonica se pali kad je linija stigne,
    a poslednja upaljena ikonica pulsira (u pregledaču sajta sve to radi skrol)."""
    p = POZ.get(kljuc, [])
    if len(p) < 2:
        return ''
    total = p[-1] - p[0]
    if total <= 0:
        return ''
    T = 12                       # trajanje jednog kruga, sekunde
    KRAJ = 70                    # % kruga kad linija stigne do poslednje ikonice
    UGASI = 96
    css = [f'@keyframes lpk-fill-{kljuc}{{0%{{{duz}:0;opacity:1}}{KRAJ}%{{{duz}:{total}px;opacity:1}}{UGASI}%{{{duz}:{total}px;opacity:1}}99%{{{duz}:{total}px;opacity:0}}100%{{{duz}:0;opacity:0}}}}',
           f'.lpk-fill-{kljuc}{{animation:lpk-fill-{kljuc} {T}s linear infinite}}']
    UG = 'background:#FFFFFF;border-color:#DCCDEB;color:#662D91;box-shadow:0 0 0 0 rgba(102,45,145,0)'
    UP = 'background:#662D91;border-color:#662D91;color:#FFFFFF'
    a = [round((v - p[0]) / total * KRAJ, 2) for v in p]
    for i in range(len(p)):
        start = max(a[i], 1.2)
        kraj = a[i + 1] if i + 1 < len(p) else UGASI
        st = [f'0%,{round(start - 1.2, 2)}%{{{UG}}}']
        w = kraj - start
        k = max(1, round(w / 20))          # jedan puls na oko 2,4 s
        for j in range(k):
            s = round(start + j * w / k, 2)
            st.append(f'{s}%{{{UP};box-shadow:0 0 0 0 rgba(102,45,145,.5)}}')
            st.append(f'{round(s + .8 * w / k, 2)}%{{{UP};box-shadow:0 0 0 16px rgba(102,45,145,0)}}')
        st.append(f'{kraj}%,{UGASI}%{{{UP};box-shadow:0 0 0 0 rgba(102,45,145,0)}}' if kraj < UGASI else f'{UGASI}%{{{UP};box-shadow:0 0 0 0 rgba(102,45,145,0)}}')
        st.append(f'99%,100%{{{UG}}}')
        css.append(f'@keyframes lpk-up-{kljuc}{i}{{' + ''.join(st) + '}')
        css.append(f'.lpk-up-{kljuc}{i}{{animation:lpk-up-{kljuc}{i} {T}s linear infinite}}')
    css.append(f'@media (prefers-reduced-motion: reduce){{.lpk-fill-{kljuc}' + ''.join(f',.lpk-up-{kljuc}{i}' for i in range(len(p))) + '{animation:none}}')
    return '\n'.join(css), total

TEMA = False   # True = predlog praznične teme (posebni ekrani na kanvasu)
TEMA_D = 'PredlogNovaGodina'
TEMA_DANAS = None   # datum od kog traka broji dane (None = danas)
KL, KT, KW = -19, -21, 34   # položaj koji je Slobodan namestio na kanvasu (mobilni: -10, -14)

KAPA = ('<svg viewBox="0 0 40 34" aria-hidden="true" style="position: absolute; left: {l}px; top: {t}px; width: {w}px; height: auto; transform: {{{{kapaT}}}}; transform-origin: 50% 70%; overflow: visible;">'
        '<path d="M5 27 Q9 7 27 5 Q36 4.5 35.5 14 Q31.5 10.5 27.5 12.5 Q24 16 25.5 27 Z" fill="#B23A48"></path>'
        '<path d="M14 12 Q18 8 24 7" fill="none" stroke="#FFFFFF" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"></path>'
        '<rect x="2" y="23.5" width="27" height="8.5" rx="4.25" fill="#FFFFFF" stroke="#E6DCF0" stroke-width="1"></rect>'
        '<circle cx="35.5" cy="15.5" r="4.2" fill="#FFFFFF" stroke="#E6DCF0" stroke-width="1"></circle></svg>')

def pahulja(size, color, sw=2):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" aria-hidden="true">'
            '<path d="M12 2v20"></path><path d="M3.3 7l17.4 10"></path><path d="M20.7 7L3.3 17"></path>'
            '<path d="M9 4l3 2 3-2"></path><path d="M9 20l3-2 3 2"></path><path d="M3.5 10.5l1.4-3.2 3.4.4"></path><path d="M20.5 13.5l-1.4 3.2-3.4-.4"></path><path d="M20.5 10.5l-1.4-3.2-3.4.4"></path><path d="M3.5 13.5l1.4 3.2 3.4-.4"></path></svg>')

def sneg(items):
    """Pahulje koje polako padaju (zamena za mehuriće u novogodišnjoj temi)."""
    return ''.join(f'<span class="fh-pah" style="left: {l}%; animation-duration: {d}s; animation-delay: -{dl}s;">{pahulja(s, c, sw)}</span>' for l, s, c, d, dl, sw in items)

SNEG_D = [(4, 14, '#C5B5D9', 13, 2, 2), (12, 10, '#FFFFFF', 11, 7, 2.4), (21, 18, '#DCCDEB', 16, 4, 1.8), (33, 12, '#A27BC9', 14, 10, 2), (45, 9, '#FFFFFF', 12, 1, 2.4),
          (56, 16, '#C5B5D9', 17, 12, 1.8), (64, 11, '#FFFFFF', 13, 5, 2.4), (73, 20, '#DCCDEB', 19, 8, 1.6), (82, 12, '#A27BC9', 15, 3, 2), (90, 15, '#FFFFFF', 14, 11, 2), (96, 10, '#C5B5D9', 12, 6, 2.2)]
SNEG_M = [(6, 12, '#C5B5D9', 12, 2, 2), (22, 9, '#FFFFFF', 10, 6, 2.4), (40, 14, '#DCCDEB', 14, 9, 1.8), (58, 10, '#A27BC9', 12, 4, 2), (74, 13, '#FFFFFF', 13, 1, 2.2), (90, 11, '#C5B5D9', 11, 7, 2)]
SNEG_F = [(8, 14, '#FFFFFF', 15, 3, 1.8), (28, 10, '#DCCDEB', 13, 8, 2), (62, 12, '#FFFFFF', 17, 5, 1.8), (84, 16, '#DCCDEB', 16, 11, 1.6)]

GRANCICA = ('<svg viewBox="0 0 60 40" aria-hidden="true" style="position: absolute; top: {t}px; right: {r}px; width: {w}px; height: auto; transform: rotate(8deg);">'
            '<path d="M30 22 C24 12 12 14 4 9 C8 15 6 20 12 22 C10 25 14 29 20 27 C22 30 27 30 30 22 Z" fill="#1F7A6E"></path>'
            '<path d="M30 22 C36 12 48 14 56 9 C52 15 54 20 48 22 C50 25 46 29 40 27 C38 30 33 30 30 22 Z" fill="#17463F"></path>'
            '<path d="M29 22 C22 18 14 15 7 11" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"></path>'
            '<path d="M31 22 C38 18 46 15 53 11" fill="none" stroke="#FFFFFF" stroke-opacity=".25" stroke-width="1.2" stroke-linecap="round"></path>'
            '<circle cx="30" cy="21" r="5" fill="#B23A48"></circle><circle cx="24.5" cy="25.5" r="4.4" fill="#B23A48"></circle><circle cx="35.5" cy="25.5" r="4.4" fill="#9A2E3B"></circle>'
            '<circle cx="28.6" cy="19.6" r="1.4" fill="#FFFFFF" fill-opacity=".6"></circle></svg>')

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lampice import lampice, CSS as LAMP_CSS
ZLATO = '#D8B878'
ZLATO_SVETLO = '#E9D7AE'

def girlanda(W, H=60, lampice=3, gustina=14):
    """Zelena girlanda koja visi u luku, sa bobicama i zlatnim kuglicama."""
    import math
    y0, cy = 8, H * 1.9
    def tacka(t):  # kvadratna kriva (0,y0) - (W/2, cy) - (W,y0)
        x = (1 - t) ** 2 * 0 + 2 * (1 - t) * t * (W / 2) + t * t * W
        y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y0
        dx = 2 * (1 - t) * (W / 2) + 2 * t * (W - W / 2)
        dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y0 - cy)
        return x, y, math.degrees(math.atan2(dy, dx))
    n = max(8, int(W / gustina))
    out = [f'<path d="M0 {y0} Q{W / 2:.1f} {cy:.1f} {W} {y0}" fill="none" stroke="#17463F" stroke-width="2.5" stroke-linecap="round"></path>']
    for i in range(n + 1):
        x, y, ug = tacka(i / n)
        for s, boja in ((1, '#1F7A6E'), (-1, '#17463F')):
            out.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="10" ry="4.2" fill="{boja}" transform="rotate({ug + s * 38 + (i % 3 - 1) * 8:.0f} {x:.1f} {y:.1f}) translate({s * 6} 0)"></ellipse>')
    for i in range(2, n - 1, 3):
        x, y, _ = tacka(i / n + .02)
        out.append(f'<circle cx="{x:.1f}" cy="{y + 2:.1f}" r="3.2" fill="#B23A48"></circle><circle cx="{x + 4:.1f}" cy="{y + 4:.1f}" r="2.8" fill="#9A2E3B"></circle>')
    for j in range(lampice):
        t = (j + 1) / (lampice + 1)
        x, y, _ = tacka(t)
        d = 16 + (j % 2) * 12
        out.append(f'<path d="M{x:.1f} {y + 2:.1f} V{y + d:.1f}" stroke="{ZLATO}" stroke-width="1.2"></path><rect x="{x - 3:.1f}" y="{y + d - 2:.1f}" width="6" height="4" rx="1" fill="#B69550"></rect>'
                   f'<circle cx="{x:.1f}" cy="{y + d + 9:.1f}" r="9" fill="{ZLATO}"></circle><circle cx="{x - 3:.1f}" cy="{y + d + 6:.1f}" r="2.4" fill="#FFFFFF" fill-opacity=".7"></circle>')
    return f'<svg viewBox="0 -2 {W} {H + 40}" width="{W}" height="{H + 40}" aria-hidden="true" style="display: block; overflow: visible;">' + ''.join(out) + '</svg>'

def logo(size=40, w=168):
    if TEMA:
        k = size / 40
        kapa = KAPA.format(l=(KL if size == 40 else -15), t=(KT if size == 40 else -17), w=round(KW * k))
        cilj = 'Main.dc.html' if size == 40 else 'Mobile.dc.html'
        luk = f'<svg width="{w}" height="{int(w/10.5)}" viewBox="0 0 168 16" aria-hidden="true" style="margin-top: 1px;"><path d="M92 3 Q 120 20 150 3" fill="none" stroke="#662D91" stroke-width="3.5" stroke-linecap="round"></path></svg>'
        tm = f'<span style="font-size: {int(size*.28)}px; vertical-align: top; margin-left: 2px;">TM</span>'
        a = f'<a href="{cilj}" aria-label="Family Health – početna" style="position: relative; display: flex; flex-direction: column; color: #4B5363; flex-shrink: 0; text-decoration: none;">'
        if size == 40:
            return (a + f'<span style="font-family: \'Teko\', sans-serif; font-weight: 500; font-size: {size}px; line-height: 0.8; letter-spacing: -0.3px; position: relative">Family Health{tm}{kapa}</span>{luk}</a>')
        return (a + f'<span style="font-family: \'Teko\', sans-serif; font-weight: 500; font-size: {size}px; line-height: 0.8; letter-spacing: -0.3px;">Family Health{tm}</span>{luk}{kapa}</a>')
    cilj = 'Main.dc.html' if size == 40 else 'Mobile.dc.html'
    return (f'<a href="{cilj}" aria-label="Family Health – početna" style="display: flex; flex-direction: column; color: #4B5363; flex-shrink: 0; text-decoration: none;">'
            f'<span style="font-family: \'Teko\', sans-serif; font-weight: 500; font-size: {size}px; line-height: 0.8; letter-spacing: -0.3px;">Family Health<span style="font-size: {int(size*.28)}px; vertical-align: top; margin-left: 2px;">TM</span></span>'
            f'<svg width="{w}" height="{int(w/10.5)}" viewBox="0 0 168 16" aria-hidden="true" style="margin-top: 1px;"><path d="M92 3 Q 120 20 150 3" fill="none" stroke="#662D91" stroke-width="3.5" stroke-linecap="round"></path></svg></a>')

import re
def md_linkovi(s, mob):
    cilj = 'MobileBlogClanak.dc.html' if mob else 'BlogClanak.dc.html'
    return re.sub(r'\[([^\]]+)\]\((/blog/[^)]+)\)', lambda m: f'<a href="{cilj}" style="font-weight: 600;">{m.group(1)}</a>', e(s))

PRI = D.get('prica')
CIT = D.get('citajte')
BLOG = '/home/claude/familyhealth-sajt/src/sadrzaj/blog/'
def clanak(slug):
    fm = open(BLOG + slug + '.md').read().split('---')[1]
    g = lambda k: (re.search(r'^' + k + r':\s*"?(.*?)"?\s*$', fm, re.M) or [None, ''])[1]
    return {'naslov': g('naslov'), 'kategorija': g('kategorija'), 'vreme': g('vremeCitanja'), 'slika': 'assets/blog-' + slug[:40].rstrip('-') + '.webp'}
STRELICA = lambda s=18: f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"></path><path d="M9 7h8v8"></path></svg>'

def prica(mob):
    if not PRI: return ''
    cilj = 'MobileBlogClanak.dc.html' if mob else 'BlogClanak.dc.html'
    citat = f'''<figure style="margin: {'4px' if mob else '6px'} 0 0; padding-left: {'14px' if mob else '20px'}; border-left: 3px solid #C5B5D9;"><blockquote style="margin: 0;"><p style="margin: 0; {SERIF} font-style: italic; font-size: {'19px' if mob else '22px'}; line-height: 1.35; color: #4E2170;">„{e(PRI['citat'])}“</p></blockquote><figcaption style="margin-top: 6px; font-size: {'13px' if mob else '14px'}; color: #4B5363;">{e(PRI['autor'])}</figcaption></figure>'''
    link = f'<a href="{cilj}" style="align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; margin-top: 6px; font-weight: 600; color: #662D91; text-decoration: none;">{e(PRI["link"]["tekst"])}{STRELICA()}</a>'
    oznaka = f'<span style="font-size: {"11.5px" if mob else "13px"}; font-weight: 600; letter-spacing: 1.2px; text-transform: uppercase; color: #7A4FA3;{" max-width: 180px;" if mob else ""}">{e(PRI["oznaka"])}</span>'
    god = f'<span aria-hidden="true" style="{SERIF} font-style: italic; font-size: {"64px" if mob else "168px"}; line-height: .9; color: #DCCDEB; letter-spacing: {"-2px" if mob else "-4px"};">{e(PRI["godina"])}</span>'
    if mob:
        return f'''
  <section aria-labelledby="mlp-prica" style="padding: 30px 16px 0;">
    <div style="border-top: 1px solid #E6E0EE; border-bottom: 1px solid #E6E0EE; padding: 28px 0; display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 12px;">{oznaka}{god}</div>
      <h2 id="mlp-prica" style="margin: 0; {SERIF} font-weight: 400; font-size: 24px; line-height: 1.15; color: #2F1544;">{e(PRI['naslov'])}</h2>
      <p style="margin: 0; font-size: 15px; color: #4B5363;">{e(PRI['tekst'])}</p>
      {citat}
      {link}
    </div>
  </section>
'''
    return f'''
  <!-- 2a. Priča: prva transplantacija (link ka blogu) -->
  <section aria-labelledby="lp-prica" style="max-width: 1240px; margin: 0 auto; padding: 56px 24px 8px;">
    <div style="display: flex; gap: 72px; align-items: center; border-top: 1px solid #E6E0EE; border-bottom: 1px solid #E6E0EE; padding: 56px 0;">
      <div style="flex: .8 1 0; min-width: 0; display: flex; flex-direction: column; gap: 6px;">{oznaka}{god}</div>
      <div style="flex: 1.2 1 0; min-width: 0; display: flex; flex-direction: column; gap: 14px; max-width: 640px;">
        <h2 id="lp-prica" style="margin: 0; {SERIF} font-weight: 400; font-size: 32px; line-height: 1.15; color: #2F1544;">{e(PRI['naslov'])}</h2>
        <p style="margin: 0; color: #4B5363;">{e(PRI['tekst'])}</p>
        {citat}
        {link}
      </div>
    </div>
  </section>
'''

def citajte(mob):
    if not CIT: return ''
    cilj = 'MobileBlogClanak.dc.html' if mob else 'BlogClanak.dc.html'
    kartice = []
    for s in CIT['stavke']:
        c = clanak(s['clanak'])
        meta = e(c['kategorija']) + (' · ' + e(c['vreme']) if c['vreme'] else '')
        if mob:
            kartice.append(f'''<li><a href="{cilj}" style="display: flex; overflow: hidden; border: 1px solid #E6E0EE; border-radius: 18px; background: #FFFFFF; text-decoration: none;"><span style="flex: 0 0 104px; background: #F5F1FA;"><img src="{c['slika']}" alt="" style="display: block; width: 100%; height: 100%; object-fit: cover;"></span><span style="display: flex; flex-direction: column; gap: 4px; padding: 14px 16px;"><span style="font-size: 12px; font-weight: 600; color: #7A4FA3;">{meta}</span><span style="{SERIF} font-size: 18px; line-height: 1.2; color: #2F1544;">{e(c['naslov'])}</span><span style="display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 600; color: #662D91;">{e(CIT['dalje'])}{STRELICA(16)}</span></span></a></li>''')
        else:
            kartice.append(f'''<li><a href="{cilj}" class="fh-kartica" style="display: flex; flex-direction: column; height: 100%; overflow: hidden; border: 1px solid #E6E0EE; border-radius: 24px; background: #FFFFFF; text-decoration: none;"><span style="display: block; aspect-ratio: 16 / 10; background: #F5F1FA;"><img src="{c['slika']}" alt="" style="display: block; width: 100%; height: 100%; object-fit: cover;"></span><span style="display: flex; flex-direction: column; gap: 8px; padding: 20px 22px 22px; flex: 1;"><span style="font-size: 13px; font-weight: 600; color: #7A4FA3;">{meta}</span><span style="{SERIF} font-size: 22px; line-height: 1.2; color: #2F1544; flex: 1;">{e(c['naslov'])}</span><span style="display: inline-flex; align-items: center; gap: 6px; margin-top: 4px; font-size: 15px; font-weight: 600; color: #662D91;">{e(CIT['dalje'])}{STRELICA(16)}</span></span></a></li>''')
    if mob:
        return f'''
  <section aria-labelledby="mlp-citajte" style="padding: 40px 16px 0;">
    <h2 id="mlp-citajte" style="margin: 0; {SERIF} font-weight: 400; font-size: 28px; line-height: 1.1; color: #2F1544;">{e(CIT['naslov'])}</h2>
    <p style="margin: 6px 0 16px; font-size: 15px; color: #4B5363;">{e(CIT['uvod'])}</p>
    <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px;">{''.join(kartice)}</ul>
  </section>
'''
    return f'''
  <!-- 6a. Pročitajte više: članci sa bloga -->
  <section aria-labelledby="lp-citajte" style="max-width: 1240px; margin: 0 auto; padding: 0 24px 40px;">
    <h2 id="lp-citajte" style="margin: 0; {SERIF} font-weight: 400; font-size: 36px; line-height: 1.1; color: #2F1544;">{e(CIT['naslov'])}</h2>
    <p style="margin: 6px 0 28px; color: #4B5363;">{e(CIT['uvod'])}</p>
    <ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px;">{''.join(kartice)}</ul>
  </section>
'''

def faq_items(mob):
    out = []
    for i, s in enumerate(Q['stavke']):
        fs = '16px' if mob else '18px'
        pad = '16px 0' if mob else '20px 0'
        out.append(f'''        <div style="border-top: 1px solid #E6E0EE;">
          <h3 style="margin: 0;"><button type="button" onClick="{{{{f{i}.toggle}}}}" aria-expanded="{{{{f{i}.expanded}}}}" style="width: 100%; background: transparent; border: 0; padding: {pad}; display: flex; justify-content: space-between; align-items: center; gap: 16px; text-align: left; cursor: pointer; font: inherit; font-size: {fs}; font-weight: 500; color: #2F1544;"><span>{e(s['pitanje'])}</span><span aria-hidden="true" style="flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; background: #F5F1FA; color: #662D91; display: flex; align-items: center; justify-content: center; font-size: 20px; transform: rotate({{{{f{i}.rot}}}}); transition: transform .3s ease;">+</span></button></h3>
          <div class="fh-faq-a" style="grid-template-rows: {{{{f{i}.rows}}}};"><div style="overflow: hidden;"><p style="margin: 0 0 {'18' if mob else '22'}px; color: #4B5363;">{md_linkovi(s['odgovor'], mob)}</p></div></div>
        </div>''')
    return '\n'.join(out)

SCRIPT = '''<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":%d,"height":%d}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { open: 0 };
  }
  renderVals() {
    const op = this.state.open;
    const v = {};
    for (let i = 0; i < %d; i++) {
      v['f' + i] = {
        expanded: i === op ? 'true' : 'false',
        rows: i === op ? '1fr' : '0fr',
        rot: i === op ? '45deg' : '0deg',
        toggle: () => this.setState({ open: this.state.open === i ? -1 : i })
      };
    }
    return v;
  }
}
</script>
</body>
</html>
'''
NF = len(Q['stavke'])
SCRIPT_M = '''<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":%d,"height":%d}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { open: 0, rz: 0 };
  }
  renderVals() {
    const op = this.state.open;
    const v = {};
    for (let i = 0; i < %d; i++) {
      v['f' + i] = {
        expanded: i === op ? 'true' : 'false',
        rows: i === op ? '1fr' : '0fr',
        rot: i === op ? '45deg' : '0deg',
        toggle: () => this.setState({ open: this.state.open === i ? -1 : i })
      };
    }
    const n = %d, rz = this.state.rz;
    const go = (i) => { const k = Math.max(0, Math.min(n - 1, i)); if (k !== this.state.rz) this.setState({ rz: k }); };
    v.rzX = (-rz * 312) + 'px';
    v.rzDots = Array.from({ length: n }, (_, i) => ({
      label: 'Razlog ' + (i + 1), cur: i === rz ? 'true' : 'false',
      w: i === rz ? '24px' : '8px', bg: i === rz ? '#662D91' : '#C5B5D9',
      pick: () => go(i)
    }));
    v.rzPrev = () => go(rz - 1);
    v.rzNext = () => go(rz + 1);
    v.rzPrevOp = rz === 0 ? '0.4' : '1';
    v.rzNextOp = rz === n - 1 ? '0.4' : '1';
    return v;
  }
}
</script>
</body>
</html>
'''

def head(title, desc, mob):
    vp = '<meta name="viewport" content="width=device-width, initial-scale=1">\n' if mob else ''
    return f'''<!doctype html>
<html lang="sr-Latn">
<head>
<meta charset="utf-8">
{vp}<meta name="robots" content="noindex">
<meta name="description" content="{e(desc)}">
<title>{e(title)}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS}
<style>
{CSS}
</style>
</helmet>
'''

def bubbles(sets):
    out = []
    for (side, w, h, items) in sets:
        spans = ''.join(f'<span class="fh-bub2" style="left: {l}%; width: {s}px; height: {s}px; background: {c}; animation-duration: {d}s; animation-delay: -{dl}s;"></span>' for l, s, c, d, dl in items)
        out.append(f'<div aria-hidden="true" style="position: absolute; {side}: 0; bottom: 0; width: {w}; height: {h}; overflow: hidden;">{spans}</div>')
    return '\n    '.join(out)
BUB_L = [(6, 16, '#DCCDEB', 11, 2), (22, 10, '#C5B5D9', 9, 6), (40, 22, '#E6DCF1', 13, 4), (58, 8, '#A27BC9', 10, 8), (76, 14, '#DCCDEB', 12, 1), (90, 11, '#C5B5D9', 10, 5)]
BUB_R = [(8, 12, '#C5B5D9', 17, 3), (20, 24, '#E6DCF1', 21, 9), (34, 9, '#A27BC9', 15, 12), (50, 18, '#DCCDEB', 19, 1), (63, 13, '#C5B5D9', 16, 7), (76, 26, '#E6DCF1', 22, 14), (88, 10, '#A27BC9', 14, 5), (94, 16, '#DCCDEB', 18, 10)]

def cta(text, href='#forma', extra=''):
    return f'<a href="{href}" class="fh-cta" style="display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 17px 28px; background: #662D91; color: #FFFFFF; border-radius: 999px; text-decoration: none; font-weight: 600; font-size: 16px; {extra}">{e(text)}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a>'

def price_block(big, mob=False):
    o = H['ponuda']
    return (f'<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px;">'
            f'<span style="{SERIF} font-size: {big}px; line-height: 1; color: #662D91;">{e(o["cena"])}</span>'
            f'<span style="font-size: {18 if not mob else 16}px; color: #4B5363;">umesto <s>{e(o["staraCena"])}</s></span>'
            f'<span style="padding: 4px 12px; border-radius: 999px; background: #D3ECE6; color: #17463F; font-size: 14px; font-weight: 600;">{e(o["usteda"])}</span></div>')

# --------------------------------------------------------------------- DESKTOP
def desktop():
    hD = vis.get((TEMA_D + '.dc.html') if TEMA else 'CuvanjeMaticnih.dc.html', 6200)
    AD = korak_anim('d', 'y', 'height')
    stavke = ''.join(f'<li style="display: flex; gap: 8px; align-items: flex-start;">{CHECK()}<span>{e(s)}</span></li>' for s in H['stavke'])
    faze = []
    for f in PR['faze']:
        if f['istaknuto']:
            faze.append(f'<li style="flex: 1.25 1 0; min-width: 0; background: #662D91; color: #FFFFFF; border-radius: 24px; padding: 22px 22px 24px; display: flex; flex-direction: column; gap: 6px; position: relative; box-shadow: 0 14px 34px rgba(102, 45, 145, 0.28);"><span class="fh-puls" aria-hidden="true" style="width: 14px; height: 14px; border-radius: 50%; background: #FFFFFF; margin-bottom: 6px;"></span><span style="{SERIF} font-size: 26px; line-height: 1.1;">{e(f["naziv"])}</span><span style="font-size: 15px; color: #EBDDF5;">{e(f["tekst"])}</span></li>')
        else:
            faze.append(f'<li style="flex: 1 1 0; min-width: 0; background: #FFFFFF; border: 1px solid #E2D6EE; border-radius: 24px; padding: 22px 20px 24px; display: flex; flex-direction: column; gap: 6px;"><span aria-hidden="true" style="width: 14px; height: 14px; border-radius: 50%; background: #DCCDEB; margin-bottom: 6px;"></span><span style="{SERIF} font-size: 22px; line-height: 1.1; color: #2F1544;">{e(f["naziv"])}</span><span style="font-size: 15px; color: #4B5363;">{e(f["tekst"])}</span></li>')
    koraci = []
    nk = len(P['koraci'])
    for i, k in enumerate(P['koraci']):
        last = i == nk - 1
        seg = '' if last else '<span aria-hidden="true" style="position: absolute; left: 31px; top: 68px; bottom: 4px; border-left: 2px dashed #DCCDEB;"></span>'
        koraci.append(f'''        <li style="position: relative; display: flex; gap: 24px; padding-bottom: {0 if last else 34}px;">{seg}
          <span data-lpk-ik class="lpk-up-d{i}" style="width: 64px; height: 64px; border-radius: 50%; background: #662D91; border: 2px solid #662D91; color: #FFFFFF; display: flex; align-items: center; justify-content: center; position: relative; z-index: 2; flex-shrink: 0; box-sizing: border-box;">{ik(k['ikona'], 28, 'currentColor')}</span>
          <span style="display: flex; flex-direction: column; gap: 6px; padding-top: 4px; max-width: 560px;">
            <span style="font-size: 14px; font-weight: 600; color: #7A4FA3;">Korak {i + 1}</span>
            <h3 style="margin: 0; {SERIF} font-weight: 400; font-size: 25px; line-height: 1.15; color: #2F1544;">{e(k['naslov'])}</h3>
            <p style="margin: 0; color: #4B5363;">{e(k['tekst'])}</p>
          </span>
        </li>''')
    razlozi = []
    for i, r in enumerate(R['stavke']):
        lek = ''
        if r.get('lekar'):
            lek = f'<div style="display: flex; align-items: center; gap: 12px; margin-top: 4px;"><span role="img" aria-label="Mesto za fotografiju lekara" style="width: 48px; height: 48px; border-radius: 50%; background: #E2D6EE; flex-shrink: 0;"></span><span style="font-weight: 600; color: #2F1544;">{e(r["lekar"])}</span></div>'
        razlozi.append(f'''        <li class="lp-ulaz" style="animation-delay: {0.15 + i * 0.18:.2f}s; background: #FFFFFF;{(' border: 1px solid ' + ZLATO_SVETLO + ';') if TEMA else ''} border-radius: 28px; padding: 30px 30px 26px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 10px 30px rgba(47, 21, 68, 0.06);">
          <div style="display: flex; align-items: center; gap: 18px;"><span style="width: 56px; height: 56px; border-radius: 18px; background: #F5F1FA; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">{ik(r['ikona'], 28)}</span><h3 style="margin: 0; {SERIF} font-weight: 400; font-size: 26px; line-height: 1.15; color: #2F1544;">{e(r['naslov'])}</h3></div>
          <p style="margin: 0; color: #4B5363;">{e(r['tekst'])}</p>{lek}
          <p style="margin: auto 0 0; {NOTE}">{e(r['napomena'])}</p>
        </li>''')
    ukljuceno = ''.join(f'<li style="display: flex; gap: 10px; align-items: flex-start;">{CHECK()}<span>{e(s)}</span></li>' for s in C['ukljuceno'])
    tel = ''.join(f'<a href="tel:{t["link"]}" style="color: #FFFFFF; font-size: 22px; text-decoration: none;">{e(t["tekst"])}</a>' for t in TELEFONI)
    body = f'''<div style="font-family: 'IBM Plex Sans', system-ui, sans-serif; color: #2B2F3A; background: #FFFFFF; font-size: 16px; line-height: 1.55;">

  {akcija_traka(False)}
  <!-- Minimalno zaglavlje: bez menija, samo logo, telefon i poziv -->
  <header style="background: #F5F1FA; position: relative; z-index: 2;">
    <div style="max-width: 1240px; margin: 0 auto; padding: {'30px 24px 18px' if TEMA else '18px 24px'}; display: flex; align-items: center; justify-content: space-between; gap: 24px;">
      {logo()}
      <div style="display: flex; align-items: center; gap: 24px;">
        <span style="display: flex; flex-direction: column; align-items: flex-end; line-height: 1.25;"><span style="font-size: 13px; color: #4B5363;">{e(Z['pitanje'])}</span><a href="tel:{K['telefonLink']}" style="display: inline-flex; align-items: center; gap: 8px; color: #2F1544; font-weight: 600; font-size: 18px; text-decoration: none;">{PHONE('#662D91', 16)}{e(K['telefon'])}</a></span>
        <a href="#forma" class="fh-cta" style="padding: 12px 22px; background: #662D91; color: #FFFFFF; border-radius: 999px; text-decoration: none; font-weight: 600; font-size: 15px;">{e(Z['dugme'])}</a>
      </div>
    </div>
  </header>

  <main>

  <!-- 1. Hero: ponuda i poziv -->
  <section aria-labelledby="lp-h1" style="background: #F5F1FA; position: relative; overflow: hidden;">
    {('<div aria-hidden="true" style="position: absolute; inset: 0; overflow: hidden;">' + sneg(SNEG_D) + '</div>') if TEMA else bubbles([('left', '50%', '64%', BUB_L), ('right', '50%', '100%', BUB_R)])}
    <div style="max-width: 1240px; margin: 0 auto; padding: 44px 24px 120px; position: relative; display: flex; gap: 64px; align-items: center;">
      <div style="flex: 1.15 1 0; min-width: 0; display: flex; flex-direction: column; gap: 22px;">
        <span style="align-self: flex-start; padding: 7px 14px; border-radius: 999px; background: #FFFFFF; color: #662D91; font-size: 14px; font-weight: 600;">{e(H['oznaka'])}</span>
        <h1 id="lp-h1" style="margin: 0; {SERIF} font-style: italic; font-weight: 400; font-size: 66px; line-height: 1.02; color: #4E2170; max-width: 620px;">{e(H['naslov'])}</h1>
        <p style="margin: 0; color: #4B5363; font-size: 19px; max-width: 540px;">{e(H['tekst'])}</p>
        <div style="position: relative; background: #FFFFFF; border-radius: 26px; padding: 20px 24px; display: flex; flex-direction: column; gap: 8px; max-width: 520px; box-shadow: 0 12px 34px rgba(47, 21, 68, 0.08);{(' border: 1.5px solid ' + ZLATO + ';') if TEMA else ''}">{GRANCICA.format(t=-22, r=18, w=58) if TEMA else ''}
          <span style="font-size: 14px; color: #4B5363;">{oznaka_hero(False)}</span>
          {price_block(48)}
        </div>
        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; margin-top: 4px;">
          {cta(H['dugme'])}
          <span style="color: #4B5363;">{e(H['iliPozovite'])} <a href="tel:{K['telefonLink']}" style="color: #4E2170; font-weight: 600;">{e(K['telefon'])}</a></span>
        </div>
        <ul style="list-style: none; margin: 10px 0 0; padding: 20px 0 0; border-top: 1px solid #E2D6EE; display: flex; flex-wrap: wrap; gap: 10px 32px; color: #4B5363; font-size: 15px;">{stavke}</ul>
      </div>
      <div style="flex: 1 1 0; min-width: 0; display: flex; justify-content: center; position: relative;">
        <div aria-hidden="true" class="fh-blob" style="position: absolute; width: 440px; height: 420px; background: #ECE3F5; top: -14px;"></div>
        <div class="fh-blob" style="position: relative; width: 400px; height: 380px; background: #DCCDEB; overflow: hidden; animation-delay: -5s;"><img src="{IMG}" alt="{e(H['slikaOpis'])} (privremena AI fotografija)" style="display: block; width: 100%; height: 100%; object-fit: cover;"></div>
        <span style="position: absolute; left: 6px; bottom: 26px; display: inline-flex; align-items: center; gap: 10px; padding: 12px 18px; background: #FFFFFF; border-radius: 999px; box-shadow: 0 12px 30px rgba(47, 21, 68, 0.14); font-weight: 600; color: #2F1544; font-size: 15px;"><span class="fh-puls" aria-hidden="true" style="width: 10px; height: 10px; border-radius: 50%; background: #662D91;"></span>{e(H['znacka'])}</span>
      </div>
    </div>
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; bottom: 0; left: 0; width: 100%; height: 60px;"><path d="M0 60 H1440 V30 C1200 0 960 52 720 28 C480 4 240 50 0 22 Z" fill="#FFFFFF"></path></svg>
  </section>

  <!-- 2. Jedna prilika -->
  <section aria-labelledby="lp-prilika" style="max-width: 1240px; margin: 0 auto; padding: 72px 24px 40px; display: flex; gap: 72px; align-items: center;">
    <div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 14px;">
      <h2 id="lp-prilika" style="margin: 0; {SERIF} font-weight: 400; font-size: 40px; line-height: 1.1; color: #2F1544;">{e(PR['naslov'])}</h2>
      <p style="margin: 0; {SERIF} font-style: italic; font-size: 26px; color: #662D91;">{e(PR['podnaslov'])}</p>
      <p style="margin: 4px 0 0; color: #4B5363; max-width: 560px;">{e(PR['tekst'])}</p>
    </div>
    {vremenska_linija(False)}
  </section>
{prica(False)}
  <!-- 3. Proces u 5 koraka: uspravno, naslov levo -->
  <section aria-labelledby="lp-proces" style="max-width: 1240px; margin: 0 auto; padding: 72px 24px 30px; display: flex; gap: 72px; align-items: flex-start;">
    <div style="flex: .85 1 0; min-width: 0; position: sticky; top: 40px;">
      <h2 id="lp-proces" style="margin: 0 0 14px; {SERIF} font-style: italic; font-weight: 400; font-size: 46px; line-height: 1.08; color: #4E2170;">{e(P['naslov'])}</h2>
      <p style="margin: 0; color: #4B5363; max-width: 440px;">{e(P['uvod'])}</p>
      <div style="margin-top: 32px;">{cta(P['dugme'])}</div>
    </div>
    <ol data-lpk-ol style="flex: 1.15 1 0; min-width: 0; list-style: none; margin: 0; padding: 0; position: relative;">
      <span aria-hidden="true" class="lpk-fill-d" style="position: absolute; left: 31px; top: 32px; width: 2px; height: {AD[1] if AD else 0}px; background: #662D91; border-radius: 2px; z-index: 1;"></span>
{chr(10).join(koraci)}
    </ol>
  </section>

  <!-- 4. Zašto Family Health -->
  <section aria-labelledby="lp-razlozi" style="max-width: 1240px; margin: 60px auto 0; padding: 0 24px;">
    <div style="position: relative; background: #F5F1FA; border-radius: 40px; padding: 64px 56px;">{('<div style="position: absolute; top: 0; right: 48px;">' + lampice(560, 9, 64, 'lp-sjaj-d', 1.35) + '</div>') if TEMA else ''}
      <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; margin-bottom: 36px;">
        <div><h2 id="lp-razlozi" style="margin: 0 0 10px; {SERIF} font-weight: 400; font-size: 44px; line-height: 1.1; color: #2F1544;">{e(R['naslov'])}</h2><p style="margin: 0; color: #4B5363;">{e(R['uvod'])}</p></div>
      </div>
      <ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
{chr(10).join(razlozi)}
      </ul>
      <div style="margin-top: 40px; display: flex; justify-content: center;">{cta(R['dugme'])}</div>
    </div>
  </section>

  <!-- 5. Uslovi podobnosti -->
  <section aria-labelledby="lp-uslovi" style="max-width: 1240px; margin: 0 auto; padding: 80px 24px 40px;">
    <div style="display: flex; gap: 40px; align-items: center; border: 2px solid #D3ECE6; border-radius: 32px; padding: 40px 48px;">
      <span style="width: 96px; height: 96px; border-radius: 50%; background: #D3ECE6; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">{ik('stit', 44, '#1F7A6E')}</span>
      <div style="flex: 1 1 0; min-width: 0;">
        <h2 id="lp-uslovi" style="margin: 0; {SERIF} font-weight: 400; font-size: 34px; line-height: 1.15; color: #17463F;">{e(U['naslov'])}</h2>
        <p style="margin: 4px 0 12px; {SERIF} font-style: italic; font-size: 22px; color: #1F7A6E;">{e(U['podnaslov'])}</p>
        <p style="margin: 0; color: #2B2F3A; max-width: 760px;">{e(U['tekst'])}</p>
        <p style="margin: 10px 0 0; {NOTE}">{e(U['napomena'])}</p>
      </div>
    </div>
  </section>

  <!-- 6. Cena i ponuda -->
  <section id="cena" aria-labelledby="lp-cena" style="max-width: 1240px; margin: 0 auto; padding: 60px 24px 80px; display: flex; gap: 64px; align-items: center;">
    <div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 16px;">
      <h2 id="lp-cena" style="margin: 0; {SERIF} font-style: italic; font-weight: 400; font-size: 46px; line-height: 1.08; color: #4E2170;">{e(C['naslov'])}</h2>
      <p style="margin: 0; color: #4B5363; max-width: 480px;">{e(C['tekst'])}</p>
    </div>
    <div style="flex: 1 1 0; min-width: 0; background: #FFFFFF; border: 2px solid {ZLATO if TEMA else '#662D91'}; border-radius: 36px 36px 36px 110px; padding: 36px 40px 44px; display: flex; flex-direction: column; gap: 16px; box-shadow: 0 18px 50px rgba(47, 21, 68, 0.10); position: relative;">
      <span style="position: absolute; top: -16px; left: 36px; padding: 6px 14px; border-radius: 999px; background: #662D91; color: #FFFFFF; font-size: 13px; font-weight: 600;">{e(OZN_PONUDE)}</span>{GRANCICA.format(t=-30, r=24, w=78) if TEMA else ''}
      <p style="margin: 6px 0 0; {SERIF} font-size: 26px; color: #2F1544;">{e(C['paket'])}</p>
      <div style="padding: 16px 0; border-top: 1px solid #E2D6EE; border-bottom: 1px solid #E2D6EE; display: flex; flex-direction: column; gap: 8px;">
        {price_block(64)}
        <p style="margin: 0; font-weight: 600; color: #662D91;">{e(C['rate'])}</p>
      </div>
      <ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 20px; font-size: 15px; color: #2B2F3A;">{ukljuceno}</ul>
      <div style="margin-top: 8px;">{cta(C['dugme'])}</div>
      <p style="margin: 0; {NOTE}">{e(C['fusnota'])}</p>
    </div>
  </section>

{citajte(False)}
  <!-- 7. Najčešća pitanja -->
  <section aria-labelledby="lp-faq" style="max-width: 1240px; margin: 0 auto; padding: 40px 24px 100px; display: flex; gap: 72px; align-items: flex-start;">
    <div style="flex: 0.7 1 0; min-width: 0;">
      <h2 id="lp-faq" style="margin: 0 0 14px; {SERIF} font-weight: 400; font-size: 40px; line-height: 1.1; color: #2F1544;">{e(Q['naslov'])}</h2>
      <p style="margin: 0; color: #4B5363;">{e(Q['uvod'])} <a href="tel:{K['telefonLink']}">{e(K['telefon'])}</a></p>
    </div>
    <div style="flex: 1.3 1 0; min-width: 0;">
{faq_items(False)}
    </div>
  </section>

  <!-- 8. Završni poziv i forma -->
  <section id="forma" aria-labelledby="lp-forma" style="background: #662D91; color: #FFFFFF; position: relative; overflow: hidden;">
    <svg viewBox="0 0 400 400" aria-hidden="true" style="position: absolute; right: -120px; bottom: -160px; width: 520px; height: 520px;"><path d="M310 60c50 40 70 120 40 190s-120 110-190 90S40 260 50 180 120 40 190 30s70-10 120 30z" fill="#743AA0"></path></svg>{('<div aria-hidden="true" style="position: absolute; left: 0; top: 0; bottom: 0; width: 45%; overflow: hidden; opacity: .55;">' + sneg(SNEG_F) + '</div>') if TEMA else ''}
    <div style="max-width: 1240px; margin: 0 auto; padding: 88px 24px; display: flex; gap: 72px; position: relative; align-items: center;">
      <div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 16px;">
        <h2 id="lp-forma" style="margin: 0; {SERIF} font-style: italic; font-weight: 400; font-size: 48px; line-height: 1.06;">{e(F['naslov'])}<br><span style="color: #DCCDEB;">{e(F['podnaslov'])}</span></h2>
        <p style="margin: 0; color: #EBDDF5; max-width: 440px;">{e(F['tekst'])}</p>
        <div style="display: flex; flex-direction: column; gap: 4px; margin-top: 10px;">{tel}</div>
      </div>
      <form action="HvalaCuvanje.dc.html" style="position: relative; flex: 1 1 0; min-width: 0; background: #FFFFFF; color: #2B2F3A; border-radius: 28px; padding: 34px; display: flex; flex-direction: column; gap: 16px; box-sizing: border-box;{(' border: 2px solid ' + ZLATO + ';') if TEMA else ''}">{GRANCICA.format(t=-28, r=30, w=76) if TEMA else ''}
        <p style="margin: 0 0 4px; {SERIF} font-size: 28px; color: #2F1544;">{e(F['naslovForme'])}</p>
        <div style="display: flex; flex-direction: column; gap: 6px;"><label for="lp-ime" style="font-size: 14px; color: #4B5363;">{e(F['polja']['ime'])}</label><input id="lp-ime" name="ime" type="text" autocomplete="name" required style="height: 50px; box-sizing: border-box; padding: 0 18px; border: 1px solid #8E80A3; border-radius: 999px; font: inherit;"></div>
        <div style="display: flex; gap: 14px;">
          <div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 6px;"><label for="lp-tel" style="font-size: 14px; color: #4B5363;">{e(F['polja']['telefon'])}</label><input id="lp-tel" name="telefon" type="tel" autocomplete="tel" required style="height: 50px; box-sizing: border-box; padding: 0 18px; border: 1px solid #8E80A3; border-radius: 999px; font: inherit;"></div>
          <div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 6px;"><label for="lp-termin" style="font-size: 14px; color: #4B5363;">{e(F['polja']['termin'])} <span style="color: #8E80A3;">({e(F['polja']['terminNapomena'])})</span></label><input id="lp-termin" name="termin" type="date" style="height: 50px; box-sizing: border-box; padding: 0 18px; border: 1px solid #8E80A3; border-radius: 999px; font: inherit;"></div>
        </div>
        <label for="lp-ok" style="display: flex; gap: 10px; align-items: flex-start; font-size: 14px; color: #4B5363; cursor: pointer;"><input id="lp-ok" name="saglasnost" type="checkbox" required style="width: 20px; height: 20px; margin: 1px 0 0; flex-shrink: 0; accent-color: #662D91;"><span>{e(PRAV['saglasnostTekst'])} <a href="Privatnost.dc.html" style="color: #662D91;">Politika privatnosti</a></span></label>
        <button type="submit" class="fh-cta" style="height: 56px; background: #662D91; color: #FFFFFF; border: 0; border-radius: 999px; font: inherit; font-weight: 600; font-size: 17px; cursor: pointer;">{e(F['dugme'])}</button>
        <p style="margin: 0; text-align: center; font-size: 14px; color: #4B5363;">{e(F['ispodDugmeta'])}</p>
      </form>
    </div>
  </section>

  </main>

  <!-- Minimalno podnožje: bez linkova ka ostatku sajta -->
  <footer style="background: #2F1544; color: #DCD0E8; font-size: 14px;">
    <div style="max-width: 1240px; margin: 0 auto; padding: 32px 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 32px;">
      <span style="font-family: 'Teko', sans-serif; font-weight: 500; font-size: 30px; line-height: 0.8; color: #FFFFFF;">Family Health</span>
      <span>{e(PO['adresa'])} · {e(PO['radnoVreme'])} · <a href="tel:{K['telefonLink']}" style="color: #FFFFFF; text-decoration: none;">{e(K['telefon'])}</a> · <a href="mailto:{PO['mejl']}" style="color: #FFFFFF; text-decoration: none;">{e(PO['mejl'])}</a></span>
    </div>
    <div style="max-width: 1240px; margin: 0 auto; padding: 16px 24px 26px; border-top: 1px solid #4A2A63; font-size: 13px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 24px;">
      <span>{e(PO['pravno'])}</span>
      <span><a href="Privatnost.dc.html" style="color: #DCD0E8;">Politika privatnosti</a> · Sadržaj je informativan i ne zamenjuje savet lekara.</span>
    </div>
  </footer>
</div>
</x-dc>
'''
    h = head(D['seo']['naslov'], D['seo']['opis'], False)
    if AD: h = h.replace('</style>\n</helmet>', AD[0] + '\n</style>\n</helmet>')
    return h + body + SCRIPT % (1440, hD, NF)

# ---------------------------------------------------------------------- MOBILE
def mobile():
    hM = vis.get(('Mobile' + TEMA_D + '.dc.html') if TEMA else 'MobileCuvanjeMaticnih.dc.html', 7800)
    AM = korak_anim('m', 'y', 'height')
    stavke = ''.join(f'<li style="display: flex; gap: 8px;">{CHECK("#662D91", 16)}<span>{e(s)}</span></li>' for s in H['stavke'])
    faze = []
    for f in PR['faze']:
        if f['istaknuto']:
            faze.append(f'<li style="display: flex; gap: 14px; align-items: center; background: #662D91; color: #FFFFFF; border-radius: 20px; padding: 16px 18px; box-shadow: 0 10px 26px rgba(102, 45, 145, 0.25);"><span class="fh-puls" aria-hidden="true" style="width: 12px; height: 12px; border-radius: 50%; background: #FFFFFF; flex-shrink: 0;"></span><span style="display: flex; flex-direction: column;"><span style="{SERIF} font-size: 22px; line-height: 1.15;">{e(f["naziv"])}</span><span style="font-size: 14px; color: #EBDDF5;">{e(f["tekst"])}</span></span></li>')
        else:
            faze.append(f'<li style="display: flex; gap: 14px; align-items: center; border: 1px solid #E2D6EE; border-radius: 20px; padding: 14px 18px;"><span aria-hidden="true" style="width: 12px; height: 12px; border-radius: 50%; background: #DCCDEB; flex-shrink: 0;"></span><span style="display: flex; flex-direction: column;"><span style="{SERIF} font-size: 19px; line-height: 1.15; color: #2F1544;">{e(f["naziv"])}</span><span style="font-size: 14px; color: #4B5363;">{e(f["tekst"])}</span></span></li>')
    koraci = []
    n = len(P['koraci'])
    for i, k in enumerate(P['koraci']):
        last = i == n - 1
        line = '' if last else '<span aria-hidden="true" style="position: absolute; left: 25px; top: 54px; bottom: -6px; border-left: 2px dashed #DCCDEB;"></span>'
        koraci.append(f'<li style="position: relative; display: flex; gap: 16px; padding-bottom: {0 if last else 22}px;">{line}<span data-lpk-ik class="lpk-up-m{i}" style="width: 52px; height: 52px; border-radius: 50%; background: #662D91; border: 2px solid #662D91; color: #FFFFFF; display: flex; align-items: center; justify-content: center; flex-shrink: 0; box-sizing: border-box; position: relative; z-index: 2;">{ik(k["ikona"], 24, "currentColor")}</span><span style="display: flex; flex-direction: column; gap: 4px; min-width: 0;"><span style="font-size: 13px; font-weight: 600; color: #7A4FA3;">Korak {i + 1}</span><span style="{SERIF} font-size: 21px; line-height: 1.15; color: #2F1544;">{e(k["naslov"])}</span><span style="font-size: 15px; color: #4B5363;">{e(k["tekst"])}</span></span></li>')
    razlozi = []
    for i, r in enumerate(R['stavke']):
        lek = ''
        if r.get('lekar'):
            lek = f'<div style="display: flex; align-items: center; gap: 10px;"><span role="img" aria-label="Mesto za fotografiju lekara" style="width: 40px; height: 40px; border-radius: 50%; background: #E2D6EE; flex-shrink: 0;"></span><span style="font-weight: 600; color: #2F1544; font-size: 15px;">{e(r["lekar"])}</span></div>'
        razlozi.append(f'<li style="flex: 0 0 300px; box-sizing: border-box; background: #FFFFFF;{(" border: 1px solid " + ZLATO_SVETLO + ";") if TEMA else ""} border-radius: 22px; padding: 22px 20px; display: flex; flex-direction: column; gap: 10px;"><div style="display: flex; align-items: center; gap: 14px;"><span style="width: 48px; height: 48px; border-radius: 15px; background: #F5F1FA; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">{ik(r["ikona"], 24)}</span><h3 style="margin: 0; {SERIF} font-weight: 400; font-size: 21px; line-height: 1.15; color: #2F1544;">{e(r["naslov"])}</h3></div><p style="margin: 0; font-size: 15px; color: #4B5363;">{e(r["tekst"])}</p>{lek}<p style="margin: auto 0 0; {NOTE}">{e(r["napomena"])}</p></li>')
    ukljuceno = ''.join(f'<li style="display: flex; gap: 8px;">{CHECK("#662D91", 16)}<span>{e(s)}</span></li>' for s in C['ukljuceno'])
    tel = ''.join(f'<a href="tel:{t["link"]}" style="color: #FFFFFF; font-size: 19px; text-decoration: none;">{e(t["tekst"])}</a>' for t in TELEFONI)
    mcta = lambda t: f'<a href="#forma" class="fh-cta" style="display: block; padding: 16px; text-align: center; background: #662D91; color: #FFFFFF; border-radius: 999px; text-decoration: none; font-weight: 600;">{e(t)}</a>'
    inp = 'height: 50px; box-sizing: border-box; padding: 0 16px; border: 1px solid #8E80A3; border-radius: 999px; font: inherit; width: 100%;'
    body = f'''<div style="width: 390px; height: {hM}px; position: relative; overflow: hidden; display: flex; flex-direction: column; background: #FFFFFF; font-family: 'IBM Plex Sans', system-ui, sans-serif; color: #2B2F3A; font-size: 16px; line-height: 1.5;">
  {akcija_traka(True)}
  <header style="display: flex; align-items: center; justify-content: space-between; padding: {'24px 16px 14px' if TEMA else '14px 16px'}; background: #F5F1FA;">
    {logo(30, 126)}
    <a href="tel:{K['telefonLink']}" aria-label="Pozovite {e(K['telefon'])}" style="height: 44px; padding: 0 16px; border-radius: 999px; background: #FFFFFF; border: 1px solid #E6DCF0; display: flex; align-items: center; gap: 8px; box-sizing: border-box; color: #2F1544; font-weight: 600; font-size: 15px; text-decoration: none;">{PHONE('#662D91', 16)}{e(K['telefon'])}</a>
  </header>

  <main style="display: flex; flex-direction: column;">
  <section aria-labelledby="mlp-h1" style="background: #F5F1FA; position: relative; overflow: hidden; padding: 18px 16px 34px;">
    {('<div aria-hidden="true" style="position: absolute; inset: 0; overflow: hidden;">' + sneg(SNEG_M) + '</div>') if TEMA else '<div aria-hidden="true" style="position: absolute; inset: 0; overflow: hidden;"><span class="fh-bub2" style="left: 6%; width: 14px; height: 14px; background: #DCCDEB; animation-duration: 15s; animation-delay: -2s;"></span><span class="fh-bub2" style="left: 20%; width: 22px; height: 22px; background: #E6DCF1; animation-duration: 21s; animation-delay: -9s;"></span><span class="fh-bub2" style="left: 48%; width: 10px; height: 10px; background: #A27BC9; animation-duration: 14s; animation-delay: -5s;"></span><span class="fh-bub2" style="left: 72%; width: 18px; height: 18px; background: #DCCDEB; animation-duration: 19s; animation-delay: -12s;"></span><span class="fh-bub2" style="left: 90%; width: 12px; height: 12px; background: #C5B5D9; animation-duration: 16s; animation-delay: -7s;"></span></div>'}
    <span style="position: relative; display: inline-block; padding: 6px 12px; border-radius: 999px; background: #FFFFFF; color: #662D91; font-size: 13px; font-weight: 600;">{e(H['oznaka'])}</span>
    <h1 id="mlp-h1" style="position: relative; margin: 14px 0 0; {SERIF} font-weight: 400; font-style: italic; font-size: 40px; line-height: 1.04; color: #4E2170;">{e(H['naslov'])}</h1>
    <p style="position: relative; margin: 12px 0 0; color: #4B5363; font-size: 15px;">{e(H['tekst'])}</p>
    <div style="position: relative; display: flex; justify-content: center; margin-top: 20px;">
      <div class="fh-blob" style="width: 260px; height: 220px; background: #DCCDEB; overflow: hidden;"><img src="{IMG}" alt="{e(H['slikaOpis'])} (privremena AI fotografija)" style="display: block; width: 100%; height: 100%; object-fit: cover;"></div>
      <span style="position: absolute; left: 0; bottom: 8px; display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; background: #FFFFFF; border-radius: 999px; box-shadow: 0 10px 24px rgba(47, 21, 68, 0.14); font-weight: 600; color: #2F1544; font-size: 13px;"><span class="fh-puls" aria-hidden="true" style="width: 8px; height: 8px; border-radius: 50%; background: #662D91;"></span>{e(H['znacka'])}</span>
    </div>
    <div style="position: relative; margin-top: 18px; background: #FFFFFF; border-radius: 22px; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px; box-shadow: 0 10px 28px rgba(47, 21, 68, 0.08);{(' border: 1.5px solid ' + ZLATO + ';') if TEMA else ''}">{GRANCICA.format(t=-20, r=12, w=50) if TEMA else ''}
      <span style="font-size: 13px; color: #4B5363;">{oznaka_hero(True)}</span>
      {price_block(40, True)}
    </div>
    <div style="position: relative; margin-top: 16px;">{mcta(H['dugme'])}</div>
    <ul style="position: relative; list-style: none; margin: 18px 0 0; padding: 14px 0 0; border-top: 1px solid #E2D6EE; display: flex; flex-direction: column; gap: 6px; color: #4B5363; font-size: 14px;">{stavke}</ul>
  </section>

  <section aria-labelledby="mlp-prilika" style="padding: 36px 16px 0;">
    <h2 id="mlp-prilika" style="margin: 0; {SERIF} font-weight: 400; font-size: 30px; line-height: 1.12; color: #2F1544;">{e(PR['naslov'])}</h2>
    <p style="margin: 8px 0 0; {SERIF} font-style: italic; font-size: 21px; color: #662D91;">{e(PR['podnaslov'])}</p>
    <p style="margin: 10px 0 0; font-size: 15px; color: #4B5363;">{e(PR['tekst'])}</p>
    {vremenska_linija(True)}
  </section>
{prica(True)}
  <section aria-labelledby="mlp-proces" style="padding: 40px 16px 0;">
    <h2 id="mlp-proces" style="margin: 0; {SERIF} font-style: italic; font-weight: 400; font-size: 32px; line-height: 1.1; color: #4E2170;">{e(P['naslov'])}</h2>
    <p style="margin: 8px 0 22px; font-size: 15px; color: #4B5363;">{e(P['uvod'])}</p>
    <ol data-lpk-ol style="list-style: none; margin: 0; padding: 0; position: relative;"><span aria-hidden="true" class="lpk-fill-m" style="position: absolute; left: 25px; top: 26px; width: 2px; height: {AM[1] if AM else 0}px; background: #662D91; border-radius: 2px; z-index: 1;"></span>{''.join(koraci)}</ol>
    <div style="margin-top: 26px;">{mcta(P['dugme'])}</div>
  </section>

  <section aria-labelledby="mlp-razlozi" style="position: relative; margin: 40px 0 0; background: #F5F1FA; padding: 34px 16px 30px;">{('<div style="position: absolute; top: 0; right: 0;">' + lampice(260, 6, 34, 'lp-sjaj-m', 1.0) + '</div>') if TEMA else ''}
    <h2 id="mlp-razlozi" style="margin: 0; {SERIF} font-weight: 400; font-size: 32px; line-height: 1.1; color: #2F1544;">{e(R['naslov'])}</h2>
    <p style="margin: 6px 0 18px; font-size: 15px; color: #4B5363;">{e(R['uvod'])}</p>
    <div style="margin: 0 -16px; overflow: hidden;">
      <ul aria-roledescription="slajder" style="list-style: none; margin: 0; padding: 0 16px; display: flex; gap: 12px; align-items: stretch; transform: translateX({{{{rzX}}}}); transition: transform .45s cubic-bezier(.4,0,.2,1);">{''.join(razlozi)}</ul>
    </div>
    <div style="margin-top: 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px;">
      <div style="display: flex; gap: 8px; align-items: center;">
        <sc-for list="{{{{rzDots}}}}" as="t" hint-placeholder-count="4"><button type="button" onClick="{{{{t.pick}}}}" aria-label="{{{{t.label}}}}" aria-current="{{{{t.cur}}}}" style="width: {{{{t.w}}}}; height: 8px; padding: 0; border: 0; border-radius: 999px; background: {{{{t.bg}}}}; cursor: pointer; transition: width .3s ease, background .3s ease;"></button></sc-for>
      </div>
      <div style="display: flex; gap: 8px;">
        <button type="button" onClick="{{{{rzPrev}}}}" aria-label="Prethodni razlog" style="width: 44px; height: 44px; border-radius: 50%; border: 1px solid #DCCDEB; background: #FFFFFF; color: #662D91; display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; opacity: {{{{rzPrevOp}}}};"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"></path><path d="M11 6l-6 6 6 6"></path></svg></button>
        <button type="button" onClick="{{{{rzNext}}}}" aria-label="Sledeći razlog" style="width: 44px; height: 44px; border-radius: 50%; border: 0; background: #662D91; color: #FFFFFF; display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; opacity: {{{{rzNextOp}}}};"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></button>
      </div>
    </div>
    <div style="margin-top: 22px;">{mcta(R['dugme'])}</div>
  </section>

  <section aria-labelledby="mlp-uslovi" style="margin: 30px 16px 0; border: 2px solid #D3ECE6; border-radius: 24px; padding: 22px 18px;">
    <span style="width: 56px; height: 56px; border-radius: 50%; background: #D3ECE6; display: flex; align-items: center; justify-content: center;">{ik('stit', 28, '#1F7A6E')}</span>
    <h2 id="mlp-uslovi" style="margin: 14px 0 0; {SERIF} font-weight: 400; font-size: 26px; line-height: 1.15; color: #17463F;">{e(U['naslov'])}</h2>
    <p style="margin: 4px 0 10px; {SERIF} font-style: italic; font-size: 19px; color: #1F7A6E;">{e(U['podnaslov'])}</p>
    <p style="margin: 0; font-size: 15px;">{e(U['tekst'])}</p>
    <p style="margin: 8px 0 0; {NOTE}">{e(U['napomena'])}</p>
  </section>

  <section id="cena" aria-labelledby="mlp-cena" style="padding: 40px 16px 0;">
    <h2 id="mlp-cena" style="margin: 0; {SERIF} font-style: italic; font-weight: 400; font-size: 31px; line-height: 1.1; color: #4E2170;">{e(C['naslov'])}</h2>
    <p style="margin: 10px 0 0; font-size: 15px; color: #4B5363;">{e(C['tekst'])}</p>
    <div style="margin-top: 26px; position: relative; border: 2px solid {ZLATO if TEMA else '#662D91'}; border-radius: 28px 28px 28px 70px; padding: 28px 20px 26px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 14px 36px rgba(47, 21, 68, 0.10);">
      <span style="position: absolute; top: -14px; left: 22px; padding: 5px 12px; border-radius: 999px; background: #662D91; color: #FFFFFF; font-size: 12.5px; font-weight: 600;">{e(OZN_PONUDE)}</span>{GRANCICA.format(t=-26, r=14, w=62) if TEMA else ''}
      <p style="margin: 0; {SERIF} font-size: 22px; color: #2F1544;">{e(C['paket'])}</p>
      <div style="padding: 12px 0; border-top: 1px solid #E2D6EE; border-bottom: 1px solid #E2D6EE; display: flex; flex-direction: column; gap: 6px;">{price_block(52, True)}<p style="margin: 0; font-weight: 600; color: #662D91; font-size: 15px;">{e(C['rate'])}</p></div>
      <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 15px;">{ukljuceno}</ul>
      <div style="margin-top: 6px;">{mcta(C['dugme'])}</div>
      <p style="margin: 0; {NOTE}">{e(C['fusnota'])}</p>
    </div>
  </section>

{citajte(True)}
  <section aria-labelledby="mlp-faq" style="padding: 40px 16px 40px;">
    <h2 id="mlp-faq" style="margin: 0 0 6px; {SERIF} font-weight: 400; font-size: 30px; line-height: 1.1; color: #2F1544;">{e(Q['naslov'])}</h2>
    <p style="margin: 0 0 14px; font-size: 15px; color: #4B5363;">{e(Q['uvod'])} <a href="tel:{K['telefonLink']}">{e(K['telefon'])}</a></p>
    <div>
{faq_items(True)}
    </div>
  </section>

  <section id="forma" aria-labelledby="mlp-forma" style="background: #662D91; color: #FFFFFF; padding: 32px 16px 34px; position: relative; overflow: hidden;">{('<div aria-hidden="true" style="position: absolute; inset: 0; overflow: hidden; opacity: .45;">' + sneg(SNEG_F) + '</div>') if TEMA else ''}
    <h2 id="mlp-forma" style="margin: 0; {SERIF} font-weight: 400; font-style: italic; font-size: 32px; line-height: 1.1;">{e(F['naslov'])} <span style="color: #DCCDEB;">{e(F['podnaslov'])}</span></h2>
    <p style="margin: 10px 0 0; color: #EBDDF5; font-size: 15px;">{e(F['tekst'])}</p>
    <p style="margin: 10px 0 0; display: flex; flex-wrap: wrap; gap: 4px 18px;">{tel}</p>
    <form action="MobileHvalaCuvanje.dc.html" style="position: relative; margin-top: 18px; background: #FFFFFF; color: #2B2F3A; border-radius: 24px; padding: 22px 18px; display: flex; flex-direction: column; gap: 14px;{(' border: 2px solid ' + ZLATO + ';') if TEMA else ''}">{GRANCICA.format(t=-24, r=18, w=60) if TEMA else ''}
      <p style="margin: 0; {SERIF} font-size: 23px; color: #2F1544;">{e(F['naslovForme'])}</p>
      <div style="display: flex; flex-direction: column; gap: 6px;"><label for="mlp-ime" style="font-size: 14px; color: #4B5363;">{e(F['polja']['ime'])}</label><input id="mlp-ime" name="ime" type="text" autocomplete="name" required style="{inp}"></div>
      <div style="display: flex; flex-direction: column; gap: 6px;"><label for="mlp-tel" style="font-size: 14px; color: #4B5363;">{e(F['polja']['telefon'])}</label><input id="mlp-tel" name="telefon" type="tel" autocomplete="tel" required style="{inp}"></div>
      <div style="display: flex; flex-direction: column; gap: 6px;"><label for="mlp-termin" style="font-size: 14px; color: #4B5363;">{e(F['polja']['termin'])} <span style="color: #8E80A3;">({e(F['polja']['terminNapomena'])})</span></label><input id="mlp-termin" name="termin" type="date" style="{inp}"></div>
      <label for="mlp-ok" style="display: flex; gap: 10px; align-items: flex-start; font-size: 13px; color: #4B5363; cursor: pointer;"><input id="mlp-ok" name="saglasnost" type="checkbox" required style="width: 20px; height: 20px; margin: 1px 0 0; flex-shrink: 0; accent-color: #662D91;"><span>{e(PRAV['saglasnostTekst'])} <a href="MobilePrivatnost.dc.html" style="color: #662D91;">Politika privatnosti</a></span></label>
      <button type="submit" style="height: 54px; background: #662D91; color: #FFFFFF; border: 0; border-radius: 999px; font: inherit; font-weight: 600; cursor: pointer;">{e(F['dugme'])}</button>
      <p style="margin: 0; text-align: center; font-size: 13px; color: #4B5363;">{e(F['ispodDugmeta'])}</p>
    </form>
  </section>
  </main>

  <footer style="flex: 1 0 auto; background: #2F1544; color: #DCD0E8; font-size: 13.5px; padding: 28px 16px 100px; display: flex; flex-direction: column; gap: 8px;">
    <span style="font-family: 'Teko', sans-serif; font-weight: 500; font-size: 28px; line-height: 0.8; color: #FFFFFF;">Family Health</span>
    <span>{e(PO['adresa'])} · {e(PO['radnoVreme'])}</span>
    <span><a href="tel:{K['telefonLink']}" style="color: #FFFFFF; text-decoration: none;">{e(K['telefon'])}</a> · <a href="mailto:{PO['mejl']}" style="color: #FFFFFF; text-decoration: none;">{e(PO['mejl'])}</a></span>
    <span style="margin-top: 6px; padding-top: 12px; border-top: 1px solid #4A2A63; font-size: 12.5px;">{e(PO['pravno'])} · <a href="MobilePrivatnost.dc.html" style="color: #DCD0E8;">Politika privatnosti</a></span>
  </footer>
  <!-- Fiksna traka na dnu ekrana: uvek dostupan poziv -->
  <nav aria-label="Brzi kontakt" style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; padding: 10px 12px 18px; display: flex; gap: 8px; box-shadow: 0 -8px 24px rgba(47, 21, 68, 0.10); z-index: 5;">
    <a href="tel:{K['telefonLink']}" style="flex: 1; height: 50px; display: flex; align-items: center; justify-content: center; gap: 6px; background: #F5F1FA; border-radius: 999px; color: #2F1544; text-decoration: none; font-weight: 500; font-size: 15px;">{PHONE()}{e(D['mobilniTraka']['pozovi'])}</a>
    <a href="#forma" style="flex: 2; height: 50px; display: flex; align-items: center; justify-content: center; background: #662D91; border-radius: 999px; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 15px;">{e(D['mobilniTraka']['dugme'])}</a>
  </nav>
</div>
</x-dc>
'''
    h = head(D['seo']['naslov'], D['seo']['opis'], True)
    if AM: h = h.replace('</style>\n</helmet>', AM[0] + '\n</style>\n</helmet>')
    return h + body + SCRIPT_M % (390, hM, NF, len(R['stavke']))

HV = dict(HVD['potvrda'], seo=HVD['seo'])
SCRIPT0 = '''<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":%d,"height":%d}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
'''
PIXEL = '<p style="margin: 0; padding: 10px 14px; border: 1px dashed #C9A85A; border-radius: 12px; background: #FFF9EA; {} font-size: 13px; color: #8A6A2E;">Napomena za razvoj (ne vidi se na sajtu): na ovoj stranici se šalje Meta Pixel događaj <strong>Lead</strong>. Stranica je skrivena od pretraživača.</p>'

def hvala(mob):
    key = 'MobileHvalaCuvanje.dc.html' if mob else 'HvalaCuvanje.dc.html'
    h = vis.get(key, 1700 if mob else 1100)
    koraci = ''.join(f'<li style="display: flex; gap: 14px; align-items: flex-start;"><span style="width: 36px; height: 36px; border-radius: 50%; background: {"#662D91" if i == 0 else "#FFFFFF"}; color: {"#FFFFFF" if i == 0 else "#662D91"}; border: 2px solid #662D91; display: flex; align-items: center; justify-content: center; font-weight: 600; flex-shrink: 0; box-sizing: border-box;">{i + 1}</span><span style="display: flex; flex-direction: column; gap: 2px;"><span style="{SERIF} font-size: {20 if mob else 22}px; line-height: 1.2; color: #2F1544;">{e(k["naslov"])}</span><span style="font-size: 15px; color: #4B5363;">{e(k["tekst"])}</span></span></li>' for i, k in enumerate(HV['sledi']['koraci']))
    prip = ''.join(f'<li style="display: flex; gap: 8px;">{CHECK("#662D91", 16)}<span>{e(s)}</span></li>' for s in HV['pripremite']['stavke'])
    ok = f'<span style="width: {64 if mob else 80}px; height: {64 if mob else 80}px; border-radius: 50%; background: #D3ECE6; display: flex; align-items: center; justify-content: center;"><svg width="{32 if mob else 40}" height="{32 if mob else 40}" viewBox="0 0 24 24" fill="none" stroke="#1F7A6E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg></span>'
    tel = f'<a href="tel:{K["telefonLink"]}" style="display: inline-flex; align-items: center; gap: 8px; color: #2F1544; font-weight: 600; font-size: 20px; text-decoration: none;">{PHONE("#662D91", 18)}{e(K["telefon"])}</a>'
    if mob:
        body = f'''<div style="width: 390px; height: {h}px; position: relative; overflow: hidden; display: flex; flex-direction: column; background: #FFFFFF; font-family: 'IBM Plex Sans', system-ui, sans-serif; color: #2B2F3A; font-size: 16px; line-height: 1.5;">
  <header style="display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; background: #F5F1FA;">{logo(30, 126)}<a href="tel:{K['telefonLink']}" style="height: 44px; padding: 0 16px; border-radius: 999px; background: #FFFFFF; border: 1px solid #E6DCF0; display: flex; align-items: center; gap: 8px; box-sizing: border-box; color: #2F1544; font-weight: 600; font-size: 15px; text-decoration: none;">{PHONE('#662D91', 16)}{e(K['telefon'])}</a></header>
  <main style="display: flex; flex-direction: column;">
  <section aria-labelledby="mhc-h1" style="background: #F5F1FA; padding: 24px 16px 30px; display: flex; flex-direction: column; gap: 14px;">
    {PIXEL.format('')}
    {ok}
    <h1 id="mhc-h1" style="margin: 0; {SERIF} font-style: italic; font-weight: 400; font-size: 36px; line-height: 1.08; color: #4E2170;">{e(HV['naslov'])}</h1>
    <p style="margin: 0; color: #4B5363;">{e(HV['tekst'])}</p>
  </section>
  <section aria-labelledby="mhc-sledi" style="padding: 28px 16px 0;">
    <h2 id="mhc-sledi" style="margin: 0 0 16px; {SERIF} font-weight: 400; font-size: 26px; color: #2F1544;">{e(HV['sledi']['naslov'])}</h2>
    <ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 16px;">{koraci}</ol>
  </section>
  <section aria-labelledby="mhc-prip" style="margin: 26px 16px 0; background: #F5F1FA; border-radius: 22px; padding: 20px 18px;">
    <h2 id="mhc-prip" style="margin: 0 0 10px; font-size: 16px; font-weight: 600; color: #2F1544;">{e(HV['pripremite']['naslov'])}</h2>
    <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 15px;">{prip}</ul>
  </section>
  <section style="padding: 24px 16px 36px; display: flex; flex-direction: column; gap: 8px;">
    <p style="margin: 0; color: #4B5363; font-size: 15px;">{e(HV['nemojteCekati'])}</p>
    {tel}
    <a href="MobileMaticneCelije.dc.html" style="margin-top: 10px; color: #662D91; font-weight: 600;">{e(HV['link']['tekst'])} →</a>
  </section>
  </main>
  <footer style="flex: 1 0 auto; background: #2F1544; color: #DCD0E8; font-size: 13.5px; padding: 28px 16px 32px; display: flex; flex-direction: column; gap: 8px;">
    <span style="font-family: 'Teko', sans-serif; font-weight: 500; font-size: 28px; line-height: 0.8; color: #FFFFFF;">Family Health</span>
    <span>{e(PO['adresa'])} · {e(PO['radnoVreme'])}</span>
    <span style="margin-top: 6px; padding-top: 12px; border-top: 1px solid #4A2A63; font-size: 12.5px;">{e(PO['pravno'])} · <a href="MobilePrivatnost.dc.html" style="color: #DCD0E8;">Politika privatnosti</a></span>
  </footer>
</div>
</x-dc>
'''
    else:
        body = f'''<div style="font-family: 'IBM Plex Sans', system-ui, sans-serif; color: #2B2F3A; background: #FFFFFF; font-size: 16px; line-height: 1.55;">
  <header style="background: #F5F1FA;"><div style="max-width: 1240px; margin: 0 auto; padding: 18px 24px; display: flex; align-items: center; justify-content: space-between;">{logo()}<a href="tel:{K['telefonLink']}" style="display: inline-flex; align-items: center; gap: 8px; color: #2F1544; font-weight: 600; font-size: 18px; text-decoration: none;">{PHONE('#662D91', 16)}{e(K['telefon'])}</a></div></header>
  <main>
  <section aria-labelledby="hc-h1" style="background: #F5F1FA; position: relative; overflow: hidden;">
    {bubbles([('right', '40%', '100%', BUB_R)])}
    <div style="max-width: 1240px; margin: 0 auto; padding: 48px 24px 110px; position: relative; display: flex; flex-direction: column; gap: 18px; max-width: 1240px;">
      {PIXEL.format('align-self: flex-start;')}
      {ok}
      <h1 id="hc-h1" style="margin: 0; {SERIF} font-style: italic; font-weight: 400; font-size: 58px; line-height: 1.05; color: #4E2170; max-width: 720px;">{e(HV['naslov'])}</h1>
      <p style="margin: 0; color: #4B5363; font-size: 19px; max-width: 600px;">{e(HV['tekst'])}</p>
    </div>
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; bottom: 0; left: 0; width: 100%; height: 60px;"><path d="M0 60 H1440 V30 C1200 0 960 52 720 28 C480 4 240 50 0 22 Z" fill="#FFFFFF"></path></svg>
  </section>
  <section style="max-width: 1240px; margin: 0 auto; padding: 56px 24px 90px; display: flex; gap: 64px; align-items: flex-start;">
    <div style="flex: 1.3 1 0; min-width: 0;">
      <h2 style="margin: 0 0 22px; {SERIF} font-weight: 400; font-size: 34px; color: #2F1544;">{e(HV['sledi']['naslov'])}</h2>
      <ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 20px;">{koraci}</ol>
    </div>
    <div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 22px;">
      <div style="background: #F5F1FA; border-radius: 28px; padding: 28px 30px;">
        <h2 style="margin: 0 0 12px; font-size: 17px; font-weight: 600; color: #2F1544;">{e(HV['pripremite']['naslov'])}</h2>
        <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px;">{prip}</ul>
      </div>
      <div style="display: flex; flex-direction: column; gap: 6px; padding: 0 6px;">
        <p style="margin: 0; color: #4B5363;">{e(HV['nemojteCekati'])}</p>
        {tel}
        <a href="MaticneCelije.dc.html" style="margin-top: 14px; color: #662D91; font-weight: 600;">{e(HV['link']['tekst'])} →</a>
      </div>
    </div>
  </section>
  </main>
  <footer style="background: #2F1544; color: #DCD0E8; font-size: 14px;">
    <div style="max-width: 1240px; margin: 0 auto; padding: 28px 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 32px;">
      <span style="font-family: 'Teko', sans-serif; font-weight: 500; font-size: 30px; line-height: 0.8; color: #FFFFFF;">Family Health</span>
      <span>{e(PO['pravno'])} · <a href="Privatnost.dc.html" style="color: #DCD0E8;">Politika privatnosti</a></span>
    </div>
  </footer>
</div>
</x-dc>
'''
    return head(HV['seo']['naslov'], HV['seo']['opis'], mob) + body + SCRIPT0 % (390 if mob else 1440, h)

open(os.path.join(out, 'HvalaCuvanje.dc.html'), 'w').write(hvala(False))
open(os.path.join(out, 'MobileHvalaCuvanje.dc.html'), 'w').write(hvala(True))
open(os.path.join(out, 'CuvanjeMaticnih.dc.html'), 'w').write(desktop())
open(os.path.join(out, 'MobileCuvanjeMaticnih.dc.html'), 'w').write(mobile())
from uskrs import USKRS
TEMA = True
def tema_props(ime, nagib):
    return ('"kapaNagib":{"editor":"range","default":%d,"min":-45,"max":45,"step":1,"unit":"°","section":"%s"},' % (nagib, ime) +
            '"kapaX":{"editor":"range","default":0,"min":-40,"max":40,"step":1,"unit":"px","section":"%s"},' % ime +
            '"kapaY":{"editor":"range","default":0,"min":-30,"max":30,"step":1,"unit":"px","section":"%s"},' % ime)
def tema_js(nagib):
    return ("    const kn = this.props.kapaNagib ?? %d, kx = this.props.kapaX ?? 0, ky = this.props.kapaY ?? 0;\n" % nagib +
            "    v.kapaT = 'translate(' + kx + 'px, ' + ky + 'px) scaleX(-1) rotate(' + (-kn) + 'deg)';\n    return v;")
def tema(html, naslov, ime, nagib):
    html = html.replace('<title>', '<title>' + naslov + ' · ', 1)
    assert html.count("data-props='{\"$preview\"") == 1 and html.count('    return v;') == 1
    html = html.replace("data-props='{\"$preview\"", "data-props='{" + tema_props(ime, nagib) + "\"$preview\"")
    return html.replace('    return v;', tema_js(nagib))
# Novogodišnja tema: poklončići (novagodina.py)
from novagodina import NG
globals().update(NG(globals()))
open(os.path.join(out, 'PredlogNovaGodina.dc.html'), 'w').write(tema(desktop(), 'Predlog, novogodišnja tema', 'Kapica', -35))
open(os.path.join(out, 'MobilePredlogNovaGodina.dc.html'), 'w').write(tema(mobile(), 'Predlog, novogodišnja tema', 'Kapica', -35))
# Uskršnja tema "Pisanica": isti raspored, sopstveni ukrasi i boje (uskrs.py)
g = globals()
for k, v in USKRS(g).items():
    g[k] = v
open(os.path.join(out, 'PredlogUskrs.dc.html'), 'w').write(POSLE(tema(desktop(), 'Predlog, uskršnja tema', 'Pisanica', -14), False))
open(os.path.join(out, 'MobilePredlogUskrs.dc.html'), 'w').write(POSLE(tema(mobile(), 'Predlog, uskršnja tema', 'Pisanica', -14), True))
# Tema za 8. mart "Lale": isti raspored, sopstveni ukrasi (osmimart.py)
from osmimart import OSMI
for k, v in OSMI(g).items():
    g[k] = v
open(os.path.join(out, 'PredlogOsmiMart.dc.html'), 'w').write(POSLE(tema(desktop(), 'Predlog, tema za 8. mart', 'Lala', 0), False))
open(os.path.join(out, 'MobilePredlogOsmiMart.dc.html'), 'w').write(POSLE(tema(mobile(), 'Predlog, tema za 8. mart', 'Lala', 0), True))
print('ok')
