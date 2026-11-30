/* Beginner · Extra lesson · I am reading! (present continuous)
   Made on Monday 30 November 2026 at the teacher’s request, out of the Beginner plan order
   (the full lessons are 31 and 32 in March). So it is slow and simple: am / is / are + verb-ing for what is
   happening now (I am reading. She is cooking.), -ing spelling, What are you doing? and
   Are you …ing? — Yes, I am. / No, I’m not. as chunks. Uzbek: -yap- (o’qiyapman, o’qiyapti).
   New words: read, write, eat, drink, sleep, play, cook, run, now.
   Recycles lessons 1–3: What’s your name? How are you? How old are you? spelling, numbers 11–20. */
window.LESSON = {
  id: "bpc1",
  title: "I am reading!",
  openDate: "2026-11-30",
  openNow: true,
  slides: [
    { t: "cover", tag: "Beginner · Extra lesson", title: "I am <span class='cy'>reading!</span>", lead: "am / is / are + -ing · Hozir nima qilyapsiz?", chips: [["Men o’qiyapman.", "peach"], ["U uxlayapti.", "mint"], ["Nima qilyapsiz?", "skyb"]] },
    { t: "goals", items: [
      ["Say what I am doing now", "I am reading.", "Men o’qiyapman."],
      ["Say what he or she is doing", "She is cooking.", "U ovqat pishiryapti."],
      ["Ask: What are you doing?", "What are you doing? — I am eating.", "Nima qilyapsiz? — Ovqat yeyapman."] ] },
    { t: "spot", bg: "yel", title: "Warm-up: hello again!", sub: "Lessons 1–3! Pick a card. Answer in English.",
      cards: [{ t: "What’s your name?", uz: "Ismingiz nima?" }, { t: "How are you?", uz: "Ahvolingiz qanday?" }, { t: "How old are you?", uz: "Yoshingiz nechada?" }, { t: "Spell your name.", uz: "Ismingizni harflab ayting." }, { t: "Count 11 → 20.", uz: "11 dan 20 gacha sanang." }, { t: "Good morning!", uz: "Xayrli tong!" }] },

    /* ---------- NEW WORDS ---------- */
    { t: "quad", eb: "New words · Yangi so’zlar", title: "Action words (1)", menu: "New words 1", items: [
      { bg: "peach", w: "📖", label: "read = o’qimoq", en: "I am reading.", uz: "Men o’qiyapman." },
      { bg: "mint", w: "✍️", label: "write = yozmoq", en: "I am writing.", uz: "Men yozyapman." },
      { bg: "skyb", w: "🍎", label: "eat = yemoq", en: "I am eating.", uz: "Men ovqat yeyapman." },
      { bg: "butter", w: "☕", label: "drink = ichmoq", en: "I am drinking tea.", uz: "Men choy ichyapman." } ] },
    { t: "quad", eb: "New words · Yangi so’zlar", title: "Action words (2)", menu: "New words 2", items: [
      { bg: "peach", w: "😴", label: "sleep = uxlamoq", en: "He is sleeping.", uz: "U uxlayapti." },
      { bg: "mint", w: "⚽", label: "play = o’ynamoq", en: "He is playing football.", uz: "U futbol o’ynayapti." },
      { bg: "skyb", w: "🍳", label: "cook = ovqat pishirmoq", en: "She is cooking.", uz: "U ovqat pishiryapti." },
      { bg: "butter", w: "🏃", label: "run = yugurmoq", en: "She is running.", uz: "U yuguryapti." } ] },

    /* ---------- THE RULE ---------- */
    { t: "cols", eb: "When do we use it?", title: "Now! · Hozir!", menu: "When do we use it?", cols: [
      { bg: "mint", label: "Now · Hozir", lc: "g", fs: 40, lines: ["I <span class='ca'>am reading</span> now."], uz: "Hozir, aynan shu paytda bo’layotgan ish. Men hozir o’qiyapman." },
      { bg: "skyb", label: "Look! · Qarang!", lc: "b", fs: 40, lines: ["Look! He <span class='ca'>is running</span>!"], uz: "Ko’rib turgan ishimiz. Qarang! U yuguryapti!" } ],
      notes: ["now = hozir", "Uzbek: -yap- (o’qi-yap-man)"] },
    { t: "formula", bg: "ink", eb: "The rule · Qoida", title: "I am + verb-ing", sub: "Ikki qism kerak: am / is / are + fe’l-ing. O’zbekchada: -yap-.", rows: [
      { chips: [["I", "skyb"], ["am", "peach"], ["reading.", "mint"]], uz: "Men o’qiyapman." },
      { chips: [["You", "skyb"], ["are", "peach"], ["reading.", "mint"]], uz: "Siz o’qiyapsiz." },
      { chips: [["She", "skyb"], ["is", "peach"], ["reading.", "mint"]], uz: "U o’qiyapti." } ],
      notes: ["I → am", "you → are", "he, she → is"] },
    { t: "table", eb: "Who + am / is / are", title: "Am, is or are?", head: ["Who · Kim", "to be", "verb-ing", "Uzbek"], rows: [
      ["I", "<b class='ca'>am</b>", "reading", "Men o’qiyapman"],
      ["You", "<b class='ca'>are</b>", "reading", "Siz o’qiyapsiz"],
      ["He", "<b class='ca'>is</b>", "reading", "U o’qiyapti"],
      ["She", "<b class='ca'>is</b>", "reading", "U o’qiyapti"],
      ["We", "<b class='ca'>are</b>", "reading", "Biz o’qiyapmiz"],
      ["They", "<b class='ca'>are</b>", "reading", "Ular o’qishyapti"] ],
      notes: ["I am = I’m", "he is = he’s · she is = she’s"] },
    { t: "cols", eb: "Spelling", title: "How to add -ing", cols: [
      { bg: "mint", label: "+ ing", lc: "g", fs: 40, lines: ["read → reading", "eat → eating", "play → playing", "cook → cooking"], uz: "Ko’p fe’llar: shunchaki -ing qo’shamiz." },
      { bg: "butter", label: "Be careful!", fs: 40, lines: ["write → writing", "run → running"], uz: "write: e tushib qoladi. run: n ikkita bo’ladi." } ] },
    { t: "examples", eb: "Positive", title: "Examples", items: [
      ["I <span class='ca'>am reading</span> a book.", "Men kitob o’qiyapman."],
      ["You <span class='ca'>are writing</span>.", "Siz yozyapsiz."],
      ["Aziz <span class='ca'>is eating</span> plov.", "Aziz palov yeyapti."],
      ["Lola <span class='ca'>is drinking</span> tea.", "Lola choy ichyapti."],
      ["The baby <span class='ca'>is sleeping</span>.", "Chaqaloq uxlayapti."],
      ["My mother <span class='ca'>is cooking</span>.", "Onam ovqat pishiryapti."] ] },
    { t: "gaps", title: "Am, is or are?", sub: "Say the full sentence. Tap to check.", w: 180, fs: 40, rows: [
      ["I ___ reading.", "am"], ["You ___ eating.", "are"], ["She ___ sleeping.", "is"],
      ["He ___ running.", "is"], ["Lola ___ cooking.", "is"], ["I ___ drinking tea.", "am"] ] },
    { t: "gaps", title: "Add -ing", sub: "Tap to check.", w: 260, fs: 40, rows: [
      ["read → ___", "reading"], ["eat → ___", "eating"], ["play → ___", "playing"],
      ["sleep → ___", "sleeping"], ["write → ___", "writing"], ["run → ___", "running"] ] },
    { t: "spot", bg: "sky", title: "Look at the teacher!", sub: "The teacher acts. You say: “You are eating!”", size: 50,
      cards: [{ t: "eating", uz: "yeyapti" }, { t: "drinking", uz: "ichyapti" }, { t: "sleeping", uz: "uxlayapti" }, { t: "writing", uz: "yozyapti" }, { t: "reading", uz: "o’qiyapti" }, { t: "running", uz: "yuguryapti" }] },

    /* ---------- QUESTIONS ---------- */
    { t: "formula", bg: "ink", eb: "Questions · So’roq", title: "What are you doing?", sub: "Nima qilyapsiz? — Javob: I am …ing.", rows: [
      { chips: [["What", "butter"], ["are", "peach"], ["you", "skyb"], ["doing?", "mint"]], uz: "Nima qilyapsiz?" },
      { chips: [["I", "skyb"], ["am", "peach"], ["reading.", "mint"]], uz: "Men o’qiyapman." },
      { chips: [["What", "butter"], ["is", "peach"], ["she", "skyb"], ["doing?", "mint"]], uz: "U nima qilyapti?" } ],
      notes: ["What are you doing? = Nima qilyapsiz?"] },
    { t: "cols", eb: "Short answers · Qisqa javoblar", title: "Yes, I am. No, I’m not.", cols: [
      { bg: "skyb", label: "Question", lc: "b", fs: 40, lines: ["<span class='cw'>Are</span> you reading?", "<span class='cw'>Is</span> she cooking?"], uz: "…yapsizmi? …yaptimi?" },
      { bg: "mint", label: "Yes · Ha", lc: "g", fs: 40, lines: ["Yes, I <span class='ca'>am</span>.", "Yes, she <span class='ca'>is</span>."] },
      { bg: "peach", label: "No · Yo’q", lc: "r", fs: 40, lines: ["No, I<span class='cn'>’m not</span>.", "No, she <span class='cn'>isn’t</span>."] } ],
      notes: ["Never: “Yes, I’m.”"] },
    { t: "examples", eb: "Questions", title: "Ask and answer", items: [
      ["<span class='cw'>What are you doing?</span> — I am eating.", "Nima qilyapsiz? — Ovqat yeyapman."],
      ["<span class='cw'>What is he doing?</span> — He is playing.", "U nima qilyapti? — U o’ynayapti."],
      ["<span class='cw'>Are you reading?</span> — Yes, I am.", "O’qiyapsizmi? — Ha."],
      ["<span class='cw'>Is she sleeping?</span> — No, she isn’t.", "U uxlayaptimi? — Yo’q."] ] },
    { t: "cols", eb: "Be careful! · Ehtiyot bo’ling!", title: "Two parts!", menu: "Common mistakes", cols: [
      { bg: "peach", label: "Wrong ✗", lc: "r", fs: 40, lines: ["I <span class='cn'>reading</span>.", "She <span class='cn'>is read</span>.", "He <span class='cn'>are</span> playing."] },
      { bg: "mint", label: "Right ✓", lc: "g", fs: 40, lines: ["I <span class='ca'>am reading</span>.", "She <span class='ca'>is reading</span>.", "He <span class='ca'>is</span> playing."], uz: "am / is / are va -ing: ikkalasi ham kerak!" } ] },

    /* ---------- PRACTICE ---------- */
    { t: "quiz", bg: "yel", kind: "uz", title: "Quiz: say it in English", sub: "Students answer first. Tap to reveal.", rows: [
      ["Men o’qiyapman.", "I am reading."],
      ["U uxlayapti.", "He / She is sleeping."],
      ["Aziz futbol o’ynayapti.", "Aziz is playing football."],
      ["Nima qilyapsiz?", "What are you doing?"] ] },
    { t: "quiz", kind: "fix", title: "Find the mistake", sub: "Shout “Stop!” at the mistake. Tap to fix.", rows: [
      ["I eating.", "I am eating."],
      ["She is cook.", "She is cooking."],
      ["You is reading.", "You are reading."],
      ["He am running.", "He is running."] ] },
    { t: "spot", bg: "sky", title: "Right now…", sub: "Pick a card. Say a sentence.", size: 52,
      cards: ["Right now I am…", "My teacher is…", "My friend is…", "My mother is…", "What are you doing?", "Are you sleeping?"] },
    { t: "spot", bg: "yel", title: "Act and guess", sub: "Pairs. A acts. B asks: “Are you eating?” A: “Yes, I am!” or “No, I’m not.” Then change!", size: 46,
      cards: [{ t: "eating plov", uz: "palov yeyapman" }, { t: "drinking tea", uz: "choy ichyapman" }, { t: "reading a book", uz: "kitob o’qiyapman" }, { t: "playing football", uz: "futbol o’ynayapman" }, { t: "cooking", uz: "ovqat pishiryapman" }, { t: "running", uz: "yuguryapman" }] },

    /* ---------- GAMES ---------- */
    { t: "game", g: "mime", bg: "sky" },
    { t: "game", g: "board" },
    { t: "game", g: "wheel", bg: "sky" },
    { t: "game", g: "build" },
    { t: "game", g: "auction", bg: "ink" },
    { t: "check", items: ["say what I am doing: I am reading.", "say what he or she is doing: She is cooking.", "use am, is, are", "add -ing: reading, writing, running", "ask: What are you doing?", "answer: Yes, I am. / No, I’m not."] },
    { t: "bye", chips: [["I am …ing.", "peach"], ["She is …ing.", "mint"], ["What are you doing?", "skyb"]] }
  ],
  games: {
    mime: [
      { cue: "eat an apple", say: "You are eating!" },
      { cue: "drink tea", say: "You are drinking tea!" },
      { cue: "sleep", say: "You are sleeping!" },
      { cue: "read a book", say: "You are reading!" },
      { cue: "write", say: "You are writing!" },
      { cue: "run", say: "You are running!" },
      { cue: "play football", say: "You are playing football!" },
      { cue: "cook plov", say: "You are cooking!" },
      { cue: "eat plov", say: "You are eating plov!" },
      { cue: "drink water", say: "You are drinking water!" },
      { cue: "play the piano", say: "You are playing the piano!" },
      { cue: "write your name", say: "You are writing your name!" }
    ],
    board: [
      { cat: "am / is / are", qs: [["I ___ reading.", "am"], ["She ___ eating.", "is"], ["You ___ sleeping.", "are"]] },
      { cat: "-ing", qs: [["read →", "reading"], ["play →", "playing"], ["write → · run →", "writing · running"]] },
      { cat: "New words", qs: [["“o’qimoq”", "read"], ["“uxlamoq” · “yugurmoq”", "sleep · run"], ["“ovqat pishirmoq” · “ichmoq”", "cook · drink"]] },
      { cat: "Questions", qs: [["“Nima qilyapsiz?”", "What are you doing?"], ["Are you reading? (yes)", "Yes, I am."], ["Is he sleeping? (no)", "No, he isn’t."]] },
      { cat: "Fix it", qs: [["I eating.", "I am eating."], ["She is cook.", "She is cooking."], ["He are running.", "He is running."]] },
      { cat: "Translate", qs: [["Men choy ichyapman.", "I am drinking tea."], ["U palov yeyapti.", "He / She is eating plov."], ["Aziz futbol o’ynayapti.", "Aziz is playing football."]] }
    ],
    wheel: [
      { name: "Me", tasks: ["Say what you are doing now.", "Act eating. Say it!", "Act sleeping. Say it!", "Act reading. Say it!"] },
      { name: "The teacher", tasks: ["The teacher acts. Say: “You are …!”", "Say: “The teacher is …”", "Ask the teacher: “What are you doing?”", "Ask the teacher: “Are you reading?”"] },
      { name: "Friends", tasks: ["Point at a friend. Say: “He / She is …”", "Ask a friend: “What are you doing?”", "Ask a friend: “Are you writing?”", "Say 2 things your friends are doing."] },
      { name: "-ing", tasks: ["read → ?", "eat → ? · drink → ?", "write → ?", "run → ?"] },
      { name: "Uzbek → English", tasks: ["Men o’qiyapman.", "U uxlayapti.", "Nima qilyapsiz?", "Men choy ichyapman."] },
      { name: "Act it!", tasks: ["Act cooking. Your team says it.", "Act running. Your team says it.", "Act playing football. Your team says it.", "Act drinking tea. Your team says it."] }
    ],
    build: [
      { w: ["I","am","reading"], e: "." },
      { w: ["She","is","eating","plov"], e: "." },
      { w: ["What","are","you","doing"], e: "?" },
      { w: ["He","is","playing","football"], e: "." },
      { w: ["Are","you","sleeping"], e: "?" },
      { w: ["My","mother","is","cooking"], e: "." },
      { w: ["You","are","writing"], e: "." },
      { w: ["Lola","is","drinking","tea"], e: "." }
    ],
    auction: [
      { s: "I am reading.", ok: true },
      { s: "She eating.", ok: false, fix: "She is eating." },
      { s: "He is running.", ok: true },
      { s: "You is writing.", ok: false, fix: "You are writing." },
      { s: "What are you doing?", ok: true },
      { s: "I am drink tea.", ok: false, fix: "I am drinking tea." },
      { s: "Aziz is playing football.", ok: true },
      { s: "She are sleeping.", ok: false, fix: "She is sleeping." },
      { s: "Are you cooking? Yes, I am.", ok: true },
      { s: "Is he eating? Yes, he’s.", ok: false, fix: "Is he eating? Yes, he is." }
    ]
  }
};
