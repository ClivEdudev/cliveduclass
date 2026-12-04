/* Extra lesson: Sentence Factory (taught Friday 4 December 2026, Group A · Elementary).
   A fun sentence-making lesson that uses everything the Elementary group has learned
   EXCEPT the past tenses (no past simple, no past continuous):
   to be, can / can’t, there is / are, this / that / these / those, my / his / ’s / whose,
   present continuous, present simple (+ always, usually, sometimes, never),
   in / on / under / next to / between, in / on / at + time, some / any, how much / how many,
   plurals, commands, have to, must, may, will (future simple) and will be + -ing.
   Three levels, easy → hard (Level 1: 3–5 words, Level 2: two grammar points, Level 3: long
   sentences), then the Boss level: join sentences, 3-word challenges, longest sentence, story chain.
   Uzbek: gap tuzish (Men suzishni bilaman. Bankning yonida kafe bor.) */
window.LESSON = {
  id: "sb1",
  title: "Sentence Factory",
  openDate: "2026-12-04",
  slides: [
    { t: "cover", tag: "Speaking · All our grammar", title: "Sentence <span class='cy'>Factory</span>", lead: "Make sentences: easy → hard · Gap tuzamiz", chips: [["Men suza olaman.", "peach"], ["Bankning yonida kafe bor.", "mint"], ["Ertaga men ishlayman.", "skyb"]] },
    { t: "goals", items: [
      ["Put words in the right order", "can / I / swim → I can swim.", "Men suza olaman."],
      ["Mix two grammar points in one sentence", "There are some apples on the table.", "Stol ustida bir nechta olma bor."],
      ["Make long sentences and a class story", "Every Sunday my brother plays football in the park.", "Har yakshanba akam parkda futbol o’ynaydi."] ] },

    /* ---------- TOOLBOX ---------- */
    { t: "table", eb: "Our grammar toolbox (1)", title: "What do we know?", menu: "Toolbox", head: ["Grammar", "Example", "Uzbek"], rows: [
      ["to be", "I <b class='ca'>am</b> a student.", "Men talabaman."],
      ["can / can’t", "She <b class='ca'>can</b> swim.", "U suza oladi."],
      ["there is / are", "<b class='ca'>There is</b> a bank here.", "Bu yerda bank bor."],
      ["this / these", "<b class='ca'>These</b> are my books.", "Bular mening kitoblarim."],
      ["my / ’s / whose", "This is <b class='ca'>Aziz’s</b> car.", "Bu Azizning mashinasi."],
      ["in / on / next to", "The cat is <b class='ca'>under</b> the bed.", "Mushuk karavot ostida."] ] },
    { t: "table", eb: "Our grammar toolbox (2)", title: "…and more!", head: ["Grammar", "Example", "Uzbek"], rows: [
      ["present simple", "He <b class='ca'>works</b> in a bank.", "U bankda ishlaydi."],
      ["present continuous", "I <b class='ca'>am reading</b> now.", "Men hozir o’qiyapman."],
      ["how often", "I <b class='ca'>always</b> drink tea.", "Men doim choy ichaman."],
      ["some / any", "Is there <b class='ca'>any</b> milk?", "Sut bormi?"],
      ["have to / must", "You <b class='ca'>have to</b> listen.", "Siz tinglashingiz kerak."],
      ["will", "I <b class='ca'>will</b> call you.", "Men sizga qo’ng’iroq qilaman."] ],
      notes: ["Today: no past tenses!", "Bugun o’tgan zamon yo’q"] },
    { t: "formula", bg: "ink", eb: "The sentence machine · Gap mashinasi", title: "Who + verb + what + where + when", rows: [
      { chips: [["My mother", "skyb"], ["cooks", "peach"], ["plov", "mint"]], uz: "Onam palov pishiradi." },
      { chips: [["My mother", "skyb"], ["cooks", "peach"], ["plov", "mint"], ["at home", "butter"]], uz: "Onam uyda palov pishiradi." },
      { chips: [["My mother", "skyb"], ["cooks", "peach"], ["plov", "mint"], ["at home", "butter"], ["every Friday.", "mint"]], uz: "Onam har juma uyda palov pishiradi." } ],
      notes: ["English order: who → verb → what → where → when", "O’zbekchada fe’l oxirida, inglizchada — boshida!"] },
    { t: "spot", bg: "yel", title: "Warm-up: one card, one sentence", sub: "Pick a card. Make a sentence with it. Fast!",
      cards: [{ t: "can", uz: "qila olmoq" }, { t: "There is…", uz: "… bor" }, { t: "These are…", uz: "Bular…" }, { t: "…is …ing now", uz: "hozir …yapti" }, { t: "every day", uz: "har kuni" }, { t: "will", uz: "kelajak" }] },

    /* ---------- LEVEL 1 · EASY ---------- */
    { t: "quiz", kind: "en", w: 640, title: "Level 1 ⭐ Put the words in order", menu: "Level 1 · Easy", sub: "Easy! Say the sentence, then tap to check.", fs: 36, rows: [
      ["swim / I / can", "I can swim."],
      ["is / a / She / teacher", "She is a teacher."],
      ["are / my / These / books", "These are my books."],
      ["a / There / bank / is / here", "There is a bank here."],
      ["is / He / sleeping", "He is sleeping."],
      ["drink / I / tea / always", "I always drink tea."] ] },
    { t: "quiz", kind: "en", w: 640, title: "Level 1 ⭐ More words in order", sub: "Say it, then tap to check.", fs: 36, rows: [
      ["car / This / Aziz’s / is", "This is Aziz’s car."],
      ["under / The / is / cat / the table", "The cat is under the table."],
      ["the door / Open / please", "Open the door, please."],
      ["have / I / work / to", "I have to work."],
      ["you / will / I / help", "I will help you."],
      ["you / Can / cook / ?", "Can you cook?"] ] },
    { t: "spot", bg: "sky", title: "Level 1 ⭐ Emoji sentences", sub: "Look at the emoji. Make a short sentence!", size: 64,
      cards: [{ t: "👧 🏊 ✅", uz: "can" }, { t: "🐱 🛏️ ⬇️", uz: "under" }, { t: "👨‍🍳 🍲 ⏰ now", uz: "…is …ing" }, { t: "🏦 📍 here", uz: "There is…" }, { t: "☕ 🌅 every day", uz: "every day" }, { t: "📞 ➡️ tomorrow", uz: "will" }] },
    { t: "quiz", bg: "yel", kind: "uz", title: "Level 1 ⭐ Say it in English", sub: "Short sentences. Tap to reveal.", rows: [
      ["Men futbol o’ynay olaman.", "I can play football."],
      ["Bu mening telefonim.", "This is my phone."],
      ["Stol ustida kitob bor.", "There is a book on the table."],
      ["U hozir ovqat yeyapti.", "He / She is eating now."],
      ["Men har kuni ishlayman.", "I work every day."],
      ["Ertaga yomg’ir yog’adi.", "It will rain tomorrow."] ] },

    /* ---------- LEVEL 2 · MEDIUM ---------- */
    { t: "quiz", kind: "en", w: 640, title: "Level 2 ⭐⭐ Two grammar points", menu: "Level 2 · Medium", sub: "Longer sentences! Say it, then tap to check.", fs: 32, rows: [
      ["some / There / apples / are / on the table", "There are some apples on the table."],
      ["sister / can’t / My / speak / German", "My sister can’t speak German."],
      ["is / Lola / now / in the kitchen / cooking", "Lola is cooking in the kitchen now."],
      ["usually / at seven / get up / I", "I usually get up at seven."],
      ["bag / Whose / this / is / ?", "Whose bag is this?"],
      ["doesn’t / Bobur / coffee / drink", "Bobur doesn’t drink coffee."] ] },
    { t: "quiz", kind: "en", w: 640, title: "Level 2 ⭐⭐ More in order", sub: "Say it, then tap to check.", fs: 32, rows: [
      ["any / Is / milk / there / ?", "Is there any milk?"],
      ["How many / are / there / students / ?", "How many students are there?"],
      ["on Sunday / will / We / Samarkand / visit", "We will visit Samarkand on Sunday."],
      ["must / You / in class / be quiet", "You must be quiet in class."],
      ["Those / my / are / shoes / brother’s", "Those are my brother’s shoes."],
      ["Does / like / your / plov / father / ?", "Does your father like plov?"] ] },
    { t: "quiz", kind: "en", w: 640, title: "Level 2 ⭐⭐ Change it!", sub: "Make it negative (−) or a question (?). Tap to check.", fs: 32, rows: [
      ["She can drive. (?)", "Can she drive?"],
      ["There are some eggs. (−)", "There aren’t any eggs."],
      ["He plays tennis. (?)", "Does he play tennis?"],
      ["They are watching TV. (−)", "They aren’t watching TV."],
      ["I have to work today. (−)", "I don’t have to work today."],
      ["It will rain tomorrow. (?)", "Will it rain tomorrow?"] ] },
    { t: "spot", bg: "sky", title: "Level 2 ⭐⭐ Emoji sentences", sub: "Use TWO grammar points in one sentence!", size: 52,
      cards: [{ t: "🍎🍎🍎 + 🍽️", uz: "some · on" }, { t: "👨 🗣️ ❌ 🇩🇪", uz: "can’t · speak German" }, { t: "👩‍🍳 🍳 now + 🏠", uz: "…ing · in the kitchen" }, { t: "⏰ 7 + usually", uz: "usually · at" }, { t: "🎒 ❓ whose", uz: "Whose…?" }, { t: "✈️ Samarkand + next week", uz: "will · next week" }] },
    { t: "quiz", kind: "fix", title: "Level 2 ⭐⭐ Find the mistake", sub: "Shout “Stop!” at the mistake. Tap to fix.", rows: [
      ["She can speaks English.", "She can speak English."],
      ["There is two cats in the garden.", "There are two cats in the garden."],
      ["I am usually get up at seven.", "I usually get up at seven."],
      ["This is Lola bag.", "This is Lola’s bag."],
      ["Is there some milk?", "Is there any milk?"],
      ["He don’t work on Sunday.", "He doesn’t work on Sunday."] ] },

    /* ---------- LEVEL 3 · HARD ---------- */
    { t: "quiz", kind: "en", title: "Level 3 ⭐⭐⭐ Make it bigger!", menu: "Level 3 · Hard", sub: "Add the words in the right place. Tap to check.", w: 820, fs: 30, rows: [
      ["I drink tea. + always · in the morning", "I always drink tea in the morning."],
      ["My father works. + in a bank · in Tashkent", "My father works in a bank in Tashkent."],
      ["There is a cafe. + nice · next to the park", "There is a nice cafe next to the park."],
      ["She is reading. + a book · in her room · now", "She is reading a book in her room now."],
      ["We will go. + to the bazaar · on Saturday", "We will go to the bazaar on Saturday."],
      ["I have to do. + my homework · at six · every day", "I have to do my homework at six every day."] ] },
    { t: "quiz", kind: "en", title: "Level 3 ⭐⭐⭐ Long sentences in order", sub: "Think first! Say it, then tap to check.", w: 820, fs: 30, rows: [
      ["never / on Sundays / My / works / mother", "My mother never works on Sundays."],
      ["any / There / in the fridge / bread / isn’t", "There isn’t any bread in the fridge."],
      ["are / What / doing / your friends / now / ?", "What are your friends doing now?"],
      ["can’t / because / I / come / have to / I / work", "I can’t come because I have to work."],
      ["How much / does / cost / this / jacket / ?", "How much does this jacket cost?"],
      ["at 8 tomorrow / will / be / I / sleeping", "At 8 tomorrow I will be sleeping."] ] },
    { t: "quiz", bg: "yel", kind: "uz", title: "Level 3 ⭐⭐⭐ Say it in English", sub: "Long sentences! Tap to reveal.", w: 800, rows: [
      ["Mening akam gitara chala oladi, lekin qo’shiq ayta olmaydi.", "My brother can play the guitar, but he can’t sing."],
      ["Bankning yonida katta supermarket bor.", "There is a big supermarket next to the bank."],
      ["Opam hozir oshxonada palov pishiryapti.", "My sister is cooking plov in the kitchen now."],
      ["Biz odatda shanba kuni buvimnikiga boramiz.", "We usually go to my grandma’s on Saturday."],
      ["Muzlatgichda sut bormi?", "Is there any milk in the fridge?"],
      ["Ertaga men ishlashim kerak, shuning uchun kela olmayman.", "Tomorrow I have to work, so I can’t come."] ] },
    { t: "quiz", kind: "fix", title: "Level 3 ⭐⭐⭐ Find the mistake", sub: "Harder! Tap to fix.", rows: [
      ["How many water do you drink?", "How much water do you drink?"],
      ["My friend is work in a shop every day.", "My friend works in a shop every day."],
      ["Look! The childs are playing in the park.", "Look! The children are playing in the park."],
      ["She have to go to school at eight.", "She has to go to school at eight."],
      ["I will to visit you on Monday.", "I will visit you on Monday."],
      ["Whose is this phone? It’s Madina phone.", "Whose phone is this? It’s Madina’s phone."] ] },

    /* ---------- BOSS LEVEL ---------- */
    { t: "quiz", kind: "en", title: "Boss level 👑 Join two sentences", menu: "Boss level", sub: "Make ONE sentence. Tap to check.", w: 820, fs: 30, rows: [
      ["There is a cafe. It is next to the bank.", "There is a cafe next to the bank."],
      ["I can swim. I can’t ski.", "I can swim, but I can’t ski."],
      ["She is tired. She has to work.", "She is tired, but she has to work."],
      ["I like tea. I don’t like coffee.", "I like tea, but I don’t like coffee."],
      ["It’s cold. I will close the window.", "It’s cold, so I will close the window."],
      ["Aziz is at home. He is sleeping.", "Aziz is sleeping at home."] ] },
    { t: "spot", bg: "yel", title: "Boss level 👑 The 3-word challenge", sub: "Teams! Use ALL 3 words in ONE sentence. Good sentence = 1 point. Long and right = 2 points!", size: 40,
      cards: ["can · guitar · sister", "there are · some · fridge", "always · tea · morning", "now · park · playing", "will · Samarkand · next week", "have to · homework · every day"] },
    { t: "spot", bg: "sky", title: "Boss level 👑 Longest sentence wins!", sub: "Start with the card. Each student adds 1–3 words. A mistake? The other team gets the sentence!", size: 46,
      cards: ["My mother…", "There is…", "Every Sunday…", "Right now…", "Tomorrow I will…", "In my bag…"] },
    { t: "spot", bg: "yel", title: "Boss level 👑 Class story chain", sub: "One student, one sentence. Make a funny story together! Use different grammar every time.", size: 40,
      cards: [{ t: "Bobur lives in Tashkent…", uz: "present simple" }, { t: "There is a strange box in his room…", uz: "there is" }, { t: "Look! Something is moving…", uz: "…is …ing" }, { t: "He can’t open it…", uz: "can’t" }, { t: "He has to call his friend…", uz: "have to" }, { t: "Tomorrow they will…", uz: "will" }] },
    { t: "spot", bg: "sky", title: "Talk to your partner", sub: "Pairs. A asks, B answers with a LONG sentence (8+ words). Then change!", size: 36,
      cards: ["What can you do well?", "What is there in your room?", "What do you usually do on Sundays?", "What is your family doing now?", "What do you have to do this week?", "What will you do in the New Year holiday?"] },

    /* ---------- GAMES ---------- */
    { t: "game", g: "mime", bg: "sky" },
    { t: "game", g: "board" },
    { t: "game", g: "wheel", bg: "sky" },
    { t: "game", g: "build" },
    { t: "game", g: "auction", bg: "ink" },
    { t: "check", items: ["put words in the right order: who → verb → what → where → when", "make sentences with can, there is, this / these and ’s", "make sentences in present simple and present continuous", "use some / any, how much / how many, have to and will", "make negatives and questions", "join two sentences with but and so"] },
    { t: "bye", chips: [["I can make sentences!", "peach"], ["I can join sentences!", "mint"], ["See you on Monday!", "skyb"]] }
  ],
  games: {
    mime: [
      { cue: "you can play the piano, but you can’t sing (try to sing badly)", say: "You can play the piano, but you can’t sing!" },
      { cue: "you are cooking plov in the kitchen now", say: "You are cooking plov in the kitchen!" },
      { cue: "you always brush your teeth in the morning", say: "You always brush your teeth in the morning!" },
      { cue: "there is a big dog next to you (be scared)", say: "There is a big dog next to you!" },
      { cue: "you are looking for something under the table", say: "You are looking under the table!" },
      { cue: "you have to wash the car, but you are tired", say: "You have to wash the car!" },
      { cue: "it’s cold — offer to close the window", say: "I’ll close the window!" },
      { cue: "these shoes are too small for you", say: "These shoes are too small!" },
      { cue: "you are drinking hot tea and reading a newspaper", say: "You are drinking tea and reading a newspaper!" },
      { cue: "you never get up early (sleep, alarm, sleep again)", say: "You never get up early!" },
      { cue: "you are buying apples at the bazaar: “How much…?”", say: "How much are the apples?" },
      { cue: "a teacher: “Be quiet! Open your books!”", say: "Be quiet! Open your books!" },
      { cue: "at this time tomorrow you will be flying on a plane", say: "At this time tomorrow you will be flying!" },
      { cue: "your phone is ringing, but you are swimming", say: "Your phone is ringing, but you are swimming!" }
    ],
    board: [
      { cat: "Word order", qs: [["can / I / dance", "I can dance."], ["always / She / late / is", "She is always late."], ["is / Where / station / the / ?", "Where is the station?"]] },
      { cat: "There is / are", qs: [["___ a book on the desk.", "There is"], ["___ any eggs? — No, there aren’t.", "Are there"], ["Say 2 things there are in this room.", "There are… (any good answer)"]] },
      { cat: "Now or every day?", qs: [["Look! It ___ (snow).", "is snowing"], ["He ___ (work) in a bank.", "works"], ["What ___ you usually ___ on Sunday?", "do … do"]] },
      { cat: "Some, any, how", qs: [["How ___ apples?", "many"], ["How ___ water?", "much"], ["Is there ___ sugar? — Yes, there is ___.", "any · some"]] },
      { cat: "Join them", qs: [["I like tea. I don’t like coffee. (but)", "I like tea, but I don’t like coffee."], ["It’s hot. I’ll open the window. (so)", "It’s hot, so I’ll open the window."], ["I can’t come. I have to work. (because)", "I can’t come because I have to work."]] },
      { cat: "Translate", qs: [["Bu Azizning mashinasi.", "This is Aziz’s car."], ["Men hozir ishlayapman.", "I am working now."], ["Ertaga men ishlashim kerak.", "Tomorrow I have to work."]] }
    ],
    wheel: [
      { name: "Me", tasks: ["Say 3 things you can do.", "Say 2 things you always do in the morning.", "Say what you are wearing now.", "Say what you will do tonight."] },
      { name: "My family", tasks: ["Say what your mother does every day.", "Say what your father can’t do.", "Say what your family is doing now.", "Say who in your family has to work on Saturday."] },
      { name: "This room", tasks: ["Say 3 sentences with “There is / There are”.", "Point and say: “This is…” and “Those are…”.", "Say where 3 things are: in, on, under, next to.", "Say what 2 classmates are doing now."] },
      { name: "My town", tasks: ["Say 3 things there are in your town.", "Say where the bazaar is.", "Say what people usually do in the park.", "Say what you will do in town this weekend."] },
      { name: "Questions", tasks: ["Ask a friend a “Can you…?” question.", "Ask “How many…?”.", "Ask “What do you usually…?”.", "Ask “Whose … is this?”."] },
      { name: "Long sentence", tasks: ["Make a sentence with 8+ words.", "Make a sentence with “but”.", "Make a sentence with “because”.", "Make a sentence with “so”."] }
    ],
    build: [
      { w: ["I","can","play","the","guitar"], e: "." },
      { w: ["There","are","some","apples","on","the","table"], e: "." },
      { w: ["This","is","my","brother’s","car"], e: "." },
      { w: ["My","mother","is","cooking","plov","now"], e: "." },
      { w: ["We","usually","go","to","the","bazaar","on","Sunday"], e: "." },
      { w: ["Is","there","any","milk","in","the","fridge"], e: "?" },
      { w: ["How","many","students","are","there","in","your","class"], e: "?" },
      { w: ["I","can’t","come","because","I","have","to","work"], e: "." },
      { w: ["We","will","visit","Samarkand","next","week"], e: "." },
      { w: ["What","are","you","doing","in","the","kitchen"], e: "?" }
    ],
    auction: [
      { s: "My sister can speak three languages.", ok: true },
      { s: "There is three banks in our street.", ok: false, fix: "There are three banks in our street." },
      { s: "Those are Bobur’s shoes.", ok: true },
      { s: "She is always drink tea in the morning.", ok: false, fix: "She always drinks tea in the morning." },
      { s: "Look! The children are playing in the park.", ok: true },
      { s: "How much apples do you want?", ok: false, fix: "How many apples do you want?" },
      { s: "Is there any sugar in the kitchen?", ok: true },
      { s: "He have to work on Saturday.", ok: false, fix: "He has to work on Saturday." },
      { s: "I will call you tomorrow.", ok: true },
      { s: "My father don’t like coffee.", ok: false, fix: "My father doesn’t like coffee." },
      { s: "The cat is sleeping under the table.", ok: true },
      { s: "Whose is this bag? — It’s Lola bag.", ok: false, fix: "Whose bag is this? — It’s Lola’s bag." }
    ]
  }
};
