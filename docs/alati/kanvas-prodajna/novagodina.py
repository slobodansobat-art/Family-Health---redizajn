"""Dopune novogodišnje teme: poklončići.
NG(g) vraća zamene za globalne vrednosti iz gen.py (primenjuje se samo na novogodišnje ekrane).

  heroj (desktop)   -> tri poklončića pored fotografije
  kartica sa formom -> dva poklončića na uglu (umesto grančice imele; ponuda i cena zadržavaju imelu)
"""

LJUB, LJUB_T = '#662D91', '#4E2170'
CRV, CRV_T = '#B23A48', '#8F2C39'
ZLATO, ZLATO_T = '#D8B878', '#B69550'
KREM, KREM_T = '#FBF6EE', '#E9DFCF'


def poklon(w, kutija, poklopac, traka, nagib=0, stil='', tacke=None):
    """Mali poklon (viewBox 40x42): kutija, poklopac, traka i mašna."""
    dots = ''
    if tacke:
        dots = ''.join(f'<circle cx="{x}" cy="{y}" r="1.3" fill="{tacke}" fill-opacity=".55"></circle>'
                       for x, y in [(9, 22), (29, 24), (12, 32), (26, 34), (9, 38), (31, 39)])
    return (f'<svg viewBox="0 0 40 42" width="{w}" height="{round(w * 42 / 40)}" aria-hidden="true" style="display: block; overflow: visible; transform: rotate({nagib}deg);{stil}">'
            f'<rect x="4" y="17" width="32" height="24" rx="2" fill="{kutija}"></rect>{dots}'
            f'<rect x="2" y="12" width="36" height="7" rx="1.5" fill="{poklopac}"></rect>'
            f'<rect x="17.5" y="12" width="5" height="29" fill="{traka}"></rect>'
            f'<path d="M20 12 C13 2 4 5 10 11.5 C13 13.5 17 12.5 20 12 Z" fill="{traka}"></path>'
            f'<path d="M20 12 C27 2 36 5 30 11.5 C27 13.5 23 12.5 20 12 Z" fill="{traka}"></path>'
            f'<path d="M20 12 C16 8 11 7 11.5 9.5" fill="none" stroke="#FFFFFF" stroke-opacity=".3" stroke-width="1" stroke-linecap="round"></path>'
            f'<path d="M19 13 L15 19 M21 13 L25 19" stroke="{traka}" stroke-width="2.4" stroke-linecap="round"></path>'
            f'<circle cx="20" cy="12" r="2.6" fill="{traka}"></circle>'
            '<rect x="4" y="17" width="32" height="3" fill="#000000" fill-opacity=".08"></rect></svg>')


def NG(g):
    sneg0 = g['sneg']
    SD = g['SNEG_D']

    def sneg(items):
        s = sneg0(items)
        if items is SD:
            s += ('<div style="position: absolute; left: 84%; top: 66%; display: flex; align-items: flex-end;">'
                  + poklon(72, LJUB, LJUB_T, ZLATO, -6)
                  + poklon(50, CRV, CRV_T, KREM, 7, ' margin-left: -12px;', tacke='#FFFFFF')
                  + poklon(36, KREM, KREM_T, CRV, -10, ' margin-left: -8px;') + '</div>')
        return s

    imela = g['GRANCICA']

    class Ugao:
        """Ponuda i cena zadržavaju imelu; na kartici sa formom (treći poziv na stranici) su poklončići."""
        n = 0

        def format(self, t, r, w):
            Ugao.n += 1
            if Ugao.n % 3:
                return imela.format(t=t, r=r, w=w)
            v = round(w * .62)
            return (f'<span aria-hidden="true" style="position: absolute; top: {-round(v * 42 / 40) + 6}px; right: {r}px; display: flex; align-items: flex-end;">'
                    + poklon(round(v * .72), KREM, KREM_T, CRV, -8)
                    + poklon(v, CRV, CRV_T, ZLATO, 5, ' margin-left: -6px;', tacke='#FFFFFF') + '</span>')

    return {'sneg': sneg, 'GRANCICA': Ugao()}
