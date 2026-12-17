#!/usr/bin/env python3
"""Vocabulary day pack from a words.json word bank (ClivEdu Class style):
    test.pdf      — 30-question a/b/c class test over 2 pages (meanings, gaps, word types and opposites)
    homework.pdf  — the word list with part of speech, level, meaning, Uzbek and an example, over 2 pages
    teacher-key.pdf — test answers + answers for the written races in the presentation
    python3 tools/make-vocab-pack.py vocab/01/words.json
"""
import importlib.util, json, os, random, re, sys
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.lib import colors

HERE = os.path.dirname(os.path.abspath(__file__))
spec_ = importlib.util.spec_from_file_location("mh", os.path.join(HERE, "make-homework.py"))
mh = importlib.util.module_from_spec(spec_); spec_.loader.exec_module(mh)
W, H = mh.W, mh.Hh
TINTS = ["#FFE3D3", "#D5F1E3", "#DCE8FB", "#FFEFB8", "#EDE3FB"]
INKC = colors.HexColor("#12263A"); TEAL = colors.HexColor("#0B6E70"); RED = colors.HexColor("#E4572E")
POSC = {"noun": "#2F6FD6", "verb": "#E4572E", "adjective": "#2E7D5B", "adverb": "#8E44AD", "preposition": "#B7791F"}


def bar(c, right, page):
    c.setFillColor(mh.INK); c.rect(0, H - 9 * mm, W, 9 * mm, stroke=0, fill=1)
    c.setFillColor(mh.YEL); c.rect(0, H - 9 * mm, 38 * mm, 9 * mm, stroke=0, fill=1)
    c.setFont(mh.FB, 8); c.setFillColor(mh.INK); c.drawString(14 * mm, H - 6 * mm, "ClivEdu Class")
    c.setFillColor(colors.white); c.setFont(mh.F, 8); c.drawRightString(W - 14 * mm, H - 6 * mm, right)
    c.setFillColor(mh.SLATE); c.setFont(mh.F, 7.5); c.drawString(14 * mm, 8 * mm, "clivedu.me")
    c.drawRightString(W - 14 * mm, 8 * mm, "Page %d · Clive · @clive077" % page)


def head(c, title, sub, y=None):
    y = y or H - 21 * mm
    c.setFillColor(mh.INK); c.setFont(mh.FB, 20); c.drawString(14 * mm, y, title)
    c.setFont(mh.F, 10); c.setFillColor(mh.SLATE); c.drawString(14 * mm + c.stringWidth(title, mh.FB, 20) + 4 * mm, y, sub)
    return y


def note(c, y, a, b, fill="#FFEFB8"):
    c.setFillColor(colors.HexColor(fill)); c.roundRect(14 * mm, y - 9.5 * mm, W - 28 * mm, 9 * mm, 2 * mm, stroke=0, fill=1)
    c.setFillColor(mh.INK); c.setFont(mh.FB, 9); c.drawString(17 * mm, y - 4 * mm, a)
    c.setFont(mh.F, 8); c.setFillColor(mh.SLATE); c.drawString(17 * mm, y - 7.8 * mm, b)
    return y - 12.5 * mm


def stars(n): return "★" * n


# wrong options for the gap questions, chosen so only one answer fits the sentence
GAP_DISTRACTORS = {"apple": ["phone", "ticket"], "tired": ["cheap", "cloudy"], "delicious": ["friendly", "busy"],
                   "arrive": ["charge", "boil"], "forest": ["pencil", "receipt"], "friendly": ["cloudy", "spicy"],
                   "exam": ["passport", "furniture"], "password": ["team", "competition"], "win": ["download", "hire"],
                   "expensive": ["angry", "happy"]}


