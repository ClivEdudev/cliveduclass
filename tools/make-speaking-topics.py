#!/usr/bin/env python3
"""Speaking topics pack for ClivEdu Class: 30 topic cards + ways to play (group and alone) + twist cards.
    python3 tools/make-speaking-topics.py speaking/01/topics.json   # writes speaking/01/topics.pdf
"""
import importlib.util, json, os, sys
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.lib import colors

HERE = os.path.dirname(os.path.abspath(__file__))
spec_ = importlib.util.spec_from_file_location("mh", os.path.join(HERE, "make-homework.py"))
mh = importlib.util.module_from_spec(spec_); spec_.loader.exec_module(mh)
W, H = mh.W, mh.Hh
TINTS = ["#FFE3D3", "#D5F1E3", "#DCE8FB", "#FFEFB8", "#EDE3FB"]
INKC = colors.HexColor("#12263A"); TEAL = colors.HexColor("#0B6E70")


def bar(c, right, page):
    c.setFillColor(mh.INK); c.rect(0, H - 9 * mm, W, 9 * mm, stroke=0, fill=1)
    c.setFillColor(mh.YEL); c.rect(0, H - 9 * mm, 38 * mm, 9 * mm, stroke=0, fill=1)
    c.setFont(mh.FB, 8); c.setFillColor(mh.INK); c.drawString(14 * mm, H - 6 * mm, "ClivEdu Class")
    c.setFillColor(colors.white); c.setFont(mh.F, 8); c.drawRightString(W - 14 * mm, H - 6 * mm, right)
    c.setFillColor(mh.SLATE); c.setFont(mh.F, 7.5); c.drawString(14 * mm, 8 * mm, "clivedu.me")
    c.drawRightString(W - 14 * mm, 8 * mm, "Page %d · Clive · @clive077" % page)


def wrap(c, text, font, size, width):
    out, line = [], ""
    for w in text.split(" "):
        t = (line + " " + w).strip()
        if c.stringWidth(t, font, size) > width and line: out.append(line); line = w
        else: line = t
    out.append(line); return out


def heading(c, y, title, sub):
    c.setFillColor(mh.INK); c.setFont(mh.FB, 20); c.drawString(14 * mm, y, title)
    c.setFont(mh.F, 10); c.setFillColor(mh.SLATE); c.drawString(14 * mm + c.stringWidth(title, mh.FB, 20) + 4 * mm, y, sub)


