"""Generate an illustrated hummingbird as layered SVG (far wing, tail, body, head, near wing).

Each part is its own <g> so the page can animate wings, tail and head independently.
Run: python tools/hummingbird.py  (prints the SVG; paste it into index.html in place of the current one)
"""
import math
import random

R = random.Random(7)


def f(v):
    return f"{v:.1f}"


def feather(ox, oy, ang, length, width, tipround=0.5):
    """A tapered flight feather from (ox, oy) pointing at angle ang (degrees, screen space)."""
    a = math.radians(ang)
    dx, dy = math.cos(a), math.sin(a)
    nx, ny = -dy, dx
    w = width / 2
    tx, ty = ox + dx * length, oy + dy * length
    # base corners
    b1 = (ox + nx * w * .7, oy + ny * w * .7)
    b2 = (ox - nx * w * .7, oy - ny * w * .7)
    # widest point at 55% along
    m = .55
    m1 = (ox + dx * length * m + nx * w, oy + dy * length * m + ny * w)
    m2 = (ox + dx * length * m - nx * w, oy + dy * length * m - ny * w)
    # rounded tip, slightly asymmetric (leading edge narrower)
    t1 = (tx - dx * w * tipround + nx * w * .55, ty - dy * w * tipround + ny * w * .55)
    t2 = (tx - dx * w * tipround - nx * w * .8, ty - dy * w * tipround - ny * w * .8)
    return (f"M{f(b1[0])} {f(b1[1])} Q{f(m1[0] - dx * length * .2)} {f(m1[1] - dy * length * .2)} {f(m1[0])} {f(m1[1])} "
            f"Q{f(t1[0])} {f(t1[1])} {f(tx)} {f(ty)} Q{f(t2[0])} {f(t2[1])} {f(m2[0])} {f(m2[1])} "
            f"Q{f(m2[0] - dx * length * .2)} {f(m2[1] - dy * length * .2)} {f(b2[0])} {f(b2[1])} Z"), (tx, ty)


def shaft(ox, oy, tx, ty):
    return f"M{f(ox)} {f(oy)} L{f(ox + (tx - ox) * .92)} {f(oy + (ty - oy) * .92)}"


def scallops(clip_test, n, box, size, angle, palette, op):
    """Small overlapping feather tips (scallops) scattered inside a region."""
    x0, y0, x1, y1 = box
    out = []
    a = math.radians(angle)
    dx, dy = math.cos(a), math.sin(a)
    nx, ny = -dy, dx
    tries = 0
    while len(out) < n and tries < n * 30:
        tries += 1
        x, y = R.uniform(x0, x1), R.uniform(y0, y1)
        if not clip_test(x, y):
            continue
        s = size * R.uniform(.7, 1.3)
        p1 = (x + nx * s, y + ny * s)
        p2 = (x - nx * s, y - ny * s)
        c = (x + dx * s * 1.3, y + dy * s * 1.3)
        col = R.choice(palette)
        out.append(f'<path d="M{f(p1[0])} {f(p1[1])} Q{f(c[0])} {f(c[1])} {f(p2[0])} {f(p2[1])}" stroke="{col}" stroke-opacity="{R.uniform(*op):.2f}"/>')
    return "\n      ".join(out)


def inside_body(x, y):
    # rough ellipse along the body axis from neck to tail base
    cx, cy = 202, 140
    a = math.radians(48)
    u = (x - cx) * math.cos(a) + (y - cy) * math.sin(a)
    v = -(x - cx) * math.sin(a) + (y - cy) * math.cos(a)
    return (u / 76) ** 2 + (v / 29) ** 2 < 1


def inside_head(x, y):
    return ((x - 160) / 25) ** 2 + ((y - 92) / 22) ** 2 < 1 and not ((x - 153) ** 2 + (y - 89) ** 2 < 60)


def inside_throat(x, y):
    return ((x - 156) / 20) ** 2 + ((y - 112) / 12) ** 2 < 1


def inside_coverts(x, y):
    return ((x - 210) / 26) ** 2 + ((y - 124) / 16) ** 2 < 1


parts = []