def build_questions(words, rnd):
    by_pos = {}
    for w in words: by_pos.setdefault(w["pos"], []).append(w)
    qs = []
    # A — meanings (10): 3 per level-ish
    pick = [w for w in words if w["w"] in ("hungry", "kitchen", "ticket", "neighbour", "cloudy", "borrow", "salary", "luggage", "pollution", "discount")]
    for w in pick:
        others = [o for o in by_pos[w["pos"]] if o is not w] or [o for o in words if o is not w]
        d = rnd.sample(others, 2)
        opts = [w["m"], d[0]["m"], d[1]["m"]]; rnd.shuffle(opts)
        qs.append(("A", w["lvl"], "“%s” means…" % w["w"], opts, opts.index(w["m"])))
    # B — gaps (10)
    gapw = ["apple", "tired", "delicious", "arrive", "forest", "friendly", "exam", "password", "win", "expensive"]
    for name in gapw:
        w = next(x for x in words if x["w"] == name)
        sent = re.sub(r"\b%s\b" % re.escape(w["w"]), "_____", w["ex"], count=1, flags=re.I)
        d = GAP_DISTRACTORS.get(name) or rnd.sample([o["w"] for o in by_pos[w["pos"]] if o is not w], 2)
        opts = [w["w"]] + list(d); rnd.shuffle(opts)
        qs.append(("B", w["lvl"], sent, opts, opts.index(w["w"])))
    # C — word types and opposites (10)
    C = [(1, "“cheap” is the opposite of…", ["expensive", "delicious", "busy"], 0),
         (1, "“happy” is the opposite of…", ["proud", "sad", "friendly"], 1),
         (1, "“cold” is the opposite of…", ["cloudy", "hot", "fast"], 1),
         (2, "“upstairs” is the opposite of…", ["downstairs", "abroad", "behind"], 0),
         (2, "“remember” is the opposite of…", ["recover", "forget", "borrow"], 1),
         (1, "What kind of word is “boil”?", ["a noun", "a verb", "an adjective"], 1),
         (2, "What kind of word is “quietly”?", ["an adverb", "a noun", "a preposition"], 0),
         (2, "What kind of word is “between”?", ["a verb", "an adjective", "a preposition"], 2),
         (3, "Which word is a place with a lot of trees?", ["forest", "furniture", "ingredient"], 0),
         (3, "You feel this before an exam:", ["comfortable", "nervous", "spicy"], 1)]
    for lvl, q, o, a in C: qs.append(("C", lvl, q, o, a))
    return qs


SECT = {"A": ("A  Choose the right meaning", "To’g’ri ma’noni tanlang"),
        "B": ("B  Choose the right word for the gap", "Bo’sh joyga mos so’zni tanlang"),
        "C": ("C  Opposites and kinds of words", "Zid ma’noli so’zlar va so’z turkumlari")}


