/* Beginner · Extra lesson · Sit down! I have to go! (imperative and have to)
   Made on Thursday 3 December 2026 at the teacher’s request, out of the Beginner plan order
   (the full "Commands" lesson is 20). Slow and simple:
   1) the imperative: verb first (Sit down! Open your book!), Don’t + verb (Don’t run!), Please;
   2) have to for things we must do: I / you / we / they have to + verb, he / she has to + verb,
      I don’t have to…, Do you have to…? — Yes, I do. / No, I don’t. (as chunks).
   Uzbek: buyruq (O’tiring! Yugurmang!), have to = -ishim kerak (Men ishlashim kerak).
   New words: sit down, stand up, open, close, look, listen, come here, be quiet, go, work, help, wash.
   Recycles the extra lesson "I am reading!" (am / is / are + -ing) and lessons 1–3 (numbers, spelling). */
window.LESSON = {
  id: "bimp1",
  title: "Sit down! I have to go!",
  openDate: "2026-12-03",
  openNow: true,
  slides: [
    { t: "cover", tag: "Beginner · Extra lesson", title: "Sit down! I <span class='cy'>have to</span> go!", lead: "Commands and have to · Buyruqlar va “kerak”", chips: [["O’tiring!", "peach"], ["Yugurmang!", "mint"], ["Men borishim kerak.", "skyb"]] },
    { t: "goals", items: [
      ["Give commands", "Sit down! Open your book!", "O’tiring! Kitobingizni oching!"],
      ["Say “don’t”", "Don’t run! Don’t talk!", "Yugurmang! Gaplashmang!"],
      ["Say what I have to do", "I have to go. She has to work.", "Men borishim kerak. U ishlashi kerak."] ] },
    { t: "spot", bg: "yel", title: "Warm-up: what are you doing?", sub: "Last lesson! Pick a card. Answer: “I am …ing.”",
      cards: [{ t: "What are you doing?", uz: "Nima qilyapsiz?" }, { t: "Are you sleeping?", uz: "Uxlayapsizmi?" }, { t: "What is the teacher doing?", uz: "O’qituvchi nima qilyapti?" }, { t: "Are you reading?", uz: "O’qiyapsizmi?" }, { t: "Spell your name.", uz: "Ismingizni harflab ayting." }, { t: "How old are you?", uz: "Yoshingiz nechada?" }] },

    /* ---------- NEW WORDS ---------- */
    { t: "quad", eb: "New words · Yangi so’zlar", title: "Classroom commands (1)", menu: "New words 1", items: [
      { bg: "peach", w: "🪑", label: "sit down = o’tirmoq", en: "Sit down, please.", uz: "O’tiring, iltimos." },
      { bg: "mint", w: "🧍", label: "stand up = turmoq", en: "Stand up!", uz: "Turing!" },
      { bg: "skyb", w: "📖", label: "open = ochmoq", en: "Open your book.", uz: "Kitobingizni oching." },
      { bg: "butter", w: "📕", label: "close = yopmoq", en: "Close the door.", uz: "Eshikni yoping." } ] },
    { t: "quad", eb: "New words · Yangi so’zlar", title: "Classroom commands (2)", menu: "New words 2", items: [
      { bg: "peach", w: "👀", label: "look = qaramoq", en: "Look at the board.", uz: "Doskaga qarang." },
      { bg: "mint", w: "👂", label: "listen = tinglamoq", en: "Listen to me.", uz: "Meni tinglang." },
      { bg: "skyb", w: "👋", label: "come here = bu yerga kelmoq", en: "Come here, please.", uz: "Bu yerga keling, iltimos." },
      { bg: "butter", w: "🤫", label: "be quiet = jim bo’lmoq", en: "Be quiet!", uz: "Jim bo’ling!" } ] },

    /* ---------- IMPERATIVE ---------- */
    { t: "formula", bg: "ink", eb: "Commands · Buyruqlar", title: "Verb first!", menu: "Commands", sub: "Buyruqda “you” aytilmaydi. Fe’l birinchi keladi.", rows: [
      { chips: [["Sit", "mint"], ["down!", "skyb"]], uz: "O’tiring!" },
      { chips: [["Open", "mint"], ["your book!", "skyb"]], uz: "Kitobingizni oching!" },
      { chips: [["Please", "butter"], ["close", "mint"], ["the door.", "skyb"]], uz: "Iltimos, eshikni yoping." } ],
      notes: ["No “you”: ✗ You sit down! → ✓ Sit down!", "please = iltimos"] },
    { t: "cols", eb: "Do it! · Don’t do it!", title: "Yes or don’t?", menu: "Don’t", cols: [
      { bg: "mint", label: "Do it ✓", lc: "g", fs: 40, lines: ["<span class='ca'>Sit</span> down!", "<span class='ca'>Listen</span>!", "<span class='ca'>Open</span> the window!"], uz: "O’tiring! Tinglang! Derazani oching!" },
      { bg: "peach", label: "Don’t do it ✗", lc: "r", fs: 40, lines: ["<span class='cn'>Don’t</span> run!", "<span class='cn'>Don’t</span> talk!", "<span class='cn'>Don’t</span> open the window!"], uz: "Yugurmang! Gaplashmang! Derazani ochmang!" } ],
      notes: ["Don’t = do not", "Don’t + verb"] },
    { t: "examples", eb: "Commands", title: "In class and at home", items: [
      ["<span class='ca'>Look</span> at the board, please.", "Iltimos, doskaga qarang."],
      ["<span class='ca'>Write</span> your name.", "Ismingizni yozing."],
      ["<span class='ca'>Be</span> quiet, please!", "Iltimos, jim bo’ling!"],
      ["<span class='cn'>Don’t</span> eat in class!", "Darsda ovqat yemang!"],
      ["<span class='cn'>Don’t</span> sleep!", "Uxlamang!"],
      ["<span class='ca'>Come</span> here and <span class='ca'>help</span> me!", "Bu yerga keling va menga yordam bering!"] ] },
    { t: "gaps", title: "Do or don’t?", sub: "✓ = do it · ✗ = don’t. Say the full command. Tap to check.", w: 200, fs: 40, rows: [
      ["✓ ___ the door. (open)", "Open"], ["✗ ___ in class! (run)", "Don’t run"], ["✓ ___ down, please. (sit)", "Sit"],
      ["✗ ___ ! (talk)", "Don’t talk"], ["✓ ___ to me. (listen)", "Listen"], ["✗ ___ in class! (sleep)", "Don’t sleep"] ] },
    { t: "spot", bg: "sky", title: "Teacher says!", sub: "Teacher says “Teacher says: stand up!” → do it! No “Teacher says”? → don’t move!", size: 46,
      cards: [{ t: "Stand up!", uz: "Turing!" }, { t: "Sit down!", uz: "O’tiring!" }, { t: "Open your book!", uz: "Kitobni oching!" }, { t: "Close your book!", uz: "Kitobni yoping!" }, { t: "Look at the door!", uz: "Eshikka qarang!" }, { t: "Don’t talk!", uz: "Gaplashmang!" }] },

    /* ---------- HAVE TO ---------- */
    { t: "cols", eb: "Have to · Kerak", title: "I have to go!", menu: "Have to", cols: [
      { bg: "skyb", label: "have to = kerak", lc: "b", fs: 40, lines: ["I <span class='ca'>have to</span> go.", "I <span class='ca'>have to</span> work."], uz: "Men borishim kerak. Men ishlashim kerak." },
      { bg: "butter", label: "Why? · Nega?", fs: 34, lines: ["It’s 8 o’clock!", "I <span class='ca'>have to</span> go to school."], uz: "Soat 8! Maktabga borishim kerak." } ],
      notes: ["have to + verb", "Something we must do · Qilishimiz shart bo’lgan ish"] },
    { t: "formula", bg: "ink", eb: "The rule · Qoida", title: "have to + verb", sub: "I, you, we, they → have to. He, she → has to.", rows: [
      { chips: [["I", "skyb"], ["have to", "peach"], ["work.", "mint"]], uz: "Men ishlashim kerak." },
      { chips: [["You", "skyb"], ["have to", "peach"], ["listen.", "mint"]], uz: "Siz tinglashingiz kerak." },
      { chips: [["She", "skyb"], ["has to", "peach"], ["cook.", "mint"]], uz: "U ovqat pishirishi kerak." } ],
      notes: ["he, she → has to", "✗ She has to cooks → ✓ She has to cook"] },
    { t: "table", eb: "Who + have to", title: "Have to or has to?", head: ["Who · Kim", "have to", "verb", "Uzbek"], rows: [
      ["I", "<b class='ca'>have to</b>", "go", "Men borishim kerak"],
      ["You", "<b class='ca'>have to</b>", "go", "Siz borishingiz kerak"],
      ["He", "<b class='ca'>has to</b>", "go", "U borishi kerak"],
      ["She", "<b class='ca'>has to</b>", "go", "U borishi kerak"],
      ["We", "<b class='ca'>have to</b>", "go", "Biz borishimiz kerak"],
      ["They", "<b class='ca'>have to</b>", "go", "Ular borishlari kerak"] ],
      notes: ["he, she → has", "verb: no -s, no -ing"] },
    { t: "examples", eb: "Have to", title: "Examples", items: [
      ["I <span class='ca'>have to</span> go to school.", "Men maktabga borishim kerak."],
      ["You <span class='ca'>have to</span> listen.", "Siz tinglashingiz kerak."],
      ["My mother <span class='ca'>has to</span> cook.", "Onam ovqat pishirishi kerak."],
      ["Aziz <span class='ca'>has to</span> work today.", "Aziz bugun ishlashi kerak."],
      ["We <span class='ca'>have to</span> wash the car.", "Biz mashinani yuvishimiz kerak."],
      ["They <span class='ca'>have to</span> help their father.", "Ular otasiga yordam berishlari kerak."] ] },
    { t: "gaps", title: "Have to or has to?", sub: "Say the full sentence. Tap to check.", w: 220, fs: 40, rows: [
      ["I ___ go.", "have to"], ["She ___ work.", "has to"], ["You ___ listen.", "have to"],
      ["He ___ cook.", "has to"], ["We ___ help.", "have to"], ["Lola ___ read.", "has to"] ] },
    { t: "cols", eb: "Don’t have to · Shart emas", title: "I don’t have to go!", cols: [
      { bg: "mint", label: "have to = kerak", lc: "g", fs: 36, lines: ["On Monday I <span class='ca'>have to</span>", "go to school."], uz: "Dushanba kuni maktabga borishim kerak." },
      { bg: "peach", label: "don’t have to = shart emas", lc: "r", fs: 36, lines: ["On Sunday I <span class='cn'>don’t have to</span>", "go to school. 😊"], uz: "Yakshanba kuni maktabga borishim shart emas." } ],
      notes: ["I don’t have to = men … shart emas", "she doesn’t have to"] },
    { t: "cols", eb: "Questions · So’roq", title: "Do you have to…?", cols: [
      { bg: "skyb", label: "Question", lc: "b", fs: 36, lines: ["<span class='cw'>Do</span> you have to work?", "<span class='cw'>Do</span> you have to go?"], uz: "Ishlashingiz kerakmi? Borishingiz kerakmi?" },
      { bg: "mint", label: "Yes · Ha", lc: "g", fs: 36, lines: ["Yes, I <span class='ca'>do</span>."] },
      { bg: "peach", label: "No · Yo’q", lc: "r", fs: 36, lines: ["No, I <span class='cn'>don’t</span>."] } ],
      notes: ["Do you have to…? = …ishingiz kerakmi?"] },
    { t: "cols", eb: "Be careful! · Ehtiyot bo’ling!", title: "Common mistakes", menu: "Common mistakes", cols: [
      { bg: "peach", label: "Wrong ✗", lc: "r", fs: 36, lines: ["<span class='cn'>You sit</span> down!", "<span class='cn'>No</span> run!", "She <span class='cn'>have to</span> work.", "I have to <span class='cn'>going</span>."] },
      { bg: "mint", label: "Right ✓", lc: "g", fs: 36, lines: ["<span class='ca'>Sit</span> down!", "<span class='ca'>Don’t</span> run!", "She <span class='ca'>has to</span> work.", "I have to <span class='ca'>go</span>."], uz: "Buyruq: fe’l birinchi. U → has to." } ] },

    /* ---------- PRACTICE ---------- */
    { t: "quiz", bg: "yel", kind: "uz", title: "Quiz: say it in English", sub: "Students answer first. Tap to reveal.", rows: [
      ["O’tiring, iltimos.", "Sit down, please."],
      ["Yugurmang!", "Don’t run!"],
      ["Kitobingizni oching.", "Open your book."],
      ["Men ishlashim kerak.", "I have to work."],
      ["U ovqat pishirishi kerak.", "She has to cook."] ] },
    { t: "quiz", kind: "fix", title: "Find the mistake", sub: "Shout “Stop!” at the mistake. Tap to fix.", rows: [
      ["You open the door!", "Open the door!"],
      ["No talk!", "Don’t talk!"],
      ["He have to go.", "He has to go."],
      ["I have to working.", "I have to work."] ] },
    { t: "spot", bg: "sky", title: "Be the teacher!", sub: "Pick a card. Give a command to the class. The class does it!", size: 48,
      cards: ["Stand up…", "Open…", "Look at…", "Don’t…", "Come here…", "Close…"] },
    { t: "spot", bg: "yel", title: "What do you have to do?", sub: "Pick a card. Say a sentence with “I have to…” or “I don’t have to…”.", size: 46,
      cards: [{ t: "Today I have to…", uz: "Bugun men … kerak" }, { t: "On Sunday I don’t have to…", uz: "Yakshanba … shart emas" }, { t: "At home I have to…", uz: "Uyda men … kerak" }, { t: "My mother has to…", uz: "Onam … kerak" }, { t: "In class we have to…", uz: "Darsda biz … kerak" }, { t: "Do you have to work?", uz: "Ishlashingiz kerakmi?" }] },

    /* ---------- GAMES ---------- */
    { t: "game", g: "mime", bg: "sky" },
    { t: "game", g: "board" },
    { t: "game", g: "wheel", bg: "sky" },
    { t: "game", g: "build" },
    { t: "game", g: "auction", bg: "ink" },
    { t: "check", items: ["give commands: Sit down! Open your book!", "say don’t: Don’t run!", "say please", "say what I have to do: I have to go.", "use has to: She has to work.", "say I don’t have to and ask Do you have to…?"] },
    { t: "bye", chips: [["Sit down!", "peach"], ["Don’t run!", "mint"], ["I have to go!", "skyb"]] }
  ],
  games: {
    mime: [
      { cue: "the teacher says: “Stand up!” (stand up)", say: "Stand up!" },
      { cue: "show the class: sit down", say: "Sit down!" },
      { cue: "show the class: open your book", say: "Open your book!" },
      { cue: "show the class: close the door", say: "Close the door!" },
      { cue: "show the class: be quiet (finger on lips)", say: "Be quiet!" },
      { cue: "show the class: listen (hand at your ear)", say: "Listen!" },
      { cue: "show the class: come here (wave)", say: "Come here!" },
      { cue: "show the class: don’t run (stop sign + run)", say: "Don’t run!" },
      { cue: "show the class: don’t eat (shake your head + eat)", say: "Don’t eat!" },
      { cue: "look at your watch, then run to the door", say: "I have to go!" },
      { cue: "you are tired, but you work on a computer", say: "I have to work!" },
      { cue: "you wash a car", say: "I have to wash the car!" }
    ],
    board: [
      { cat: "Commands", qs: [["“O’tiring!”", "Sit down!"], ["“Kitobingizni oching!”", "Open your book!"], ["“Jim bo’ling!”", "Be quiet!"]] },
      { cat: "Don’t", qs: [["“Yugurmang!”", "Don’t run!"], ["“Gaplashmang!”", "Don’t talk!"], ["Make it NO: Open the window!", "Don’t open the window!"]] },
      { cat: "have / has", qs: [["I ___ to go.", "have"], ["She ___ to work.", "has"], ["We ___ to help.", "have"]] },
      { cat: "New words", qs: [["“turmoq”", "stand up"], ["“tinglamoq” · “qaramoq”", "listen · look"], ["“yopmoq” · “ochmoq”", "close · open"]] },
      { cat: "Fix it", qs: [["You sit down!", "Sit down!"], ["No talk!", "Don’t talk!"], ["He have to go.", "He has to go."]] },
      { cat: "Translate", qs: [["Men borishim kerak.", "I have to go."], ["U ishlashi kerak.", "He / She has to work."], ["Yakshanba kuni ishlashim shart emas.", "On Sunday I don’t have to work."]] }
    ],
    wheel: [
      { name: "Teacher", tasks: ["Tell the class: stand up!", "Tell the class: sit down!", "Tell a friend: open your book!", "Tell the class: be quiet!"] },
      { name: "Don’t!", tasks: ["Say: don’t run!", "Say: don’t talk!", "Say: don’t sleep!", "Say: don’t eat in class!"] },
      { name: "Please", tasks: ["Ask a friend: close the door, please.", "Ask the teacher: come here, please.", "Ask a friend: look at me, please.", "Ask a friend: listen, please."] },
      { name: "I have to", tasks: ["Say 2 things you have to do today.", "Say: I have to go!", "Say what you have to do at home.", "Say what you have to do in class."] },
      { name: "He / She has to", tasks: ["Say what your mother has to do.", "Say what your father has to do.", "Say what the teacher has to do.", "Say: My friend has to…"] },
      { name: "Uzbek → English", tasks: ["O’tiring!", "Yugurmang!", "Men ishlashim kerak.", "U ovqat pishirishi kerak."] }
    ],
    build: [
      { w: ["Sit","down","please"], e: "." },
      { w: ["Open","your","book"], e: "!" },
      { w: ["Don’t","run"], e: "!" },
      { w: ["Look","at","the","board"], e: "." },
      { w: ["I","have","to","go"], e: "." },
      { w: ["She","has","to","work"], e: "." },
      { w: ["We","have","to","help"], e: "." },
      { w: ["Do","you","have","to","work"], e: "?" }
    ],
    auction: [
      { s: "Sit down, please.", ok: true },
      { s: "You open the door!", ok: false, fix: "Open the door!" },
      { s: "Don’t run!", ok: true },
      { s: "No talk!", ok: false, fix: "Don’t talk!" },
      { s: "I have to go.", ok: true },
      { s: "She have to work.", ok: false, fix: "She has to work." },
      { s: "He has to cook.", ok: true },
      { s: "I have to going.", ok: false, fix: "I have to go." },
      { s: "Do you have to work? Yes, I do.", ok: true },
      { s: "We has to help.", ok: false, fix: "We have to help." }
    ]
  }
};
