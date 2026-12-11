/* Extra lesson: Should and be able to (Group A · Elementary, taught Thursday 10 December 2026;
   added to the site on Friday 11 December so the class can play its games).
   1) should / shouldn’t + verb for advice; Should I…? What should I do?
   2) be able to = can: am / is / are able to (now), will be able to (future), was / were able to (past).
   Same content as the PowerPoint, the class worksheet, the homework and the "Advice Race" board game + test in this folder.
   Uzbek: should = …ish kerak (maslahat): Siz dam olishingiz kerak. be able to = qila olmoq: Men suza olaman. */
window.LESSON = {
  id: "sh1",
  title: "Should and be able to",
  openDate: "2026-12-10",
  openNow: true,
  slides: [
    { t: "cover", tag: "Grammar · Elementary", title: "You <span class='cy'>should</span> try!", lead: "Should and be able to · Maslahat va qila olish", chips: [["Siz dam olishingiz kerak.", "peach"], ["Men suza olaman.", "mint"], ["Men mashina hayday olaman.", "skyb"]] },
    { t: "goals", items: [
      ["Give advice", "You should rest. You shouldn’t worry.", "Siz dam olishingiz kerak. Xavotir olmasligingiz kerak."],
      ["Ask for advice", "What should I do? Should I call him?", "Nima qilishim kerak? Unga qo’ng’iroq qilishim kerakmi?"],
      ["Talk about ability", "I am able to swim. I will be able to drive.", "Men suza olaman. Men mashina hayday olaman."] ] },
    { t: "spot", bg: "yel", title: "Warm-up: I have a problem!", sub: "Pick a card. What can I do? Help me!",
      cards: [{ t: "I’m tired.", uz: "Charchadim." }, { t: "I’m hungry.", uz: "Qornim och." }, { t: "I have a headache.", uz: "Boshim og’riyapti." }, { t: "I’m cold.", uz: "Sovqotyapman." }, { t: "I’m bored.", uz: "Zerikdim." }, { t: "My English is bad.", uz: "Ingliz tilim yomon." }] },

    /* ---------- SHOULD ---------- */
    { t: "formula", bg: "ink", eb: "Should = advice · Maslahat", title: "should + verb", menu: "Should", rows: [
      { chips: [["You", "skyb"], ["should", "peach"], ["rest.", "mint"]], uz: "Siz dam olishingiz kerak." },
      { chips: [["She", "skyb"], ["should", "peach"], ["see a doctor.", "mint"]], uz: "U shifokorga borishi kerak." },
      { chips: [["We", "skyb"], ["should", "peach"], ["take an umbrella.", "mint"]], uz: "Biz soyabon olishimiz kerak." } ],
      notes: ["same for I, you, he, she, we, they", "✗ should to rest · ✗ should rests"] },
    { t: "quad", eb: "Problem → advice", title: "What should I do?", items: [
      { bg: "peach", w: "😴", label: "I’m tired. = Charchadim.", en: "You should go to bed.", uz: "Yotishingiz kerak." },
      { bg: "mint", w: "🦷", label: "I have a toothache. = Tishim og’riyapti.", en: "You should see a dentist.", uz: "Tish shifokoriga borishingiz kerak." },
      { bg: "skyb", w: "☔", label: "It’s raining. = Yomg’ir yog’yapti.", en: "You should take an umbrella.", uz: "Soyabon olishingiz kerak." },
      { bg: "butter", w: "📚", label: "I want good marks. = Yaxshi baho olmoqchiman.", en: "You should study every day.", uz: "Har kuni o’qishingiz kerak." } ] },
    { t: "cols", eb: "should · shouldn’t", title: "Good idea or bad idea?", cols: [
      { bg: "mint", label: "Good idea ✓", lc: "g", fs: 36, lines: ["You <span class='ca'>should</span> eat fruit.", "You <span class='ca'>should</span> sleep 8 hours."], uz: "Meva yeyishingiz kerak. 8 soat uxlashingiz kerak." },
      { bg: "peach", label: "Bad idea ✗", lc: "r", fs: 36, lines: ["You <span class='cn'>shouldn’t</span> eat a lot of sweets.", "You <span class='cn'>shouldn’t</span> go to bed late."], uz: "Ko’p shirinlik yemasligingiz kerak." } ],
      notes: ["shouldn’t = should not", "shouldn’t + verb"] },
    { t: "cols", eb: "Questions · So’roq", title: "Should I…? What should I do?", cols: [
      { bg: "skyb", label: "Question", lc: "b", fs: 32, lines: ["<span class='cw'>Should</span> I call him?", "<span class='cw'>Should</span> we go now?", "What <span class='cw'>should</span> I do?"], uz: "Unga qo’ng’iroq qilishim kerakmi?" },
      { bg: "mint", label: "Yes", lc: "g", fs: 32, lines: ["Yes, you <span class='ca'>should</span>.", "Yes, we <span class='ca'>should</span>.", "You should rest."] },
      { bg: "peach", label: "No", lc: "r", fs: 32, lines: ["No, you <span class='cn'>shouldn’t</span>.", "No, we <span class='cn'>shouldn’t</span>.", "You shouldn’t worry."] } ],
      notes: ["Should goes first in a question"] },
    { t: "gaps", title: "Should or shouldn’t?", sub: "Say the full sentence. Tap to check.", w: 220, fs: 34, rows: [
      ["You are tired. You ___ go to bed.", "should"], ["It’s cold. You ___ wear a T-shirt.", "shouldn’t"], ["He has a toothache. He ___ see a dentist.", "should"],
      ["You ___ eat a lot of sweets.", "shouldn’t"], ["She has an exam. She ___ study.", "should"], ["You ___ drive fast in town.", "shouldn’t"] ] },
    { t: "spot", bg: "sky", title: "Agony aunt: give advice!", sub: "Pick a problem. Give 2 pieces of advice: one should and one shouldn’t.", size: 38,
      cards: [{ t: "I can’t sleep at night.", uz: "Kechasi uxlay olmayman." }, { t: "I want to be healthy.", uz: "Sog’lom bo’lmoqchiman." }, { t: "My friend is angry with me.", uz: "Do’stim mendan xafa." }, { t: "I don’t have any money.", uz: "Pulim yo’q." }, { t: "I want to learn English fast.", uz: "Ingliz tilini tez o’rganmoqchiman." }, { t: "I’m always late.", uz: "Doim kechikaman." }] },

    /* ---------- BE ABLE TO ---------- */
    { t: "cols", eb: "be able to · qila olmoq", title: "can = be able to", menu: "Be able to", cols: [
      { bg: "skyb", label: "can", lc: "b", fs: 38, lines: ["I <span class='ca'>can</span> swim.", "She <span class='cn'>can’t</span> drive."], uz: "Men suza olaman. U mashina hayday olmaydi." },
      { bg: "mint", label: "be able to", lc: "g", fs: 38, lines: ["I <span class='ca'>am able to</span> swim.", "She <span class='cn'>isn’t able to</span> drive."], uz: "Ma’nosi bir xil!" } ],
      notes: ["same meaning", "am / is / are + able to + verb"] },
    { t: "table", eb: "Now, future and past", title: "Three times of be able to", head: ["Time", "Positive", "Negative", "Question"], rows: [
      ["Now · hozir", "I <b class='ca'>am able to</b> swim.", "I’m <b class='cn'>not able to</b> swim.", "<b class='cw'>Are</b> you able to swim?"],
      ["Future · kelajak", "I <b class='ca'>will be able to</b> drive.", "I <b class='cn'>won’t be able to</b> drive.", "<b class='cw'>Will</b> you be able to drive?"],
      ["Past · o’tmish", "I <b class='ca'>was able to</b> come.", "I <b class='cn'>wasn’t able to</b> come.", "<b class='cw'>Were</b> you able to come?"] ],
      notes: ["can has no future: ✗ will can → ✓ will be able to", "kelajakda: will be able to"] },
    { t: "examples", eb: "Examples", title: "I will be able to…", items: [
      ["Next year I <span class='ca'>will be able to</span> drive.", "Kelasi yil men mashina hayday olaman."],
      ["In 5 years I <span class='ca'>will be able to</span> speak English well.", "5 yildan keyin ingliz tilida yaxshi gapira olaman."],
      ["My baby brother <span class='cn'>isn’t able to</span> walk yet.", "Ukam hali yura olmaydi."],
      ["Yesterday I <span class='ca'>was able to</span> finish my homework.", "Kecha uy vazifamni tugata oldim."],
      ["I was ill, so I <span class='cn'>wasn’t able to</span> go to school.", "Kasal edim, shuning uchun maktabga bora olmadim."],
      ["<span class='cw'>Will</span> you <span class='ca'>be able to</span> help me tomorrow?", "Ertaga menga yordam bera olasizmi?"] ] },
    { t: "gaps", title: "Choose the right form", sub: "Say the full sentence. Tap to check.", w: 240, fs: 34, rows: [
      ["I ___ able to swim. (am / is)", "am"], ["She ___ able to speak French. (is / are)", "is"], ["Next year I ___ able to drive.", "will be"],
      ["Yesterday I ___ able to finish.", "was"], ["They ___ able to come last night. (no)", "weren’t"], ["Will you ___ help me tomorrow?", "be able to"] ] },
    { t: "quiz", kind: "en", title: "can → be able to", sub: "Say it with be able to. Tap to check.", w: 700, fs: 32, rows: [
      ["I can cook plov.", "I am able to cook plov."],
      ["She can’t ski.", "She isn’t able to ski."],
      ["Can you come tomorrow?", "Will you be able to come tomorrow?"],
      ["In 5 years I (can) speak English well.", "In 5 years I will be able to speak English well."],
      ["I was ill, so I (can’t) go to school.", "I was ill, so I wasn’t able to go to school."] ] },
    { t: "spot", bg: "sky", title: "In 10 years…", sub: "Pick a card. Say what you or people will / won’t be able to do.", size: 40,
      cards: [{ t: "In 10 years I…", uz: "10 yildan keyin men…" }, { t: "Next year my family…", uz: "Kelasi yil oilam…" }, { t: "When I’m 60, I…", uz: "60 yoshda men…" }, { t: "In 2050 people…", uz: "2050-yilda odamlar…" }, { t: "Robots…", uz: "Robotlar…" }, { t: "After this course, I…", uz: "Bu kursdan keyin men…" }] },

    /* ---------- PRACTICE ---------- */
    { t: "cols", eb: "Be careful! · Ehtiyot bo’ling!", title: "Common mistakes", menu: "Common mistakes", cols: [
      { bg: "peach", label: "Wrong ✗", lc: "r", fs: 32, lines: ["He <span class='cn'>shoulds</span> go home.", "You should <span class='cn'>to</span> rest.", "You <span class='cn'>don’t should</span> smoke.", "I <span class='cn'>will can</span> drive.", "I will <span class='cn'>able to</span> come."] },
      { bg: "mint", label: "Right ✓", lc: "g", fs: 32, lines: ["He <span class='ca'>should</span> go home.", "You should rest.", "You <span class='ca'>shouldn’t</span> smoke.", "I <span class='ca'>will be able to</span> drive.", "I will <span class='ca'>be able to</span> come."] } ] },
    { t: "quiz", bg: "yel", kind: "uz", title: "Quiz: say it in English", sub: "Students answer first. Tap to reveal.", rows: [
      ["Siz dam olishingiz kerak.", "You should rest."],
      ["Kechasi qahva ichmasligingiz kerak.", "You shouldn’t drink coffee at night."],
      ["Nima qilishim kerak?", "What should I do?"],
      ["Men suza olaman. (be able to)", "I am able to swim."],
      ["Kelasi yil men mashina hayday olaman.", "Next year I will be able to drive."],
      ["Kecha men kela olmadim.", "Yesterday I wasn’t able to come."] ] },
    { t: "quiz", kind: "fix", title: "Find the mistake", sub: "Shout “Stop!” at the mistake. Tap to fix.", rows: [
      ["She should goes to bed.", "She should go to bed."],
      ["You should to drink water.", "You should drink water."],
      ["I will can speak English.", "I will be able to speak English."],
      ["We was able to win.", "We were able to win."],
      ["Do I should call her?", "Should I call her?"],
      ["He isn’t able walk.", "He isn’t able to walk."] ] },
    { t: "spot", bg: "yel", title: "Ask your partner", sub: "Pairs. A asks, B answers with a full sentence. Then change!", size: 34,
      cards: ["What should I do when I’m tired?", "What are you able to cook?", "What will you be able to do next year?", "What weren’t you able to do last week?", "What shouldn’t students do in class?", "Should I learn German? Why?"] },

    /* ---------- GAMES ---------- */
    { t: "game", g: "mime", bg: "sky" },
    { t: "game", g: "board" },
    { t: "game", g: "wheel", bg: "sky" },
    { t: "game", g: "build" },
    { t: "game", g: "auction", bg: "ink" },
    { t: "check", items: ["give advice: You should rest. You shouldn’t worry.", "ask for advice: What should I do? Should I…?", "say am / is / are able to (= can)", "say will be able to for the future", "say was / were able to for the past", "avoid the mistakes: should to, will can"] },
    { t: "bye", chips: [["You should practise!", "peach"], ["I’m able to do it!", "mint"], ["I’ll be able to speak English!", "skyb"]] }
  ],
  games: {
    mime: [
      { cue: "you are very tired (yawn) — the class gives advice", say: "You should go to bed!" },
      { cue: "you have a toothache", say: "You should see a dentist!" },
      { cue: "you are very cold", say: "You should wear a coat!" },
      { cue: "you are very hungry", say: "You should eat something!" },
      { cue: "you have a headache", say: "You should take a tablet!" },
      { cue: "it’s raining and you are wet", say: "You should take an umbrella!" },
      { cue: "you are eating a LOT of sweets", say: "You shouldn’t eat so many sweets!" },
      { cue: "you are playing on your phone at 3 a.m.", say: "You shouldn’t play games at night!" },
      { cue: "a baby trying to walk and falling", say: "The baby isn’t able to walk!" },
      { cue: "you are swimming very well", say: "You are able to swim!" },
      { cue: "you are driving a car in the future (point forward)", say: "You will be able to drive!" },
      { cue: "you want to open a jar but you can’t", say: "You aren’t able to open it!" }
    ],
    board: [
      { cat: "Should", qs: [["I’m tired. Give advice.", "You should go to bed / rest."], ["She ___ see a doctor. (good idea)", "should"], ["Ask for advice: what / I / do?", "What should I do?"]] },
      { cat: "Shouldn’t", qs: [["should not =", "shouldn’t"], ["You ___ eat a lot of sweets.", "shouldn’t"], ["Say 2 things students shouldn’t do in class.", "You shouldn’t… (any good answer)"]] },
      { cat: "be able to: now", qs: [["I ___ able to swim.", "am"], ["My parents ___ able to speak Russian.", "are"], ["“She can ski.” with be able to", "She is able to ski."]] },
      { cat: "Future and past", qs: [["Next year I ___ able to drive.", "will be"], ["Yesterday I ___ able to come. (no)", "wasn’t"], ["They ___ able to win last week.", "were"]] },
      { cat: "Fix it", qs: [["He shoulds go home.", "He should go home."], ["I will can drive.", "I will be able to drive."], ["You should to rest.", "You should rest."]] },
      { cat: "Translate", qs: [["Siz dam olishingiz kerak.", "You should rest."], ["Nima qilishim kerak?", "What should I do?"], ["Kelasi yil men mashina hayday olaman.", "Next year I will be able to drive."]] }
    ],
    wheel: [
      { name: "Give advice", tasks: ["Your friend is tired. Give advice.", "Your friend is always late. Give 2 pieces of advice.", "Your friend wants to be healthy. Give advice.", "Your friend can’t sleep. Give advice."] },
      { name: "Shouldn’t", tasks: ["Say 2 things you shouldn’t do at night.", "Say 2 things children shouldn’t do.", "Say what drivers shouldn’t do.", "Say what students shouldn’t do in class."] },
      { name: "Ask for advice", tasks: ["Ask: “What should I do?” — and say your problem.", "Ask a “Should I…?” question.", "Ask the teacher for advice about English.", "Ask: “Should I learn German?”"] },
      { name: "Now", tasks: ["Say 3 things you are able to do.", "Say 1 thing you aren’t able to do.", "Ask a friend: “Are you able to…?”", "Say what your mother is able to cook."] },
      { name: "Future", tasks: ["Say what you will be able to do next year.", "Say what people will be able to do in 2050.", "Say what you won’t be able to do tomorrow.", "Ask: “Will you be able to…?”"] },
      { name: "Past", tasks: ["Say what you were able to do yesterday.", "Say what you weren’t able to do last week.", "Ask: “Were you able to…?”", "Finish: “I was ill, so I wasn’t able to…”"] }
    ],
    build: [
      { w: ["You","should","go","to","bed"], e: "." },
      { w: ["You","shouldn’t","eat","so","many","sweets"], e: "." },
      { w: ["What","should","I","do"], e: "?" },
      { w: ["Should","I","call","him"], e: "?" },
      { w: ["I","am","able","to","swim"], e: "." },
      { w: ["Next","year","I","will","be","able","to","drive"], e: "." },
      { w: ["I","wasn’t","able","to","come"], e: "." },
      { w: ["Will","you","be","able","to","help","me"], e: "?" }
    ],
    auction: [
      { s: "You should see a doctor.", ok: true },
      { s: "He shoulds go home.", ok: false, fix: "He should go home." },
      { s: "You shouldn’t eat so late.", ok: true },
      { s: "You should to drink more water.", ok: false, fix: "You should drink more water." },
      { s: "What should I do?", ok: true },
      { s: "Do I should call her?", ok: false, fix: "Should I call her?" },
      { s: "I am able to speak two languages.", ok: true },
      { s: "Next year I will can drive.", ok: false, fix: "Next year I will be able to drive." },
      { s: "Yesterday I wasn’t able to sleep.", ok: true },
      { s: "They was able to win the game.", ok: false, fix: "They were able to win the game." },
      { s: "Will you be able to come tomorrow?", ok: true },
      { s: "She isn’t able walk yet.", ok: false, fix: "She isn’t able to walk yet." }
    ]
  }
};
