"""Board game + 15-question test for Should and be able to (ClivEdu Class style). Writes game-test.pdf and test-key.pdf."""
import importlib.util, sys, os
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.lib import colors

ROOT = sys.argv[1]; OUT = sys.argv[2]
spec_ = importlib.util.spec_from_file_location("mh", os.path.join(ROOT, "tools/make-homework.py"))
mh = importlib.util.module_from_spec(spec_); spec_.loader.exec_module(mh)
W, H = mh.W, mh.Hh
TINTS = ["#FFE3D3", "#D5F1E3", "#DCE8FB", "#FFEFB8", "#EDE3FB"]

def bar(c, right):
    c.setFillColor(mh.INK); c.rect(0, H - 9 * mm, W, 9 * mm, stroke=0, fill=1)
    c.setFillColor(mh.YEL); c.rect(0, H - 9 * mm, 38 * mm, 9 * mm, stroke=0, fill=1)
    c.setFont(mh.FB, 8); c.setFillColor(mh.INK); c.drawString(14 * mm, H - 6 * mm, "ClivEdu Class")
    c.setFillColor(colors.white); c.setFont(mh.F, 8); c.drawRightString(W - 14 * mm, H - 6 * mm, right)
    c.setFillColor(mh.SLATE); c.setFont(mh.F, 7.5); c.drawString(14 * mm, 8 * mm, "clivedu.me"); c.drawRightString(W - 14 * mm, 8 * mm, "Clive · @clive077")

def wrap(c, text, font, size, width):
    out, line = [], ""
    for w in text.split(" "):
        t = (line + " " + w).strip()
        if c.stringWidth(t, font, size) > width and line: out.append(line); line = w
        else: line = t
    out.append(line); return out

SQ = ["START", "I’m tired. Give me advice with should.", "Say 2 things you are able to do.",
      "Finish: “You shouldn’t … in class.”", "★ Lucky! Move forward 2.", "Finish: “Next year I will be able to …”",
      "Your friend is cold. Give advice.", "Ask your partner a “Should I …?” question.", "Finish: “Last week I wasn’t able to … because …”",
      "Oops! Go back 2.", "Your friend wants to be healthy. Say 2 things with should.", "Say 2 things a baby isn’t able to do.",
      "Make a question: you / able to / swim?", "Your sister has an exam tomorrow. Give advice.", "★ Lucky! Move forward 1.",
      "Finish: “In 10 years people will be able to …”", "Say 2 things you shouldn’t do at night.", "Translate: “Siz dam olishingiz kerak.”",
      "Oops! Go back 3.", "Finish: “Yesterday I was able to …”", "Your friend is always late. Give 2 pieces of advice.",
      "Fix it: “He shoulds go home.”", "Fix it: “I will able to come.”", "FINISH"]

def game(c):
    bar(c, "Board game · Should and be able to")
    y = H - 22 * mm
    c.setFillColor(mh.INK); c.setFont(mh.FB, 20); c.drawString(14 * mm, y, "Advice Race")
    c.setFont(mh.F, 10); c.setFillColor(mh.SLATE); c.drawString(14 * mm + c.stringWidth("Advice Race", mh.FB, 20) + 4 * mm, y, "Board game · Should and be able to")
    y -= 5 * mm
    c.setFillColor(colors.HexColor("#FFEFB8")); c.roundRect(14 * mm, y - 17 * mm, W - 28 * mm, 16 * mm, 2 * mm, stroke=0, fill=1)
    c.setFillColor(mh.INK); c.setFont(mh.FB, 9.5); c.drawString(17 * mm, y - 5 * mm, "How to play: 2–4 players or teams. Roll a dice (or toss a coin: heads = 1, tails = 2).")
    c.setFont(mh.F, 9); c.drawString(17 * mm, y - 9.5 * mm, "Do the task on your square. Wrong answer? Go back to where you were. First to FINISH wins!")
    c.setFillColor(mh.SLATE); c.setFont(mh.F, 8.5); c.drawString(17 * mm, y - 14 * mm, "Qoida: zarni tashlang, katakdagi vazifani bajaring. To’g’ri — qolasiz, noto’g’ri — orqaga qaytasiz.")
    top = y - 22 * mm
    cols, rows = 4, 6
    gw = (W - 28 * mm) / cols; gh = (top - 16 * mm) / rows
    for i, t in enumerate(SQ):
        r = i // cols; k = i % cols
        if r % 2: k = cols - 1 - k  # snake
        x = 14 * mm + k * gw; yy = top - (r + 1) * gh
        special = t in ("START", "FINISH")
        fill = mh.INK if special else colors.HexColor("#FFC93C") if t.startswith("★") else colors.HexColor("#F7C6B5") if t.startswith("Oops") else colors.HexColor(TINTS[i % 5])
        c.setFillColor(fill); c.setStrokeColor(colors.white); c.setLineWidth(3)
        c.roundRect(x + 1.2 * mm, yy + 1.2 * mm, gw - 2.4 * mm, gh - 2.4 * mm, 3 * mm, stroke=1, fill=1)
        if special:
            c.setFillColor(mh.YEL); c.setFont(mh.FB, 18); c.drawCentredString(x + gw / 2, yy + gh / 2 - 3 * mm, t); continue
        c.setFillColor(colors.white); c.circle(x + 7 * mm, yy + gh - 7 * mm, 4 * mm, stroke=0, fill=1)
        c.setFillColor(mh.INK); c.setFont(mh.FB, 10); c.drawCentredString(x + 7 * mm, yy + gh - 8.4 * mm, str(i))
        lines = wrap(c, t, mh.FB if t.startswith(("★", "Oops")) else mh.F, 10, gw - 9 * mm)
        ly = yy + gh / 2 + (len(lines) - 1) * 2.4 * mm - 3 * mm
        for ln in lines:
            c.setFont(mh.FB if t.startswith(("★", "Oops")) else mh.F, 10); c.drawString(x + 4.5 * mm, ly, ln); ly -= 4.8 * mm
        # arrow hint to next square
    c.showPage()

