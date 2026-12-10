def lampice(W, n, dub, gid, r=1.0):
    """Tanka zlatna žica sa sitnim toplim lampicama koje blago trepere."""
    def t2(t):  # kubna kriva: blag talas
        x0, y0, x1, y1, x2, y2, x3, y3 = 0, 4, W * .3, dub, W * .65, dub * .2, W, dub * .55
        x = (1-t)**3*x0 + 3*(1-t)**2*t*x1 + 3*(1-t)*t**2*x2 + t**3*x3
        y = (1-t)**3*y0 + 3*(1-t)**2*t*y1 + 3*(1-t)*t**2*y2 + t**3*y3
        return x, y
    d = f'M0 4 C{W*.3:.1f} {dub:.1f} {W*.65:.1f} {dub*.2:.1f} {W} {dub*.55:.1f}'
    out = [f'<defs><radialGradient id="{gid}"><stop offset="0" stop-color="#FFD58A" stop-opacity=".75"></stop><stop offset="1" stop-color="#FFD58A" stop-opacity="0"></stop></radialGradient></defs>',
           f'<path d="{d}" fill="none" stroke="#C9A35A" stroke-width="1" stroke-opacity=".8"></path>']
    for i in range(n):
        x, y = t2((i + .5) / n)
        y += 5 * r
        out.append(f'<g class="fh-lamp" style="animation-delay: -{(i * 0.7) % 3:.1f}s;">'
                   f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{11*r:.1f}" fill="url(#{gid})"></circle>'
                   f'<rect x="{x-1.6*r:.1f}" y="{y-6*r:.1f}" width="{3.2*r:.1f}" height="{2.6*r:.1f}" rx="0.6" fill="#B69550"></rect>'
                   f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{2.6*r:.1f}" ry="{3.4*r:.1f}" fill="#F7C873"></ellipse></g>')
    return f'<svg viewBox="0 0 {W} {dub + 20}" width="{W}" height="{dub + 20}" aria-hidden="true" style="display: block; overflow: visible;">' + ''.join(out) + '</svg>'
CSS = '@keyframes fh-lamp{0%,100%{opacity:.55}50%{opacity:1}}\n.fh-lamp{animation:fh-lamp 3s ease-in-out infinite}'
