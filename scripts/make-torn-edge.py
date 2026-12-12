# Generates the torn-paper edge used between homepage sections (global.css: .torn-top / .torn-bottom).
#   public/images/torn-mask.svg  - silhouette of the torn piece (filled below the ragged outer edge)
#   public/images/torn-fiber.svg - the white paper fibre showing along the tear (above the inner edge)
# Both share the same 1200x40 viewBox and line up. The tile is seamless (repeats horizontally).
# Re-run: python3 scripts/make-torn-edge.py  (fixed seed, so the result is stable)
import math, random

random.seed(7)
W, H, STEP = 1200, 40, 4
n = W // STEP

def periodic_noise(amp, cycles):
    # Sum of sines with whole cycles over the tile, so both ends meet.
    phases = [random.uniform(0, 2 * math.pi) for _ in cycles]
    return lambda x: sum(a * math.sin(2 * math.pi * c * x / W + p) for a, c, p in zip(amp, cycles, phases))

big = periodic_noise([7.5, 4.0, 2.0], [2, 5, 11])      # large, lazy waves of the tear
fib = periodic_noise([1.6, 1.1], [23, 41])              # fibre band gets thicker / thinner
jit_o = [random.uniform(-1.4, 1.4) for _ in range(n)]   # small rough bits (outer edge)
jit_i = [random.uniform(-1.0, 1.0) for _ in range(n)]
jit_o.append(jit_o[0]); jit_i.append(jit_i[0])          # seamless ends

outer, inner = [], []
for k in range(n + 1):
    x = k * STEP
    yo = 15 + big(x) + jit_o[k]
    yi = yo + 6 + fib(x) + jit_i[k]
    outer.append((x, max(1, yo)))
    inner.append((x, min(H - 2, max(yo + 2, yi))))

pts = lambda ps: ' '.join(f'{x},{y:.1f}' for x, y in ps)
svg = lambda body: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="none">{body}</svg>\n'
open('public/images/torn-mask.svg', 'w').write(svg(f'<polygon points="0,{H} {pts(outer)} {W},{H}"/>'))
# Fibre = only the band between the two edges (filling up to y=0 leaked a 1px line at the tile edge).
open('public/images/torn-fiber.svg', 'w').write(svg(f'<polygon fill="#f6f1e7" points="{pts(outer)} {pts(inner[::-1])}"/>'))
print('ok')
