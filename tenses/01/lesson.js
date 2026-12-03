/* Extra lesson: Tenses review (taught Thursday 3 December 2026, Group A · Elementary).
   A revision lesson of the six simple and continuous tenses, no perfect tenses:
   present simple (I work / she works) and present continuous (I am working),
   past simple (I worked / I went) and past continuous (I was working),
   future simple (I will work) and future continuous (I will be working).
   Each pair is compared (every day ↔ now, finished ↔ in progress, will ↔ will be + -ing),
   then negatives, questions, signal words and mixed practice.
   Recycles the extra lessons presimple/01, pastcont/01, futuresimple/01 and lessons 5, 7, 8, 10.
   Uzbek: hozirgi zamon (ishlayman / ishlayapman), o’tgan zamon (ishladim / ishlayotgan edim),
   kelasi zamon (ishlayman / ishlayotgan bo’laman). */
window.LESSON = {
  id: "tr1",
  title: "Tenses review",
  openDate: "2026-12-03",
  slides: [
    { t: "cover", tag: "Revision · Grammar", title: "Past, <span class='cy'>now</span>, future", lead: "Simple and continuous tenses · Zamonlar takrori", chips: [["Kecha men ishladim.", "peach"], ["Hozir men ishlayapman.", "mint"], ["Ertaga men ishlayman.", "skyb"]] },
    { t: "goals", items: [
      ["Choose simple or continuous", "I work every day. I am working now.", "Men har kuni ishlayman. Men hozir ishlayapman."],
      ["Talk about the past and the future", "Yesterday I went to the bazaar. Tomorrow I will visit Samarkand.", "Kecha bozorga bordim. Ertaga Samarqandga boraman."],
      ["Make negatives and questions in six tenses", "Did you watch TV? What were you doing at 8?", "Televizor ko’rdingizmi? Soat 8 da nima qilayotgan edingiz?"] ] },
    { t: "spot", bg: "yel", title: "Warm-up: past, now or future?", sub: "Pick a card. Say the words in English. Is it the past, now or the future? Make a sentence!",
      cards: [{ t: "yesterday", uz: "kecha" }, { t: "every day", uz: "har kuni" }, { t: "now", uz: "hozir" }, { t: "tomorrow", uz: "ertaga" }, { t: "last week", uz: "o’tgan hafta" }, { t: "next year", uz: "kelasi yil" }] },

    /* ---------- THE BIG PICTURE ---------- */
    { t: "table", eb: "The big picture", title: "Six tenses: I work", menu: "Six tenses", head: ["Time", "Simple", "Continuous", "Uzbek"], rows: [
      ["Past", "I <b class='ca'>worked</b>", "I <b class='ca'>was working</b>", "ishladim · ishlayotgan edim"],
      ["Present", "I <b class='ca'>work</b>", "I <b class='ca'>am working</b>", "ishlayman · ishlayapman"],
      ["Future", "I <b class='ca'>will work</b>", "I <b class='ca'>will be working</b>", "ishlayman · ishlayotgan bo’laman"] ],
      notes: ["Simple = a fact, a habit, a finished action", "Continuous = be + verb-ing: in progress at one moment"] },
    { t: "formula", bg: "ink", eb: "Simple tenses · Oddiy zamonlar", title: "verb · verb-ed · will + verb", rows: [
      { chips: [["Present", "skyb"], ["I work", "mint"], ["she works", "peach"]], uz: "Har kuni, doim: ishlayman, ishlaydi." },
      { chips: [["Past", "skyb"], ["I worked", "mint"], ["she went", "butter"]], uz: "Tugagan ish: ishladim, bordim, yedim." },
      { chips: [["Future", "skyb"], ["will", "peach"], ["work", "mint"]], uz: "Kelajak, va’da, taklif: ishlayman." } ],
      notes: ["Present: he / she / it + -s", "Past: -ed, or irregular: go → went, see → saw, have → had"] },
    { t: "formula", bg: "ink", eb: "Continuous tenses · Davomiy zamonlar", title: "be + verb-ing", rows: [
      { chips: [["Present", "skyb"], ["am / is / are", "peach"], ["working", "mint"]], uz: "Hozir, aynan shu payt: ishlayapman." },
      { chips: [["Past", "skyb"], ["was / were", "peach"], ["working", "mint"]], uz: "O’tmishdagi bir payt: ishlayotgan edim." },
      { chips: [["Future", "skyb"], ["will be", "peach"], ["working", "mint"]], uz: "Kelajakdagi bir payt: ishlayotgan bo’laman." } ],
      notes: ["Always be + -ing", "I / he / she / it → was · you / we / they → were"] },

    /* ---------- PRESENT ---------- */
    { t: "cols", eb: "Present · Hozirgi zamon", title: "Every day or now?", menu: "Present", cols: [
      { bg: "mint", label: "Present simple", lc: "g", fs: 36, lines: ["Aziz <span class='ca'>plays</span> football", "every Sunday.", "I <span class='ca'>don’t drink</span> coffee."], uz: "Odat, har doim: o’ynaydi, ichmayman." },
      { bg: "skyb", label: "Present continuous", lc: "b", fs: 36, lines: ["Look! Aziz <span class='ca'>is playing</span>", "football now.", "I <span class='ca'>am not drinking</span> tea."], uz: "Hozir, aynan shu payt: o’ynayapti, ichmayapman." } ],
      notes: ["every day, usually, always, never → simple", "now, at the moment, Look! Listen! → continuous"] },
    { t: "gaps", title: "Present: simple or continuous?", sub: "Say the full sentence. Tap to check.", w: 260, fs: 34, rows: [
      ["My mother ___ (cook) plov every Friday.", "cooks"], ["Look! It ___ (snow).", "is snowing"], ["I ___ (not / like) cold weather.", "don’t like"],
      ["Listen! Madina ___ (sing).", "is singing"], ["We usually ___ (go) to school by bus.", "go"], ["Be quiet! The baby ___ (sleep).", "is sleeping"] ] },

    /* ---------- PAST ---------- */
    { t: "cols", eb: "Past · O’tgan zamon", title: "Finished or in progress?", menu: "Past", cols: [
      { bg: "peach", label: "Past simple", lc: "r", fs: 36, lines: ["Yesterday I <span class='ca'>went</span>", "to the bazaar.", "She <span class='ca'>didn’t call</span> me."], uz: "Tugagan ish: bordim, qo’ng’iroq qilmadi." },
      { bg: "butter", label: "Past continuous", lc: "b", fs: 36, lines: ["At 8 last night I", "<span class='ca'>was watching</span> TV.", "They <span class='ca'>weren’t sleeping</span>."], uz: "O’tmishda bir payt: ko’rayotgan edim, uxlayotgan emas edilar." } ],
      notes: ["yesterday, last week, two days ago → past simple", "at 8 yesterday, while… → past continuous"] },
    { t: "examples", eb: "Past together", title: "When something happened…", items: [
      ["I <span class='ca'>was cooking</span> when my phone <span class='ca'>rang</span>.", "Telefonim jiringlaganda ovqat pishirayotgan edim."],
      ["She <span class='ca'>was walking</span> home when it <span class='ca'>started</span> to rain.", "U uyga ketayotganda yomg’ir yog’a boshladi."],
      ["We <span class='ca'>were having</span> dinner when Bobur <span class='ca'>came</span>.", "Bobur kelganda biz kechki ovqat qilayotgan edik."],
      ["<span class='cw'>What</span> were you doing at ten o’clock?", "Soat o’nda nima qilayotgan edingiz?"],
      ["<span class='cw'>Where</span> did you go last Sunday?", "O’tgan yakshanba qayerga bordingiz?"],
      ["I <span class='cn'>didn’t see</span> him because I <span class='ca'>was sleeping</span>.", "Uni ko’rmadim, chunki uxlayotgan edim."] ] },
    { t: "gaps", title: "Past: simple or continuous?", sub: "Say the full sentence. Tap to check.", w: 280, fs: 34, rows: [
      ["Last week we ___ (visit) Bukhara.", "visited"], ["At 9 yesterday I ___ (do) my homework.", "was doing"], ["Lola ___ (buy) a new phone two days ago.", "bought"],
      ["They ___ (play) football when it started to rain.", "were playing"], ["I ___ (not / go) to school yesterday.", "didn’t go"], ["What ___ you ___ (do) at 8 last night?", "were … doing"] ] },

    /* ---------- FUTURE ---------- */
    { t: "cols", eb: "Future · Kelasi zamon", title: "will or will be + -ing?", menu: "Future", cols: [
      { bg: "mint", label: "Future simple", lc: "g", fs: 36, lines: ["I <span class='ca'>will visit</span> Samarkand", "next summer.", "It <span class='ca'>won’t rain</span> tomorrow."], uz: "Kelajak, va’da, taklif: boraman, yog’maydi." },
      { bg: "skyb", label: "Future continuous", lc: "b", fs: 36, lines: ["At 8 tomorrow I", "<span class='ca'>will be sleeping</span>.", "Don’t call! I<span class='ca'>’ll be working</span>."], uz: "Kelajakda bir payt: uxlayotgan bo’laman." } ],
      notes: ["tomorrow, next week, I think, I promise → will + verb", "at this time tomorrow, at 8 tomorrow → will be + -ing"] },
    { t: "gaps", title: "Future: simple or continuous?", sub: "Say the full sentence. Tap to check.", w: 300, fs: 34, rows: [
      ["I think it ___ (be) cold tomorrow.", "will be"], ["At this time tomorrow I ___ (fly) to Istanbul.", "will be flying"], ["Don’t worry, I ___ (help) you.", "will help"],
      ["At 3 tomorrow we ___ (have) an English lesson.", "will be having"], ["She ___ (not / come) to the party.", "won’t come"], ["Don’t call at 7. I ___ (cook) dinner.", "will be cooking"] ] },

    /* ---------- NEGATIVES AND QUESTIONS ---------- */
    { t: "table", eb: "Negative and questions · Inkor va so’roq", title: "No and ? in six tenses", menu: "Negatives and questions", head: ["Tense", "Negative", "Question"], rows: [
      ["Present simple", "She <b class='cn'>doesn’t work</b>.", "<b class='cw'>Does</b> she work?"],
      ["Present continuous", "She <b class='cn'>isn’t working</b>.", "<b class='cw'>Is</b> she working?"],
      ["Past simple", "She <b class='cn'>didn’t work</b>.", "<b class='cw'>Did</b> she work?"],
      ["Past continuous", "She <b class='cn'>wasn’t working</b>.", "<b class='cw'>Was</b> she working?"],
      ["Future simple", "She <b class='cn'>won’t work</b>.", "<b class='cw'>Will</b> she work?"],
      ["Future continuous", "She <b class='cn'>won’t be working</b>.", "<b class='cw'>Will</b> she be working?"] ],
      notes: ["do / does / did + verb (no -s, no -ed!)", "Continuous: move be (or will) to the front"] },
    { t: "cols", eb: "Short answers · Qisqa javoblar", title: "Yes, I do. No, I wasn’t.", cols: [
      { bg: "skyb", label: "Question", lc: "b", fs: 34, lines: ["<span class='cw'>Do</span> you like tea?", "<span class='cw'>Are</span> you reading?", "<span class='cw'>Did</span> you go?", "<span class='cw'>Were</span> they sleeping?", "<span class='cw'>Will</span> it rain?"] },
      { bg: "mint", label: "Yes", lc: "g", fs: 34, lines: ["Yes, I <span class='ca'>do</span>.", "Yes, I <span class='ca'>am</span>.", "Yes, I <span class='ca'>did</span>.", "Yes, they <span class='ca'>were</span>.", "Yes, it <span class='ca'>will</span>."] },
      { bg: "peach", label: "No", lc: "r", fs: 34, lines: ["No, I <span class='cn'>don’t</span>.", "No, I’<span class='cn'>m not</span>.", "No, I <span class='cn'>didn’t</span>.", "No, they <span class='cn'>weren’t</span>.", "No, it <span class='cn'>won’t</span>."] } ],
      notes: ["Answer with the first word of the question"] },
    { t: "examples", eb: "Wh- questions", title: "What? Where? When?", menu: "Wh- questions", items: [
      ["<span class='cw'>What</span> do you do every morning?", "Har kuni ertalab nima qilasiz?"],
      ["<span class='cw'>What</span> are you doing now?", "Hozir nima qilyapsiz?"],
      ["<span class='cw'>Where</span> did you go yesterday?", "Kecha qayerga bordingiz?"],
      ["<span class='cw'>What</span> were you doing at 8 last night?", "Kecha kechqurun soat 8 da nima qilayotgan edingiz?"],
      ["<span class='cw'>When</span> will you visit your grandma?", "Buvingiznikiga qachon borasiz?"],
      ["<span class='cw'>What</span> will you be doing at this time tomorrow?", "Ertaga shu paytda nima qilayotgan bo’lasiz?"] ] },

    /* ---------- SIGNAL WORDS AND MISTAKES ---------- */
    { t: "quad", eb: "Signal words · Belgi so’zlar", title: "Which tense?", items: [
      { bg: "mint", w: "🔁", label: "every day, usually = har kuni, odatda", en: "I usually get up at seven.", uz: "Men odatda soat yettida turaman." },
      { bg: "skyb", w: "👀", label: "now, Look! = hozir, Qarang!", en: "Look! The bus is coming.", uz: "Qarang! Avtobus kelyapti." },
      { bg: "peach", w: "⏪", label: "yesterday, ago = kecha, oldin", en: "I saw Lola two days ago.", uz: "Ikki kun oldin Lolani ko’rdim." },
      { bg: "butter", w: "⏩", label: "tomorrow, next year = ertaga, kelasi yil", en: "We will move next year.", uz: "Kelasi yil ko’chamiz." } ] },
    { t: "cols", eb: "Be careful! · Ehtiyot bo’ling!", title: "Common mistakes", menu: "Common mistakes", cols: [
      { bg: "peach", label: "Wrong ✗", lc: "r", fs: 34, lines: ["She <span class='cn'>work</span> in a bank.", "I <span class='cn'>am go</span> to school every day.", "I <span class='cn'>didn’t went</span> there.", "They <span class='cn'>was</span> sleeping.", "He <span class='cn'>will goes</span> home."] },
      { bg: "mint", label: "Right ✓", lc: "g", fs: 34, lines: ["She <span class='ca'>works</span> in a bank.", "I <span class='ca'>go</span> to school every day.", "I <span class='ca'>didn’t go</span> there.", "They <span class='ca'>were</span> sleeping.", "He <span class='ca'>will go</span> home."], uz: "didn’t / will + oddiy fe’l. Har kuni → oddiy zamon." } ] },

    /* ---------- MIXED PRACTICE ---------- */
    { t: "gaps", title: "Mixed: which tense?", sub: "Look at the time words. Tap to check.", w: 300, fs: 33, rows: [
      ["Bobur ___ (watch) TV every evening.", "watches"], ["Yesterday Dilnoza ___ (make) a cake.", "made"], ["Shh! Dad ___ (talk) on the phone.", "is talking"],
      ["Next year my brother ___ (start) university.", "will start"], ["At 6 yesterday it ___ (rain).", "was raining"], ["At this time next week we ___ (swim) in the sea.", "will be swimming"] ] },
    { t: "gaps", title: "Mixed: harder", sub: "Negative or question too! Tap to check.", w: 300, fs: 33, rows: [
      ["___ you ___ (go) to the cinema last Saturday?", "Did … go"], ["My sister ___ (not / work) on Sundays.", "doesn’t work"], ["___ they ___ (sleep) when you came?", "Were … sleeping"],
      ["I ___ (not / watch) TV now. I’m reading.", "am not watching"], ["___ it ___ (snow) tomorrow?", "Will … snow"], ["Aziz ___ (not / come) to class yesterday.", "didn’t come"] ] },
    { t: "quiz", bg: "yel", kind: "uz", title: "Quiz 1: say it in English", sub: "Students answer first. Tap to reveal.", w: 760, rows: [
      ["Men har kuni choy ichaman.", "I drink tea every day."],
      ["Qarang! Yomg’ir yog’yapti.", "Look! It is raining."],
      ["Kecha men bozorga bordim.", "Yesterday I went to the bazaar."],
      ["Soat 8 da men uxlayotgan edim.", "At 8 o’clock I was sleeping."],
      ["Ertaga sizga qo’ng’iroq qilaman.", "I will call you tomorrow."],
      ["Ertaga shu paytda men ishlayotgan bo’laman.", "At this time tomorrow I will be working."] ] },
    { t: "quiz", kind: "en", title: "Quiz 2: make it negative and a question", sub: "Say both. Tap to check.", fs: 34, rows: [
      ["She plays the piano.", "She doesn’t play the piano. · Does she play the piano?"],
      ["They are watching TV.", "They aren’t watching TV. · Are they watching TV?"],
      ["You visited Samarkand.", "You didn’t visit Samarkand. · Did you visit Samarkand?"],
      ["He was sleeping.", "He wasn’t sleeping. · Was he sleeping?"],
      ["It will rain tomorrow.", "It won’t rain tomorrow. · Will it rain tomorrow?"] ] },
    { t: "quiz", kind: "fix", title: "Find the mistake", sub: "Shout “Stop!” at the mistake. Tap to fix.", rows: [
      ["My father work in a hospital.", "My father works in a hospital."],
      ["Look! The children play outside.", "Look! The children are playing outside."],
      ["Yesterday I go to the park.", "Yesterday I went to the park."],
      ["Did you saw my bag?", "Did you see my bag?"] ] },
    { t: "quiz", kind: "fix", title: "Find the mistake: round 2", sub: "Harder ones! Tap to fix.", rows: [
      ["We was playing football at five.", "We were playing football at five."],
      ["I will to call you tomorrow.", "I will call you tomorrow."],
      ["At 8 tomorrow I will sleeping.", "At 8 tomorrow I will be sleeping."],
      ["She doesn’t likes coffee.", "She doesn’t like coffee."] ] },

    /* ---------- SPEAKING ---------- */
    { t: "spot", bg: "sky", title: "My timeline", sub: "Pick a card. Finish the sentence about you. Use the right tense!", size: 44,
      cards: ["Every morning I…", "Right now I…", "Yesterday I…", "At 8 last night I…", "Tomorrow I…", "At this time tomorrow I…"] },
    { t: "spot", bg: "yel", title: "Interview your partner", sub: "Pairs. A asks, B answers with a full sentence. Then change! Ask one more question: “Why?” or “Where?”", size: 38,
      cards: ["What do you do on Sundays?", "What are you wearing today?", "What did you eat yesterday?", "What were you doing at 9 last night?", "What will you do this weekend?", "What will you be doing at 10 tomorrow?"] },

    /* ---------- GAMES ---------- */
    { t: "game", g: "mime", bg: "sky" },
    { t: "game", g: "board" },
    { t: "game", g: "wheel", bg: "sky" },
    { t: "game", g: "build" },
    { t: "game", g: "auction", bg: "ink" },
    { t: "check", items: ["choose present simple (every day) or present continuous (now)", "talk about the past with went, saw, didn’t go", "say what I was doing at a time in the past", "talk about the future with will and won’t", "say what I will be doing at a time tomorrow", "make negatives and questions in all six tenses"] },
    { t: "bye", chips: [["Yesterday I…", "peach"], ["Now I’m…", "mint"], ["Tomorrow I’ll…", "skyb"]] }
  ],
  games: {
    mime: [
      { cue: "you are reading a book (now)", say: "You are reading a book!" },
      { cue: "you are cooking plov (now)", say: "You are cooking plov!" },
      { cue: "you are sleeping (now)", say: "You are sleeping!" },
      { cue: "you are playing the guitar (now)", say: "You are playing the guitar!" },
      { cue: "every morning: brush your teeth", say: "You brush your teeth every morning!" },
      { cue: "every day: drive to work", say: "You drive to work every day!" },
      { cue: "yesterday: play football (show “yesterday” behind you)", say: "You played football yesterday!" },
      { cue: "yesterday: eat a big pizza", say: "You ate a big pizza yesterday!" },
      { cue: "last night at 8: watch TV, then the phone rings", say: "You were watching TV when the phone rang!" },
      { cue: "last night: walk home, then rain starts", say: "You were walking home when it started to rain!" },
      { cue: "tomorrow: fly to Istanbul (show “tomorrow” in front of you)", say: "You will fly to Istanbul tomorrow!" },
      { cue: "it’s hot in here (offer!)", say: "I’ll open the window!" },
      { cue: "at 10 tomorrow: swim in the sea", say: "At 10 tomorrow you will be swimming in the sea!" },
      { cue: "at this time tomorrow: sleep on a plane", say: "At this time tomorrow you will be sleeping on a plane!" }
    ],
    board: [
      { cat: "Present", qs: [["She ___ (work) in a bank.", "works"], ["Look! It ___ (snow).", "is snowing"], ["Make it NO: He plays chess.", "He doesn’t play chess."]] },
      { cat: "Past simple", qs: [["go → ?   see → ?", "went · saw"], ["Make it NO: I went to school.", "I didn’t go to school."], ["Ask with “Where”: you / go / last Sunday", "Where did you go last Sunday?"]] },
      { cat: "Past continuous", qs: [["I ___ sleeping. They ___ sleeping.", "was · were"], ["At 8 last night I ___ (watch) TV.", "was watching"], ["I ___ (cook) when the phone ___ (ring).", "was cooking · rang"]] },
      { cat: "Future", qs: [["will not =", "won’t"], ["It’s cold. Offer: close the window!", "I’ll close the window!"], ["At this time tomorrow I ___ (fly) to London.", "will be flying"]] },
      { cat: "Which tense?", qs: [["“every day” → which tense?", "present simple"], ["“at 8 yesterday” → which tense?", "past continuous"], ["“at this time tomorrow” → which tense?", "future continuous"]] },
      { cat: "Translate", qs: [["Hozir men ishlayapman.", "I am working now."], ["Kecha men uni ko’rmadim.", "I didn’t see him / her yesterday."], ["Soat 8 da nima qilayotgan edingiz?", "What were you doing at 8 o’clock?"]] }
    ],
    wheel: [
      { name: "Every day", tasks: ["Say 3 things you do every day.", "Say 2 things you never do.", "Say what your mother does every morning.", "Ask a classmate: “What do you do on Sundays?”"] },
      { name: "Right now", tasks: ["Say 3 things people in the room are doing now.", "Say what you are wearing now.", "Say 2 things you aren’t doing now.", "Ask a classmate: “What are you doing after class?”"] },
      { name: "Yesterday", tasks: ["Say 3 things you did yesterday.", "Say 2 things you didn’t do yesterday.", "Ask a classmate: “What did you eat yesterday?”", "Say where you went last weekend."] },
      { name: "At 8 last night", tasks: ["Say what you were doing at 8 last night.", "Say what your family was doing at 8 last night.", "Ask: “What were you doing at 7 this morning?”", "Finish: “I was walking home when…”"] },
      { name: "Tomorrow", tasks: ["Say 3 things you will do tomorrow.", "Say 2 things you won’t do tomorrow.", "Promise your teacher something.", "Ask: “What will you do this weekend?”"] },
      { name: "At this time tomorrow", tasks: ["Say what you will be doing at this time tomorrow.", "Say what you will be doing at 7 tomorrow morning.", "Ask: “What will you be doing at 9 tonight?”", "Say what your best friend will be doing tomorrow at 3."] }
    ],
    build: [
      { w: ["She","works","in","a","bank"], e: "." },
      { w: ["The","bus","is","coming","now"], e: "." },
      { w: ["I","went","to","the","bazaar","yesterday"], e: "." },
      { w: ["What","were","you","doing","at","eight"], e: "?" },
      { w: ["Did","you","see","my","phone"], e: "?" },
      { w: ["It","will","rain","tomorrow"], e: "." },
      { w: ["At","this","time","tomorrow","I","will","be","flying"], e: "." },
      { w: ["We","were","having","dinner","when","Aziz","came"], e: "." },
      { w: ["Does","your","brother","play","football"], e: "?" },
      { w: ["They","aren’t","watching","TV","now"], e: "." }
    ],
    auction: [
      { s: "My father works in a hospital.", ok: true },
      { s: "Look! The baby sleeps.", ok: false, fix: "Look! The baby is sleeping." },
      { s: "Yesterday we visited our grandma.", ok: true },
      { s: "I didn’t saw the film.", ok: false, fix: "I didn’t see the film." },
      { s: "At 8 last night I was reading a book.", ok: true },
      { s: "They was playing football at five.", ok: false, fix: "They were playing football at five." },
      { s: "I think it will be sunny tomorrow.", ok: true },
      { s: "She will goes to Tashkent next week.", ok: false, fix: "She will go to Tashkent next week." },
      { s: "At this time tomorrow I will be sitting on a plane.", ok: true },
      { s: "Do she like plov?", ok: false, fix: "Does she like plov?" },
      { s: "What were you doing when I called?", ok: true },
      { s: "I am go to school every day.", ok: false, fix: "I go to school every day." }
    ]
  }
};
