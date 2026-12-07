#!/usr/bin/env python3
"""Crossword maker for ClivEdu Class (one printable page + an answer key for the teacher).

    python3 tools/make-crossword.py beginner/pastcont/crossword.json   # writes crossword.pdf and crossword-key.pdf

crossword.json:
  { "label": "Beginner · Extra lesson", "title": "I was sleeping!",
    "intro": "Read the clue. Write the word in the boxes.", "intro_uz": "…",
    "words": [ ["SLEEPING", "At night I was ___ in my bed."], ... ],
    "landscape": true }   (optional: A4 landscape, grid on the left, clues on the right; good for 25–30 words)
Words are letters only (no spaces or apostrophes). The layout is found automatically.
"""
import importlib.util, json, os, random, sys
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.lib import colors

HERE = os.path.dirname(os.path.abspath(__file__))
spec_ = importlib.util.spec_from_file_location("mh", os.path.join(HERE, "make-homework.py"))
mh = importlib.util.module_from_spec(spec_); spec_.loader.exec_module(mh)


def try_layout(words, rnd):
    order = sorted(words, key=lambda w: -len(w[0]))
    first, rest = order[0], order[1:]
    rnd.shuffle(rest)
    grid, placed = {}, []

    def fits(w, r, c, d):
        dr, dc = (0, 1) if d == "A" else (1, 0)
        if grid.get((r - dr, c - dc)) or grid.get((r + dr * len(w), c + dc * len(w))):
            return -1
        cross = 0
        for i, ch in enumerate(w):
            rr, cc = r + dr * i, c + dc * i
            g = grid.get((rr, cc))
            if g:
                if g != ch: return -1
                cross += 1
            else:  # no touching neighbours side-on
                if grid.get((rr + dc, cc + dr)) or grid.get((rr - dc, cc - dr)): return -1
        return cross

    def put(w, r, c, d, clue):
        dr, dc = (0, 1) if d == "A" else (1, 0)
        for i, ch in enumerate(w): grid[(r + dr * i, c + dc * i)] = ch
        placed.append((w, r, c, d, clue))

    put(first[0], 0, 0, "A", first[1])
    pending = rest[:]
    for _ in range(3):
        left = []
        for w, clue in pending:
            best = None
            for (gr, gc), ch in list(grid.items()):
                for i, wc in enumerate(w):
                    if wc != ch: continue
                    for d in "AD":
                        r, c = (gr, gc - i) if d == "A" else (gr - i, gc)
                        k = fits(w, r, c, d)
                        if k >= 1:
                            rows = [p[0] for p in grid] + [r, r + (len(w) - 1 if d == "D" else 0)]
                            cols = [p[1] for p in grid] + [c, c + (len(w) - 1 if d == "A" else 0)]
                            area = (max(rows) - min(rows) + 1) * (max(cols) - min(cols) + 1)
                            score = k * 10 - area * 0.05 + rnd.random()
                            if best is None or score > best[0]: best = (score, r, c, d)
            if best: put(w, best[1], best[2], best[3], clue)
            else: left.append((w, clue))
        pending = left
    rows = [p[0] for p in grid]; cols = [p[1] for p in grid]
    h, wdt = max(rows) - min(rows) + 1, max(cols) - min(cols) + 1
    return placed, grid, (min(rows), min(cols), h, wdt), len(pending)


def best_layout(words, tries=400, maxw=15, maxh=15):
    """Try many random orders; keep the layout that places every word in the squarest small grid."""
    best = None
    for t in range(tries):
        placed, grid, box, miss = try_layout(words, random.Random(t))
        r0, c0, h, w = box
        if w > maxw or h > maxh: continue
        key = (miss, max(h, w), h * w)
        if best is None or key < best[0]: best = (key, placed, grid, box)
    if best is None: sys.exit("No layout fits — use fewer or shorter words.")
    if best[0][0]: print("warning: %d word(s) could not be placed" % best[0][0])
    return best[1], best[2], best[3]