Q = [("You look tired. You ___ go to bed.", ["should", "shouldn’t", "should to"], 0),
     ("You ___ eat so many sweets. They are bad for you.", ["should", "shouldn’t", "don’t should"], 1),
     ("She should ___ a doctor.", ["see", "sees", "to see"], 0),
     ("___ I call her now?", ["Should", "Do should", "Am should"], 0),
     ("It’s raining. You ___ take an umbrella.", ["shouldn’t", "should", "are able"], 1),
     ("I ___ able to swim.", ["is", "are", "am"], 2),
     ("My parents ___ able to speak English.", ["is", "are", "am"], 1),
     ("Next year I ___ able to drive.", ["will be", "will", "am being"], 0),
     ("Yesterday I ___ able to finish my homework.", ["were", "was", "will be"], 1),
     ("We ___ able to come last night. We were ill.", ["wasn’t", "won’t", "weren’t"], 2),
     ("Will you be able ___ me tomorrow?", ["help", "to help", "helping"], 1),
     ("“I can cook plov.” means:", ["I am able to cook plov.", "I able to cook plov.", "I am able cook plov."], 0),
     ("___ you ___ able to come to my party?", ["Do / be", "Will / be", "Are / be"], 1),
     ("Which sentence is right?", ["He shoulds go home.", "He should goes home.", "He should go home."], 2),
     ("Which sentence is right?", ["I will able to help you.", "I will be able to help you.", "I will be able help you."], 1)]

def test(c, key=False):
    bar(c, ("Answer key · " if key else "Test · ") + "Should and be able to")
    y = H - 22 * mm
    c.setFillColor(mh.INK); c.setFont(mh.FB, 20); c.drawString(14 * mm, y, "Answer key" if key else "Test")
    c.setFont(mh.F, 10); c.setFillColor(mh.SLATE); c.drawString(14 * mm + c.stringWidth("Answer key" if key else "Test", mh.FB, 20) + 4 * mm, y, "Should and be able to · 15 questions")
    y -= 8 * mm; c.setFont(mh.F, 9.5); c.setFillColor(mh.INK)
    c.drawString(14 * mm, y, "Name: ______________________        Date: ____________        Score: ____ / 15")
    y -= 6 * mm
    c.setFillColor(colors.HexColor("#D5F1E3")); c.roundRect(14 * mm, y - 9 * mm, W - 28 * mm, 10 * mm, 2 * mm, stroke=0, fill=1)
    c.setFillColor(mh.INK); c.setFont(mh.FB, 9.5); c.drawString(17 * mm, y - 3.2 * mm, "Circle the right answer: a, b or c. One point for each right answer.")
    c.setFont(mh.F, 8.5); c.setFillColor(mh.SLATE); c.drawString(17 * mm, y - 7.2 * mm, "To’g’ri javobni aylantiring: a, b yoki c.")
    y -= 15 * mm
    step = (y - 16 * mm) / 15
    for n, (q, opts, ans) in enumerate(Q):
        c.setFillColor(colors.HexColor(TINTS[n % 5])); c.circle(17.5 * mm, y - 1.3 * mm, 3.4 * mm, stroke=0, fill=1)
        c.setFillColor(mh.INK); c.setFont(mh.FB, 9.5); c.drawCentredString(17.5 * mm, y - 2.6 * mm, str(n + 1))
        c.setFont(mh.F, 10.5); c.drawString(23 * mm, y - 2.5 * mm, q)
        ox = 23 * mm; oy = y - 8 * mm
        for j, o in enumerate(opts):
            lab = "abc"[j] + ")  " + o
            if key and j == ans:
                c.setFillColor(colors.HexColor("#0B6E70")); c.setFont(mh.FB, 10)
                tw = c.stringWidth(lab, mh.FB, 10); c.setStrokeColor(colors.HexColor("#0B6E70")); c.setLineWidth(1)
                c.roundRect(ox - 1.5 * mm, oy - 1.6 * mm, tw + 3 * mm, 5.4 * mm, 2.5 * mm, stroke=1, fill=0)
            else:
                c.setFillColor(mh.INK); c.setFont(mh.F, 10)
            c.drawString(ox, oy, lab); ox += 58 * mm
        y -= step
    c.showPage()

cv = canvas.Canvas(os.path.join(OUT, "game-test.pdf"), pagesize=(W, H)); cv.setTitle("Advice Race and Test · Should and be able to"); cv.setAuthor("Imonqulov Baxriddin")
game(cv); test(cv); cv.save()
cv = canvas.Canvas(os.path.join(OUT, "test-key.pdf"), pagesize=(W, H)); cv.setTitle("Test answer key · Should and be able to"); cv.setAuthor("Imonqulov Baxriddin")
test(cv, key=True); cv.save()
print("ok")