# ---------- far wing (behind body) ----------
far = []
for i in range(7):
    t = i / 6
    ox, oy = 200 + t * 18, 118 - t * 8
    ang = -64 + t * 14
    ln = 108 - abs(t - .3) * 40
    d, (tx, ty) = feather(ox, oy, ang, ln, 15)
    far.append(f'<path d="{d}" fill="url(#hb-far)" stroke="#c9c6ec" stroke-opacity=".35" stroke-width=".8"/>')
    far.append(f'<path d="{shaft(ox, oy, tx, ty)}" stroke="#20286e" stroke-opacity=".35" stroke-width=".8"/>')

# ---------- tail ----------
tail = []
for i, (ang, ln) in enumerate([(50, 70), (57, 84), (64, 90), (71, 82), (78, 70)]):
    d, (tx, ty) = feather(250 + i * 2, 196 + i, ang, ln, 14, .3)
    tail.append(f'<path d="{d}" fill="url(#hb-tail)" stroke="#45d6d2" stroke-opacity=".35" stroke-width=".9"/>')

# ---------- near wing ----------
near = []
# secondaries (inner, shorter)
for i in range(5):
    t = i / 4
    ox, oy = 188 + t * 22, 142 - t * 12
    d, (tx, ty) = feather(ox, oy, 4 - t * 16, 62 + t * 20, 16)
    near.append(f'<path d="{d}" fill="url(#hb-wing2)" stroke="#efeaff" stroke-opacity=".4" stroke-width=".8"/>')
# primaries (outer, long)
for i in range(8):
    t = i / 7
    ox, oy = 214 + t * 16, 126 - t * 14
    ang = -12 - t * 20
    ln = 96 + t * 62
    d, (tx, ty) = feather(ox, oy, ang, ln, 15 - t * 2)
    near.append(f'<path d="{d}" fill="url(#hb-wing)" stroke="#f4f1ff" stroke-opacity=".5" stroke-width=".8"/>')
    near.append(f'<path d="{shaft(ox, oy, tx, ty)}" stroke="#2a2f7a" stroke-opacity=".3" stroke-width=".7"/>')

# ---------- texture ----------
body_tex = scallops(inside_body, 420, (120, 60, 290, 220), 2.4, 48,
                    ["#6fe3e6", "#4aa3ff", "#7b6cff", "#1d4fd0", "#9ff3e8"], (.15, .42))
head_tex = scallops(inside_head, 120, (130, 66, 190, 120), 1.8, 30,
                    ["#7ef0ee", "#3fa8ff", "#6a7cff"], (.15, .4))
throat_tex = scallops(inside_throat, 80, (134, 98, 180, 128), 2.0, 70,
                      ["#a48bff", "#6a5cff", "#4c7dff"], (.35, .7))
covert_tex = scallops(inside_coverts, 90, (182, 106, 238, 144), 2.4, 10,
                      ["#8ff7ec", "#3fd0c8", "#2a8fe0"], (.35, .7))