def test_one_page(c, qs, key=False):
    """All 30 questions on one A4 page, in two columns."""
    bar(c, ("Answer key · " if key else "Class test · ") + "Word Power · Vocabulary day", 1)
    y = head(c, "Answer key" if key else "Class test", "Word Power · Vocabulary day · 30 questions", H - 19 * mm)
    y -= 6.5 * mm; c.setFont(mh.F, 9); c.setFillColor(mh.INK)
    c.drawString(14 * mm, y, "Name: ______________________        Date: ____________        Score: ____ / 30")
    y = note(c, y - 2.5 * mm, "Circle a, b or c.  ★ easy · ★★ medium · ★★★ hard.  Beginners: do the ★ questions first!",
             "To’g’ri javobni aylantiring. Boshlang’ichlar: avval ★ savollarni bajaring.") + 2 * mm
    top = y; gap = 5 * mm
    colw = (W - 28 * mm - gap) / 2
    x0 = 14 * mm; col = 0; sec = None
    QF, OF, K = 9.6, 8.7, 1.22   # fonts and spacing (sized to fill the page)
    def needh(i):
        s_, lvl_, q_, opts_, a_ = qs[i]
        labs_ = ["abc"[j] + ") " + o for j, o in enumerate(opts_)]
        inl = sum(c.stringWidth(l, mh.F, OF) for l in labs_) + 12 * mm < colw - 7 * mm
        return ((8.2 * mm if inl else 4.6 * mm + 3 * 3.35 * mm + 1.4 * mm) * K) + ((7 * mm) if i == 0 or qs[i - 1][0] != s_ else 0)
    total = sum(needh(i) for i in range(len(qs))); acc = 0
    for n, (s, lvl, q, opts, ans) in enumerate(qs, 1):
        labs = ["abc"[j] + ") " + o for j, o in enumerate(opts)]
        inline = sum(c.stringWidth(l, mh.F, OF) for l in labs) + 12 * mm < colw - 7 * mm
        need = needh(n - 1); acc += need
        if col == 0 and (acc > total / 2 + need / 2 or y - need < 13 * mm):
            col = 1; x0 = 14 * mm + colw + gap; y = top
        if s != sec:
            sec = s
            c.setFillColor(INKC); c.roundRect(x0, y - 5 * mm, colw, 5 * mm, 1.5 * mm, stroke=0, fill=1)
            c.setFillColor(mh.YEL); c.setFont(mh.FB, 8.2); c.drawString(x0 + 2.2 * mm, y - 3.5 * mm, SECT[s][0])
            y -= 7 * mm
        c.setFillColor(colors.HexColor(TINTS[n % 5])); c.circle(x0 + 2.6 * mm, y - 1.1 * mm, 2.6 * mm, stroke=0, fill=1)
        c.setFillColor(INKC); c.setFont(mh.FB, 7.5); c.drawCentredString(x0 + 2.6 * mm, y - 2.1 * mm, str(n))
        c.setFont(mh.F, QF); c.drawString(x0 + 6.8 * mm, y - 2.3 * mm, q)
        c.setFillColor(colors.HexColor("#D4A017")); c.setFont(mh.FB, 7.5); c.drawRightString(x0 + colw, y - 2.1 * mm, stars(lvl))
        ox = x0 + 6.8 * mm; oy = y - 6.1 * mm * K
        for j, lab in enumerate(labs):
            if not inline: ox = x0 + 6.8 * mm; oy = y - (5.9 * mm + j * 3.35 * mm) * K
            right = key and j == ans
            font = mh.FB if right else mh.F
            f_ = OF
            while not inline and c.stringWidth(lab, font, f_) > colw - 9 * mm and f_ > 6.4: f_ -= 0.1
            w_ = c.stringWidth(lab, font, f_)
            if right:
                c.setStrokeColor(TEAL); c.setLineWidth(0.8)
                c.roundRect(ox - 1 * mm, oy - 1.1 * mm, w_ + 2 * mm, 3.9 * mm, 1.8 * mm, stroke=1, fill=0)
            c.setFillColor(TEAL if right else INKC); c.setFont(font, f_); c.drawString(ox, oy, lab)
            if inline: ox += w_ + 6 * mm
        y -= (8.2 * mm if inline else 4.6 * mm + 3 * 3.35 * mm + 1.4 * mm) * K
    if y < 12 * mm: print("WARNING: test overflows the page")
    c.showPage()


