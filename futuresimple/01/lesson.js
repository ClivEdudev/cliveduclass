/* Extra lesson: Future simple (taught Monday 30 November 2026, Group A).
   will + verb for the future (It will rain tomorrow), promises (I will help you) and decisions made
   now, offers (I’ll open the window!). Short forms I’ll, she’ll…; negatives with won’t + verb;
   questions Will you…? with short answers Yes, I will. / No, I won’t.; Wh- questions (What will you do…?).
   Time words: tomorrow, the day after tomorrow, next week, next year, soon, later. I think… / Maybe / I promise / I hope.
   Recycles lesson 10 (in May, on Sunday, at seven), lesson 8 (never) and the present simple (lesson 7).
   Uzbek: kelasi zamon -aman / -adi (boraman, keladi), -mayman / -maydi, -asizmi? */
window.LESSON = {
  id: "fs1",
  title: "Future simple",
  openDate: "2026-11-30",
  openNow: true,
  slides: [
    { t: "cover", tag: "Extra lesson · Grammar", title: "I <span class='cy'>will</span> help you!", lead: "Future simple: will + verb · Kelasi zamon", chips: [["Ertaga yomg’ir yog’adi.", "peach"], ["Men sizga yordam beraman.", "mint"], ["Ertaga kelasizmi?", "skyb"]] },
    { t: "goals", items: [
      ["Talk about the future with will", "I will visit my grandma tomorrow.", "Ertaga buvimnikiga boraman."],
      ["Say what won’t happen", "It won’t rain tomorrow.", "Ertaga yomg’ir yog’maydi."],
      ["Ask and answer about the future", "Will you come to my birthday party? Yes, I will.", "Tug’ilgan kunimga kelasizmi? Ha, kelaman."] ] },
    { t: "spot", bg: "yel", title: "Warm-up: past, now or future?", sub: "Pick a card. Say the word in English. Is it the past, now or the future?",
      cards: [{ t: "yesterday", uz: "kecha" }, { t: "today", uz: "bugun" }, { t: "tomorrow", uz: "ertaga" }, { t: "next week", uz: "keyingi hafta" }, { t: "now", uz: "hozir" }, { t: "next year", uz: "kelasi yil" }] },

    /* ---------- WHEN ---------- */
    { t: "cols", eb: "When do we use it?", title: "Three situations", menu: "When do we use it?", cols: [
      { bg: "mint", label: "1 · The future", lc: "g", fs: 38, lines: ["It <span class='ca'>will rain</span> tomorrow."], uz: "Kelajak haqida fikr, bashorat. Ertaga yomg’ir yog’adi." },
      { bg: "skyb", label: "2 · Promises", lc: "b", fs: 38, lines: ["I <span class='ca'>will help</span> you."], uz: "Va’da. Men sizga yordam beraman." },
      { bg: "peach", label: "3 · I decide now", lc: "r", fs: 38, lines: ["Tea or coffee? I<span class='ca'>’ll have</span> tea."], uz: "Shu zahoti qaror qilganda yoki taklif qilganda. Choy ichaman." } ],
      notes: ["will is the same for I, you, he, she, we, they", "Uzbek: -aman / -adi (boraman, keladi)"] },
    { t: "formula", bg: "ink", eb: "The rule", title: "Who + will + verb", rows: [
      { chips: [["I", "skyb"], ["will", "peach"], ["help", "mint"], ["you.", "butter"]], uz: "Men sizga yordam beraman." },
      { chips: [["She", "skyb"], ["will", "peach"], ["come", "mint"], ["tomorrow.", "butter"]], uz: "U ertaga keladi." },
      { chips: [["They", "skyb"], ["will", "peach"], ["play", "mint"], ["football.", "butter"]], uz: "Ular futbol o’ynashadi." } ],
      notes: ["will + verb: no -s, no -ing, no to", "He will goes ✗ → He will go ✓"] },
    { t: "table", eb: "Short forms", title: "I will = I’ll", head: ["Who", "will + verb", "Short form", "Uzbek"], rows: [
      ["I", "I <b class='ca'>will go</b>", "I’ll go", "Men boraman"],
      ["You", "You <b class='ca'>will go</b>", "You’ll go", "Siz borasiz"],
      ["He / She / It", "She <b class='ca'>will go</b>", "He’ll / She’ll / It’ll go", "U boradi"],
      ["We", "We <b class='ca'>will go</b>", "We’ll go", "Biz boramiz"],
      ["They", "They <b class='ca'>will go</b>", "They’ll go", "Ular borishadi"] ],
      notes: ["Same for everyone: will!", "will not = won’t"] },
    { t: "examples", eb: "Positive", title: "Examples: yes sentences", items: [
      ["I <span class='ca'>will call</span> you tonight.", "Bugun kechqurun sizga qo’ng’iroq qilaman."],
      ["It <span class='ca'>will be</span> cold tomorrow.", "Ertaga havo sovuq bo’ladi."],
      ["My brother <span class='ca'>will finish</span> school next year.", "Ukam kelasi yil maktabni tugatadi."],
      ["We <span class='ca'>will visit</span> Samarkand in summer.", "Yozda Samarqandga boramiz."],
      ["Don’t worry, I<span class='ca'>’ll help</span> you.", "Xavotir olmang, men sizga yordam beraman."],
      ["Lola <span class='ca'>will be</span> a doctor one day.", "Lola bir kun kelib shifokor bo’ladi."] ] },
    { t: "gaps", title: "Will + verb", sub: "Say the full sentence. Tap to check.", w: 280, fs: 36, rows: [
      ["I ___ (call) you tomorrow.", "will call"], ["She ___ (be) 20 next year.", "will be"], ["We ___ (visit) Bukhara in May.", "will visit"],
      ["They ___ (help) us.", "will help"], ["It ___ (rain) tonight.", "will rain"], ["He ___ (finish) his homework later.", "will finish"] ] },
    { t: "gaps", title: "Short forms", sub: "Say it fast! Tap to check.", w: 220, fs: 38, rows: [
      ["I will → ___", "I’ll"], ["She will → ___", "She’ll"], ["We will → ___", "We’ll"],
      ["It will → ___", "It’ll"], ["They will → ___", "They’ll"], ["will not → ___", "won’t"] ] },

    /* ---------- VOCABULARY ---------- */
    { t: "examples", eb: "New words · Yangi so’zlar", title: "Future time words", menu: "New words: time", items: [
      ["I will see you <span class='ca'>tomorrow</span>.", "tomorrow = ertaga"],
      ["She will come <span class='ca'>the day after tomorrow</span>.", "the day after tomorrow = indinga"],
      ["We will have a test <span class='ca'>next week</span>.", "next week = keyingi hafta"],
      ["They will buy a car <span class='ca'>next year</span>.", "next year = kelasi yil"],
      ["The bus will come <span class='ca'>soon</span>.", "soon = tez orada"],
      ["I will do it <span class='ca'>later</span>.", "later = keyinroq"] ] },
    { t: "examples", eb: "New words · Yangi so’zlar", title: "Plans and dreams", menu: "New words: plans", items: [
      ["I will <span class='ca'>travel</span> to Turkey one day.", "travel = sayohat qilmoq"],
      ["We will <span class='ca'>move</span> to a new flat.", "move = ko’chmoq"],
      ["I will <span class='ca'>call</span> my mother tonight.", "call = qo’ng’iroq qilmoq"],
      ["She will <span class='ca'>pass the exam</span>.", "pass an exam = imtihondan o’tmoq"],
      ["I will <span class='ca'>save money</span> for a car.", "save money = pul yig’moq"],
      ["They will <span class='ca'>get married</span> in May.", "get married = turmush qurmoq"] ] },
    { t: "quad", eb: "New words · Yangi so’zlar", title: "What will the weather be like?", items: [
      { bg: "peach", w: "☀️", label: "sunny = quyoshli", en: "It will be sunny tomorrow.", uz: "Ertaga havo quyoshli bo’ladi." },
      { bg: "mint", w: "🌧️", label: "rain = yomg’ir yog’moq", en: "It will rain on Friday.", uz: "Juma kuni yomg’ir yog’adi." },
      { bg: "skyb", w: "❄️", label: "snow = qor yog’moq", en: "It will snow in January.", uz: "Yanvarda qor yog’adi." },
      { bg: "butter", w: "🌬️", label: "windy = shamolli", en: "It will be windy tonight.", uz: "Bugun kechasi shamol bo’ladi." } ] },
    { t: "spot", bg: "sky", title: "Our class in 10 years", sub: "Pick a card. Say it about a classmate. Is it true? Ask them: “Will you…?”", size: 46,
      cards: ["… will be a doctor.", "… will live in Tashkent.", "… will have three children.", "… will travel to London.", "… will be rich.", "… will speak English very well."] },

    /* ---------- NEGATIVE ---------- */
    { t: "formula", bg: "ink", eb: "Negative · Inkor", title: "won’t + verb", rows: [
      { chips: [["I", "skyb"], ["won’t", "peach"], ["be", "mint"], ["late.", "butter"]], uz: "Men kech qolmayman." },
      { chips: [["It", "skyb"], ["won’t", "peach"], ["rain", "mint"], ["tomorrow.", "butter"]], uz: "Ertaga yomg’ir yog’maydi." },
      { chips: [["They", "skyb"], ["won’t", "peach"], ["come.", "mint"]], uz: "Ular kelishmaydi." } ],
      notes: ["will not = won’t", "won’t + verb: no -s, no to"] },
    { t: "examples", eb: "Negative", title: "Examples: no sentences", items: [
      ["I <span class='cn'>won’t</span> forget your birthday.", "Tug’ilgan kuningizni unutmayman."],
      ["It <span class='cn'>won’t</span> be hot tomorrow.", "Ertaga issiq bo’lmaydi."],
      ["She <span class='cn'>won’t</span> come to the party.", "U bazmga kelmaydi."],
      ["Don’t worry, we <span class='cn'>won’t</span> be late.", "Xavotir olmang, biz kech qolmaymiz."],
      ["My dad <span class='cn'>won’t</span> work next Sunday.", "Otam keyingi yakshanba ishlamaydi."],
      ["They <span class='cn'>won’t</span> buy a car this year.", "Ular bu yil mashina sotib olishmaydi."] ] },

    /* ---------- QUESTIONS ---------- */
    { t: "formula", bg: "ink", eb: "Questions · So’roq", title: "Will + who + verb?", rows: [
      { chips: [["Will", "peach"], ["you", "skyb"], ["help", "mint"], ["me?", "butter"]], uz: "Menga yordam berasizmi?" },
      { chips: [["Will", "peach"], ["it", "skyb"], ["rain", "mint"], ["tomorrow?", "butter"]], uz: "Ertaga yomg’ir yog’adimi?" },
      { chips: [["Will", "peach"], ["they", "skyb"], ["come?", "mint"]], uz: "Ular kelishadimi?" } ],
      notes: ["will goes FIRST", "No do / does here!"] },
    { t: "cols", eb: "Short answers · Qisqa javoblar", title: "Yes, I will. No, I won’t.", cols: [
      { bg: "skyb", label: "Question", lc: "b", fs: 40, lines: ["<span class='cw'>Will</span> you come?", "<span class='cw'>Will</span> she call?", "<span class='cw'>Will</span> it rain?"] },
      { bg: "mint", label: "Yes", lc: "g", fs: 40, lines: ["Yes, I <span class='ca'>will</span>.", "Yes, she <span class='ca'>will</span>.", "Yes, it <span class='ca'>will</span>."] },
      { bg: "peach", label: "No", lc: "r", fs: 40, lines: ["No, I <span class='cn'>won’t</span>.", "No, she <span class='cn'>won’t</span>.", "No, it <span class='cn'>won’t</span>."] } ],
      notes: ["Never: “Yes, I’ll.”", "Don’t repeat the verb: “Yes, I will come” is too long"] },
    { t: "examples", eb: "Wh- questions", title: "What? Where? When?", menu: "Wh- questions", items: [
      ["<span class='cw'>What</span> will you do tomorrow?", "Ertaga nima qilasiz?"],
      ["<span class='cw'>Where</span> will you go in summer?", "Yozda qayerga borasiz?"],
      ["<span class='cw'>When</span> will she come?", "U qachon keladi?"],
      ["<span class='cw'>What time</span> will the bus come?", "Avtobus soat nechada keladi?"],
      ["<span class='cw'>Who</span> will help me?", "Menga kim yordam beradi?"],
      ["<span class='cw'>Why</span> won’t you come?", "Nega kelmaysiz?"] ] },
    { t: "quad", eb: "Key phrases · Asosiy iboralar", title: "I think… Maybe… I promise…", items: [
      { bg: "peach", w: "<span style='font-size:62px;line-height:1.05;display:block'>I think…</span>", label: "menimcha", en: "I think it will rain.", uz: "Menimcha, yomg’ir yog’adi." },
      { bg: "mint", w: "<span style='font-size:72px'>Maybe</span>", label: "balki", en: "Maybe I will go to the cinema.", uz: "Balki kinoga borarman." },
      { bg: "skyb", w: "<span style='font-size:62px;line-height:1.05;display:block'>I promise</span>", label: "va’da beraman", en: "I promise I will call you.", uz: "Va’da beraman, sizga qo’ng’iroq qilaman." },
      { bg: "butter", w: "<span style='font-size:72px'>I hope</span>", label: "umid qilaman", en: "I hope you will pass the exam.", uz: "Imtihondan o’tasiz deb umid qilaman." } ] },
    { t: "cols", eb: "Be careful! · Ehtiyot bo’ling!", title: "Common mistakes", menu: "Common mistakes", cols: [
      { bg: "peach", label: "Wrong ✗", lc: "r", fs: 38, lines: ["He <span class='cn'>will goes</span> home.", "I <span class='cn'>will to call</span> you.", "<span class='cn'>Do you will</span> come?", "I <span class='cn'>will not to</span> be late."] },
      { bg: "mint", label: "Right ✓", lc: "g", fs: 38, lines: ["He <span class='ca'>will go</span> home.", "I <span class='ca'>will call</span> you.", "<span class='ca'>Will you</span> come?", "I <span class='ca'>won’t be</span> late."], uz: "will + oddiy fe’l: -s, -ing va to qo’shilmaydi." } ] },

    /* ---------- PRACTICE ---------- */
    { t: "gaps", title: "Will or won’t?", sub: "Look at the Uzbek. Tap to check.", w: 200, fs: 36, rows: [
      ["I ___ forget. (unutmayman)", "won’t"], ["It ___ be sunny tomorrow. (bo’ladi)", "will"], ["___ you help me? (yordam berasizmi?)", "Will"],
      ["She is ill. She ___ come today. (kelmaydi)", "won’t"], ["Will they come? — Yes, they ___.", "will"], ["Will he call? — No, he ___.", "won’t"] ] },
    { t: "gaps", title: "Open the brackets", sub: "Use will / won’t + verb. Tap to check.", w: 300, fs: 34, rows: [
      ["We ___ (not / be) late.", "won’t be"], ["___ it ___ (rain) tomorrow?", "Will … rain"], ["My sister ___ (be) 18 next month.", "will be"],
      ["I think Aziz ___ (pass) the exam.", "will pass"], ["They ___ (not / visit) us this week.", "won’t visit"], ["What ___ you ___ (do) tomorrow?", "will … do"] ] },
    { t: "quiz", bg: "yel", kind: "uz", title: "Quiz 1: say it in English", sub: "Students answer first. Tap to reveal.", w: 720, rows: [
      ["Ertaga yomg’ir yog’adi.", "It will rain tomorrow."],
      ["Men sizga yordam beraman.", "I will help you."],
      ["U ertaga kelmaydi.", "He / She won’t come tomorrow."],
      ["Ertaga nima qilasiz?", "What will you do tomorrow?"],
      ["Kelasi yil Toshkentga ko’chamiz.", "We will move to Tashkent next year."],
      ["Menimcha, u imtihondan o’tadi.", "I think he / she will pass the exam."] ] },
    { t: "quiz", kind: "en", title: "Quiz 2: make it negative and a question", sub: "Say both. Tap to check.", fs: 36, rows: [
      ["She will call you.", "She won’t call you. · Will she call you?"],
      ["It will be cold.", "It won’t be cold. · Will it be cold?"],
      ["They will come tomorrow.", "They won’t come tomorrow. · Will they come tomorrow?"],
      ["You will help Lola.", "You won’t help Lola. · Will you help Lola?"] ] },
    { t: "quiz", kind: "fix", title: "Find the mistake", sub: "Shout “Stop!” at the mistake. Tap to fix.", rows: [
      ["She will comes tomorrow.", "She will come tomorrow."],
      ["I will to visit my grandma.", "I will visit my grandma."],
      ["It will raining tomorrow.", "It will rain tomorrow."],
      ["Will you helping me?", "Will you help me?"] ] },
    { t: "quiz", kind: "fix", title: "Find the mistake: round 2", sub: "Harder ones! Tap to fix.", rows: [
      ["Do you will come?", "Will you come?"],
      ["Will you come? — Yes, I’ll.", "Yes, I will."],
      ["I will not to be late.", "I won’t be late."],
      ["Tomorrow it rain.", "Tomorrow it will rain."] ] },
    { t: "spot", bg: "sky", title: "My future", sub: "Pick a card. Finish the sentence about you.", size: 50,
      cards: ["Tomorrow I will…", "Next week I will…", "Next year I will…", "In 10 years I will…", "This weekend I won’t…", "I promise I will…"] },
    { t: "spot", bg: "yel", title: "The fortune teller", sub: "Pairs. A is the fortune teller (folbin). B asks: “Will I be rich?” A answers: “Yes, you will!” or “No, you won’t. But you will…” Then change!", size: 46,
      cards: [{ t: "money", uz: "pul" }, { t: "job", uz: "ish" }, { t: "family", uz: "oila" }, { t: "house", uz: "uy" }, { t: "travel", uz: "sayohat" }, { t: "car", uz: "mashina" }] },

    /* ---------- GAMES ---------- */
    { t: "game", g: "mime", bg: "sky" },
    { t: "game", g: "board" },
    { t: "game", g: "wheel", bg: "sky" },
    { t: "game", g: "build" },
    { t: "game", g: "auction", bg: "ink" },
    { t: "check", items: ["talk about the future with will + verb", "use short forms: I’ll, she’ll, won’t", "make negatives with won’t", "ask “Will you…?” and answer “Yes, I will. / No, I won’t.”", "make offers and promises: I’ll help you!", "use time words: tomorrow, next week, next year, soon"] },
    { t: "bye", chips: [["I will…", "peach"], ["I won’t…", "mint"], ["Will you…?", "skyb"]] }
  ],
  games: {
    mime: [
      { cue: "the phone is ringing (offer!)", say: "I’ll answer it!" },
      { cue: "it’s very hot in here (offer!)", say: "I’ll open the window!" },
      { cue: "you are carrying a heavy bag (offer!)", say: "I’ll help you!" },
      { cue: "you are thirsty (offer!)", say: "I’ll get you some water!" },
      { cue: "you can’t find your pen (offer!)", say: "I’ll give you my pen!" },
      { cue: "it’s dark: you can’t see (offer!)", say: "I’ll turn on the light!" },
      { cue: "you are cold (offer!)", say: "I’ll close the door! / I’ll give you my jacket!" },
      { cue: "you are a fortune teller: look at a hand", say: "You will be rich!" },
      { cue: "look at the sky: big black clouds", say: "It will rain!" },
      { cue: "tomorrow: fly to Istanbul", say: "You will fly to Istanbul!" },
      { cue: "next year: get married", say: "You will get married!" },
      { cue: "tonight: call your mother", say: "You will call your mother!" },
      { cue: "in summer: swim in the sea", say: "You will swim in the sea!" },
      { cue: "promise: I won’t be late again (look at your watch, sorry face)", say: "You won’t be late again!" },
      { cue: "next week: take an exam", say: "You will take an exam!" },
      { cue: "this weekend: cook plov", say: "You will cook plov!" }
    ],
    board: [
      { cat: "Will + verb", qs: [["She ___ (come) tomorrow.", "will come"], ["Short form: They will →", "They’ll"], ["Fix it: He will goes home.", "He will go home."]] },
      { cat: "Won’t", qs: [["will not =", "won’t"], ["Make it NO: It will rain.", "It won’t rain."], ["Promise your teacher: you / not / be late again", "I won’t be late again."]] },
      { cat: "Questions", qs: [["Make a question: You will help me.", "Will you help me?"], ["Short answer (yes): Will she call?", "Yes, she will."], ["Ask with “Where”: you / go / in summer", "Where will you go in summer?"]] },
      { cat: "Time words", qs: [["“ertaga” in English", "tomorrow"], ["“kelasi yil” · “keyingi hafta”", "next year · next week"], ["“indinga” · “tez orada”", "the day after tomorrow · soon"]] },
      { cat: "Offers & promises", qs: [["The bag is heavy. Offer help!", "I’ll help you!"], ["Tea or coffee? Answer with “I’ll have…”", "I’ll have tea / coffee, please."], ["Promise your mother 2 things.", "I will… · I won’t… (any 2)"]] },
      { cat: "Translate", qs: [["Men sizga qo’ng’iroq qilaman.", "I will call you."], ["Ertaga havo sovuq bo’lmaydi.", "It won’t be cold tomorrow."], ["Kelasi yil nima qilasiz?", "What will you do next year?"]] }
    ],
    wheel: [
      { name: "Tomorrow", tasks: ["Say 3 things you will do tomorrow.", "Say 2 things you won’t do tomorrow.", "Ask a classmate: “What will you do tomorrow?”", "Say what the weather will be like tomorrow."] },
      { name: "Next year", tasks: ["Say 2 things you will do next year.", "Say what your brother or sister will do next year.", "Ask the teacher a “Will you…?” question.", "Say one thing you won’t do next year."] },
      { name: "In 10 years", tasks: ["Say where you will live in 10 years.", "Say what job you will have.", "Say what a classmate will be in 10 years.", "Say 2 things about Tashkent in 10 years."] },
      { name: "Offers", tasks: ["Your friend is hungry. Offer something with “I’ll…”.", "The teacher has a lot of books. Offer help.", "Tea or coffee? Answer with “I’ll have…”.", "Your mother is tired. Say 2 things you will do for her."] },
      { name: "Promises", tasks: ["Promise your teacher 2 things.", "Promise your mother 2 things.", "Say one thing you won’t do again.", "Promise a friend: “I won’t…”"] },
      { name: "Questions", tasks: ["Ask a classmate 2 “Will you…?” questions.", "Ask: “Where will you go in summer?”", "Ask: “What will you do on Sunday?”", "Answer: “Will it rain tomorrow?”"] }
    ],
    build: [
      { w: ["I","will","call","you","tomorrow"], e: "." },
      { w: ["It","will","rain","tonight"], e: "." },
      { w: ["Will","you","help","me"], e: "?" },
      { w: ["She","won’t","be","late"], e: "." },
      { w: ["What","will","you","do","next","week"], e: "?" },
      { w: ["We","will","visit","Samarkand","in","summer"], e: "." },
      { w: ["I","think","he","will","pass","the","exam"], e: "." },
      { w: ["Where","will","they","live"], e: "?" },
      { w: ["I’ll","have","a","cup","of","tea"], e: "." },
      { w: ["They","won’t","come","to","the","party"], e: "." }
    ],
    auction: [
      { s: "I will call you tomorrow.", ok: true },
      { s: "She will comes tomorrow.", ok: false, fix: "She will come tomorrow." },
      { s: "It won’t rain next week.", ok: true },
      { s: "Do you will help me?", ok: false, fix: "Will you help me?" },
      { s: "Will they visit us? Yes, they will.", ok: true },
      { s: "I will to buy a new phone.", ok: false, fix: "I will buy a new phone." },
      { s: "I think Lola will pass the exam.", ok: true },
      { s: "He will not to be late.", ok: false, fix: "He won’t be late." },
      { s: "Where will you go in summer?", ok: true },
      { s: "Will it rain? Yes, it’ll.", ok: false, fix: "Will it rain? Yes, it will." },
      { s: "We’ll see you soon!", ok: true },
      { s: "Tomorrow I will playing football.", ok: false, fix: "Tomorrow I will play football." }
    ]
  }
};