svg = f'''<svg class="hb" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Colibrí azul / Blue hummingbird">
  <defs>
    <linearGradient id="hb-body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2560d6"/><stop offset=".45" stop-color="#1c86c8"/><stop offset=".75" stop-color="#1f4fc2"/><stop offset="1" stop-color="#1a2f8f"/></linearGradient>
    <linearGradient id="hb-head" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#2bb6c8"/><stop offset=".5" stop-color="#1f62d0"/><stop offset="1" stop-color="#23379e"/></linearGradient>
    <linearGradient id="hb-throat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a3fd8"/><stop offset="1" stop-color="#2d4fd6"/></linearGradient>
    <linearGradient id="hb-belly" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfd8ea" stop-opacity="0"/><stop offset=".6" stop-color="#cfd8ea" stop-opacity=".55"/><stop offset="1" stop-color="#eef1f7" stop-opacity=".85"/></linearGradient>
    <linearGradient id="hb-light" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bff6ff" stop-opacity=".45"/><stop offset="1" stop-color="#bff6ff" stop-opacity="0"/></linearGradient>
    <linearGradient id="hb-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1040" stop-opacity="0"/><stop offset="1" stop-color="#0a1040" stop-opacity=".45"/></linearGradient>
    <linearGradient id="hb-wing" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#3b47a8"/><stop offset=".4" stop-color="#8186c4"/><stop offset="1" stop-color="#d8d4ee"/></linearGradient>
    <linearGradient id="hb-wing2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a4aa6"/><stop offset="1" stop-color="#9a9bd0"/></linearGradient>
    <linearGradient id="hb-far" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#232d78"/><stop offset="1" stop-color="#8d8cc4"/></linearGradient>
    <linearGradient id="hb-covert" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1b56c2"/><stop offset="1" stop-color="#22aeb0"/></linearGradient>
    <linearGradient id="hb-tail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f86c0"/><stop offset=".5" stop-color="#1c3aa6"/><stop offset="1" stop-color="#101850"/></linearGradient>
    <linearGradient id="hb-beak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1e1e26"/><stop offset="1" stop-color="#4b4b5a"/></linearGradient>
    <clipPath id="hb-bodyclip"><path d="M144 104 C142 88 155 75 172 74 C197 75 219 99 236 130 C249 154 259 180 266 202 C249 205 230 199 212 190 C188 177 166 157 152 136 C147 126 144 115 144 104 Z"/></clipPath>
    <clipPath id="hb-headclip"><path d="M137 96 C136 81 148 71 162 71 C176 71 185 81 184 95 C183 108 173 115 160 115 C147 115 138 108 137 96 Z"/></clipPath>
    <g id="hb-wingset">
      {"".join(near)}
      <path d="M186 140 C188 120 204 108 224 106 C238 106 242 118 236 130 C228 144 210 152 196 152 C188 152 185 147 186 140 Z" fill="url(#hb-covert)"/>
      <g fill="none" stroke-width="1.2" stroke-linecap="round">
      {covert_tex}
      </g>
    </g>
  </defs>

  <g class="hb-fly">
    <g class="hb-far">
      {"".join(far)}
    </g>

    <g class="hb-tail">
      {"".join(tail)}
    </g>

    <g class="hb-body">
      <path d="M144 104 C142 88 155 75 172 74 C197 75 219 99 236 130 C249 154 259 180 266 202 C249 205 230 199 212 190 C188 177 166 157 152 136 C147 126 144 115 144 104 Z" fill="url(#hb-body)"/>
      <g clip-path="url(#hb-bodyclip)" fill="none" stroke-width=".9" stroke-linecap="round">
      {body_tex}
        <path d="M150 150 C176 176 210 196 250 208 L272 206 L216 232 L140 200 Z" fill="url(#hb-belly)" stroke="none"/>
        <path d="M150 80 C186 78 216 104 238 140 L250 120 L160 60 Z" fill="url(#hb-light)" stroke="none"/>
        <path d="M140 140 C170 178 214 202 268 208 L268 230 L130 230 Z" fill="url(#hb-shade)" stroke="none"/>
      </g>
      <path d="M202 182 c-1 4 -4 7 -8 8 M209 186 c0 4 -3 8 -7 9" stroke="#3a3a48" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <g class="hb-head">
      <path d="M137 96 C136 81 148 71 162 71 C176 71 185 81 184 95 C183 108 173 115 160 115 C147 115 138 108 137 96 Z" fill="url(#hb-head)"/>
      <g clip-path="url(#hb-headclip)" fill="none" stroke-width="1" stroke-linecap="round">
      {head_tex}
        <path d="M134 100 C140 116 156 126 178 124 C172 114 160 106 150 100 Z" fill="url(#hb-throat)" stroke="none"/>
      {throat_tex}
        <path d="M140 72 C152 64 172 64 184 76 L184 70 L140 64 Z" fill="url(#hb-light)" stroke="none"/>
      </g>
      <path d="M139 93 C112 94 78 97 30 103 C78 101 112 100 137 99 Z" fill="url(#hb-beak)"/>
      <path d="M136 94.5 C112 95.5 84 97.5 52 100.5" stroke="#9a9ab2" stroke-opacity=".55" stroke-width=".7" fill="none"/>
      <path d="M158 90 C166 93 174 95 182 95" stroke="#0b1236" stroke-opacity=".55" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <circle cx="153" cy="88.5" r="4.6" fill="#0a0a12"/>
      <circle cx="153" cy="88.5" r="5.4" fill="none" stroke="#c9cde0" stroke-opacity=".45" stroke-width=".8"/>
      <circle cx="151.6" cy="87" r="1.4" fill="#fff"/>
      <ellipse cx="162.5" cy="91.5" rx="2.2" ry="1.4" fill="#f1f3fa" opacity=".9"/>
    </g>

    <use href="#hb-wingset" class="hb-near hb-ghost"/>
    <use href="#hb-wingset" class="hb-near"/>
  </g>
</svg>'''
print(svg)