def test_pages(c, qs, key=False):
    page = 1
    def new_page(first):
        bar(c, ("Answer key · " if key else "Class test · ") + "Word Power · Vocabulary day", page)
        if first:
            y = head(c, "Answer key" if key else "Class test", "Word Power · Vocabulary day · 30 questions")
            y -= 7.5 * mm; c.setFont(mh.F, 9.5); c.setFillColor(mh.INK)
            c.drawString(14 * mm, y, "Name: ______________________        Date: ____________        Score: ____ / 30")
            return note(c, y - 3 * mm, "Circle a, b or c.  ★ easy · ★★ medium · ★★★ hard.  Beginners: do the ★ questions first!",
                        "To’g’ri javobni aylantiring. Boshlang’ichlar: avval ★ savollarni bajaring.")
        return H - 17 * mm
    y = new_page(True); sec = None
    for n, (s, lvl, q, opts, ans) in enumerate(qs, 1):
        long_ = max(c.stringWidth(o, mh.F, 9.5) for o in opts) > 50 * mm
        need = (20 * mm if long_ else 12.2 * mm) + (9.5 * mm if s != sec else 0)
        if y - need < 15 * mm:
            c.showPage(); page += 1; y = new_page(False)
        if s != sec:
            sec = s
            c.setFillColor(INKC); c.roundRect(14 * mm, y - 6 * mm, W - 28 * mm, 6 * mm, 1.8 * mm, stroke=0, fill=1)
            c.setFillColor(mh.YEL); c.setFont(mh.FB, 9.5); c.drawString(17 * mm, y - 4.2 * mm, SECT[s][0])
            c.setFillColor(colors.white); c.setFont(mh.F, 7.5); c.drawRightString(W - 17 * mm, y - 4.2 * mm, SECT[s][1])
            y -= 9.5 * mm
        c.setFillColor(colors.HexColor(TINTS[n % 5])); c.circle(17.5 * mm, y - 1.2 * mm, 3.3 * mm, stroke=0, fill=1)
        c.setFillColor(INKC); c.setFont(mh.FB, 9); c.drawCentredString(17.5 * mm, y - 2.5 * mm, str(n))
        c.setFont(mh.F, 10.5); c.drawString(23 * mm, y - 2.5 * mm, q)
        c.setFillColor(colors.HexColor("#D4A017")); c.setFont(mh.FB, 8.5); c.drawRightString(W - 14 * mm, y - 2.5 * mm, stars(lvl))
        ox, oy = 23 * mm, y - 7.8 * mm
        for j, o in enumerate(opts):
            lab = "abc"[j] + ")  " + o
            if long_: ox = 23 * mm; oy = y - 7.4 * mm - j * 4.2 * mm
            if key and j == ans:
                c.setFillColor(TEAL); c.setFont(mh.FB, 9.5)
                tw = c.stringWidth(lab, mh.FB, 9.5); c.setStrokeColor(TEAL); c.setLineWidth(1)
                c.roundRect(ox - 1.5 * mm, oy - 1.5 * mm, tw + 3 * mm, 5 * mm, 2.4 * mm, stroke=1, fill=0)
            else:
                c.setFillColor(INKC); c.setFont(mh.F, 9.5)
            c.drawString(ox, oy, lab)
            if not long_: ox += 58 * mm
        y -= (20 * mm if long_ else 12.2 * mm)
    c.showPage()
    return page


def homework(c, data, words):
    fields = data["fields"]
    rows = []
    for f in fields:
        rows.append(("H", f["name"]))
        for w in f["words"]: rows.append(("W", w))
    page, i = 1, 0
    first = True
    while i < len(rows):
        bar(c, "Homework · Word Power · My word list", page)
        if first:
            y = head(c, "Homework", "Word Power · My word list · So’zlar ro’yxati")
            y = note(c, y - 4 * mm, "1) Learn the 72 words.  2) Write a sentence with 10 ★★★ words.  3) Small test next lesson!",
                     "So’zlarni ma’nolari bilan yodlang. 10 ta ★★★ so’z bilan gap yozing. Keyingi darsda test!")
            first = False
        else:
            y = H - 17 * mm
        # column header
        cols = [(14, "Word"), (42, "Type"), (61, "Level"), (73, "Meaning"), (146, "Uzbek")]
        c.setFillColor(INKC); c.rect(14 * mm, y - 5.5 * mm, W - 28 * mm, 5.5 * mm, stroke=0, fill=1)
        c.setFillColor(colors.white); c.setFont(mh.FB, 8)
        for x, t in cols: c.drawString((x + 2) * mm, y - 3.8 * mm, t)
        y -= 5.5 * mm
        n = 0
        while i < len(rows) and y > 16 * mm:
            kind, v = rows[i]
            if kind == "H":
                if y < 26 * mm: break
                c.setFillColor(colors.HexColor("#FFEFB8")); c.rect(14 * mm, y - 5 * mm, W - 28 * mm, 5 * mm, stroke=0, fill=1)
                c.setFillColor(INKC); c.setFont(mh.FB, 8.6); c.drawString(16 * mm, y - 3.6 * mm, v)
                y -= 5 * mm
            else:
                word, pos, lvl, mean, uz, ex = v
                rh = 5.4 * mm
                if n % 2: c.setFillColor(colors.HexColor("#F3F6FA")); c.rect(14 * mm, y - rh, W - 28 * mm, rh, stroke=0, fill=1)
                n += 1
                c.setFillColor(INKC); c.setFont(mh.FB, 9); c.drawString(16 * mm, y - 3.8 * mm, word)
                c.setFillColor(colors.HexColor(POSC[pos])); c.setFont(mh.FB, 7); c.drawString(44 * mm, y - 3.7 * mm, pos)
                c.setFillColor(colors.HexColor("#D4A017")); c.setFont(mh.FB, 8); c.drawString(63 * mm, y - 3.8 * mm, stars(lvl))
                c.setFillColor(INKC); fs = 7.6
                while c.stringWidth(mean, mh.F, fs) > 70 * mm and fs > 6.2: fs -= 0.2
                c.setFont(mh.F, fs); c.drawString(75 * mm, y - 3.7 * mm, mean)
                c.setFillColor(TEAL); fs = 7.6
                while c.stringWidth(uz, mh.F, fs) > 47 * mm and fs > 6.2: fs -= 0.2
                c.setFont(mh.F, fs); c.drawString(148 * mm, y - 3.7 * mm, uz)
                y -= rh
            i += 1
        c.showPage(); page += 1
    return page - 1


