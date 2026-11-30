#!/usr/bin/env python3
"""Class worksheet maker for ClivEdu Class (printed and done in class, with a separate answer key for the teacher).

    python3 tools/make-worksheet.py futuresimple/01/worksheet.json     # writes worksheet.pdf and worksheet-key.pdf

worksheet.json is like homework.json (see tools/make-homework.py for the part types), plus:
  "rule": "short grammar box at the top", "rule_uz": "…",
  every part may have "answers": [...] (one per item) for the answer key (worksheet-key.pdf, keep it out of git),
  and one extra part type:
  survey     ["What will you do on Sunday?", ...]   → ask a partner, write the answer (speaking, no points)
"""
import importlib.util, json, os, sys
from reportlab.platypus import BaseDocTemplate, PageTemplate, Frame, Table, TableStyle, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib import colors

HERE = os.path.dirname(os.path.abspath(__file__))
spec_ = importlib.util.spec_from_file_location("mh", os.path.join(HERE, "make-homework.py"))
mh = importlib.util.module_from_spec(spec_); spec_.loader.exec_module(mh)
P, sp, esc, line, box, header, CW = mh.P, mh.sp, mh.esc, mh.line, mh.box, mh.header, mh.CW

def points(p):
    return 0 if p.get("type") == "survey" else mh.points(p)

def survey(no, p, color):
    flow = [header(no, p.get("title", ""), (p.get("uz", "") + " · speaking").strip(" ·"), color), sp(2)]
    if p.get("how"):
        flow += [P(esc(p["how"]), mh.small), sp(1.5)]
    rows = [[P("<b>%d.</b>  %s" % (i + 1, esc(q))), P(line(30))] for i, q in enumerate(p.get("items", []))]
    tb = Table(rows, colWidths=[92 * mm, None])
    tb.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 7), ("VALIGN", (0, 0), (-1, -1), "BOTTOM")]))
    flow += [tb, sp(3)]
    return KeepTogether(flow)

def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    src = os.path.join(mh.ROOT, sys.argv[1])
    out = sys.argv[2] if len(sys.argv) > 2 else src[:-5] + ".pdf"
    spec = json.load(open(src, encoding="utf-8"))
    lab, title, parts = spec.get("label", "Lesson"), spec.get("title", ""), spec["parts"]
    total = sum(points(p) for p in parts)

    def deco(c, doc):
        c.saveState()
        c.setFillColor(mh.INK); c.rect(0, mh.Hh - 9 * mm, mh.W, 9 * mm, stroke=0, fill=1)
        c.setFillColor(mh.YEL); c.rect(0, mh.Hh - 9 * mm, 38 * mm, 9 * mm, stroke=0, fill=1)
        c.setFont(mh.FB, 8); c.setFillColor(mh.INK); c.drawString(14 * mm, mh.Hh - 6 * mm, "ClivEdu Class")
        c.setFillColor(colors.white); c.setFont(mh.F, 8)
        c.drawRightString(mh.W - 14 * mm, mh.Hh - 6 * mm, ("Class worksheet · %s · %s" % (lab, title))[:90])
        c.setFillColor(mh.SLATE); c.drawString(14 * mm, 8 * mm, "clivedu.me")
        c.drawRightString(mh.W - 14 * mm, 8 * mm, "Page %d" % doc.page)
        c.restoreState()

    doc = BaseDocTemplate(out, pagesize=mh.A4, leftMargin=14 * mm, rightMargin=14 * mm, topMargin=16 * mm, bottomMargin=15 * mm,
                          title="Class worksheet · %s · %s" % (lab, title), author="Clive · ClivEdu Class")
    doc.addPageTemplates([PageTemplate(id="p", frames=[Frame(14 * mm, 15 * mm, mh.W - 28 * mm, mh.Hh - 31 * mm, id="f", leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)], onPage=deco)])
    S = [P('<font name="%s" size="22">Class worksheet</font>  <font color="#0B6E70" name="%s" size="11">%s · %s · Ish varag’i</font>' % (mh.FH, mh.FI, esc(lab), esc(title)), ParagraphStyle("t", parent=mh.body, leading=28)), sp(1.5)]
    nm = Table([[P("Name: " + line(26)), P("Date: " + line(12)), P("Score: " + line(3) + " / %d" % total)]], colWidths=[85 * mm, 47 * mm, None])
    nm.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0)]))
    S += [nm, sp(2)]
    if spec.get("rule"):
        r = "<b>Remember:</b> %s" % spec["rule"]
        if spec.get("rule_uz"):
            r += '<br/><font color="#0B6E70"><i>%s</i></font>' % esc(spec["rule_uz"])
        S += [box(r, colors.HexColor("#D5F1E3")), sp(2)]
    intro = "<b>Time: %d minutes.</b> %s" % (int(spec.get("minutes", 30)), esc(spec.get("intro", "")))
    if spec.get("intro_uz"):
        intro += ' <font color="#0B6E70"><i>%s</i></font>' % esc(spec["intro_uz"])
    S += [box(intro, colors.HexColor("#FFEFB8")), sp(4)]
    for i, p in enumerate(parts):
        col = mh.TINTS[i % len(mh.TINTS)]
        S.append(survey(i + 1, p, col) if p.get("type") == "survey" else mh.render_part(i + 1, p, col))
    doc.build(S)
    # answer key (teacher only): a separate PDF so the students' copy has no answers
    kout = out[:-4] + "-key.pdf"
    kdoc = BaseDocTemplate(kout, pagesize=mh.A4, leftMargin=14 * mm, rightMargin=14 * mm, topMargin=16 * mm, bottomMargin=15 * mm,
                           title="Answer key · %s · %s" % (lab, title), author="Clive · ClivEdu Class")
    kdoc.addPageTemplates([PageTemplate(id="p", frames=[Frame(14 * mm, 15 * mm, mh.W - 28 * mm, mh.Hh - 31 * mm, id="f", leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)], onPage=deco)])
    S = [P('<font name="%s" size="18">Answer key</font>  <font color="#0B6E70" name="%s" size="10">for the teacher · %s</font>' % (mh.FH, mh.FI, esc(title)), ParagraphStyle("k", parent=mh.body, leading=24)), sp(3)]
    for i, p in enumerate(parts):
        if p.get("type") == "match":   # same shuffle as make-homework.py, so the letters match the page
            rnd = mh.random.Random("%s-%s" % (i + 1, p.get("title")))
            rights = [r for _, r in p["items"]]; rnd.shuffle(rights)
            p = dict(p, answers=["%s (%s)" % ("abcdefghij"[rights.index(r)], r) for _, r in p["items"]])
        if not p.get("answers"):
            continue
        ans ="   ".join("<b>%d.</b> %s" % (j + 1, esc(a)) for j, a in enumerate(p["answers"]))
        S += [P("<b>%d · %s</b>" % (i + 1, esc(p.get("title", "")))), sp(0.8), P(ans), sp(3)]
    kdoc.build(S)
    print("worksheet: %s (%d parts, %d points) + answer key %s" % (os.path.relpath(out, mh.ROOT), len(parts), total, os.path.relpath(kout, mh.ROOT)))

if __name__ == "__main__":
    main()
