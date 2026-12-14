/* Extra lesson: Let’s talk! (speaking lesson, Group A · Elementary, Monday 14 December 2026).
   A whole lesson of speaking games that recycles the group’s grammar (present simple and continuous,
   past, will / will be able to, should, can, there is, have to).
   First the tools for keeping a conversation going (Really? Why? What about you? I think… I agree),
   the "answer + reason + example" rule, then speaking rounds from easy to hard:
   quick questions → This or that? → Would you rather…? → Two truths and a lie → Find someone who… →
   Just a minute! → role-plays (doctor, cafe, bazaar, directions, invitation) → Agony aunt → Future me →
   Agree or disagree? → Tell a story.
   Uzbek: gaplashamiz! Javob + sabab + misol. */
window.LESSON = {
  id: "sp1",
  title: "Let’s talk!",
  openDate: "2026-12-14",
  slides: [
    { t: "cover", tag: "Speaking · Elementary", title: "Let’s <span class='cy'>talk</span>!", lead: "A speaking lesson · Gaplashamiz!", chips: [["Really? Why?", "peach"], ["I think…", "mint"], ["What about you?", "skyb"]] },
    { t: "goals", items: [
      ["Give long answers", "Yes, I do, because it’s delicious. For example…", "Uzun javob bering: sabab va misol bilan."],
      ["Keep the talk going", "Really? Why? What about you?", "Suhbatni davom ettiring."],
      ["Speak in games and role-plays", "At the doctor, at the cafe, at the bazaar…", "O’yin va rollarda gapiring."] ] },

    /* ---------- TOOLS ---------- */
    { t: "table", eb: "Useful phrases · Foydali iboralar", title: "Keep the talk going!", menu: "Useful phrases", head: ["When?", "Say…", "Uzbek"], rows: [
      ["Show interest", "<b class='ca'>Really?</b> · <b class='ca'>Wow!</b> · <b class='ca'>That’s interesting!</b>", "Rostdanmi? · Voy! · Qiziq ekan!"],
      ["Ask for more", "<b class='cw'>Why?</b> · <b class='cw'>Tell me more.</b>", "Nega? · Batafsil aytib bering."],
      ["Ask back", "<b class='cw'>What about you?</b> · <b class='cw'>And you?</b>", "Sizchi?"],
      ["Give your opinion", "<b class='ca'>I think…</b> · <b class='ca'>In my opinion…</b>", "Menimcha…"],
      ["Agree / disagree", "<b class='ca'>I agree.</b> · <b class='cn'>I don’t agree.</b>", "Qo’shilaman. · Qo’shilmayman."],
      ["Need time", "<b class='ca'>Well…</b> · <b class='ca'>Let me think…</b>", "Xo’sh… · O’ylab ko’ray…"] ] },
    { t: "formula", bg: "ink", eb: "The secret · Sir", title: "Answer + reason + example", rows: [
      { chips: [["Do you like tea?", "skyb"], ["Yes, I do.", "mint"]], uz: "Juda qisqa! 😴" },
      { chips: [["Yes, I do,", "mint"], ["because it’s hot and tasty.", "peach"]], uz: "Yaxshiroq: sabab bilan." },
      { chips: [["Yes, I do,", "mint"], ["because it’s tasty.", "peach"], ["I drink it every morning.", "butter"]], uz: "Zo’r! Sabab + misol." } ],
      notes: ["Never answer with one word!", "because… · for example… · and…"] },
    { t: "cols", eb: "Short or long?", title: "Make your answer bigger", cols: [
      { bg: "peach", label: "Short 😴", lc: "r", fs: 32, lines: ["— Where do you live?", "— Andijan.", "— Can you cook?", "— No."], uz: "Juda qisqa." },
      { bg: "mint", label: "Long 😃", lc: "g", fs: 32, lines: ["— I live in Andijan, near the bazaar.", "It’s a big, green city.", "— No, I can’t, but my mum", "cooks amazing plov!"], uz: "Ko’proq gapiring!" } ],
      notes: ["Add: where? why? who? when?"] },

    /* ---------- LEVEL 1 ---------- */
    { t: "spot", bg: "yel", title: "Round 1 ⭐ Quick questions", menu: "Round 1 · Quick", sub: "Pick a card. Answer with 2–3 sentences. Then ask: “What about you?”", size: 40,
      cards: [{ t: "What do you do every morning?", uz: "Har kuni ertalab nima qilasiz?" }, { t: "What are you wearing today?", uz: "Bugun nima kiygansiz?" }, { t: "What can you cook?", uz: "Nima pishira olasiz?" }, { t: "What is there in your bag?", uz: "Sumkangizda nima bor?" }, { t: "What did you do yesterday?", uz: "Kecha nima qildingiz?" }, { t: "What will you do tonight?", uz: "Bugun kechqurun nima qilasiz?" }] },
    { t: "spot", bg: "sky", title: "Round 2 ⭐ This or that?", menu: "This or that?", sub: "Choose one and say WHY: “I prefer tea, because…”", size: 46,
      cards: [{ t: "tea or coffee?", uz: "choy yoki qahva?" }, { t: "summer or winter?", uz: "yoz yoki qish?" }, { t: "city or village?", uz: "shahar yoki qishloq?" }, { t: "cats or dogs?", uz: "mushuk yoki it?" }, { t: "plov or pizza?", uz: "palov yoki pitsa?" }, { t: "books or films?", uz: "kitob yoki film?" }] },
    { t: "spot", bg: "yel", title: "Round 3 ⭐⭐ Would you rather…?", menu: "Would you rather", sub: "“I’d rather… because…”  Your partner: “Really? Why?”", size: 34,
      cards: [{ t: "…be able to fly or be able to be invisible?", uz: "uchish yoki ko’rinmas bo’lish?" }, { t: "…live without a phone or without TV?", uz: "telefonsiz yoki televizorsiz?" }, { t: "…speak 5 languages or play 5 instruments?", uz: "5 ta til yoki 5 ta cholg’u?" }, { t: "…live in the mountains or by the sea?", uz: "tog’da yoki dengiz bo’yida?" }, { t: "…eat only plov or only pizza for a year?", uz: "bir yil faqat palov yoki pitsa?" }, { t: "…be rich or be famous?", uz: "boy yoki mashhur bo’lish?" }] },
    { t: "spot", bg: "sky", title: "Round 4 ⭐⭐ Two truths and a lie", menu: "Two truths and a lie", sub: "Say 3 sentences about you: 2 are true, 1 is a lie. The class asks questions and guesses the lie!", size: 36,
      cards: [{ t: "I can…", uz: "Men … qila olaman" }, { t: "Last summer I…", uz: "O’tgan yozda men…" }, { t: "When I was a child, I…", uz: "Bolaligimda men…" }, { t: "My family…", uz: "Oilam…" }, { t: "Every weekend I…", uz: "Har dam olish kuni…" }, { t: "Next year I will…", uz: "Kelasi yil men…" }] },
    { t: "spot", bg: "yel", title: "Round 5 ⭐⭐ Find someone who…", menu: "Find someone who", sub: "Stand up! Ask everyone: “Can you…? / Do you…? / Did you…?” Find a person for each card. Ask one more question!", size: 34,
      cards: [{ t: "…can swim.", uz: "Can you swim?" }, { t: "…gets up before 6.", uz: "Do you get up…?" }, { t: "…has a brother.", uz: "Do you have…?" }, { t: "…watched a film yesterday.", uz: "Did you watch…?" }, { t: "…will travel next summer.", uz: "Will you travel…?" }, { t: "…doesn’t like tea.", uz: "Do you like tea?" }] },
    { t: "spot", bg: "sky", title: "Round 6 ⭐⭐⭐ Just a minute!", menu: "Just a minute", sub: "Talk for ONE minute about the card. No long stops! The class counts the stops. Teams: fewer stops = 1 point.", size: 46,
      cards: [{ t: "My family", uz: "Oilam" }, { t: "My town", uz: "Shahrim" }, { t: "My favourite food", uz: "Sevimli taomim" }, { t: "My weekend", uz: "Dam olish kunim" }, { t: "My dream job", uz: "Orzuimdagi ish" }, { t: "My phone", uz: "Telefonim" }] },

    /* ---------- ROLE-PLAYS ---------- */
    { t: "examples", eb: "Role-play: at the doctor", title: "A model dialogue", menu: "Role-plays", items: [
      ["<span class='cw'>Doctor:</span> Hello! What’s the matter?", "Salom! Nima bo’ldi?"],
      ["<span class='ca'>Patient:</span> I have a headache and I’m very tired.", "Boshim og’riyapti va juda charchadim."],
      ["<span class='cw'>Doctor:</span> Do you sleep well?", "Yaxshi uxlaysizmi?"],
      ["<span class='ca'>Patient:</span> No, I don’t. I play games at night.", "Yo’q. Kechasi o’yin o’ynayman."],
      ["<span class='cw'>Doctor:</span> You should sleep 8 hours. You shouldn’t play at night.", "8 soat uxlashingiz kerak."],
      ["<span class='ca'>Patient:</span> OK. Thank you, doctor!", "Xo’p. Rahmat, doktor!"] ] },
    { t: "spot", bg: "yel", title: "Round 7 ⭐⭐⭐ Role-play time!", sub: "Pairs. Pick a card. Make a short dialogue (6+ lines). Then show the class!", size: 36,
      cards: [{ t: "🩺 At the doctor", uz: "should / shouldn’t" }, { t: "☕ At the cafe", uz: "Can I have…? How much…?" }, { t: "🍎 At the bazaar", uz: "How much are…? some / any" }, { t: "🗺️ Asking the way", uz: "Where is…? next to, opposite" }, { t: "🎉 Inviting a friend", uz: "Will you…? Are you free…?" }, { t: "📞 A phone call", uz: "What are you doing now?" }] },
    { t: "spot", bg: "sky", title: "Round 8 ⭐⭐⭐ Agony aunt", menu: "Agony aunt", sub: "One student reads a problem. Three students give advice. The class chooses the best advice!", size: 36,
      cards: [{ t: "I can’t sleep at night.", uz: "Kechasi uxlay olmayman." }, { t: "I want to learn English fast.", uz: "Ingliz tilini tez o’rganmoqchiman." }, { t: "My friend doesn’t talk to me.", uz: "Do’stim men bilan gaplashmayapti." }, { t: "I spend all my money.", uz: "Butun pulimni sarflab qo’yaman." }, { t: "I’m always on my phone.", uz: "Doim telefondaman." }, { t: "I’m nervous before exams.", uz: "Imtihon oldidan hayajonlanaman." }] },
    { t: "spot", bg: "yel", title: "Round 9 ⭐⭐⭐ Future me", menu: "Future me", sub: "Imagine you in 10 years. Say 3 sentences with will and will be able to.", size: 40,
      cards: [{ t: "Where will you live?", uz: "Qayerda yashaysiz?" }, { t: "What job will you have?", uz: "Qanday ishingiz bo’ladi?" }, { t: "What will you be able to do?", uz: "Nimalarni qila olasiz?" }, { t: "Will you have a family?", uz: "Oilangiz bo’ladimi?" }, { t: "What car will you drive?", uz: "Qanday mashina haydaysiz?" }, { t: "What will you do every day?", uz: "Har kuni nima qilasiz?" }] },
    { t: "spot", bg: "sky", title: "Round 10 ⭐⭐⭐ Agree or disagree?", menu: "Agree or disagree", sub: "Read the sentence. Say “I agree, because…” or “I don’t agree, because…”. Then ask: “What do you think?”", size: 34,
      cards: [{ t: "Children shouldn’t have phones.", uz: "Bolalarda telefon bo’lmasligi kerak." }, { t: "English is easy.", uz: "Ingliz tili oson." }, { t: "Summer is better than winter.", uz: "Yoz qishdan yaxshi." }, { t: "Students should have no homework.", uz: "O’quvchilarga uy vazifasi berilmasligi kerak." }, { t: "Robots will do all our jobs.", uz: "Robotlar barcha ishimizni qiladi." }, { t: "Money makes people happy.", uz: "Pul odamlarni baxtli qiladi." }] },
    { t: "spot", bg: "yel", title: "Boss round 👑 Tell a story", menu: "Tell a story", sub: "Teams. Use ALL the words in a short story (6+ sentences). Best story wins!", size: 34,
      cards: ["yesterday · rain · umbrella · was walking", "bazaar · money · How much…? · funny", "a strange phone call · at midnight · scared", "my birthday · cake · friends · surprise", "a lost cat · next to · found", "a dream · fly · will be able to"] },
    { t: "quiz", kind: "fix", title: "Speaking mistakes", sub: "We often say these! Tap to fix.", rows: [
      ["I am agree with you.", "I agree with you."],
      ["What about you? — Me too like tea.", "I like tea too."],
      ["He don’t like football.", "He doesn’t like football."],
      ["I am live in Andijan.", "I live in Andijan."],
      ["Yesterday I go to the bazaar.", "Yesterday I went to the bazaar."],
      ["You should to sleep more.", "You should sleep more."] ] },

    /* ---------- GAMES ---------- */
    { t: "game", g: "mime", bg: "sky" },
    { t: "game", g: "board" },
    { t: "game", g: "wheel", bg: "sky" },
    { t: "game", g: "build" },
    { t: "game", g: "auction", bg: "ink" },
    { t: "check", items: ["give long answers: answer + reason + example", "keep the talk going: Really? Why? What about you?", "give my opinion: I think… I agree / I don’t agree", "talk for one minute about me", "do a role-play at the doctor, cafe or bazaar", "tell a short story with my team"] },
    { t: "bye", chips: [["Really? Why?", "peach"], ["What about you?", "mint"], ["See you on Thursday!", "skyb"]] }
  ],
  games: {
    mime: [
      { cue: "you are a doctor listening to a patient", say: "You are a doctor!" },
      { cue: "you are a waiter taking an order in a cafe", say: "You are a waiter!" },
      { cue: "you are buying apples at the bazaar and asking the price", say: "How much are the apples?" },
      { cue: "you are lost and asking the way", say: "Excuse me, where is the station?" },
      { cue: "you are inviting a friend to your birthday", say: "Will you come to my party?" },
      { cue: "you are very surprised: “Really?!”", say: "Really?!" },
      { cue: "you agree — nod and smile", say: "I agree!" },
      { cue: "you don’t agree — shake your head", say: "I don’t agree!" },
      { cue: "you are thinking hard: “Well… let me think…”", say: "Let me think…" },
      { cue: "you are talking on the phone and walking", say: "You are talking on the phone!" },
      { cue: "you are telling a scary story", say: "You are telling a story!" },
      { cue: "you are giving advice to a sad friend", say: "You should…!" }
    ],
    board: [
      { cat: "Phrases", qs: [["Show interest: one word!", "Really? / Wow!"], ["Ask back:", "What about you?"], ["Give your opinion:", "I think… / In my opinion…"]] },
      { cat: "Long answers", qs: [["Do you like winter? (answer + reason)", "Yes, I do, because… (any good answer)"], ["Where do you live? (3 sentences)", "I live in… It’s… (any good answer)"], ["What did you do yesterday? (2 sentences)", "Yesterday I… (any good answer)"]] },
      { cat: "This or that", qs: [["Tea or coffee? Why?", "I prefer… because…"], ["City or village? Why?", "I prefer… because…"], ["Would you rather fly or be invisible?", "I’d rather… because…"]] },
      { cat: "Role-play", qs: [["Doctor: “What’s the matter?” — answer!", "I have a headache. (any good answer)"], ["Cafe: order a drink.", "Can I have a tea, please?"], ["Ask the price at the bazaar.", "How much is it / are they?"]] },
      { cat: "Agree?", qs: [["“English is easy.” Agree or disagree? Why?", "I agree / I don’t agree, because…"], ["“Children shouldn’t have phones.”", "I agree / I don’t agree, because…"], ["“Summer is better than winter.”", "I agree / I don’t agree, because…"]] },
      { cat: "Fix it", qs: [["I am agree.", "I agree."], ["He don’t like tea.", "He doesn’t like tea."], ["Yesterday I go home.", "Yesterday I went home."]] }
    ],
    wheel: [
      { name: "About me", tasks: ["Talk for 30 seconds about your family.", "Talk for 30 seconds about your town.", "Say 3 things you can do and 1 you can’t.", "Say what you did last weekend."] },
      { name: "Ask me!", tasks: ["Ask the teacher 3 questions.", "Ask a friend: “What will you do tonight?” — and ask “Why?”", "Ask a friend 2 questions about his family.", "Ask a friend: “What are you doing after class?”"] },
      { name: "Opinion", tasks: ["Say what you think about homework.", "Say what you think about social media.", "Say the best food in Uzbekistan and why.", "Say the best season and why."] },
      { name: "Would you rather", tasks: ["Fly or be invisible? Why?", "Be rich or be famous? Why?", "Mountains or sea? Why?", "No phone or no TV? Why?"] },
      { name: "Role-play", tasks: ["Be a doctor. Give advice to a classmate.", "Be a waiter. Take a classmate’s order.", "Sell something to a classmate at the bazaar.", "Invite a classmate to a party."] },
      { name: "Story", tasks: ["Tell a funny story (3 sentences).", "Finish: “Yesterday I was walking home when…”", "Tell about your best day.", "Tell about a dream you had."] }
    ],
    build: [
      { w: ["What","about","you"], e: "?" },
      { w: ["I","agree","with","you"], e: "." },
      { w: ["I","don’t","agree","because","it’s","difficult"], e: "." },
      { w: ["I","think","English","is","interesting"], e: "." },
      { w: ["Can","I","have","a","cup","of","tea","please"], e: "?" },
      { w: ["How","much","are","the","apples"], e: "?" },
      { w: ["Excuse","me","where","is","the","station"], e: "?" },
      { w: ["Would","you","like","to","come","to","my","party"], e: "?" },
      { w: ["I’d","rather","live","by","the","sea"], e: "." },
      { w: ["You","should","sleep","more"], e: "." }
    ],
    auction: [
      { s: "I agree with you.", ok: true },
      { s: "I am agree with you.", ok: false, fix: "I agree with you." },
      { s: "What do you think?", ok: true },
      { s: "What you think?", ok: false, fix: "What do you think?" },
      { s: "In my opinion, summer is the best season.", ok: true },
      { s: "Can I have a tea, please?", ok: true },
      { s: "How much it is?", ok: false, fix: "How much is it?" },
      { s: "Excuse me, where is the bank?", ok: true },
      { s: "I’d rather to live in a village.", ok: false, fix: "I’d rather live in a village." },
      { s: "Would you like to come to my party?", ok: true },
      { s: "He don’t like coffee.", ok: false, fix: "He doesn’t like coffee." },
      { s: "Yesterday I go to the cinema.", ok: false, fix: "Yesterday I went to the cinema." }
    ]
  }
};
