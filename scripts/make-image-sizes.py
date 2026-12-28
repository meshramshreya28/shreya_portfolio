"""Makes smaller copies of the large pictures, so phones download less.

Run it from the project folder after adding or changing a picture:
    python scripts/make-image-sizes.py

For every picture in the folders below that is wider than 700px it saves copies
640, 960 and 1280px wide next to it (photo-640.webp, photo-960.webp ...) and
rewrites src/data/imageSizes.js, which the site reads to build srcset.
It also makes the phone versions of the hero hands (public/hands/...-small.webp).
Needs Python 3 with Pillow (pip install pillow).
"""
import json
import math
import re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
FOLDERS = ['work', 'about', 'menu', 'proof', 'silk']
SKIP = {'/proof/code-map.webp'}  # drawn on a canvas, not shown as an <img>
WIDTHS = [640, 960, 1280]
copy = re.compile(r'-(\d+)$')

# ---- Hero hands: same pictures at a lower size for phones (see Hero.jsx) ----
# Each hand file is a grid of pictures, 4 across; the sizes must match `hands` and `SMALL` in Hero.jsx.
COLUMNS = 4
HANDS = {
    'human': dict(cell=(1291, 451), map=(644, 225), stops=18),
    'robot': dict(cell=(1292, 451), map=(646, 225), stops=13),
}
SMALL_CELL, SMALL_MAP = (800, 279), (400, 140)


def regrid(sheet, cells, size, small, mode, background):
    rows = math.ceil((max(cells) + 1) / COLUMNS)
    out = Image.new(mode, (small[0] * COLUMNS, small[1] * rows), background)
    w, h = size
    for i in cells:
        x, y = (i % COLUMNS) * w, (i // COLUMNS) * h
        # Pictures get a sharp resize; motion maps are averaged so the movement stays smooth
        piece = sheet.crop((x, y, x + w, y + h)).resize(small, Image.LANCZOS if mode == 'RGBA' else Image.BOX)
        out.paste(piece, ((i % COLUMNS) * small[0], (i // COLUMNS) * small[1]))
    return out


for name, hand in HANDS.items():
    folder = PUBLIC / 'hands'
    n = hand['stops']
    with Image.open(folder / f'{name}-hand.webp') as sheet:
        regrid(sheet.convert('RGBA'), range(n), hand['cell'], SMALL_CELL, 'RGBA', (0, 0, 0, 0)).save(
            folder / f'{name}-hand-small.webp', quality=76, alpha_quality=85, method=6)
    half = math.ceil((n - 1) / COLUMNS) * COLUMNS
    with Image.open(folder / f'{name}-move.webp') as moves:
        cells = list(range(n - 1)) + [half + i for i in range(n - 1)]
        regrid(moves.convert('RGB'), cells, hand['map'], SMALL_MAP, 'RGB', (128, 128, 128)).save(
            folder / f'{name}-move-small.webp', lossless=True, method=6)
print('hero hands: phone versions saved')

sizes = {}
for folder in FOLDERS:
    for path in sorted((PUBLIC / folder).iterdir()):
        if path.suffix.lower() not in {'.webp', '.jpg', '.jpeg', '.png'} or copy.search(path.stem):
            continue
        src = '/' + path.relative_to(PUBLIC).as_posix()
        if src in SKIP:
            continue
        with Image.open(path) as image:
            image.load()
            width, height = image.size
            smaller = [w for w in WIDTHS if w < width * 0.9]
            if width <= 700 or not smaller:
                continue
            for w in smaller:
                out = path.with_name(f'{path.stem}-{w}{path.suffix}')
                h = round(height * w / width)
                piece = image.resize((w, h), Image.LANCZOS)
                if path.suffix.lower() == '.webp':
                    piece.save(out, quality=80, method=6)
                elif path.suffix.lower() == '.png':
                    piece.save(out)
                else:
                    piece.convert('RGB').save(out, quality=82, progressive=True)
        sizes[src] = smaller + [width]

lines = ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in sizes.items())
(ROOT / 'src/data/imageSizes.js').write_text(
    '// Made by scripts/make-image-sizes.py. Do not edit by hand: run the script again instead.\n'
    '// Each picture and the widths it is saved at; the last width is the original file.\n'
    f'const imageSizes = {{\n{lines},\n}};\n\nexport default imageSizes;\n'
)
print(f'{len(sizes)} pictures, {sum(len(v) - 1 for v in sizes.values())} smaller copies')