def key_extras(c, data, words, page):
    bar(c, "Teacher key · Word Power · games", page)
    y = head(c, "Teacher key", "answers and teacher words for the games")
    y -= 6 * mm
    colw = (W - 28 * mm) / 2
    for title, items in data["games"]:
        wide = any(c.stringWidth(it, mh.F, 9) > colw - 4 * mm for it in items)
        need = 9.5 * mm + (len(items) if wide else (len(items) + 1) // 2) * 5 * mm
        if y - need < 16 * mm:
            c.showPage(); page += 1; bar(c, "Teacher key · Word Power · games", page); y = H - 17 * mm
        c.setFillColor(INKC); c.roundRect(14 * mm, y - 6 * mm, W - 28 * mm, 6 * mm, 1.8 * mm, stroke=0, fill=1)
        c.setFillColor(mh.YEL); c.setFont(mh.FB, 9.5); c.drawString(17 * mm, y - 4.2 * mm, title)
        y -= 10 * mm
        for j, it in enumerate(items):
            x = 16 * mm + (0 if wide else (j % 2) * colw)
            c.setFillColor(INKC); c.setFont(mh.F, 9); c.drawString(x, y, it)
            if wide or j % 2: y -= 5 * mm
        if not wide and len(items) % 2: y -= 5 * mm
        y -= 2.5 * mm
    c.showPage()


def main(src):
    data = json.load(open(src, encoding="utf-8"))
    words = [dict(w=w[0], pos=w[1], lvl=w[2], m=w[3], uz=w[4], ex=w[5]) for f in data["fields"] for w in f["words"]]
    d = os.path.dirname(src)
    qs = build_questions(words, random.Random(7))
    for name, key in (("test.pdf", False), ("test-key.pdf", True)):
        c = canvas.Canvas(os.path.join(d, name), pagesize=(W, H)); c.setTitle(("Answer key · " if key else "Class test · ") + data["title"]); c.setAuthor("Imonqulov Baxriddin")
        if data.get("test_pages") == 1: test_one_page(c, qs, key)
        else: test_pages(c, qs, key)
        if key and data.get("games"): key_extras(c, data, words, 2 if data.get("test_pages") == 1 else 3)
        c.save()
    c = canvas.Canvas(os.path.join(d, "homework.pdf"), pagesize=(W, H)); c.setTitle("Homework · " + data["title"] + " · My word list"); c.setAuthor("Imonqulov Baxriddin")
    pages = homework(c, data, words); c.save()
    print("test.pdf, test-key.pdf, homework.pdf (%d pages)" % pages)


if __name__ == "__main__":
    main(sys.argv[1])