def topic_page(c, data, topics, start, page):
    bar(c, "Speaking topics · " + data["title"], page)
    y = H - 22 * mm
    heading(c, y, "Speaking topics", "%d–%d · Gapirish mavzulari" % (start + 1, start + len(topics)))
    y -= 5 * mm
    c.setFillColor(colors.HexColor("#FFEFB8")); c.roundRect(14 * mm, y - 10 * mm, W - 28 * mm, 9 * mm, 2 * mm, stroke=0, fill=1)
    c.setFillColor(mh.INK); c.setFont(mh.FB, 9); c.drawString(17 * mm, y - 4.3 * mm, data["howto"])
    c.setFont(mh.F, 8); c.setFillColor(mh.SLATE); c.drawString(17 * mm, y - 8 * mm, data["howto_uz"])
    top = y - 13 * mm
    cols, rows = 3, (len(topics) + 2) // 3
    gw = (W - 28 * mm) / cols; gh = (top - 14 * mm) / rows
    for i, tp in enumerate(topics):
        n = start + i + 1
        r, k = i // cols, i % cols
        x = 14 * mm + k * gw; yy = top - (r + 1) * gh
        c.setFillColor(colors.HexColor(TINTS[n % 5])); c.setStrokeColor(colors.white); c.setLineWidth(3)
        c.roundRect(x + 1.2 * mm, yy + 1.2 * mm, gw - 2.4 * mm, gh - 2.4 * mm, 3 * mm, stroke=1, fill=1)
        c.setFillColor(INKC); c.circle(x + 7.5 * mm, yy + gh - 7.5 * mm, 4.2 * mm, stroke=0, fill=1)
        c.setFillColor(mh.YEL); c.setFont(mh.FB, 10); c.drawCentredString(x + 7.5 * mm, yy + gh - 9 * mm, str(n))
        c.setFillColor(INKC); c.setFont(mh.FB, 11.5)
        tl = wrap(c, tp["t"], mh.FB, 11.5, gw - 17 * mm)
        ty = yy + gh - 6.4 * mm
        for ln in tl: c.drawString(x + 13.5 * mm, ty - 2.6 * mm, ln); ty -= 4.6 * mm
        c.setFont(mh.F, 7.5); c.setFillColor(TEAL); c.drawString(x + 13.5 * mm, ty - 1.6 * mm, tp["uz"])
        qy = ty - 6.5 * mm
        c.setFillColor(INKC)
        for q in tp["q"]:
            for j, ln in enumerate(wrap(c, q, mh.F, 8.8, gw - 11 * mm)):
                c.setFont(mh.F, 8.8); c.drawString(x + 4.5 * mm, qy, ("• " if j == 0 else "  ") + ln); qy -= 3.9 * mm
            qy -= 0.6 * mm
        # twist
        c.setFont(mh.FB, 7.8); c.setFillColor(colors.HexColor("#E4572E"))
        for ln in wrap(c, "★ " + tp["fun"], mh.FB, 7.8, gw - 9 * mm)[:2]:
            c.drawString(x + 4.5 * mm, max(qy - 0.6 * mm, yy + 3.6 * mm), ln); qy -= 3.5 * mm
    c.showPage()


def box(c, x, y, w, h, fill, title, lines, tag=None):
    c.setFillColor(colors.HexColor(fill)); c.roundRect(x, y - h, w, h, 3 * mm, stroke=0, fill=1)
    c.setFillColor(INKC); c.setFont(mh.FB, 10.5); c.drawString(x + 3.5 * mm, y - 5.5 * mm, title)
    if tag:
        c.setFont(mh.F, 7.5); c.setFillColor(TEAL); c.drawRightString(x + w - 3.5 * mm, y - 5.5 * mm, tag)
    yy = y - 10 * mm; c.setFillColor(INKC)
    for ln in lines:
        for j, l2 in enumerate(wrap(c, ln, mh.F, 8.6, w - 7 * mm)):
            c.setFont(mh.F, 8.6); c.drawString(x + 3.5 * mm, yy, l2); yy -= 3.8 * mm


