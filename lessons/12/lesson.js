/* Lesson 12 · Week 2 review
   A games day with every week 2 topic mixed: present simple or continuous (lesson 7),
   always / usually / often / sometimes / never (lesson 8), in / on / under / next to / between (lesson 9),
   telling the time and at / on / in (lesson 10), some / any with countable and uncountable food (lesson 11).
   Week 1 (can, there is / are, this / these, ’s, -ing) comes back in the games.
   Uzbek: har kuni / hozir · odatda, hech qachon · ustida, tagida, orasida · soat nechada? · bormi? yo’q.
   Built for Monday 30 November 2026. */
window.LESSON = {
  n: 12,
  title: "Week 2 review",
  slides: [
    { t: "cover", tag: "Lesson 12 · Review", title: "Week 2<br><span class='cy'>Review</span>", lead: "every day or now · how often · where · when · some / any · 2-hafta takrori", chips: [["Let’s play!", "peach"], ["O’ynaymiz!", "mint"], ["Takrorlaymiz!", "skyb"]] },
    { t: "examples", title: "This week we learned", items: [
      ["She <span class='ca'>works</span> in a bank. Now she <span class='ca'>is drinking</span> tea.", "U bankda ishlaydi. Hozir u choy ichyapti."],
      ["I <span class='ca'>usually</span> get up at seven. I <span class='cn'>never</span> drink coffee.", "Men odatda soat yettida turaman. Men hech qachon qahva ichmayman."],
      ["The cat is <span class='ca'>under</span> the table, <span class='ca'>next to</span> my bag.", "Mushuk stol tagida, sumkamning yonida."],
      ["Class is <span class='ca'>at</span> two <span class='ca'>on</span> Monday. My birthday is <span class='ca'>in</span> May.", "Dars dushanba kuni soat ikkida. Tug’ilgan kunim may oyida."],
      ["There are <span class='ca'>some</span> apples, but there isn’t <span class='cn'>any</span> milk.", "Bir nechta olma bor, lekin sut yo’q."],
      ["<span class='cw'>Do</span> you…? <span class='cw'>How often</span>…? <span class='cw'>Where</span> is…? <span class='cw'>What time</span>…? <span class='cw'>Is there any</span>…?", "Har bir mavzu uchun savollar!"] ] },
    { t: "spot", bg: "yel", title: "Warm-up: one sentence each", sub: "Pick a start. Say one true sentence about you.",
      cards: ["Every day I…", "Right now I am…", "I never…", "My phone is in / on / next to…", "I get up at…", "In my fridge there is some…"] },
    { t: "quiz", bg: "yel", kind: "uz", title: "Quiz 1: say it in English", sub: "All topics mixed. Tap to reveal.", w: 720, rows: [
      ["Otam har kuni ishlaydi.", "My father works every day."],
      ["Hozir yomg’ir yog’yapti.", "It is raining now."],
      ["Men odatda choy ichaman.", "I usually drink tea."],
      ["Kalitlar stol ustida.", "The keys are on the table."],
      ["Dars soat ikkida boshlanadi.", "The lesson starts at two o’clock."],
      ["Muzlatgichda sut yo’q.", "There isn’t any milk in the fridge."] ] },
    { t: "gaps", title: "Which word is missing?", sub: "All topics mixed. Tap to check.", fs: 36, w: 300, rows: [
      ["Aziz ___ (play) football every Sunday.", "plays"], ["Look! The baby ___ (sleep).", "is sleeping"],
      ["I get up ___ seven o’clock.", "at"], ["My birthday is ___ June.", "in"],
      ["Is there ___ sugar?", "any"], ["The cat is ___ the bed. (karavot tagida)", "under"] ] },
    { t: "gaps", title: "Harder: which word?", sub: "Think first, then tap to check.", fs: 34, w: 260, rows: [
      ["She ___ goes to the gym. (100%)", "always"], ["We don’t have class ___ Sunday.", "on"],
      ["The bank is ___ the pharmacy and the hotel.", "between"], ["___ your sister speak English?", "Does"],
      ["There are ___ eggs in the fridge.", "some"], ["7:30 = It’s ___ past seven.", "half"] ] },
    { t: "quiz", kind: "en", title: "Quiz 2: make it negative and a question", sub: "Say both. Tap to check.", fs: 34, rows: [
      ["She works on Saturdays.", "She doesn’t work on Saturdays. · Does she work on Saturdays?"],
      ["They are playing chess.", "They aren’t playing chess. · Are they playing chess?"],
      ["There are some grapes.", "There aren’t any grapes. · Are there any grapes?"],
      ["He usually walks to school.", "He doesn’t usually walk to school. · Does he usually walk to school?"] ] },
    { t: "quiz", kind: "fix", title: "Find the mistake", sub: "Shout “Stop!” at the mistake. Tap to fix.", rows: [
      ["He work in a hospital.", "He works in a hospital."],
      ["I am liking plov.", "I like plov."],
      ["She always is late.", "She is always late."],
      ["I get up in seven o’clock.", "I get up at seven o’clock."],
      ["There isn’t some milk.", "There isn’t any milk."],
      ["Do she live in Samarkand?", "Does she live in Samarkand?"] ] },
    { t: "spot", bg: "sky", title: "Talk for 30 seconds!", sub: "Pick a card. Talk about it for 30 seconds. Use the week 2 words!", size: 46,
      cards: ["My day: I get up at…", "On Sunday I usually…", "Where is your phone now?", "What is your mother doing now?", "What is in your fridge?", "How often do you eat plov?"] },
    { t: "spot", bg: "yel", title: "Interview a classmate", sub: "Pairs. A asks, B answers with a full sentence. Then change!", size: 42,
      cards: [{ t: "How often do you go to the cinema?", uz: "Qanchalik tez-tez kinoga borasiz?" }, { t: "What time do you get up?", uz: "Soat nechada turasiz?" }, { t: "Where is your bag?", uz: "Sumkangiz qayerda?" }, { t: "Is there any bread at home?", uz: "Uyda non bormi?" }, { t: "What do you do on Saturdays?", uz: "Shanba kunlari nima qilasiz?" }, { t: "When is your birthday?", uz: "Tug’ilgan kuningiz qachon?" }] },

    /* ---------- GAMES ---------- */
    { t: "game", g: "wheel", bg: "ink" },
    { t: "game", g: "board" },
    { t: "game", g: "mime", bg: "sky" },
    { t: "game", g: "build" },
    { t: "game", g: "auction", bg: "ink" },
    { t: "check", items: ["say what I do every day and what I am doing now", "say how often: always, usually, sometimes, never", "say where things are: in, on, under, next to, between", "tell the time and use at, on, in", "use some and any with food words", "ask a question for every topic"] },
    { t: "bye", chips: [["I usually…", "peach"], ["It’s on the table.", "mint"], ["Is there any…?", "skyb"]] }
  ],
  games: {
    wheel: [
      { name: "Every day / now", tasks: ["Say 3 things you do every day.", "Say what 3 people in this room are doing now.", "Say what your mother does every day and what she is doing now.", "Ask a classmate: “What do you do on Sundays?”"] },
      { name: "How often", tasks: ["Say 2 things you always do.", "Say 2 things you never do.", "Ask a classmate: “How often do you…?”", "Say one thing you do once a week."] },
      { name: "Where", tasks: ["Say where 3 things in this room are.", "Describe your bedroom with in, on, under, next to.", "Say who you are sitting next to.", "Hide a pen. Your team asks: “Is it under…?”"] },
      { name: "When", tasks: ["Say what time it is now.", "Say what you do in the morning and in the evening.", "Say when your birthday is: “My birthday is in…”", "Ask a classmate: “What time do you get up?”"] },
      { name: "Food", tasks: ["Say 3 things there are in your fridge.", "Say: “There isn’t any … at home.”", "Ask the teacher: “Can I have some …, please?”", "Say what we need for plov."] },
      { name: "Mixed", tasks: ["Talk about your Sunday for 20 seconds.", "Say one sentence with “always” and one with “now”.", "Ask your team 2 different questions.", "Describe your kitchen: what is there and where is it?"] }
    ],
    board: [
      { cat: "Every day or now?", qs: [["Aziz ___ (work) in a bank.", "works"], ["Look! It ___ (snow).", "is snowing"], ["Make it NO: She lives in Bukhara.", "She doesn’t live in Bukhara."]] },
      { cat: "How often?", qs: [["100% = ?", "always"], ["Put the word in: I drink coffee. (never)", "I never drink coffee."], ["Put the word in: He is late. (often)", "He is often late."]] },
      { cat: "Where is it?", qs: [["“stol ustida” = ___ the table", "on"], ["The pen is ___ the box. (qutining ichida)", "in"], ["The bank is ___ the shop and the mosque. (orasida)", "between"]] },
      { cat: "Time", qs: [["7:00 = ?", "seven o’clock"], ["___ Monday · ___ May", "on · in"], ["7:30 · 7:15 · 7:45", "half past seven · quarter past seven · quarter to eight"]] },
      { cat: "Some / any", qs: [["There are ___ apples.", "some"], ["Is there ___ milk?", "any"], ["Fix it: There are some rice.", "There is some rice."]] },
      { cat: "Translate", qs: [["Men hech qachon kech qolmayman.", "I am never late."], ["Telefonim sumkamda.", "My phone is in my bag."], ["Uyda non bormi?", "Is there any bread at home?"]] }
    ],
    mime: [
      { cue: "wake up and look at the clock: seven o’clock!", say: "You are waking up! It’s seven o’clock." },
      { cue: "look for your keys under the bed", say: "You are looking for your keys! They are under the bed." },
      { cue: "put a book on the shelf", say: "You are putting a book on the shelf!" },
      { cue: "drink a cup of tea", say: "You are drinking a cup of tea!" },
      { cue: "put some sugar in your tea", say: "You are putting some sugar in your tea!" },
      { cue: "open the fridge: no milk!", say: "There isn’t any milk!" },
      { cue: "run for the bus: you are late!", say: "You are running! You are late!" },
      { cue: "play chess", say: "You are playing chess!" },
      { cue: "sit between two classmates", say: "You are sitting between … and …!" },
      { cue: "take a shower", say: "You are taking a shower!" },
      { cue: "cook plov in a big kazan", say: "You are cooking plov!" },
      { cue: "hide under the table", say: "You are under the table!" },
      { cue: "buy some grapes at the bazaar", say: "You are buying some grapes!" },
      { cue: "go to bed: it’s midnight", say: "You are going to bed! It’s midnight." },
      { cue: "listen to music", say: "You are listening to music!" },
      { cue: "brush your teeth", say: "You are brushing your teeth!" }
    ],
    build: [
      { w: ["She","usually","gets","up","at","seven"], e: "." },
      { w: ["I","am","doing","my","homework","now"], e: "." },
      { w: ["The","keys","are","under","the","bed"], e: "." },
      { w: ["What","time","does","the","lesson","start"], e: "?" },
      { w: ["Is","there","any","milk","in","the","fridge"], e: "?" },
      { w: ["My","birthday","is","in","May"], e: "." },
      { w: ["How","often","do","you","go","to","the","gym"], e: "?" },
      { w: ["He","never","drinks","coffee"], e: "." },
      { w: ["There","are","some","eggs","next","to","the","milk"], e: "." },
      { w: ["Where","is","my","phone"], e: "?" }
    ],
    auction: [
      { s: "My father works in a bank.", ok: true },
      { s: "Look! The children play football.", ok: false, fix: "Look! The children are playing football." },
      { s: "I usually get up at seven.", ok: true },
      { s: "She goes never to the cinema.", ok: false, fix: "She never goes to the cinema." },
      { s: "The cat is under the sofa.", ok: true },
      { s: "We have class in Monday.", ok: false, fix: "We have class on Monday." },
      { s: "The bus stop is between the bank and the bakery.", ok: true },
      { s: "There isn’t some bread.", ok: false, fix: "There isn’t any bread." },
      { s: "It’s half past three.", ok: true },
      { s: "Does he likes plov?", ok: false, fix: "Does he like plov?" },
      { s: "Are there any tomatoes?", ok: true },
      { s: "I am knowing the answer.", ok: false, fix: "I know the answer." }
    ]
  }
};