def draw(path, data, placed, grid, box, key=False):
    r0, c0, h, w = box
    land = data.get("landscape")
    W, H = (mh.Hh, mh.W) if land else (mh.W, mh.Hh)
    c = canvas.Canvas(path, pagesize=(W, H))
    c.setTitle(("Answer key · " if key else "Crossword · ") + data["title"]); c.setAuthor("Imonqulov Baxriddin")
    # top bar like the other sheets
    c.setFillColor(mh.INK); c.rect(0, H - 9 * mm, W, 9 * mm, stroke=0, fill=1)
    c.setFillColor(mh.YEL); c.rect(0, H - 9 * mm, 38 * mm, 9 * mm, stroke=0, fill=1)
    c.setFont(mh.FB, 8); c.setFillColor(mh.INK); c.drawString(14 * mm, H - 6 * mm, "ClivEdu Class")
    c.setFillColor(colors.white); c.setFont(mh.F, 8)
    c.drawRightString(W - 14 * mm, H - 6 * mm, "Crossword · %s · %s" % (data.get("label", ""), data["title"]))
    y = H - 22 * mm
    c.setFillColor(mh.INK); c.setFont(mh.FB, 20); c.drawString(14 * mm, y, "Answer key" if key else "Crossword")
    c.setFont(mh.F, 10); c.setFillColor(mh.SLATE)
    c.drawString(14 * mm + c.stringWidth("Answer key" if key else "Crossword", mh.FB, 20) + 4 * mm, y, data["title"] + " · Krossvord")
    y -= 8 * mm
    c.setFont(mh.F, 9.5); c.setFillColor(mh.INK)
    c.drawString(14 * mm, y, "Name: ______________________        Date: ____________        Score: ____ / %d" % len(placed))
    y -= 6 * mm
    if data.get("intro"):
        c.setFillColor(colors.HexColor("#FFEFB8")); c.roundRect(14 * mm, y - 9 * mm, (W - 28 * mm) if not land else 170 * mm, 10 * mm, 2 * mm, stroke=0, fill=1)
        c.setFillColor(mh.INK); c.setFont(mh.FB, 9.5); c.drawString(17 * mm, y - 3.2 * mm, data["intro"])
        c.setFont(mh.F, 8.5); c.setFillColor(mh.SLATE); c.drawString(17 * mm, y - 7.2 * mm, data.get("intro_uz", ""))
        y -= 13 * mm

    # numbering: by reading order of start cells
    starts = sorted({(r, cc) for _, r, cc, _, _ in placed})
    num = {s: i + 1 for i, s in enumerate(starts)}
    # grid
    if land:
        maxgw, maxgh = 178 * mm, y - 20 * mm
        cell = min(maxgw / w, maxgh / h, 10 * mm)
        gx = 14 * mm + (maxgw - cell * w) / 2; gy = y - 2 * mm
    else:
        maxgw, maxgh = W - 28 * mm, 125 * mm
        cell = min(maxgw / w, maxgh / h, 10 * mm)
        gx = (W - cell * w) / 2; gy = y - 2 * mm
    for (r, cc), ch in grid.items():
        x = gx + (cc - c0) * cell; yy = gy - (r - r0 + 1) * cell
        c.setFillColor(colors.white); c.setStrokeColor(mh.INK); c.setLineWidth(0.9)
        c.rect(x, yy, cell, cell, stroke=1, fill=1)
        if (r, cc) in num:
            c.setFillColor(mh.INK); c.setFont(mh.FB, max(5.5, cell * 0.26)); c.drawString(x + 0.7 * mm, yy + cell - cell * 0.3, str(num[(r, cc)]))
        if key:
            c.setFillColor(colors.HexColor("#0B6E70")); c.setFont(mh.FB, cell * 0.55); c.drawCentredString(x + cell / 2, yy + cell * 0.25, ch)
    y = gy - h * cell - 8 * mm

    # clues in two columns
    across = sorted([(num[(r, cc)], w_, cl) for w_, r, cc, d, cl in placed if d == "A"])
    down = sorted([(num[(r, cc)], w_, cl) for w_, r, cc, d, cl in placed if d == "D"])
    if land:
        left0 = 14 * mm + 178 * mm + 8 * mm; colw = (W - 14 * mm - left0 - 6 * mm) / 2; y = H - 22 * mm
    else:
        left0 = 14 * mm; colw = (W - 28 * mm - 8 * mm) / 2
    gap = 6 * mm if land else 8 * mm
    for k, (title, items) in enumerate([("Across →", across), ("Down ↓", down)]):
        x = left0 + k * (colw + gap); yy = y
        c.setFillColor(mh.INK); c.setFont(mh.FB, 12); c.drawString(x, yy, title); yy -= 6 * mm
        for n, word, clue in items:
            text = "%d.  %s  (%d)" % (n, clue, len(word))
            if key: text += "  — " + word.lower()
            c.setFont(mh.F, 9.5); c.setFillColor(mh.INK)
            # simple wrap
            words_, line_ = text.split(" "), ""
            for t in words_:
                if c.stringWidth(line_ + " " + t, mh.F, 9.5) > colw and line_:
                    c.drawString(x, yy, line_.strip()); yy -= 4.6 * mm; line_ = "     " + t
                else: line_ += " " + t
            c.drawString(x, yy, line_.strip()); yy -= 6 * mm
    c.setFillColor(mh.SLATE); c.setFont(mh.F, 7.5); c.drawString(14 * mm, 8 * mm, "clivedu.me")
    c.drawRightString(W - 14 * mm, 8 * mm, "Clive · @clive077")
    c.showPage(); c.save()


def main(src):
    data = json.load(open(src, encoding="utf-8"))
    words = [(w.upper(), cl) for w, cl in data["words"]]
    placed, grid, box = best_layout(words, tries=1500, maxw=24, maxh=17) if data.get("landscape") else best_layout(words)
    d = os.path.dirname(src)
    draw(os.path.join(d, "crossword.pdf"), data, placed, grid, box)
    draw(os.path.join(d, "crossword-key.pdf"), data, placed, grid, box, key=True)
    print("crossword: %s/crossword.pdf (%d words, grid %dx%d) + key" % (d, len(placed), box[3], box[2]))


if __name__ == "__main__":
    main(sys.argv[1])