def modes_page(c, data, page):
    bar(c, "Ways to play · " + data["title"], page)
    y = H - 22 * mm
    heading(c, y, "Ways to play", "with a group · alone · O’ynash usullari")
    y -= 7 * mm
    c.setFillColor(INKC); c.roundRect(14 * mm, y - 7 * mm, W - 28 * mm, 7 * mm, 2 * mm, stroke=0, fill=1)
    c.setFillColor(mh.YEL); c.setFont(mh.FB, 10); c.drawString(17 * mm, y - 4.8 * mm, "IN CLASS · WITH A GROUP")
    c.setFillColor(colors.white); c.setFont(mh.F, 8); c.drawRightString(W - 17 * mm, y - 4.8 * mm, "Guruh bilan")
    y -= 10 * mm
    colw = (W - 28 * mm - 4 * mm) / 2; bh = 25 * mm
    for i, g in enumerate(data["group"]):
        x = 14 * mm + (i % 2) * (colw + 4 * mm); yy = y - (i // 2) * (bh + 3 * mm)
        box(c, x, yy, colw, bh, TINTS[i % 5], "%d. %s" % (i + 1, g["name"]), g["how"], g.get("tag"))
    y = y - ((len(data["group"]) + 1) // 2) * (bh + 3 * mm) - 2 * mm
    c.setFillColor(TEAL); c.roundRect(14 * mm, y - 7 * mm, W - 28 * mm, 7 * mm, 2 * mm, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont(mh.FB, 10); c.drawString(17 * mm, y - 4.8 * mm, "AT HOME · ALONE")
    c.setFont(mh.F, 8); c.drawRightString(W - 17 * mm, y - 4.8 * mm, "Uyda, yolg’iz")
    y -= 10 * mm; bh2 = 21 * mm
    for i, g in enumerate(data["solo"]):
        x = 14 * mm + (i % 2) * (colw + 4 * mm); yy = y - (i // 2) * (bh2 + 3 * mm)
        box(c, x, yy, colw, bh2, TINTS[(i + 2) % 5], "%d. %s" % (i + 1, g["name"]), g["how"], g.get("tag"))
    c.showPage()


def twists_page(c, data, page):
    bar(c, "Twist cards · " + data["title"], page)
    y = H - 22 * mm
    heading(c, y, "Twist cards", "make any topic more fun · Qiziqarli qo’shimchalar")
    y -= 5 * mm
    c.setFillColor(colors.HexColor("#FFEFB8")); c.roundRect(14 * mm, y - 10 * mm, W - 28 * mm, 9 * mm, 2 * mm, stroke=0, fill=1)
    c.setFillColor(mh.INK); c.setFont(mh.FB, 9); c.drawString(17 * mm, y - 4.3 * mm, "Cut out the cards. Before you speak, take a topic AND a twist card. Do both!")
    c.setFont(mh.F, 8); c.setFillColor(mh.SLATE); c.drawString(17 * mm, y - 8 * mm, "Kartalarni qirqing. Mavzu va “twist” kartasini oling — ikkalasini bajaring!")
    top = y - 13 * mm
    tw = data["twists"]; cols = 3; rows = (len(tw) + cols - 1) // cols
    gw = (W - 28 * mm) / cols; gh = min((top - 14 * mm) / rows, 32 * mm)
    c.setDash(3, 2)
    for i, t in enumerate(tw):
        r, k = i // cols, i % cols
        x = 14 * mm + k * gw; yy = top - (r + 1) * gh
        c.setStrokeColor(colors.HexColor("#9AA7B5")); c.setLineWidth(0.8); c.setFillColor(colors.white)
        c.rect(x + 1 * mm, yy + 1 * mm, gw - 2 * mm, gh - 2 * mm, stroke=1, fill=1)
        c.setFillColor(colors.HexColor("#E4572E")); c.setFont(mh.FB, 8); c.drawString(x + 4 * mm, yy + gh - 6 * mm, "TWIST %d" % (i + 1))
        c.setFillColor(INKC)
        lines = wrap(c, t["t"], mh.FB, 11, gw - 8 * mm); ly = yy + gh - 12 * mm
        for ln in lines: c.setFont(mh.FB, 11); c.drawString(x + 4 * mm, ly, ln); ly -= 4.8 * mm
        c.setFont(mh.F, 8); c.setFillColor(TEAL)
        for ln in wrap(c, t["uz"], mh.F, 8, gw - 8 * mm): c.drawString(x + 4 * mm, ly - 1 * mm, ln); ly -= 3.6 * mm
    c.setDash()
    c.showPage()


def main(src):
    data = json.load(open(src, encoding="utf-8"))
    out = os.path.join(os.path.dirname(src), "topics.pdf")
    c = canvas.Canvas(out, pagesize=(W, H)); c.setTitle("Speaking topics · " + data["title"]); c.setAuthor("Imonqulov Baxriddin")
    T = data["topics"]; page = 1
    for s in range(0, len(T), 15):
        topic_page(c, data, T[s:s + 15], s, page); page += 1
    modes_page(c, data, page); page += 1
    twists_page(c, data, page)
    c.save(); print("topics:", out)


if __name__ == "__main__":
    main(sys.argv[1])
