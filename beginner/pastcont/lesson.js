/* Beginner · Extra lesson · I was sleeping! (past continuous)
   Made on Monday 7 December 2026 at the teacher’s request, out of the Beginner plan order.
   Slow and simple, built on the extra lesson "I am reading!" (am / is / are + -ing):
   1) was / were + verb-ing: I / he / she / it was, you / we / they were;
   2) a time in the past: at 8 o’clock yesterday, last night, this morning;
   3) negative wasn’t / weren’t; questions Were you…? Was he…? — Yes, I was. / No, I wasn’t.;
   4) What were you doing at…?
   Uzbek: was / were + -ing = …yotgan edim (Men uxlayotgan edim).
   Words: sleep, eat, read, watch TV, cook, play, work, walk, drink, write. */
window.LESSON = {
  id: "bpcont1",
  title: "I was sleeping! (past continuous)",
  openDate: "2026-12-07",
  openNow: true,
  slides: [
    { t: "cover", tag: "Beginner · Extra lesson", title: "I <span class='cy'>was</span> sleeping!", lead: "Past continuous · O’tgan davomli zamon", chips: [["Men uxlayotgan edim.", "peach"], ["Ular o’ynayotgan edi.", "mint"], ["Nima qilayotgan edingiz?", "skyb"]] },
    { t: "goals", items: [
      ["Say what I was doing", "At 8 o’clock I was eating.", "Soat 8 da men ovqat yeyayotgan edim."],
      ["Use was and were", "She was cooking. They were playing.", "U ovqat pishirayotgan edi. Ular o’ynayotgan edi."],
      ["Ask “What were you doing?”", "What were you doing last night?", "Kecha kechqurun nima qilayotgan edingiz?"] ] },
    { t: "spot", bg: "yel", title: "Warm-up: what are you doing NOW?", sub: "Remember! Pick a card. Answer: “I am …ing.”",
      cards: [{ t: "What are you doing now?", uz: "Hozir nima qilyapsiz?" }, { t: "Are you sleeping?", uz: "Uxlayapsizmi?" }, { t: "What is the teacher doing?", uz: "O’qituvchi nima qilyapti?" }, { t: "Are you writing?", uz: "Yozyapsizmi?" }, { t: "Stand up!", uz: "Turing!" }, { t: "What do you have to do today?", uz: "Bugun nima qilishingiz kerak?" }] },

    /* ---------- NOW → THEN ---------- */
    { t: "cols", eb: "Now and then · Hozir va o’shanda", title: "am → was, are → were", menu: "Now and then", cols: [
      { bg: "mint", label: "Now · Hozir", lc: "g", fs: 40, lines: ["I <span class='ca'>am</span> reading.", "They <span class='ca'>are</span> playing."], uz: "Men o’qiyapman. Ular o’ynayapti." },
      { bg: "peach", label: "Yesterday at 8 · Kecha soat 8 da", lc: "r", fs: 40, lines: ["I <span class='ca'>was</span> reading.", "They <span class='ca'>were</span> playing."], uz: "Men o’qiyotgan edim. Ular o’ynayotgan edi." } ],
      notes: ["am / is → was", "are → were"] },
    { t: "quad", eb: "Words · So’zlar", title: "What were they doing?", menu: "Words", items: [
      { bg: "peach", w: "😴", label: "sleep → sleeping", en: "He was sleeping.", uz: "U uxlayotgan edi." },
      { bg: "mint", w: "🍽️", label: "eat → eating", en: "We were eating.", uz: "Biz ovqat yeyayotgan edik." },
      { bg: "skyb", w: "📺", label: "watch TV → watching TV", en: "She was watching TV.", uz: "U televizor ko’rayotgan edi." },
      { bg: "butter", w: "⚽", label: "play → playing", en: "They were playing football.", uz: "Ular futbol o’ynayotgan edi." } ] },
    { t: "quad", eb: "Words · So’zlar", title: "More -ing words", items: [
      { bg: "peach", w: "🍳", label: "cook → cooking", en: "My mother was cooking.", uz: "Onam ovqat pishirayotgan edi." },
      { bg: "mint", w: "📖", label: "read → reading", en: "I was reading a book.", uz: "Men kitob o’qiyotgan edim." },
      { bg: "skyb", w: "🚶", label: "walk → walking", en: "You were walking.", uz: "Siz yurayotgan edingiz." },
      { bg: "butter", w: "✍️", label: "write → writing", en: "He was writing.", uz: "U yozayotgan edi." } ] },

    /* ---------- THE RULE ---------- */
    { t: "formula", bg: "ink", eb: "The rule · Qoida", title: "was / were + verb-ing", menu: "The rule", sub: "A time in the past: at 8 o’clock yesterday, last night, this morning.", rows: [
      { chips: [["I", "skyb"], ["was", "peach"], ["sleeping.", "mint"]], uz: "Men uxlayotgan edim." },
      { chips: [["She", "skyb"], ["was", "peach"], ["cooking.", "mint"]], uz: "U ovqat pishirayotgan edi." },
      { chips: [["They", "skyb"], ["were", "peach"], ["playing.", "mint"]], uz: "Ular o’ynayotgan edi." } ],
      notes: ["I, he, she, it → was", "you, we, they → were"] },
    { t: "table", eb: "Who + was / were", title: "Was or were?", head: ["Who · Kim", "was / were", "verb-ing", "Uzbek"], rows: [
      ["I", "<b class='ca'>was</b>", "eating", "Men yeyayotgan edim"],
      ["You", "<b class='ca'>were</b>", "eating", "Siz yeyayotgan edingiz"],
      ["He", "<b class='ca'>was</b>", "eating", "U yeyayotgan edi"],
      ["She", "<b class='ca'>was</b>", "eating", "U yeyayotgan edi"],
      ["We", "<b class='ca'>were</b>", "eating", "Biz yeyayotgan edik"],
      ["They", "<b class='ca'>were</b>", "eating", "Ular yeyayotgan edi"] ],
      notes: ["I, he, she → was", "you, we, they → were"] },
    { t: "examples", eb: "Examples", title: "At 8 o’clock yesterday…", items: [
      ["I <span class='ca'>was sleeping</span>.", "Men uxlayotgan edim."],
      ["My father <span class='ca'>was working</span>.", "Otam ishlayotgan edi."],
      ["My mother <span class='ca'>was cooking</span> plov.", "Onam palov pishirayotgan edi."],
      ["Aziz <span class='ca'>was watching</span> TV.", "Aziz televizor ko’rayotgan edi."],
      ["We <span class='ca'>were eating</span> breakfast.", "Biz nonushta qilayotgan edik."],
      ["The children <span class='ca'>were playing</span>.", "Bolalar o’ynayotgan edi."] ] },
    { t: "gaps", title: "Was or were?", sub: "Say the full sentence. Tap to check.", w: 180, fs: 40, rows: [
      ["I ___ reading.", "was"], ["They ___ playing.", "were"], ["She ___ cooking.", "was"],
      ["We ___ eating.", "were"], ["He ___ sleeping.", "was"], ["You ___ walking.", "were"] ] },
    { t: "gaps", title: "Make the -ing word", sub: "was / were + verb-ing. Tap to check.", w: 280, fs: 38, rows: [
      ["I was ___ (sleep).", "sleeping"], ["She was ___ (cook).", "cooking"], ["They were ___ (play).", "playing"],
      ["He was ___ (watch) TV.", "watching"], ["We were ___ (eat).", "eating"], ["Lola was ___ (read).", "reading"] ] },
    { t: "spot", bg: "sky", title: "Yesterday at 8 o’clock…", sub: "Pick a card. Say: “He / She / They was / were …ing.”", size: 70,
      cards: [{ t: "😴", uz: "Aziz" }, { t: "🍳", uz: "my mother" }, { t: "📺", uz: "Lola" }, { t: "⚽", uz: "the boys" }, { t: "📖", uz: "I" }, { t: "🍽️", uz: "we" }] },

    /* ---------- NEGATIVE ---------- */
    { t: "cols", eb: "No · Inkor", title: "wasn’t / weren’t", menu: "Negative", cols: [
      { bg: "mint", label: "Yes ✓", lc: "g", fs: 38, lines: ["I <span class='ca'>was</span> sleeping.", "They <span class='ca'>were</span> playing."], uz: "Men uxlayotgan edim. Ular o’ynayotgan edi." },
      { bg: "peach", label: "No ✗", lc: "r", fs: 38, lines: ["I <span class='cn'>wasn’t</span> sleeping.", "They <span class='cn'>weren’t</span> playing."], uz: "Men uxlayotgan emas edim. Ular o’ynayotgan emas edi." } ],
      notes: ["wasn’t = was not", "weren’t = were not"] },
    { t: "gaps", title: "wasn’t or weren’t?", sub: "Say the full sentence. Tap to check.", w: 220, fs: 40, rows: [
      ["I ___ working.", "wasn’t"], ["They ___ sleeping.", "weren’t"], ["She ___ reading.", "wasn’t"],
      ["We ___ playing.", "weren’t"], ["He ___ eating.", "wasn’t"], ["You ___ listening!", "weren’t"] ] },

    /* ---------- QUESTIONS ---------- */
    { t: "cols", eb: "Questions · So’roq", title: "Were you sleeping?", menu: "Questions", cols: [
      { bg: "skyb", label: "Question", lc: "b", fs: 34, lines: ["<span class='cw'>Were</span> you sleeping?", "<span class='cw'>Was</span> she cooking?", "<span class='cw'>Were</span> they playing?"], uz: "Uxlayotgan edingizmi?" },
      { bg: "mint", label: "Yes · Ha", lc: "g", fs: 34, lines: ["Yes, I <span class='ca'>was</span>.", "Yes, she <span class='ca'>was</span>.", "Yes, they <span class='ca'>were</span>."] },
      { bg: "peach", label: "No · Yo’q", lc: "r", fs: 34, lines: ["No, I <span class='cn'>wasn’t</span>.", "No, she <span class='cn'>wasn’t</span>.", "No, they <span class='cn'>weren’t</span>."] } ],
      notes: ["Was / Were goes first", "Was / Were birinchi keladi"] },
    { t: "examples", eb: "What were you doing?", title: "Nima qilayotgan edingiz?", items: [
      ["<span class='cw'>What were</span> you doing at 8 o’clock?", "Soat 8 da nima qilayotgan edingiz?"],
      ["I <span class='ca'>was eating</span> breakfast.", "Men nonushta qilayotgan edim."],
      ["<span class='cw'>What was</span> your mother doing?", "Onangiz nima qilayotgan edi?"],
      ["She <span class='ca'>was cooking</span>.", "U ovqat pishirayotgan edi."],
      ["<span class='cw'>What were</span> they doing last night?", "Kecha kechqurun ular nima qilayotgan edi?"],
      ["They <span class='ca'>were watching</span> TV.", "Ular televizor ko’rayotgan edi."] ] },
    { t: "cols", eb: "Be careful! · Ehtiyot bo’ling!", title: "Common mistakes", menu: "Common mistakes", cols: [
      { bg: "peach", label: "Wrong ✗", lc: "r", fs: 36, lines: ["I <span class='cn'>were</span> sleeping.", "They <span class='cn'>was</span> playing.", "She was <span class='cn'>cook</span>.", "I <span class='cn'>sleeping</span> at 8."] },
      { bg: "mint", label: "Right ✓", lc: "g", fs: 36, lines: ["I <span class='ca'>was</span> sleeping.", "They <span class='ca'>were</span> playing.", "She was <span class='ca'>cooking</span>.", "I <span class='ca'>was sleeping</span> at 8."], uz: "was / were + -ing: ikkalasi ham kerak!" } ] },

    /* ---------- PRACTICE ---------- */
    { t: "quiz", bg: "yel", kind: "uz", title: "Quiz: say it in English", sub: "Students answer first. Tap to reveal.", rows: [
      ["Men uxlayotgan edim.", "I was sleeping."],
      ["Ular futbol o’ynayotgan edi.", "They were playing football."],
      ["Onam ovqat pishirayotgan edi.", "My mother was cooking."],
      ["Biz televizor ko’rayotgan emas edik.", "We weren’t watching TV."],
      ["Siz o’qiyotgan edingizmi?", "Were you reading?"] ] },
    { t: "quiz", kind: "fix", title: "Find the mistake", sub: "Shout “Stop!” at the mistake. Tap to fix.", rows: [
      ["I were eating.", "I was eating."],
      ["They was sleeping.", "They were sleeping."],
      ["He was read.", "He was reading."],
      ["Was they playing?", "Were they playing?"] ] },
    { t: "spot", bg: "sky", title: "What were you doing?", sub: "Pick a card. A asks: “What were you doing…?” B answers: “I was …ing.”", size: 44,
      cards: [{ t: "at 7 o’clock this morning?", uz: "bugun ertalab soat 7 da" }, { t: "at 8 o’clock last night?", uz: "kecha kechqurun soat 8 da" }, { t: "at 12 o’clock yesterday?", uz: "kecha soat 12 da" }, { t: "at 3 o’clock on Sunday?", uz: "yakshanba soat 3 da" }, { t: "at 10 o’clock last night?", uz: "kecha soat 10 da" }, { t: "at 6 o’clock this morning?", uz: "bugun ertalab soat 6 da" }] },
    { t: "spot", bg: "yel", title: "Your family last night", sub: "Pick a card. Say what they were doing at 8 o’clock last night.", size: 44,
      cards: [{ t: "My mother…", uz: "Onam…" }, { t: "My father…", uz: "Otam…" }, { t: "My brother / sister…", uz: "Akam / opam…" }, { t: "My friend…", uz: "Do’stim…" }, { t: "I…", uz: "Men…" }, { t: "We…", uz: "Biz…" }] },

    /* ---------- GAMES ---------- */
    { t: "game", g: "mime", bg: "sky" },
    { t: "game", g: "board" },
    { t: "game", g: "wheel", bg: "sky" },
    { t: "game", g: "build" },
    { t: "game", g: "auction", bg: "ink" },
    { t: "check", items: ["say was / were + -ing: I was sleeping.", "use was with I, he, she", "use were with you, we, they", "say wasn’t / weren’t", "ask “Were you…?” and answer “Yes, I was.”", "ask “What were you doing at…?”"] },
    { t: "bye", chips: [["I was sleeping!", "peach"], ["They were playing!", "mint"], ["What were you doing?", "skyb"]] }
  ],
  games: {
    mime: [
      { cue: "last night you were sleeping (snore!)", say: "You were sleeping!" },
      { cue: "at 8 o’clock you were eating soup", say: "You were eating!" },
      { cue: "yesterday you were watching TV", say: "You were watching TV!" },
      { cue: "you were cooking plov", say: "You were cooking plov!" },
      { cue: "you were playing football", say: "You were playing football!" },
      { cue: "you were reading a book", say: "You were reading a book!" },
      { cue: "you were writing a letter", say: "You were writing!" },
      { cue: "you were walking in the park", say: "You were walking!" },
      { cue: "you were drinking tea", say: "You were drinking tea!" },
      { cue: "you were swimming", say: "You were swimming!" },
      { cue: "you were working on a computer", say: "You were working!" },
      { cue: "you were singing a song", say: "You were singing!" }
    ],
    board: [
      { cat: "was / were", qs: [["I ___ sleeping.", "was"], ["They ___ playing.", "were"], ["She ___ cooking.", "was"]] },
      { cat: "-ing", qs: [["sleep →", "sleeping"], ["cook →", "cooking"], ["watch →", "watching"]] },
      { cat: "No!", qs: [["was not =", "wasn’t"], ["were not =", "weren’t"], ["Make it NO: We were eating.", "We weren’t eating."]] },
      { cat: "Questions", qs: [["___ you sleeping?", "Were"], ["Was she cooking? — Yes, she ___.", "was"], ["Were they playing? — No, they ___.", "weren’t"]] },
      { cat: "Fix it", qs: [["I were eating.", "I was eating."], ["They was sleeping.", "They were sleeping."], ["He was read.", "He was reading."]] },
      { cat: "Translate", qs: [["Men uxlayotgan edim.", "I was sleeping."], ["Ular o’ynayotgan edi.", "They were playing."], ["Nima qilayotgan edingiz?", "What were you doing?"]] }
    ],
    wheel: [
      { name: "Me", tasks: ["Say what you were doing at 8 o’clock last night.", "Say what you were doing at 7 this morning.", "Say what you weren’t doing yesterday at 10.", "Say: “I was … and I was …”."] },
      { name: "My family", tasks: ["Say what your mother was doing last night.", "Say what your father was doing at 8.", "Say what your brother or sister was doing.", "Say: “We were …”."] },
      { name: "was / were", tasks: ["Make a sentence with “I was”.", "Make a sentence with “they were”.", "Make a sentence with “she was”.", "Make a sentence with “we were”."] },
      { name: "No!", tasks: ["Say: I wasn’t sleeping.", "Make a sentence with “weren’t”.", "Make a sentence with “wasn’t”.", "Say 2 things you weren’t doing last night."] },
      { name: "Ask!", tasks: ["Ask: “What were you doing at 8?”", "Ask: “Were you sleeping?”", "Ask: “Was your mother cooking?”", "Ask a friend a “Were you…?” question."] },
      { name: "Uzbek → English", tasks: ["Men ovqat yeyayotgan edim.", "Ular o’ynayotgan edi.", "U uxlayotgan emas edi.", "Siz o’qiyotgan edingizmi?"] }
    ],
    build: [
      { w: ["I","was","sleeping"], e: "." },
      { w: ["They","were","playing","football"], e: "." },
      { w: ["My","mother","was","cooking"], e: "." },
      { w: ["We","weren’t","watching","TV"], e: "." },
      { w: ["Were","you","reading"], e: "?" },
      { w: ["What","were","you","doing"], e: "?" },
      { w: ["He","was","eating","breakfast"], e: "." },
      { w: ["She","wasn’t","working"], e: "." }
    ],
    auction: [
      { s: "I was sleeping.", ok: true },
      { s: "They was playing.", ok: false, fix: "They were playing." },
      { s: "She was cooking plov.", ok: true },
      { s: "We was eating.", ok: false, fix: "We were eating." },
      { s: "He wasn’t working.", ok: true },
      { s: "I was read a book.", ok: false, fix: "I was reading a book." },
      { s: "Were you watching TV?", ok: true },
      { s: "Was they sleeping?", ok: false, fix: "Were they sleeping?" },
      { s: "What were you doing?", ok: true },
      { s: "I sleeping at 8 o’clock.", ok: false, fix: "I was sleeping at 8 o’clock." }
    ]
  }
};
