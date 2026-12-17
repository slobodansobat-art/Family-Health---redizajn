"""Zamenjuje Teko tekstualni logo na kanvasu originalnim vektorskim logom (isti kao na sajtu)."""
import re, sys, glob, os
NJK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../src/_includes/makroi/osnovni.njk')
s = open(NJK).read()
mac = s[s.index('macro logoZnak'):]
G = re.search(r'(<g fill="currentColor">.*?</g>)', mac, re.S).group(1)
OSMEH = re.search(r'logo-znak__osmeh" d="([^"]+)"', mac).group(1)

def svg(w, smile):
    h = round(w * 176 / 594, 1)
    return (f'<svg viewBox="16 16 594 176" width="{w}" height="{h}" aria-hidden="true" style="display: block;">'
            f'{G}<path fill="{smile}" d="{OSMEH}"></path></svg>'), h

OPEN = re.compile(r"<span style=\"font-family: 'Teko'[^\"]*?font-size: ([0-9.]+)px[^\"]*\">Family Health(<span[^>]*>TM</span>)?")
ARC = re.compile(r'\s*<svg width="(\d+)" height="\d+" viewBox="0 0 (?:168 16|126 12)"[^>]*><path [^>]*stroke="(#[0-9A-Fa-f]+)"[^>]*></path></svg>')
SLOG = re.compile(r'\s*<span style="font-size: [0-9.]+px; letter-spacing: [0-9.]+px; margin-top: -?[0-9.]+px;">YOUR PEACE OF MIND</span>')
FOOT = {'34': 170, '30': 150, '28': 136, '40': 184}

def close_of(s, i):
    d = 1
    for m in re.compile(r'<span\b|</span>').finditer(s, i):
        d += 1 if m.group(0) == '<span' else -1
        if d == 0: return m.start()
    raise ValueError

def obradi(s):
    n = 0
    while True:
        m = OPEN.search(s)
        if not m: break
        fs = m.group(1); tag = m.group(0)
        colm = re.search(r'color: (#[0-9A-Fa-f]+)', tag[:tag.index('>')])
        rel = 'position: relative' in tag[:tag.index('>')]
        end_open = m.end()
        c = close_of(s, end_open)
        inner = s[end_open:c]           # dekoracije teme, ako ih ima
        rest = s[c + 7:]
        a = ARC.match(rest)
        pre = s[:m.start()]
        footer = pre.rfind('<footer') > pre.rfind('</footer>')
        if a:
            w = 184 if a.group(1) == '168' else 128
            smile = a.group(2); rest = rest[a.end():]
        elif footer:
            w = FOOT[fs]; smile = '#DCCDEB'
        else:   # tema: luk stoji posle dekoracija u istom <a>
            w = 184 if fs == '40' else 128
            a2 = ARC.search(rest[:400])
            smile = a2.group(2) if a2 else '#662D91'
            if a2: rest = rest[:a2.start()] + rest[a2.end():]
        slog = ''
        sm = SLOG.match(rest)
        if sm:
            rest = rest[sm.end():]
            slog = (f'<span style="position: absolute; left: 1px; top: {round(w*.262,1)}px; font-size: {round(w*.037,1)}px; '
                    f'line-height: 1; letter-spacing: {round(w*.0037,2)}px; white-space: nowrap;">YOUR PEACE OF MIND</span>')
        sv, h = svg(w, smile)
        col = f' color: {colm.group(1)};' if colm else ''
        wrap = f'<span style="position: relative; display: block; width: {w}px; height: {h}px; line-height: 0;{col}">'
        if footer:
            wrap = wrap.replace('<span style="', '<span role="img" aria-label="Family Health" style="')
        s = pre + wrap + sv + slog + inner + '</span>' + rest
        n += 1
    return s, n

if __name__ == '__main__':
    d = sys.argv[1]
    tot = 0
    for f in sorted(glob.glob(os.path.join(d, '*.dc.html'))):
        s = open(f).read(); s2, n = obradi(s)
        if n:
            open(f, 'w').write(s2); tot += n
            left = len(re.findall(r"'Teko'", s2.split('</style>')[-1]))
            if 'Family Health<span' in s2 or left: print('PAZNJA', f, left)
    print('zamena', tot)
