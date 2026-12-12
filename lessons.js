// ============================================================================
// БЕЗОПАСНОЕ ПОДКЛЮЧЕНИЕ К GOOGLE APPS SCRIPT
// Никаких токенов Telegram здесь нет — файл полностью безопасен для GitHub Pages!
// ============================================================================
const APP_CONFIG = {
  webhookUrl: "https://script.google.com/macros/s/AKfycbzr-qKwl4HmhjWL4xvkqS-qOFIPseaeMYqdd9nNr_ecHdI_9bwbgOxY47nslQX3Woghbw/exec"
};

// ============================================================================
// БАЗА УРОКОВ НА 2 НЕДЕЛИ (12 дек — 25 дек 2026)
// Пн-Пт: Español (tú / usted) | Сб-Вс: English
// В каждом уроке: 3 абзаца текста + 12 заданий
// ============================================================================
const LESSONS = [
  {
    "id": "w2_sat_en",
    "day": "Суббота • 12 дек",
    "lang": "en",
    "title": "The Rainy Day Band Practice",
    "grammarFocus": "Modals (have to, should, might, be able to) • Flashback: Past Simple",
    "text": "On Saturday morning, Chloe looked out the window and saw dark clouds over the mountains. Her friends planned to practice their songs in the backyard, so she texted the group: \"It might rain in an hour, so we should move our guitars inside the garage.\" Nobody wanted wet instruments, and everyone agreed right away.\nBefore her friends arrived, Chloe had to clear a big space next to the shelves and find extra chairs. Yesterday she went to the music shop and bought a new set of guitar strings, because her old one broke during rehearsal. She wasn't sure if she would be able to tune the guitar alone, but after watching a short tutorial, it sounded perfect.\nWhen the rain finally started pouring, the garage felt cozy and bright. They played for two hours, laughed at every mistake, and decided they should record a demo video next weekend. Even with the storm outside, it turned into their best practice of the month.",
    "vocab": [
      {
        "term": "might + verb",
        "ru": "может быть / возможно (неуверенность)"
      },
      {
        "term": "should + verb",
        "ru": "следует / стоит (совет)"
      },
      {
        "term": "have to / had to",
        "ru": "приходится / пришлось (необходимость)"
      },
      {
        "term": "be able to",
        "ru": "быть в состоянии / смочь"
      },
      {
        "term": "guitar strings",
        "ru": "гитарные струны"
      }
    ],
    "questions": [
      {
        "tag": "Reading Check",
        "prompt": "Why did Chloe suggest moving the practice into the garage?",
        "options": [
          "The neighbors asked them to be quieter",
          "She saw dark clouds and thought it might rain",
          "Her guitar amplifier only worked in the garage"
        ],
        "correct": 1,
        "hint": "Check the first paragraph: what did Chloe see outside the window?",
        "explanation": "Correct! She saw dark clouds and warned that it might rain."
      },
      {
        "tag": "Reading Check",
        "prompt": "What did Chloe do yesterday at the music shop?",
        "options": [
          "She bought a new set of guitar strings",
          "She repaired her friend's microphone",
          "She signed up for guitar lessons"
        ],
        "correct": 0,
        "hint": "Look at the second sentence of the second paragraph.",
        "explanation": "Spot on! She went to the music shop and bought new guitar strings."
      },
      {
        "tag": "Reading Check",
        "prompt": "How did Chloe manage to tune her guitar?",
        "options": [
          "Her dad tuned it for her",
          "She watched a short tutorial and did it herself",
          "She waited for her friends to arrive"
        ],
        "correct": 1,
        "hint": "Check the end of the second paragraph.",
        "explanation": "Yes! After watching a short tutorial, she was able to tune it."
      },
      {
        "tag": "Match Pairs",
        "type": "match",
        "prompt": "Соедини модальный глагол с его точным смыслом:",
        "pairs": [
          {
            "left": "should",
            "right": "совет («тебе стоит...»)"
          },
          {
            "left": "might",
            "right": "возможность («может быть...»)"
          },
          {
            "left": "have to",
            "right": "обязанность («приходится...»)"
          },
          {
            "left": "be able to",
            "right": "способность («смочь...»)"
          }
        ],
        "explanation": "Awesome! Эти 4 связки покрывают почти все реальные ситуации."
      },
      {
        "tag": "Modal Verbs",
        "prompt": "Твоя подруга устала перед концертом. Как дать мягкий совет: «Тебе стоит немного отдохнуть»?",
        "options": [
          "You might rest a little.",
          "You should rest a little.",
          "You are able to rest a little."
        ],
        "correct": 1,
        "hint": "Для дружеского совета всегда используем should.",
        "explanation": "Right! «You should rest» — лучший способ дать совет."
      },
      {
        "tag": "Modal Verbs",
        "prompt": "Ты не уверена в погоде на вечер. Как сказать: «Вечером, возможно, пойдёт дождь»?",
        "options": [
          "It has to rain tonight.",
          "It might rain tonight.",
          "It should rain tonight."
        ],
        "correct": 1,
        "hint": "Когда вероятность 50/50 («может быть»), используем might.",
        "explanation": "Perfect! «It might rain tonight»."
      },
      {
        "tag": "Audio Trap",
        "type": "audio",
        "prompt": "Послушай фразу и выбери, что именно говорит говорящий:",
        "audioText": "We had to finish our art project before dinner.",
        "options": [
          "Нам пришлось закончить проект по искусству до ужина",
          "Мы, возможно, закончим проект после ужина",
          "Нам стоит начать проект завтра утром"
        ],
        "correct": 0,
        "hint": "Обрати внимание на «had to» — это необходимость в прошлом.",
        "explanation": "Great ear! «Had to» = пришлось сделать."
      },
      {
        "tag": "Fill the Word",
        "type": "fill",
        "prompt": "Впиши модальный глагол совета (одно слово):",
        "sentence": "You ___ practice these chords for ten minutes every day.",
        "answer": "should",
        "hint": "«Тебе стоит / следует» по-английски — s _ _ _ _ d.",
        "explanation": "Spot on! «You should practice...»."
      },
      {
        "tag": "Fill the Word",
        "type": "fill",
        "prompt": "Впиши прошедшую форму глагола buy (купить) — вчера:",
        "sentence": "Yesterday I ___ (buy) a new sketchbook at the mall.",
        "answer": "bought",
        "hint": "Неправильный глагол: buy — bought — bought.",
        "explanation": "Awesome! «Yesterday I bought a new sketchbook»."
      },
      {
        "tag": "Sentence Builder",
        "type": "builder",
        "prompt": "Собери фразу: «Завтра я смогу сыграть эту песню»",
        "words": [
          "Tomorrow",
          "I",
          "will",
          "be",
          "able",
          "to",
          "play",
          "this",
          "song",
          "can"
        ],
        "answer": [
          "Tomorrow",
          "I",
          "will",
          "be",
          "able",
          "to",
          "play",
          "this",
          "song"
        ],
        "hint": "После «will» нельзя ставить «can» — вместо него используем «be able to».",
        "explanation": "Super! «Will be able to» — правильная форма «смогу» в будущем."
      },
      {
        "tag": "Bug Hunter",
        "prompt": "Найди и исправь ошибку в этом предложении:",
        "quote": "You should to bring an umbrella just in case.",
        "options": [
          "You should bring an umbrella just in case.",
          "You should bringing an umbrella just in case.",
          "You might to bring an umbrella just in case."
        ],
        "correct": 0,
        "hint": "После should и might частица «to» НИКОГДА не ставится!",
        "explanation": "Yes! Просто «should bring», без «to»."
      },
      {
        "tag": "Flashback (Week 1)",
        "prompt": "Повторяем неправильные глаголы в Past Simple: «Вчера я видела твою подругу, а потом пошла домой»",
        "options": [
          "Yesterday I went your friend and then saw home.",
          "Yesterday I saw your friend and then went home.",
          "Yesterday I have seen your friend and then went home."
        ],
        "correct": 1,
        "hint": "Видела = saw (от see), пошла = went (от go). С «yesterday» нужен Past Simple.",
        "explanation": "Brilliant! Saw (видела) и went (пошла) больше не перепутаешь."
      }
    ]
  },
  {
    "id": "w2_sun_en",
    "day": "Воскресенье • 13 дек",
    "lang": "en",
    "title": "The Watercolor Challenge",
    "grammarFocus": "Phrasal Verbs (give up, look forward to, turn out, get along with) • Flashback: Present Perfect",
    "text": "All week, Sofia had been looking forward to joining a weekend watercolor workshop at the cultural center. She loves drawing with pencils, but painting with watercolors was completely new to her. When she walked into the studio, she immediately got along with a girl named Emma who sat at the same table.\nDuring the first hour, Sofia accidentally spilled too much water on her paper, and the colors mixed into a gray cloud. For a moment she almost wanted to give up and hide her painting. However, the teacher smiled and showed her how to turn the gray shape into a moody mountain sky.\nIn the end, her landscape turned out much better than she expected. Sofia has painted three small postcards since yesterday, and she is already looking forward to coming back next Sunday. Sometimes the best ideas start as tiny mistakes.",
    "vocab": [
      {
        "term": "look forward to + -ing",
        "ru": "с нетерпением ждать чего-то"
      },
      {
        "term": "get along with",
        "ru": "хорошо ладить с кем-то"
      },
      {
        "term": "give up",
        "ru": "сдаться / бросить попытки"
      },
      {
        "term": "turn out",
        "ru": "оказаться / получиться в итоге"
      },
      {
        "term": "landscape",
        "ru": "пейзаж"
      }
    ],
    "questions": [
      {
        "tag": "Reading Check",
        "prompt": "What happened during the first hour of the watercolor workshop?",
        "options": [
          "Sofia forgot her brushes at home",
          "She spilled too much water and the colors turned gray",
          "The studio ran out of watercolor paper"
        ],
        "correct": 1,
        "hint": "Read the first sentence of paragraph two.",
        "explanation": "Correct! Too much water made the colors mix into a gray cloud."
      },
      {
        "tag": "Reading Check",
        "prompt": "How did the teacher help Sofia save her painting?",
        "options": [
          "She gave her a brand new canvas",
          "She painted the whole picture for her",
          "She showed her how to turn the gray cloud into a mountain sky"
        ],
        "correct": 2,
        "hint": "Check the last sentence of the second paragraph.",
        "explanation": "Spot on! The mistake became a cool mountain sky."
      },
      {
        "tag": "Reading Check",
        "prompt": "How many postcards has Sofia painted since yesterday?",
        "options": [
          "Three small postcards",
          "Only one postcard",
          "Five large landscapes"
        ],
        "correct": 0,
        "hint": "Look at the third paragraph: «Sofia has painted...».",
        "explanation": "Yes! She has painted three small postcards since yesterday."
      },
      {
        "tag": "Match Pairs",
        "type": "match",
        "prompt": "Соедини фразовый глагол с его точным переводом:",
        "pairs": [
          {
            "left": "give up",
            "right": "сдаться / бросить"
          },
          {
            "left": "look forward to",
            "right": "с нетерпением ждать"
          },
          {
            "left": "turn out",
            "right": "получиться / оказаться"
          },
          {
            "left": "get along with",
            "right": "ладить с кем-то"
          }
        ],
        "explanation": "Great! Эти 4 фразовых глагола постоянно звучат в фильмах и жизни."
      },
      {
        "tag": "Phrasal Verbs",
        "prompt": "Твой брат пытается выучить сложный танец и злится. Как поддержать его: «Не сдавайся!»?",
        "options": [
          "Don't turn out!",
          "Don't give up!",
          "Don't get along!"
        ],
        "correct": 1,
        "hint": "«Сдаваться» по-английски — give up.",
        "explanation": "Right! «Don't give up!» — классическая фраза поддержки."
      },
      {
        "tag": "Phrasal Verbs",
        "prompt": "Как сказать: «Рисунок получился действительно классным»?",
        "options": [
          "The drawing turned out really cool.",
          "The drawing gave up really cool.",
          "The drawing got along really cool."
        ],
        "correct": 0,
        "hint": "Для неожиданного или приятного результата используем turn out.",
        "explanation": "Exactly! «Turned out really cool»."
      },
      {
        "tag": "Audio Trap",
        "type": "audio",
        "prompt": "Послушай фразу и определи её точный смысл:",
        "audioText": "I get along really well with my new classmates.",
        "options": [
          "Я с нетерпением жду новых одноклассников",
          "Я отлично лажу со своими новыми одноклассниками",
          "Я пошла гулять со своими одноклассниками"
        ],
        "correct": 1,
        "hint": "В центре фразы звучит «get along really well with».",
        "explanation": "Super! «Get along well with» = отлично ладить."
      },
      {
        "tag": "Fill the Word",
        "type": "fill",
        "prompt": "Впиши пропущенное слово в фразовый глагол («сдаться»):",
        "sentence": "This chord is tricky, but I won't give ___.",
        "answer": "up",
        "hint": "Сдаться = give ___.",
        "explanation": "Correct! «I won't give up»."
      },
      {
        "tag": "Fill the Word",
        "type": "fill",
        "prompt": "Внимание на ловушку! После «look forward to» глагол всегда получает -ing. Впиши форму от see:",
        "sentence": "I am looking forward to ___ (see) you tomorrow!",
        "answer": "seeing",
        "hint": "Добавь -ing прямо к слову see.",
        "explanation": "Bravo! «Looking forward to seeing you» — очень важная деталь грамматики."
      },
      {
        "tag": "Sentence Builder",
        "type": "builder",
        "prompt": "Собери фразу: «Я с нетерпением жду выходных»",
        "words": [
          "I",
          "am",
          "looking",
          "forward",
          "to",
          "the",
          "weekend",
          "for"
        ],
        "answer": [
          "I",
          "am",
          "looking",
          "forward",
          "to",
          "the",
          "weekend"
        ],
        "hint": "Точная связка: look forward + to (не 'for').",
        "explanation": "Perfect! «I am looking forward to the weekend»."
      },
      {
        "tag": "Bug Hunter",
        "prompt": "Найди и исправь ошибку в этой фразе:",
        "quote": "I look forward to visit my cousin in December.",
        "options": [
          "I look forward to visiting my cousin in December.",
          "I look forward for visit my cousin in December.",
          "I look forward visiting my cousin in December."
        ],
        "correct": 0,
        "hint": "После «look forward to» всегда ставим глагол с -ing!",
        "explanation": "Spot on! «Look forward to visiting»."
      },
      {
        "tag": "Flashback (Present Perfect)",
        "prompt": "Выбери правильный вариант: «Она рисует акварелью с прошлого месяца (и продолжает)»",
        "options": [
          "She painted with watercolors since last month.",
          "She has painted with watercolors since last month.",
          "She paints with watercolors yesterday."
        ],
        "correct": 1,
        "hint": "Слово «since» связывает прошлое с настоящим — нужен Present Perfect (has + V3).",
        "explanation": "Awesome! «Has painted ... since last month»."
      }
    ]
  },
  {
    "id": "w2_mon_es",
    "day": "Понедельник • 14 дек",
    "lang": "es",
    "title": "Un regalo para mi mejor amiga",
    "grammarFocus": "Por vs. Para (цель, срок, причина, обмен) • Флешбэк: Conocer vs. Saber",
    "text": "Hoy por la tarde fui al centro comercial para buscar un regalo especial para mi amiga Camila. Su cumpleaños es el jueves, así que necesito tener todo listo para el miércoles por la noche. Yo sé que a ella le encanta dibujar, pero no conocía la librería nueva que abrieron cerca del cine.\nEntré a la tienda y caminé por todos los pasillos buscando algo original. Al final encontré un estuche con marcadores metálicos y pagué ocho mil colones por él. También compré una tarjeta bonita para escribirle una dedicatoria divertida.\nCuando salí, le agradecí a la vendedora por su ayuda y regresé a casa por el parque. Estoy segura de que el regalo va a ser perfecto para Camila, porque siempre está creando cómics nuevos.",
    "vocab": [
      {
        "term": "para + цель / адресат",
        "ru": "чтобы / для кого-то (para buscar, para Camila)"
      },
      {
        "term": "para + дедлайн",
        "ru": "к какому-то сроку (para el miércoles)"
      },
      {
        "term": "por + причина / благодарность",
        "ru": "из-за / за что-то (gracias por tu ayuda)"
      },
      {
        "term": "por + обмен / цена",
        "ru": "за (деньги): pagué ocho mil colones por él"
      },
      {
        "term": "por la tarde / por el parque",
        "ru": "днём (часть дня) / через парк (маршрут)"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "К какому дню героине нужно подготовить подарок для Камилы?",
        "options": [
          "К вечеру среды, потому что день рождения в четверг",
          "К утру понедельника",
          "К следующей субботе"
        ],
        "correct": 0,
        "hint": "Посмотри второе предложение первого абзаца: «...listo para el miércoles por la noche».",
        "explanation": "Верно! Подарок нужен к вечеру среды."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что именно она купила в новом книжном магазине?",
        "options": [
          "Комикс и рюкзак",
          "Набор металлических маркеров и открытку",
          "Краски и альбом для акварели"
        ],
        "correct": 1,
        "hint": "Ищи во втором абзаце слова «estuche con marcadores» и «tarjeta».",
        "explanation": "Точно! Металлические маркеры и красивую открытку."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Каким маршрутом героиня возвращалась домой?",
        "options": [
          "На автобусе через центр",
          "Через парк («por el parque»)",
          "На такси с мамой"
        ],
        "correct": 1,
        "hint": "Посмотри первое предложение третьего абзаца.",
        "explanation": "Правильно! Она пошла домой через парк."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "Соедини ситуацию с правильным предлогом (por или para):",
        "pairs": [
          {
            "left": "Подарок для подруги (адресат)",
            "right": "para mi amiga"
          },
          {
            "left": "Спасибо за помощь (благодарность)",
            "right": "gracias por tu ayuda"
          },
          {
            "left": "Сделать к пятнице (дедлайн)",
            "right": "para el viernes"
          },
          {
            "left": "Днём / вечером (время суток)",
            "right": "por la tarde"
          }
        ],
        "explanation": "Отлично! Эти 4 правила — фундамент темы por vs. para."
      },
      {
        "tag": "Por vs. Para",
        "prompt": "Как правильно сказать: «Я учусь, чтобы говорить на трёх языках» (цель)?",
        "options": [
          "Estudio por hablar tres idiomas.",
          "Estudio para hablar tres idiomas.",
          "Estudio a hablar tres idiomas."
        ],
        "correct": 1,
        "hint": "«Чтобы + глагол» (цель действия) — это всегда para.",
        "explanation": "Верно! Para + инфинитив = «чтобы...»."
      },
      {
        "tag": "Por vs. Para",
        "prompt": "Как сказать: «Я заплатила пять тысяч колонов за эту футболку» (цена/обмен)?",
        "options": [
          "Pagué cinco mil colones para esta camiseta.",
          "Pagué cinco mil colones por esta camiseta.",
          "Pagué cinco mil colones de esta camiseta."
        ],
        "correct": 1,
        "hint": "Деньги и обмен («за что-то») всегда требуют предлог por.",
        "explanation": "Точно! Pagué ... por esta camiseta."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай фразу и определи, о каком сроке или времени идёт речь:",
        "audioText": "Necesito terminar el dibujo para el martes por la mañana.",
        "options": [
          "Нужно закончить рисунок ко вторнику утром",
          "Я рисовала весь вторник вечером",
          "Рисунок нужен для урока в четверг"
        ],
        "correct": 0,
        "hint": "Слушай связку: «para el martes» (дедлайн) + «por la mañana» (часть дня).",
        "explanation": "Молодец! Здесь сразу оба предлога в одном предложении."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши por или para (благодарность):",
        "sentence": "¡Muchas gracias ___ venir a mi fiesta!",
        "answer": "por",
        "hint": "После слова «gracias» всегда идёт один и тот же предлог.",
        "explanation": "Идеально! Всегда «gracias por...»."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши por или para (адресат / для кого):",
        "sentence": "Esta canción nueva es ___ ti.",
        "answer": "para",
        "hint": "«Для тебя» (получатель подарка или песни).",
        "explanation": "Супер! «Es para ti»."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери фразу: «Мне нужно прийти в школу к восьми»",
        "words": [
          "Tengo",
          "que",
          "llegar",
          "al colegio",
          "para",
          "las ocho",
          "por"
        ],
        "answer": [
          "Tengo",
          "que",
          "llegar",
          "al colegio",
          "para",
          "las ocho"
        ],
        "hint": "Крайний срок («к восьми») — это предлог para.",
        "explanation": "Отлично! «Tengo que llegar al colegio para las ocho»."
      },
      {
        "tag": "Охота на баги",
        "prompt": "Найди и исправь ошибку в этой фразе:",
        "quote": "Caminamos para el parque todas las tardes.",
        "options": [
          "Caminamos por el parque todas las tardes.",
          "Caminamos a el parque todas las tardes.",
          "Caminamos en para el parque todas las tardes."
        ],
        "correct": 0,
        "hint": "Движение «по парку / через парк» — это маршрут, значит нужен por.",
        "explanation": "Браво! Caminar por el parque."
      },
      {
        "tag": "Флешбэк (Неделя 1)",
        "prompt": "Вспоминаем ошибку с прошлой недели! Как правильно: «Я знаю её адрес, но не знакома с её сестрой»?",
        "options": [
          "Conozco su dirección, pero no sé a su hermana.",
          "Sé su dirección, pero no conozco a su hermana.",
          "Sé su dirección, pero no conocí su hermana."
        ],
        "correct": 1,
        "hint": "Адрес — это факт (sé). Сестра — человек (conozco + предлог 'a').",
        "explanation": "Точно в цель! Sé (факт) и conozco a (человек)."
      }
    ]
  },
  {
    "id": "w2_tue_es",
    "day": "Вторник • 15 дек",
    "lang": "es",
    "title": "Una mañana con mucha prisa",
    "grammarFocus": "Возвратные глаголы (levantarse, ponerse, olvidarse, acostarse) • Флешбэк: tener ganas de / voy a",
    "text": "Esta mañana me levanté quince minutos tarde porque anoche me acosté un poco después de las diez. Me lavé la cara rapidísimo, me puse el uniforme y bajé corriendo a la cocina. Por suerte, mi papá ya había preparado el desayuno.\nCuando salí de la casa, me di cuenta de que casi me olvido de mi cuaderno de música. Regresé corriendo a mi cuarto, lo metí en la mochila y subí al carro justo a tiempo. En el camino me puse los audífonos para despertarme con mi canción favorita.\nHoy por la tarde tengo ganas de descansar un rato después de clases. Mañana voy a acostarme más temprano para no tener prisa otra vez. ¡Aprender de los pequeños sustos también sirve!",
    "vocab": [
      {
        "term": "levantarse (me levanté)",
        "ru": "вставать (я встала)"
      },
      {
        "term": "acostarse (me acosté)",
        "ru": "ложиться спать (я легла)"
      },
      {
        "term": "ponerse (me puse)",
        "ru": "надевать на себя (я надела)"
      },
      {
        "term": "olvidarse de (me olvido de)",
        "ru": "забывать о чём-то"
      },
      {
        "term": "tener prisa",
        "ru": "торопиться"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "Почему героиня проснулась сегодня на 15 минут позже?",
        "options": [
          "У неё сломался будильник",
          "Вчера вечером она легла спать чуть позже десяти",
          "Она плохо себя чувствовала"
        ],
        "correct": 1,
        "hint": "Посмотри первое предложение текста («porque anoche me acosté...»).",
        "explanation": "Верно! Она легла спать чуть позже десяти."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что она чуть не забыла дома?",
        "options": [
          "Свой завтрак",
          "Наушники",
          "Тетрадь по музыке"
        ],
        "correct": 2,
        "hint": "Ищи в первом предложении второго абзаца: «casi me olvido de...».",
        "explanation": "Точно! Тетрадь по музыке («mi cuaderno de música»)."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что она планирует сделать завтра, чтобы снова не торопиться?",
        "options": [
          "Лечь спать пораньше",
          "Поставить три будильника",
          "Собрать рюкзак утром"
        ],
        "correct": 0,
        "hint": "Посмотри предпоследнее предложение третьего абзаца.",
        "explanation": "Правильно! «Mañana voy a acostarme más temprano»."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "Соедини возвратный глагол с его значением:",
        "pairs": [
          {
            "left": "levantarse",
            "right": "вставать с кровати"
          },
          {
            "left": "acostarse",
            "right": "ложиться спать"
          },
          {
            "left": "ponerse (ropa)",
            "right": "надевать одежду"
          },
          {
            "left": "lavarse la cara",
            "right": "умываться"
          }
        ],
        "explanation": "Супер! Частица -se на конце показывает, что действие направлено на самого себя."
      },
      {
        "tag": "Возвратные глаголы",
        "prompt": "Как правильно сказать про себя: «Я обычно встаю в семь утра»?",
        "options": [
          "Normalmente levanto a las siete.",
          "Normalmente me levanto a las siete.",
          "Normalmente te levanto a las siete."
        ],
        "correct": 1,
        "hint": "Для «я» (yo) перед возвратным глаголом всегда ставим «me».",
        "explanation": "Верно! Yo -> me levanto."
      },
      {
        "tag": "Возвратные глаголы (tú)",
        "prompt": "Ты спрашиваешь подругу на «tú»: «Во сколько ты ложишься спать?»",
        "options": [
          "¿A qué hora te acuestas tú?",
          "¿A qué hora me acuestas tú?",
          "¿A qué hora se acuestas tú?"
        ],
        "correct": 0,
        "hint": "Для «tú» нужна частица «te», а глагол acostar меняет -o- на -ue- (acuestas).",
        "explanation": "Идеально! «¿A qué hora te acuestas?»."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай фразу и определи, о каком времени идёт речь:",
        "audioText": "Ayer me puse mi chaqueta verde porque hacía frío.",
        "options": [
          "Завтра я надену зелёную куртку",
          "Вчера я надела свою зелёную куртку, потому что было холодно",
          "Я всегда ношу зелёную куртку"
        ],
        "correct": 1,
        "hint": "Слушай «Ayer me puse» (вчера надела — прошедшее время от ponerse).",
        "explanation": "Отлично! Puse — прошедшее время от poner."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши возвратную частицу (одно короткое слово) для «я»:",
        "sentence": "Todos los días ___ lavo los dientes después de desayunar.",
        "answer": "me",
        "hint": "Для «yo» возвратная частица — me.",
        "explanation": "Точно! «Me lavo los dientes»."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши прошедшую форму от levantarse (вчера я встала):",
        "sentence": "Ayer yo me ___ (levantar) a las seis y media.",
        "answer": "levanté",
        "hint": "Окончание Indefinido для глаголов на -ar от первого лица: -é (с ударением!).",
        "explanation": "Браво! «Ayer me levanté»."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери фразу (проверяем ошибку Недели 1!): «Сегодня мне очень хочется почитать»",
        "words": [
          "Hoy",
          "tengo",
          "ganas",
          "de",
          "leer",
          "leo"
        ],
        "answer": [
          "Hoy",
          "tengo",
          "ganas",
          "de",
          "leer"
        ],
        "hint": "После «tengo ganas de» нужен только один глагол — в начальной форме (leer), лишнее слово не бери!",
        "explanation": "Идеально! «Hoy tengo ganas de leer» — без лишнего слова!"
      },
      {
        "tag": "Флешбэк (Неделя 1)",
        "prompt": "Исправляем ошибку с прошлой недели! Как сказать про себя: «Завтра я буду рисовать в парке»?",
        "options": [
          "Mañana vas a dibujar en el parque.",
          "Mañana voy a dibujar en el parque.",
          "Mañana voy dibujar en el parque."
        ],
        "correct": 1,
        "hint": "«Я собираюсь» = yo voy a (а «vas a» — это «ты собираешься»).",
        "explanation": "Супер! «Mañana voy a dibujar»."
      },
      {
        "tag": "Флешбэк (Понедельник)",
        "prompt": "Вчерашняя тема: «Этот блокнот — для тебя»",
        "options": [
          "Este cuaderno es por ti.",
          "Este cuaderno es para ti.",
          "Este cuaderno es de ti."
        ],
        "correct": 1,
        "hint": "Адресат подарка («для кого») — всегда para.",
        "explanation": "Отлично! Para ti."
      }
    ]
  },
  {
    "id": "w2_wed_es",
    "day": "Среда • 16 дек",
    "lang": "es",
    "title": "Consejos antes del ensayo",
    "grammarFocus": "Повелительное наклонение на tú (escucha, ven, haz, pon, di) • Флешбэк: ayer + Indefinido",
    "text": "Hoy nuestra profesora de baile me pidió que ayudara a una compañera más pequeña a practicar la coreografía. Al principio ella estaba un poco tímida, así que le hablé con calma: \"Mira el espejo, escucha bien el ritmo y respira profundo. No pasa nada si te equivocas\".\nLuego practicamos los pasos difíciles juntas. Yo le iba dando indicaciones cortas: \"Ven un paso más a la derecha, pon las manos así y haz el giro despacio\". Después de diez minutos, ella ya sonreía y bailaba con mucha más seguridad.\nAyer nosotras practicamos esa misma parte durante media hora y parecía imposible, pero hoy todo salió genial. Al final de la clase, mi compañera me dijo: \"¡Gracias por tu paciencia, di a la profe que ya estoy lista!\"",
    "vocab": [
      {
        "term": "escucha / mira / respira",
        "ru": "послушай / посмотри / дыши (обычные глаголы на tú)"
      },
      {
        "term": "ven (от venir)",
        "ru": "иди сюда / приди (исключение на tú)"
      },
      {
        "term": "haz (от hacer)",
        "ru": "сделай (исключение на tú)"
      },
      {
        "term": "pon (от poner)",
        "ru": "поставь / положи (исключение на tú)"
      },
      {
        "term": "di (от decir)",
        "ru": "скажи (исключение на tú)"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "О чём учительница танцев попросила героиню сегодня?",
        "options": [
          "Выбрать новую музыку для зала",
          "Помочь младшей ученице порепетировать хореографию",
          "Провести разминку для всего класса"
        ],
        "correct": 1,
        "hint": "Смотри первое предложение текста.",
        "explanation": "Верно! Помочь младшей ученице с танцем."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Какое настроение было у младшей девочки в начале и в конце?",
        "options": [
          "Сначала стеснялась, а через 10 минут уже улыбалась и танцевала уверенно",
          "Сначала злилась, а потом ушла домой",
          "Весь урок ей было скучно"
        ],
        "correct": 0,
        "hint": "Сравни первый и второй абзацы.",
        "explanation": "Точно! Спокойная поддержка помогла ей обрести уверенность."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Сколько времени они репетировали эту часть вчера?",
        "options": [
          "Десять минут",
          "Полчаса («media hora»)",
          "Два часа"
        ],
        "correct": 1,
        "hint": "Посмотри первое предложение третьего абзаца.",
        "explanation": "Правильно! Полчаса."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "Запомни 4 главных коротких исключения на «tú» (приказы/просьбы):",
        "pairs": [
          {
            "left": "venir (приходить)",
            "right": "¡Ven! (Иди сюда!)"
          },
          {
            "left": "hacer (делать)",
            "right": "¡Haz! (Сделай!)"
          },
          {
            "left": "poner (класть)",
            "right": "¡Pon! (Положи!)"
          },
          {
            "left": "decir (говорить)",
            "right": "¡Di! (Скажи!)"
          }
        ],
        "explanation": "Супер! Эти 4 коротких слова звучат в испанском на каждом шагу."
      },
      {
        "tag": "Повелительное на tú",
        "prompt": "Для обычных глаголов просьба на «tú» совпадает с формой «он/она» (без -s на конце). Как сказать подруге: «Послушай эту песню!»?",
        "options": [
          "¡Escuchas esta canción!",
          "¡Escucha esta canción!",
          "¡Escucho esta canción!"
        ],
        "correct": 1,
        "hint": "Убираем -s на конце: tú escuchas -> ¡escucha!",
        "explanation": "Верно! «¡Escucha esta canción!» — стандартная форма на tú."
      },
      {
        "tag": "Повелительное на tú",
        "prompt": "Как сказать другу на «tú»: «Положи гитару на стол и иди сюда»?",
        "options": [
          "Pone la guitarra en la mesa y viene acá.",
          "Pon la guitarra en la mesa y ven acá.",
          "Pones la guitarra en la mesa y vienes acá."
        ],
        "correct": 1,
        "hint": "Оба глагола (poner и venir) — короткие исключения: pon и ven.",
        "explanation": "Блестяще! Pon y ven."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай фразу. О чём просит говорящий?",
        "audioText": "Haz la tarea primero y luego sal con tus amigos.",
        "options": [
          "Сначала сделай домашку, а потом иди гулять с друзьями",
          "Я вчера сделала домашку и пошла гулять",
          "Ты всегда делаешь домашку с друзьями"
        ],
        "correct": 0,
        "hint": "В начале звучит короткое «Haz» (сделай), а потом «sal» (выйди — от salir).",
        "explanation": "Круто! Sal (от salir) — ещё одно короткое исключение на tú."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши повелительную форму на «tú» от глагола hacer («сделай»):",
        "sentence": "¡___ (hacer) un dibujo de tu gato!",
        "answer": "haz",
        "hint": "Короткое исключение из 3 букв (на конце буква z).",
        "explanation": "Точно! «¡Haz un dibujo!»."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши повелительную форму на «tú» от обычного глагола escribir («напиши»):",
        "sentence": "___ (escribir) tu nombre aquí, por favor.",
        "answer": "escribe",
        "hint": "Форма совпадает с él/ella: escribe.",
        "explanation": "Идеально! «Escribe tu nombre aquí»."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери фразу (закрепляем ошибку Недели 1!): «Вчера мы танцевали на сцене»",
        "words": [
          "Ayer",
          "bailamos",
          "bailábamos",
          "en",
          "el escenario"
        ],
        "answer": [
          "Ayer",
          "bailamos",
          "en",
          "el escenario"
        ],
        "hint": "Слово «Ayer» указывает на законченное действие — выбирай bailamos, а не bailábamos!",
        "explanation": "Молодец! С «ayer» — чёткий Indefinido (bailamos)."
      },
      {
        "tag": "Охота на баги",
        "prompt": "Подруга просит тебя на «tú»: «Скажи мне правду!». Выбери верный вариант:",
        "quote": "Dices me la verdad, por favor.",
        "options": [
          "Dime la verdad, por favor.",
          "Decime la verdad, por favor.",
          "Di la me verdad, por favor."
        ],
        "correct": 0,
        "hint": "На «tú» глагол decir превращается в «di», а «me» приклеивается в конец: dime.",
        "explanation": "Супер! «Dime la verdad» — одна из самых частых фраз в испанском."
      },
      {
        "tag": "Флешбэк (Вторник)",
        "prompt": "Вчерашняя тема: «Я надеваю кроссовки перед тренировкой»",
        "options": [
          "Pongo los tenis antes de la práctica.",
          "Me pongo los tenis antes de la práctica.",
          "Te pongo los tenis antes de la práctica."
        ],
        "correct": 1,
        "hint": "Надевать на себя = возвратный глагол ponerse -> me pongo.",
        "explanation": "Отлично! Me pongo los tenis."
      }
    ]
  },
  {
    "id": "w2_thu_es",
    "day": "Четверг • 17 дек",
    "lang": "es",
    "title": "En la panadería con usted",
    "grammarFocus": "Вежливое обращение на usted (¿puede...?, disculpe, dígame, deme) • Флешбэк: querer que + Subjuntivo",
    "text": "Hoy después de la escuela acompañé a mi mamá a la panadería del barrio. Como en Costa Rica es muy educado hablar de «usted» con los adultos y en las tiendas, yo misma pedí el pan para practicar. Le sonreí al señor del mostrador y le dije: \"Buenas tardes, disculpe, ¿tiene pan recién horneado?\".\nEl señor me respondió muy amable: \"¡Claro que sí, dígame cuántos quiere!\". Yo le contesté: \"Por favor, deme tres bollos de queso y una empanada de piña. ¿Me puede dar una bolsita de papel también?\". Él me preparó todo rapidísimo.\nMi mamá quiere que yo haga este tipo de compras yo sola para tener más confianza al hablar. Antes de salir, le dije al señor: \"Muchas gracias, que tenga una linda tarde\". ¡Usar «usted» suena súper respetuoso y natural!",
    "vocab": [
      {
        "term": "disculpe (usted)",
        "ru": "извините (вежливое обращение)"
      },
      {
        "term": "¿puede...? / ¿tiene...?",
        "ru": "можете ли Вы...? / есть ли у Вас...?"
      },
      {
        "term": "deme... (от dar)",
        "ru": "дайте мне, пожалуйста... (на usted)"
      },
      {
        "term": "dígame (от decir)",
        "ru": "скажите мне / слушаю Вас (на usted)"
      },
      {
        "term": "que tenga una linda tarde",
        "ru": "хорошего Вам дня / вечера (вежливое пожелание)"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "Зачем героиня сама заказывала хлеб в пекарне?",
        "options": [
          "Мама забыла очки дома",
          "Чтобы попрактиковаться в вежливом обращении на «usted»",
          "Продавец был её школьным учителем"
        ],
        "correct": 1,
        "hint": "Посмотри второе предложение первого абзаца.",
        "explanation": "Верно! Чтобы попрактиковаться говорить на «usted»."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что именно она попросила у продавца?",
        "options": [
          "Два пирога и сок",
          "Три сырные булочки, эмпанаду с ананасом и бумажный пакетик",
          "Хлеб с чесноком и кофе"
        ],
        "correct": 1,
        "hint": "Ищи во втором абзаце после слова «deme».",
        "explanation": "Точно! Три сырные булочки, эмпанаду с ананасом и пакетик."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что она пожелала продавцу на прощание?",
        "options": [
          "Удачных выходных",
          "Хорошего дня / вечера («que tenga una linda tarde»)",
          "До завтра"
        ],
        "correct": 1,
        "hint": "Посмотри предпоследнее предложение текста.",
        "explanation": "Правильно! «Que tenga una linda tarde» — очень вежливая местная фраза."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "Соедини дружескую форму на «tú» с вежливой формой на «usted»:",
        "pairs": [
          {
            "left": "tú tienes (у тебя есть)",
            "right": "usted tiene (у Вас есть)"
          },
          {
            "left": "tú puedes (ты можешь)",
            "right": "usted puede (Вы можете)"
          },
          {
            "left": "¡Dime! (Скажи мне!)",
            "right": "¡Dígame! (Скажите мне!)"
          },
          {
            "left": "¡Dame! (Дай мне!)",
            "right": "¡Deme! (Дайте мне!)"
          }
        ],
        "explanation": "Супер! Видишь: в обычных глаголах usted совпадает с él/ella, а в просьбах меняется гласная (-e/-a)."
      },
      {
        "tag": "Вежливое usted",
        "prompt": "Ты обращаешься к незнакомому взрослому в магазине: «Извините, сколько стоит эта тетрадь?»",
        "options": [
          "Disculpa, ¿cuánto cuesta este cuaderno?",
          "Disculpe, ¿cuánto cuesta este cuaderno?",
          "Disculpas, ¿cuánto cuesta este cuaderno?"
        ],
        "correct": 1,
        "hint": "Для «usted» у глаголов на -ar окончание в просьбе меняется на -e (disculpe).",
        "explanation": "Верно! Disculpe — золотой стандарт вежливости."
      },
      {
        "tag": "Вежливое usted",
        "prompt": "Ты спрашиваешь учителя: «Вы можете повторить вопрос, пожалуйста?»",
        "options": [
          "¿Puedes repetir la pregunta, por favor?",
          "¿Puede repetir la pregunta, por favor?",
          "¿Puedo repetir la pregunta, por favor?"
        ],
        "correct": 1,
        "hint": "Usted использует ту же форму, что и él/ella (без -s на конце).",
        "explanation": "Точно! «¿Puede repetir...?»."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай фразу. К кому обращается говорящий — к другу (tú) или ко взрослому (usted)?",
        "audioText": "Por favor, deme un vaso de agua.",
        "options": [
          "Ко взрослому / официанту на «usted» (Дайте мне, пожалуйста, стакан воды)",
          "К другу на «tú» (Дай мне стакан воды)",
          "Он говорит про себя (Я дам воду)"
        ],
        "correct": 0,
        "hint": "Прозвучало «deme» (на usted), а не «dame» (на tú).",
        "explanation": "Отлично! Ухо чётко отличило deme от dame."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши вежливое «извините» на usted (от disculpar):",
        "sentence": "___, ¿dónde está la parada del bus?",
        "answer": "disculpe",
        "hint": "От disculpar меняем -ar на -e.",
        "explanation": "Идеально! «Disculpe, ¿dónde está...?»."
      },
      {
        "tag": "Впиши слово (Флешбэк Недели 1)",
        "type": "fill",
        "prompt": "Закрепляем ошибку с прошлой недели! Впиши глагол hacer после «quiere que»:",
        "sentence": "Mi mamá quiere que yo ___ (hacer) las compras sola.",
        "answer": "haga",
        "hint": "После «quiere que» глагол hago меняет -o на -a (Subjuntivo)!",
        "explanation": "Браво! Не «hago», а «haga»! Теперь запомнилось накрепко."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери вежливую фразу на usted: «Вы можете мне помочь, пожалуйста?»",
        "words": [
          "¿Me",
          "puede",
          "puedes",
          "ayudar,",
          "por favor?"
        ],
        "answer": [
          "¿Me",
          "puede",
          "ayudar,",
          "por favor?"
        ],
        "hint": "Для usted нужна форма без -s (puede).",
        "explanation": "Супер! «¿Me puede ayudar, por favor?»."
      },
      {
        "tag": "Охота на баги",
        "prompt": "Ты хочешь вежливо пожелать учителю хорошего дня на «usted». Найди верный вариант:",
        "quote": "Muchas gracias, que tienes una buena tarde.",
        "options": [
          "Muchas gracias, que tenga una buena tarde.",
          "Muchas gracias, que tiene una buena tarde.",
          "Muchas gracias, que tengo una buena tarde."
        ],
        "correct": 0,
        "hint": "В пожелании «que + Subjuntivo» от tener получается tenga (как hago -> haga).",
        "explanation": "Точно в цель! «Que tenga una buena tarde»."
      },
      {
        "tag": "Флешбэк (Среда)",
        "prompt": "А теперь переключись на подругу (tú): «Иди сюда и сделай фото!»",
        "options": [
          "¡Ven acá y haz una foto!",
          "¡Viene acá y hace una foto!",
          "¡Venga acá y haga una foto!"
        ],
        "correct": 0,
        "hint": "На «tú» у venir и hacer короткие формы: ven и haz.",
        "explanation": "Отлично! Ты свободно переключаешься между tú и usted."
      }
    ]
  },
  {
    "id": "w2_fri_es",
    "day": "Пятница • 18 дек",
    "lang": "es",
    "title": "Viernes de feria y música",
    "grammarFocus": "Итог недели: Por/Para • Возвратные • Tú vs. Usted • Контроль ошибок",
    "text": "¡Llegó el viernes! Hoy me levanté temprano y me puse ropa cómoda porque por la tarde vamos a la feria de arte del parque. Mi papá quiere que yo lleve mi gorra para protegerme del sol y una botella de agua por si acaso.\nEn la feria siempre hay músicos tocando en vivo y puestos con libretas hechas a mano. Si veo a la señora que vende pulseras, le voy a decir con mucho respeto: \"Buenas tardes, disculpe, ¿cuánto cuesta esta pulsera azul? Deme dos, por favor, una es para mí y otra es para mi amiga\".\nAyer hablé con Valeria y le dije: \"Ven a las cuatro y trae tu cámara para tomar fotos\". Ella me contestó que tiene muchas ganas de ir. ¡Va a ser un viernes súper chiva!",
    "vocab": [
      {
        "term": "feria de arte",
        "ru": "ярмарка искусства"
      },
      {
        "term": "hechas a mano",
        "ru": "сделанные вручную"
      },
      {
        "term": "gorra",
        "ru": "кепка"
      },
      {
        "term": "pulsera",
        "ru": "браслет"
      },
      {
        "term": "con mucho respeto",
        "ru": "с большим уважением"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "Что папа хочет, чтобы героиня взяла на ярмарку?",
        "options": [
          "Гитару и скетчбук",
          "Кепку от солнца и бутылку воды на всякий случай",
          "Зонт и тёплый свитер"
        ],
        "correct": 1,
        "hint": "Посмотри второе предложение первого абзаца.",
        "explanation": "Верно! Кепку и воду."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Сколько браслетов она хочет купить и для кого?",
        "options": [
          "Один для себя",
          "Два: один для себя и один для подруги",
          "Три для одноклассниц"
        ],
        "correct": 1,
        "hint": "Ищи во втором абзаце слова «Deme dos...».",
        "explanation": "Точно! Два браслета — для себя и для подруги."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что она попросила Валерию принести в четыре часа?",
        "options": [
          "Её камеру, чтобы пофотографировать",
          "Новую книгу",
          "Деньги на билеты"
        ],
        "correct": 0,
        "hint": "Смотри первое предложение третьего абзаца.",
        "explanation": "Правильно! Камеру («tu cámara»)."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "Микс недели! Соедини ситуацию с правильной испанской фразой:",
        "pairs": [
          {
            "left": "Вежливая просьба (usted)",
            "right": "Disculpe, deme dos"
          },
          {
            "left": "Просьба подруге (tú)",
            "right": "¡Ven y escucha!"
          },
          {
            "left": "Возвратное действие (вчера)",
            "right": "Me levanté temprano"
          },
          {
            "left": "Цель («чтобы...»)",
            "right": "para tomar fotos"
          }
        ],
        "explanation": "Блестяще! Все 4 темы недели собраны вместе."
      },
      {
        "tag": "Por vs. Para",
        "prompt": "Выбери правильную пару предлогов: «___ la tarde compré un regalo ___ mi mamá»",
        "options": [
          "Para la tarde / por mi mamá",
          "Por la tarde / para mi mamá",
          "Por la tarde / por mi mamá"
        ],
        "correct": 1,
        "hint": "Время суток = por la tarde; получатель подарка = para mi mamá.",
        "explanation": "Идеально! Por la tarde + para mi mamá."
      },
      {
        "tag": "Tú vs. Usted",
        "prompt": "Выбери правильное обращение к продавцу на ярмарке (usted): «Извините, Вы можете показать мне этот блокнот?»",
        "options": [
          "Disculpe, ¿me puede mostrar este cuaderno?",
          "Disculpa, ¿me puedes mostrar este cuaderno?",
          "Disculpe, ¿me puedes mostrar este cuaderno?"
        ],
        "correct": 0,
        "hint": "Оба глагола должны быть на usted: disculpe + puede.",
        "explanation": "Супер! Всё согласовано вежливо и красиво."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай фразу. Кто и когда совершил действие?",
        "audioText": "Ayer conocí a una artista y le compré una libreta.",
        "options": [
          "Вчера я познакомилась с художницей и купила у неё блокнот",
          "Завтра я познакомлюсь с художницей",
          "Я давно знаю эту художницу"
        ],
        "correct": 0,
        "hint": "Слушай чёткое прошедшее время: «Ayer conocí ... compré».",
        "explanation": "Отлично! Ухо безошибочно поймало прошедшее время."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши предлог por или para (цена/обмен):",
        "sentence": "Pagué cuatro mil colones ___ esta pulsera.",
        "answer": "por",
        "hint": "За деньги / обмен — всегда por.",
        "explanation": "Верно! Pagué ... por esta pulsera."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши глагол poner в повелительном наклонении на «tú» («положи»):",
        "sentence": "¡___ (poner) la botella en tu mochila!",
        "answer": "pon",
        "hint": "Короткое исключение из 3 букв.",
        "explanation": "Точно! «¡Pon la botella en tu mochila!»."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери фразу: «Вчера я легла спать рано»",
        "words": [
          "Ayer",
          "me",
          "acosté",
          "temprano",
          "acuesto"
        ],
        "answer": [
          "Ayer",
          "me",
          "acosté",
          "temprano"
        ],
        "hint": "Вчера (ayer) -> прошедшая форма с ударением (acosté).",
        "explanation": "Супер! «Ayer me acosté temprano»."
      },
      {
        "tag": "Охота на баги",
        "prompt": "Найди и исправь ошибку в этой фразе:",
        "quote": "Mi profe quiere que yo hago el proyecto para mañana.",
        "options": [
          "Mi profe quiere que yo haga el proyecto para mañana.",
          "Mi profe quiere que yo haga el proyecto por mañana.",
          "Mi profe quiere que yo hice el proyecto para mañana."
        ],
        "correct": 0,
        "hint": "После «quiere que» нужен Subjuntivo (haga), а срок «к завтрашнему дню» — para mañana.",
        "explanation": "Браво! И Subjuntivo, и para — всё на месте."
      },
      {
        "tag": "Флешбэк (Итог)",
        "prompt": "Финальный вопрос недели! Выбери абсолютно грамотную фразу:",
        "options": [
          "Mañana voy a practicar guitarra porque tengo ganas de tocar bien.",
          "Mañana vas a practicar guitarra porque tengo ganas de toco bien.",
          "Mañana voy practicar guitarra porque tengo ganas de tocar bien."
        ],
        "correct": 0,
        "hint": "Проверь три связки: yo voy a + инф., tengo ganas de + инф.",
        "explanation": "Поздравляю! Вся неделя по испанскому закрыта на отлично!"
      }
    ]
  },
  {
    "id": "w3_sat_en",
    "day": "Суббота • 19 дек",
    "lang": "en",
    "title": "Weekend Plans & Rainy Surprises",
    "grammarFocus": "Zero & First Conditional (If it rains, I will...) • Spoken Chunks (it depends, sounds good, make sense)",
    "text": "On Saturday morning, Lucas called his friend Maya to plan their afternoon. \"Do you want to ride bikes in the park or stay inside and draw?\" he asked. Maya laughed and said, \"It depends on the weather! If it stays sunny, we will ride bikes. If it starts raining, we will stay home and design comic characters.\"\n\"Sounds good to me,\" Lucas replied. He knew that in Costa Rica, if you forget a light jacket in December, the afternoon wind can feel surprisingly chilly. So he packed his sketchbook, a hoodie, and a bottle of water right away.\nBy two o'clock, the sky was completely blue, so they met at the park entrance. \"That makes total sense why you checked the weather first,\" Lucas said while putting on his helmet. They rode for an hour and then sketched trees near the lake.",
    "vocab": [
      {
        "term": "If + Present, ... will + verb",
        "ru": "First Conditional (реальное условие в будущем)"
      },
      {
        "term": "It depends (on...)",
        "ru": "Это зависит (от...) / смотря как"
      },
      {
        "term": "Sounds good!",
        "ru": "Звучит отлично! / Договорились!"
      },
      {
        "term": "make sense",
        "ru": "иметь смысл / быть логичным"
      },
      {
        "term": "chilly",
        "ru": "прохладный"
      }
    ],
    "questions": [
      {
        "tag": "Reading Check",
        "prompt": "What did Maya say their afternoon plan depended on?",
        "options": [
          "Whether her bike was fixed",
          "The weather",
          "What time Lucas finished his homework"
        ],
        "correct": 1,
        "hint": "Check Maya's first sentence in paragraph one.",
        "explanation": "Correct! «It depends on the weather!»"
      },
      {
        "tag": "Reading Check",
        "prompt": "Why did Lucas pack a hoodie even though it wasn't raining?",
        "options": [
          "Because the afternoon wind in December can feel chilly",
          "Because Maya asked to borrow it",
          "Because he planned to go to the mountains"
        ],
        "correct": 0,
        "hint": "Look at the second sentence of the second paragraph.",
        "explanation": "Spot on! The December wind can feel surprisingly chilly."
      },
      {
        "tag": "Reading Check",
        "prompt": "What did they actually end up doing at two o'clock?",
        "options": [
          "They stayed home and drew comics",
          "They rode bikes in the park and then sketched trees",
          "They went to a movie theater"
        ],
        "correct": 1,
        "hint": "Read the last paragraph.",
        "explanation": "Yes! The sky stayed blue, so they rode bikes and sketched."
      },
      {
        "tag": "Match Pairs",
        "type": "match",
        "prompt": "Соедини живые английские выражения с их значением:",
        "pairs": [
          {
            "left": "It depends",
            "right": "Смотря как / зависит от обстоятельств"
          },
          {
            "left": "Sounds good!",
            "right": "Звучит отлично! Договорились!"
          },
          {
            "left": "That makes sense",
            "right": "В этом есть смысл / логично"
          },
          {
            "left": "No big deal",
            "right": "Ничего страшного / не проблема"
          }
        ],
        "explanation": "Awesome! Эти фразы звучат в каждом втором разговоре на английском."
      },
      {
        "tag": "First Conditional",
        "prompt": "Главное правило First Conditional: после «if» НЕ ставим «will»! Выбери верную фразу: «Если завтра будет солнечно, мы пойдём в парк»",
        "options": [
          "If it will be sunny tomorrow, we will go to the park.",
          "If it is sunny tomorrow, we will go to the park.",
          "If it is sunny tomorrow, we go to the park will."
        ],
        "correct": 1,
        "hint": "В части с «if» всегда Present Simple (is), а «will» — только во второй части!",
        "explanation": "Spot on! «If it is sunny, we will go»."
      },
      {
        "tag": "Spoken Chunks",
        "prompt": "Друг предлагает: «Давай порепетируем песню в 5 часов?». Как коротко и естественно ответить «Звучит отлично!»?",
        "options": [
          "It makes sense!",
          "Sounds good!",
          "It depends on!"
        ],
        "correct": 1,
        "hint": "Короткая реакция согласия из второго абзаца.",
        "explanation": "Right! «Sounds good!» — идеальный ответ."
      },
      {
        "tag": "Audio Trap",
        "type": "audio",
        "prompt": "Послушай фразу и определи условие:",
        "audioText": "If you practice every day, you will play much faster.",
        "options": [
          "Если ты будешь практиковаться каждый день, ты будешь играть намного быстрее",
          "Если бы ты практиковалась вчера, ты бы сыграла быстрее",
          "Ты уже играешь намного быстрее"
        ],
        "correct": 0,
        "hint": "If + Present Simple (practice) -> will play (реальный результат в будущем).",
        "explanation": "Great ear! Классический First Conditional."
      },
      {
        "tag": "Fill the Word",
        "type": "fill",
        "prompt": "Впиши глагол rain в правильной форме после «if» (Present Simple для it):",
        "sentence": "If it ___ (rain) this afternoon, we will watch a movie.",
        "answer": "rains",
        "hint": "Для he/she/it в Present Simple добавляем окончание -s!",
        "explanation": "Perfect! «If it rains, we will watch...»."
      },
      {
        "tag": "Fill the Word",
        "type": "fill",
        "prompt": "Впиши пропущенное слово в устойчивую фразу «это логично / имеет смысл»:",
        "sentence": "Oh, now your explanation makes ___!",
        "answer": "sense",
        "hint": "Иметь смысл = make s _ _ _ e.",
        "explanation": "Yes! «Makes sense»."
      },
      {
        "tag": "Sentence Builder",
        "type": "builder",
        "prompt": "Собери фразу: «Если я закончу рано, я позвоню тебе»",
        "words": [
          "If",
          "I",
          "finish",
          "early,",
          "I",
          "will",
          "call",
          "you",
          "finished"
        ],
        "answer": [
          "If",
          "I",
          "finish",
          "early,",
          "I",
          "will",
          "call",
          "you"
        ],
        "hint": "If + Present (finish) + , + I will call you.",
        "explanation": "Awesome! «If I finish early, I will call you»."
      },
      {
        "tag": "Bug Hunter",
        "prompt": "Найди и исправь самую частую ошибку в условных предложениях:",
        "quote": "If she will come to the party, I will be super happy.",
        "options": [
          "If she comes to the party, I will be super happy.",
          "If she come to the party, I will be super happy.",
          "If she will comes to the party, I am super happy."
        ],
        "correct": 0,
        "hint": "Убираем «will» после «if» и добавляем -s к глаголу (she comes).",
        "explanation": "Bravo! Никакого «will» сразу после «if»!"
      },
      {
        "tag": "Flashback (Week 2)",
        "prompt": "Вспоминаем прошлые выходные: «Не сдавайся, у тебя всё получится отлично!»",
        "options": [
          "Don't give up, it will turn out great!",
          "Don't turn out, it will give up great!",
          "Don't look forward to, it will get along great!"
        ],
        "correct": 0,
        "hint": "Сдаваться = give up; получиться в итоге = turn out.",
        "explanation": "Super! Фразовые глаголы с прошлой недели отлично держатся в памяти."
      }
    ]
  },
  {
    "id": "w3_sun_en",
    "day": "Воскресенье • 20 дек",
    "lang": "en",
    "title": "If I Had a Dream Studio",
    "grammarFocus": "Second Conditional (If I had..., I would...) • Flashback: Modals & Phrasal Verbs",
    "text": "On Sunday evening, Mia and her older brother played a fun \"What if\" game while drinking hot chocolate. \"What would you do if you had your own creative studio?\" her brother asked. Mia thought for a second and smiled: \"If I had a studio, I would paint one whole wall with glowing stars and put a huge desk near the window.\"\n\"Would you play music there too?\" he asked. \"Of course! If I lived in a house with a soundproof room, I would learn to play the drums and invite my friends to jam every Friday,\" Mia answered. Her brother laughed and said that if he were a famous chef, he would bring free snacks to all their concerts.\nPlaying imaginary games like this always gives Mia great ideas for her sketchbook. Even though she doesn't have a giant studio yet, she knows she should keep practicing every day. After all, big dreams usually start in small notebooks.",
    "vocab": [
      {
        "term": "If + Past Simple, ... would + verb",
        "ru": "Second Conditional (воображаемая ситуация / мечта)"
      },
      {
        "term": "If I had..., I would...",
        "ru": "Если бы у меня было..., я бы..."
      },
      {
        "term": "If I were...",
        "ru": "Если бы я был(а)... (устойчивая форма)"
      },
      {
        "term": "soundproof",
        "ru": "звуконепроницаемый"
      },
      {
        "term": "glowing",
        "ru": "светящийся"
      }
    ],
    "questions": [
      {
        "tag": "Reading Check",
        "prompt": "What would Mia paint on one wall of her dream studio?",
        "options": [
          "A giant guitar",
          "Glowing stars",
          "A rainforest with monkeys"
        ],
        "correct": 1,
        "hint": "Check Mia's answer in the first paragraph.",
        "explanation": "Correct! She would paint one whole wall with glowing stars."
      },
      {
        "tag": "Reading Check",
        "prompt": "What new instrument would Mia learn if she had a soundproof room?",
        "options": [
          "The piano",
          "The violin",
          "The drums"
        ],
        "correct": 2,
        "hint": "Look at the second sentence of paragraph two.",
        "explanation": "Spot on! She would learn to play the drums."
      },
      {
        "tag": "Reading Check",
        "prompt": "What did her brother joke he would do if he were a famous chef?",
        "options": [
          "Open a restaurant next door",
          "Bring free snacks to all their concerts",
          "Teach Mia how to bake cookies"
        ],
        "correct": 1,
        "hint": "Check the last sentence of the second paragraph.",
        "explanation": "Yes! He would bring free snacks to their concerts."
      },
      {
        "tag": "Match Pairs",
        "type": "match",
        "prompt": "Сравни реальный план (First Conditional) и мечту (Second Conditional):",
        "pairs": [
          {
            "left": "If it rains tomorrow,",
            "right": "we will stay home (план)"
          },
          {
            "left": "If I had a million dollars,",
            "right": "I would travel the world (мечта)"
          },
          {
            "left": "If I were a bird,",
            "right": "I would fly to the ocean (фантазия)"
          },
          {
            "left": "If you study hard,",
            "right": "you will pass the test (реальность)"
          }
        ],
        "explanation": "Awesome! Will = реальный план, Would = мечта или воображение."
      },
      {
        "tag": "Second Conditional",
        "prompt": "Как сказать о мечте: «Если бы у меня была электрогитара, я бы играла рок»?",
        "options": [
          "If I have an electric guitar, I would play rock.",
          "If I had an electric guitar, I would play rock.",
          "If I would have an electric guitar, I played rock."
        ],
        "correct": 1,
        "hint": "В мечтах после «if» ставим Past Simple (had), а во второй части — «would + глагол».",
        "explanation": "Perfect! «If I had..., I would play...»."
      },
      {
        "tag": "Second Conditional",
        "prompt": "Классический совет по-английски: «На твоём месте (если бы я была тобой), я бы попробовала!»",
        "options": [
          "If I am you, I would try!",
          "If I were you, I would try!",
          "If I would be you, I tried!"
        ],
        "correct": 1,
        "hint": "Устойчивая формула «На твоём месте» — If I were you.",
        "explanation": "Spot on! «If I were you, I would...» — мегаполезная фраза."
      },
      {
        "tag": "Audio Trap",
        "type": "audio",
        "prompt": "Послушай фразу. Это реальный план на завтра или воображаемая мечта?",
        "audioText": "If I lived near the beach, I would swim every morning.",
        "options": [
          "Воображаемая мечта (Если бы я жила у пляжа, я бы плавала каждое утро)",
          "Реальный план на завтра",
          "Рассказ о том, что случилось вчера"
        ],
        "correct": 0,
        "hint": "В фразе звучит «If I lived ... I would swim» — это Second Conditional.",
        "explanation": "Great ear! «If + Past, ... would» всегда рисует воображаемую картину."
      },
      {
        "tag": "Fill the Word",
        "type": "fill",
        "prompt": "Впиши слово «бы» (одно модальное слово) для мечты:",
        "sentence": "If I had more free time, I ___ learn Japanese too.",
        "answer": "would",
        "hint": "Слово «бы» в Second Conditional — w _ _ _ d.",
        "explanation": "Correct! «I would learn Japanese»."
      },
      {
        "tag": "Fill the Word",
        "type": "fill",
        "prompt": "Впиши Past Simple глагола know (знать) в мечте:",
        "sentence": "If I ___ (know) the answer, I would tell you.",
        "answer": "knew",
        "hint": "Три формы глагола: know — knew — known.",
        "explanation": "Bravo! «If I knew the answer, I would tell you»."
      },
      {
        "tag": "Sentence Builder",
        "type": "builder",
        "prompt": "Собери фразу: «На твоём месте я бы купила эту гитару»",
        "words": [
          "If",
          "I",
          "were",
          "you,",
          "I",
          "would",
          "buy",
          "this",
          "guitar",
          "will"
        ],
        "answer": [
          "If",
          "I",
          "were",
          "you,",
          "I",
          "would",
          "buy",
          "this",
          "guitar"
        ],
        "hint": "Не перепутай would (бы) и will (буду).",
        "explanation": "Perfect! «If I were you, I would buy this guitar»."
      },
      {
        "tag": "Bug Hunter",
        "prompt": "Найди и исправь ошибку в этом предложении:",
        "quote": "If I would have a dog, I would walk it every day.",
        "options": [
          "If I had a dog, I would walk it every day.",
          "If I have a dog, I would walk it every day.",
          "If I would have a dog, I walk it every day."
        ],
        "correct": 0,
        "hint": "Никакого «would» сразу после «if»! После «if» ставим Past Simple (had).",
        "explanation": "Yes! «If I had a dog, I would walk it»."
      },
      {
        "tag": "Flashback (Modals)",
        "prompt": "Повторяем модальные глаголы: «Тебе стоит взять свитер — вечером, возможно, будет прохладно»",
        "options": [
          "You should bring a sweater — it might be chilly tonight.",
          "You might bring a sweater — it should be chilly tonight.",
          "You should to bring a sweater — it might be chilly tonight."
        ],
        "correct": 0,
        "hint": "Совет = should (без 'to'), возможность = might.",
        "explanation": "Brilliant! Выходные по английскому закрыты на 100%!"
      }
    ]
  },
  {
    "id": "w3_mon_es",
    "day": "Понедельник • 21 дек",
    "lang": "es",
    "title": "¿Es listo o está listo?",
    "grammarFocus": "Ser vs. Estar (характер и постоянное vs. эмоции, место и состояние)",
    "text": "Hoy mi primo Mateo vino a visitarnos desde otra ciudad. Mateo es súper divertido y creativo, siempre inventa juegos nuevos, pero hoy estaba un poco cansado por el viaje tan largo. Nuestra casa está cerca de las montañas, y a él le sorprendió lo fresco que está el clima aquí.\nPor la tarde quisimos preparar panqueques juntos. Yo le pregunté: \"Mateo, ¿ya estás listo para cocinar?\". Él se rió porque en español «ser listo» significa ser inteligente, mientras que «estar listo» significa estar preparado. ¡Un solo verbo cambia todo el sentido!\nAl final los panqueques estuvieron deliciosos y la cocina estaba llena de risa. Aunque la receta es muy sencilla, compartir el momento en familia siempre es lo mejor del día.",
    "vocab": [
      {
        "term": "ser divertido / ser listo",
        "ru": "быть весёлым (характер) / быть умным"
      },
      {
        "term": "estar cansado / estar listo",
        "ru": "быть уставшим (состояние) / быть готовым"
      },
      {
        "term": "está cerca de...",
        "ru": "находится рядом с... (местоположение = siempre estar)"
      },
      {
        "term": "la receta es sencilla",
        "ru": "рецепт простой (постоянное свойство = ser)"
      },
      {
        "term": "estar aburrido vs. ser aburrido",
        "ru": "скучать (сейчас) vs. быть скучным (по характеру)"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "Почему Матео был немного уставшим, хотя обычно он очень весёлый?",
        "options": [
          "Он всю ночь играл в видеоигры",
          "Из-за долгой дороги из другого города",
          "Он плохо спал на новом месте"
        ],
        "correct": 1,
        "hint": "Посмотри второе предложение первого абзаца («por el viaje tan largo»).",
        "explanation": "Верно! Он устал после долгой дороги."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "В чём разница между «ser listo» и «estar listo» из текста?",
        "options": [
          "Ser listo = быть умным; estar listo = быть готовым",
          "Ser listo = быть готовым; estar listo = быть быстрым",
          "Разницы нет, это синонимы"
        ],
        "correct": 0,
        "hint": "Прочитай второе предложение второго абзаца.",
        "explanation": "Точно! Одна из самых крутых ловушек испанского."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что героиня и Матео готовили днём?",
        "options": [
          "Пиццу",
          "Панкейки (блинчики)",
          "Фруктовый салат"
        ],
        "correct": 1,
        "hint": "Смотри первое предложение второго абзаца.",
        "explanation": "Правильно! Они готовили панкейки."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "Соедини испанскую фразу с её точным смыслом:",
        "pairs": [
          {
            "left": "Mi perro es listo",
            "right": "Моя собака умная"
          },
          {
            "left": "Ya estoy lista",
            "right": "Я уже готова"
          },
          {
            "left": "La película es aburrida",
            "right": "Фильм скучный"
          },
          {
            "left": "Hoy estoy aburrida",
            "right": "Мне сегодня скучно"
          }
        ],
        "explanation": "Супер! Ser описывает суть, а estar — текущее состояние."
      },
      {
        "tag": "Ser vs. Estar",
        "prompt": "Местоположение (где находится школа, парк, дом) — это ВСЕГДА estar! Как сказать: «Парк находится рядом с моей школой»?",
        "options": [
          "El parque es cerca de mi colegio.",
          "El parque está cerca de mi colegio.",
          "El parque son cerca de mi colegio."
        ],
        "correct": 1,
        "hint": "Для локации всегда используем estar (está).",
        "explanation": "Верно! «El parque está cerca...»."
      },
      {
        "tag": "Ser vs. Estar",
        "prompt": "Описываем характер подруги и её настроение сегодня: «Валерия весёлая, но сегодня она грустная»",
        "options": [
          "Valeria está alegre, pero hoy es triste.",
          "Valeria es alegre, pero hoy está triste.",
          "Valeria es alegre, pero hoy es triste."
        ],
        "correct": 1,
        "hint": "Характер (всегда) = es; настроение (сегодня) = está.",
        "explanation": "Идеально! Es alegre -> está triste."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай вопрос и пойми, о чём спрашивает собеседник:",
        "audioText": "¿Ya estás lista para salir al concierto?",
        "options": [
          "Ты умная для этого концерта?",
          "Ты уже готова выходить на концерт?",
          "Концерт находится далеко?"
        ],
        "correct": 1,
        "hint": "Прозвучало «estás lista» (быть готовой).",
        "explanation": "Молодец! Estar listo/a = быть готовым."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши es или está (местоположение):",
        "sentence": "Santa Ana ___ en Costa Rica.",
        "answer": "está",
        "hint": "Географическое положение — всегда глагол estar (не забудь ударение!).",
        "explanation": "Точно! Даже если город никуда не переезжает, локация — всегда está."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши soy или estoy (эмоция прямо сейчас):",
        "sentence": "Hoy ___ muy feliz porque empieza la semana de vacaciones.",
        "answer": "estoy",
        "hint": "Настроение и эмоции сегодня = estar.",
        "explanation": "Отлично! «Hoy estoy muy feliz»."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери фразу: «Моя гитара находится в моей комнате»",
        "words": [
          "Mi",
          "guitarra",
          "está",
          "es",
          "en",
          "mi",
          "cuarto"
        ],
        "answer": [
          "Mi",
          "guitarra",
          "está",
          "en",
          "mi",
          "cuarto"
        ],
        "hint": "Где находится предмет? Всегда está.",
        "explanation": "Супер! «Mi guitarra está en mi cuarto»."
      },
      {
        "tag": "Охота на баги",
        "prompt": "Найди и исправь ошибку в этой фразе:",
        "quote": "Mi mochila es encima de la cama y soy lista para ir.",
        "options": [
          "Mi mochila está encima de la cama y estoy lista para ir.",
          "Mi mochila es encima de la cama y estoy lista para ir.",
          "Mi mochila está encima de la cama y soy lista para ir."
        ],
        "correct": 0,
        "hint": "И местоположение рюкзака, и готовность выйти требуют глагол estar!",
        "explanation": "Браво! Está encima + estoy lista."
      },
      {
        "tag": "Флешбэк (Неделя 2)",
        "prompt": "Проверяем память: «Спасибо за подарок, он очень красивый!»",
        "options": [
          "Gracias para el regalo, está muy bonito.",
          "Gracias por el regalo, es muy bonito.",
          "Gracias por el regalo, está muy bonito."
        ],
        "correct": 1,
        "hint": "После gracias всегда por; постоянное качество подарка — es bonito.",
        "explanation": "Точно! Gracias por + es muy bonito."
      }
    ]
  },
  {
    "id": "w3_tue_es",
    "day": "Вторник • 22 дек",
    "lang": "es",
    "title": "¿Dónde la dejé?",
    "grammarFocus": "Местоимения lo / la / los / las и le / me / te в живой речи",
    "text": "Esta tarde quería grabar un video tocando mi canción favorita, pero no encontraba mi púa de guitarra por ninguna parte. Busqué en el escritorio, revisé la mochila y le pregunté a mi mamá: \"¿Has visto mi púa azul? La dejé aquí ayer y ahora no la veo\".\nMi mamá me ayudó a buscarla. Miramos debajo del sofá, pero allí solo había dos lápices de colores que se me habían caído la semana pasada. Los recogí y los guardé en mi estuche para no perderlos otra vez.\nAl final, mi hermano entró al cuarto con una sonrisa y me dijo: \"¿Buscas esto? Te la guardé en la cajita del estante para que no se perdiera\". Le di las gracias y grabé el video en una sola toma. ¡Qué alivio!",
    "vocab": [
      {
        "term": "la dejé / no la veo",
        "ru": "я её оставила / не вижу её (ж.р., ед.ч. — la púa)"
      },
      {
        "term": "los recogí / los guardé",
        "ru": "я их подняла / убрала их (м.р., мн.ч. — los lápices)"
      },
      {
        "term": "le pregunté / le di las gracias",
        "ru": "я спросила у неё / поблагодарила его (кому? = le)"
      },
      {
        "term": "te la guardé",
        "ru": "я тебе её сохранил"
      },
      {
        "term": "púa de guitarra",
        "ru": "медиатор для гитары"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "Что именно героиня не могла найти перед записью видео?",
        "options": [
          "Свой телефон",
          "Синий медиатор для гитары («mi púa azul»)",
          "Тетрадь с аккордами"
        ],
        "correct": 1,
        "hint": "Посмотри первое и второе предложения первого абзаца.",
        "explanation": "Верно! Синий медиатор для гитары."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что они нашли под диваном вместо медиатора?",
        "options": [
          "Старые наушники",
          "Два цветных карандаша, которые упали на прошлой неделе",
          "Ключи от дома"
        ],
        "correct": 1,
        "hint": "Ищи во втором абзаце слова «debajo del sofá».",
        "explanation": "Точно! Два цветных карандаша."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Где на самом деле оказался медиатор?",
        "options": [
          "Брат убрал его в коробочку на полке, чтобы он не потерялся",
          "Он лежал внутри гитары",
          "Мама нашла его на кухне"
        ],
        "correct": 0,
        "hint": "Посмотри третьего абзаца прямую речь брата.",
        "explanation": "Правильно! Брат аккуратно убрал его в коробочку."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "Чем заменить существительное, чтобы не повторять его дважды?",
        "pairs": [
          {
            "left": "el libro (м.р., ед.ч.)",
            "right": "lo (его)"
          },
          {
            "left": "la guitarra (ж.р., ед.ч.)",
            "right": "la (её)"
          },
          {
            "left": "los lápices (м.р., мн.ч.)",
            "right": "los (их)"
          },
          {
            "left": "las canciones (ж.р., мн.ч.)",
            "right": "las (их)"
          }
        ],
        "explanation": "Отлично! Местоимение всегда совпадает по роду и числу с предметом."
      },
      {
        "tag": "Местоимения lo/la",
        "prompt": "Тебя спрашивают: «¿Tienes tu cuaderno?» (м.р., ед.ч.). Как коротко ответить «Да, я его взяла / он у меня есть»?",
        "options": [
          "Sí, la tengo.",
          "Sí, lo tengo.",
          "Sí, los tengo."
        ],
        "correct": 1,
        "hint": "El cuaderno — мужской род, единственное число -> lo.",
        "explanation": "Верно! «Sí, lo tengo»."
      },
      {
        "tag": "Местоимения lo/la vs. le",
        "prompt": "Как сказать: «Я купила подарок и подарила его (подарок) моей подруге (кому? = ей)» — «Я ей написала сообщение»?",
        "options": [
          "Le escribí un mensaje a mi amiga.",
          "La escribí un mensaje a mi amiga.",
          "Lo escribí un mensaje a mi amiga."
        ],
        "correct": 0,
        "hint": "На вопрос «кому?» (ей / ему) всегда отвечает местоимение «le».",
        "explanation": "Точно! «Le escribí» = написала ей/ему."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай фразу. О каком предмете (или предметах) идёт речь?",
        "audioText": "Compré unas flores bonitas y las puse en la mesa.",
        "options": [
          "Я купила красивые цветы и поставила их на стол",
          "Я купила одну розу и поставила её на стол",
          "Я купила стол для цветов"
        ],
        "correct": 0,
        "hint": "Слушай «unas flores» и замену «las puse» (женский род, множественное число).",
        "explanation": "Круто! Unas flores -> las puse."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Замени «mi canción» (ж.р., ед.ч.) на местоимение (lo / la / los / las):",
        "sentence": "¿Escuchaste mi canción nueva? Sí, ___ escuché ayer.",
        "answer": "la",
        "hint": "La canción — женский род, единственное число.",
        "explanation": "Идеально! «Sí, la escuché ayer»."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши местоимение «кому?» (ему/ей) — одно короткое слово:",
        "sentence": "Ayer ___ pregunté al profesor sobre el examen.",
        "answer": "le",
        "hint": "Спросить «у кого / кому» = le.",
        "explanation": "Точно! «Le pregunté al profesor»."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери фразу: «Я вижу их (мои маркеры — los marcadores) здесь»",
        "words": [
          "Los",
          "veo",
          "aquí",
          "Las",
          "lo"
        ],
        "answer": [
          "Los",
          "veo",
          "aquí"
        ],
        "hint": "Los marcadores (м.р., мн.ч.) -> ставим «Los» перед глаголом.",
        "explanation": "Супер! «Los veo aquí»."
      },
      {
        "tag": "Охота на баги",
        "prompt": "Найди и исправь ошибку (помни: местоимение ставится ПЕРЕД спрягаемым глаголом):",
        "quote": "Compré la guitarra ayer y toco la todos los días.",
        "options": [
          "Compré la guitarra ayer y la toco todos los días.",
          "Compré la guitarra ayer y lo toco todos los días.",
          "Compré la guitarra ayer y le toco todos los días."
        ],
        "correct": 0,
        "hint": "La guitarra -> «la», и ставим её ПЕРЕД «toco».",
        "explanation": "Браво! «La toco todos los días»."
      },
      {
        "tag": "Флешбэк (Понедельник)",
        "prompt": "Вчерашняя тема (ser vs. estar): «Книжный магазин находится далеко, но он очень красивый»",
        "options": [
          "La librería es lejos, pero está muy bonita.",
          "La librería está lejos, pero es muy bonita.",
          "La librería está lejos, pero está muy bonita."
        ],
        "correct": 1,
        "hint": "Местоположение (далеко) = está; постоянная характеристика (красивый) = es.",
        "explanation": "Отлично! Está lejos, pero es muy bonita."
      }
    ]
  },
  {
    "id": "w3_wed_es",
    "day": "Среда • 23 дек",
    "lang": "es",
    "title": "Un día lleno de aventuras",
    "grammarFocus": "Неправильные глаголы в Indefinido (fui, tuve, hice, pude, dije, vine)",
    "text": "Ayer tuve uno de esos días en los que pasan mil cosas. Por la mañana fui al centro con mi familia para hacer las últimas compras antes de Navidad. Primero hice una lista pequeña para no olvidar nada, pero cuando entramos a la tienda de música, no pude resistirme y probé un ukelele pequeño.\nMientras caminábamos por la plaza, vi a mi amiga Sofía con sus papás. Ella vino corriendo a saludarme y me dijo que había terminado su dibujo para el concurso del colegio. Hablamos diez minutos y nos tomamos una foto junto al árbol gigante.\nAl final pudimos comprar todo lo que necesitábamos antes de que empezara a llover. Cuando regresé a casa, estuve tan contenta que escribí todo lo que pasó en mi diario.",
    "vocab": [
      {
        "term": "fui (от ir / ser)",
        "ru": "я пошла / я была"
      },
      {
        "term": "tuve (от tener)",
        "ru": "у меня был(а)"
      },
      {
        "term": "hice (от hacer)",
        "ru": "я сделала"
      },
      {
        "term": "pude (от poder)",
        "ru": "я смогла"
      },
      {
        "term": "dije / vino (от decir / venir)",
        "ru": "я сказала / она пришла"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "Зачем героиня с семьёй поехала утром в центр?",
        "options": [
          "На концерт уличных музыкантов",
          "Сделать последние покупки перед Рождеством",
          "Посетить музей искусств"
        ],
        "correct": 1,
        "hint": "Смотри второе предложение первого абзаца.",
        "explanation": "Верно! За последними покупками перед Рождеством."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Перед чем она не смогла устоять в музыкальном магазине?",
        "options": [
          "Попробовала поиграть на маленьком укулеле",
          "Купила барабанные палочки",
          "Спела песню в микрофон"
        ],
        "correct": 0,
        "hint": "Конец первого абзаца: «no pude resistirme y probé...».",
        "explanation": "Точно! Попробовала поиграть на маленьком укулеле."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Кого они случайно встретили на площади?",
        "options": [
          "Учительницу танцев",
          "Подругу Софию с родителями",
          "Двоюродного брата Матео"
        ],
        "correct": 1,
        "hint": "Посмотри первое предложение второго абзаца.",
        "explanation": "Правильно! Подругу Софию."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "Соедини начальную форму глагола с его прошедшим временем (yo, вчера):",
        "pairs": [
          {
            "left": "ir (идти)",
            "right": "fui (я пошла)"
          },
          {
            "left": "tener (иметь)",
            "right": "tuve (у меня было)"
          },
          {
            "left": "hacer (делать)",
            "right": "hice (я сделала)"
          },
          {
            "left": "poder (мочь)",
            "right": "pude (я смогла)"
          }
        ],
        "explanation": "Супер! Это 4 самых частых неправильных глагола в прошлом — и заметь, у них НЕТ ударений!"
      },
      {
        "tag": "Неправильные в прошлом",
        "prompt": "Как правильно сказать: «Вчера я сделала домашку и пошла в парк»?",
        "options": [
          "Ayer hací la tarea y iré al parque.",
          "Ayer hice la tarea y fui al parque.",
          "Ayer hago la tarea y fui al parque."
        ],
        "correct": 1,
        "hint": "hacer -> hice, ir -> fui.",
        "explanation": "Идеально! Hice и fui."
      },
      {
        "tag": "Неправильные в прошлом",
        "prompt": "Как сказать: «Она пришла на праздник и сказала мне привет»?",
        "options": [
          "Ella vino a la fiesta y me dijo hola.",
          "Ella venió a la fiesta y me deció hola.",
          "Ella viene a la fiesta y me dice hola."
        ],
        "correct": 0,
        "hint": "venir -> vino, decir -> dijo.",
        "explanation": "Точно! Vino и dijo."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай фразу и выбери точный перевод:",
        "audioText": "No pude ir a la clase porque tuve fiebre.",
        "options": [
          "Я не смогла пойти на занятие, потому что у меня была температура",
          "Я не могу пойти на занятие завтра",
          "Я пошла на занятие, хотя устала"
        ],
        "correct": 0,
        "hint": "Слушай пару «No pude» (не смогла) + «tuve» (имела / была).",
        "explanation": "Молодец! Отлично поймала обе формы."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши прошедшее время от tener (yo, вчера):",
        "sentence": "Ayer yo ___ (tener) una idea genial para mi dibujo.",
        "answer": "tuve",
        "hint": "Корень меняется на tuv- + окончание -e (без ударения!).",
        "explanation": "Верно! «Ayer tuve una idea genial»."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши прошедшее время от hacer (yo, вчера):",
        "sentence": "El sábado pasado ___ (hacer) panqueques con mi primo.",
        "answer": "hice",
        "hint": "От hacer в прошлом для yo: h _ _ e.",
        "explanation": "Браво! «Hice panqueques»."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери фразу: «Вчера я пошла в кино с подругами»",
        "words": [
          "Ayer",
          "fui",
          "al cine",
          "con",
          "mis amigas",
          "voy"
        ],
        "answer": [
          "Ayer",
          "fui",
          "al cine",
          "con",
          "mis amigas"
        ],
        "hint": "Вчера пошла = Ayer fui.",
        "explanation": "Супер! «Ayer fui al cine con mis amigas»."
      },
      {
        "tag": "Охота на баги",
        "prompt": "Найди и исправь ошибку в этой фразе:",
        "quote": "Ayer yo podí terminar la canción y lo dije a mi profe.",
        "options": [
          "Ayer yo pude terminar la canción y se lo dije a mi profe.",
          "Ayer yo pude terminar la canción y le dije a mi profe.",
          "Ayer yo puedo terminar la canción y le dije a mi profe."
        ],
        "correct": 1,
        "hint": "Прошедшее от poder — «pude» (не podí), а «сказала учителю (кому?)» — «le dije».",
        "explanation": "Отлично! Pude + le dije."
      },
      {
        "tag": "Флешбэк (Вторник)",
        "prompt": "Вспоминаем вчерашнюю тему: «Где мои ключи (las llaves)? Я их положила на стол»",
        "options": [
          "Las puse en la mesa.",
          "Los puse en la mesa.",
          "La puse en la mesa."
        ],
        "correct": 0,
        "hint": "Las llaves — женский род, множественное число -> las.",
        "explanation": "Точно! Las puse."
      }
    ]
  },
  {
    "id": "w3_thu_es",
    "day": "Четверг • 24 дек",
    "lang": "es",
    "title": "Nochebuena y buenos deseos",
    "grammarFocus": "Subjuntivo для пожеланий и надежд (espero que, ojalá, es importante que) на tú и usted",
    "text": "¡Hoy es 24 de diciembre, Nochebuena! En casa ya huele a tamales y música tranquila. Me encanta esta fecha porque siempre escribimos tarjetitas con buenos deseos para la familia y los amigos. A mi mejor amiga le escribí: \"Espero que tengas una Navidad mágica y que disfrutes muchísimo las vacaciones\".\nTambién preparé una tarjeta muy bonita para nuestra profesora de música usando «usted»: \"Profe, espero que descanse mucho estos días y que el próximo año sea increíble para usted\". Creo que es importante que las personas sepan cuánto las apreciamos.\nEsta noche vamos a cenar juntos, abrir un par de regalos y escuchar canciones navideñas. ¡Ojalá que no llueva para poder ver las luces del barrio desde el balcón!",
    "vocab": [
      {
        "term": "espero que + Subjuntivo",
        "ru": "надеюсь, что... (требует Subjuntivo)"
      },
      {
        "term": "¡Ojalá (que)...!",
        "ru": "Хоть бы...! / Дай бог, чтобы...!"
      },
      {
        "term": "es importante que...",
        "ru": "важно, чтобы..."
      },
      {
        "term": "que tengas / que disfrutes (tú)",
        "ru": "чтобы у тебя было / чтобы ты насладилась"
      },
      {
        "term": "que descanse / que sea (usted)",
        "ru": "чтобы Вы отдохнули / чтобы был"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "Какая традиция в семье героини на Сочельник (Nochebuena)?",
        "options": [
          "Они едут на пляж",
          "Они пишут открытки с добрыми пожеланиями семье и друзьям",
          "Они смотрят футбольный матч"
        ],
        "correct": 1,
        "hint": "Смотри третье предложение первого абзаца.",
        "explanation": "Верно! Они пишут открытки с пожеланиями."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что героиня пожелала учительнице музыки?",
        "options": [
          "Купить новую гитару",
          "Хорошо отдохнуть и чтобы следующий год был невероятным",
          "Прийти к ним на ужин"
        ],
        "correct": 1,
        "hint": "Прочитай прямую речь во втором абзаце.",
        "explanation": "Точно! Хорошего отдыха и невероятного нового года."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Почему она надеется, что вечером не будет дождя?",
        "options": [
          "Чтобы посмотреть на праздничные огни района с балкона",
          "Чтобы пойти кататься на велосипеде",
          "Чтобы поиграть во дворе"
        ],
        "correct": 0,
        "hint": "Посмотри последнее предложение текста («¡Ojalá que no llueva...»).",
        "explanation": "Правильно! Чтобы любоваться огнями с балкона."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "После «espero que» глагол меняет окончание на противоположное (-ar -> -e, -er/-ir -> -a). Соедини пары:",
        "pairs": [
          {
            "left": "tú disfrutas (ты наслаждаешься)",
            "right": "espero que disfrutes"
          },
          {
            "left": "usted descansa (Вы отдыхаете)",
            "right": "espero que descanse"
          },
          {
            "left": "tú tienes (у тебя есть)",
            "right": "espero que tengas"
          },
          {
            "left": "llueve (идёт дождь)",
            "right": "ojalá que no llueva"
          }
        ],
        "explanation": "Блестяще! Теперь ты видишь простую логику Subjuntivo."
      },
      {
        "tag": "Пожелания на tú",
        "prompt": "Как пожелать подруге на «tú»: «Надеюсь, что у тебя будет замечательный день!»?",
        "options": [
          "Espero que tienes un día genial.",
          "Espero que tengas un día genial.",
          "Espero que tengo un día genial."
        ],
        "correct": 1,
        "hint": "От tengo меняем -o на -as (для tú): tengas.",
        "explanation": "Верно! «Espero que tengas un día genial»."
      },
      {
        "tag": "Пожелания на usted",
        "prompt": "Как вежливо пожелать учителю на «usted»: «Надеюсь, что Вы хорошо отдохнёте!»?",
        "options": [
          "Espero que descansa bien.",
          "Espero que descanse bien.",
          "Espero que descanses bien."
        ],
        "correct": 1,
        "hint": "У глагола descansar (-ar) для usted окончание меняется на -e (descanse).",
        "explanation": "Идеально! «Espero que descanse bien»."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай фразу и выбери её точный смысл:",
        "audioText": "¡Ojalá que nos veamos pronto en el parque!",
        "options": [
          "Хоть бы мы скоро увиделись в парке!",
          "Мы вчера виделись в парке",
          "Мы никогда не видимся в парке"
        ],
        "correct": 0,
        "hint": "Слово «¡Ojalá!» всегда выражает сильное желание / надежду («Хоть бы!»).",
        "explanation": "Супер! «Ojalá» — одно из самых красивых испанских слов."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши форму Subjuntivo от глагола tener для «tú»:",
        "sentence": "¡Espero que ___ (tener) unas vacaciones increíbles!",
        "answer": "tengas",
        "hint": "От «tengo» меняем -o на -as.",
        "explanation": "Точно! «Espero que tengas...»."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши форму Subjuntivo от глагола ser («чтобы следующий год был»):",
        "sentence": "Espero que el próximo año ___ (ser) súper chiva.",
        "answer": "sea",
        "hint": "Неправильная форма из текста (3 буквы: s _ _).",
        "explanation": "Браво! «Espero que sea súper chiva»."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери фразу: «Важно, чтобы ты практиковалась каждый день»",
        "words": [
          "Es",
          "importante",
          "que",
          "practiques",
          "practicas",
          "todos",
          "los días"
        ],
        "answer": [
          "Es",
          "importante",
          "que",
          "practiques",
          "todos",
          "los días"
        ],
        "hint": "После «Es importante que» нужен Subjuntivo (practiques, а не practicas).",
        "explanation": "Отлично! «Es importante que practiques todos los días»."
      },
      {
        "tag": "Охота на баги",
        "prompt": "Найди и исправь ошибку в этой открытке для друга:",
        "quote": "Espero que vienes a mi casa y que haces música conmigo.",
        "options": [
          "Espero que vengas a mi casa y que hagas música conmigo.",
          "Espero que venga a mi casa y que haga música conmigo.",
          "Espero que viniste a mi casa y que hiciste música conmigo."
        ],
        "correct": 0,
        "hint": "На «tú» после «espero que»: vengo -> vengas, hago -> hagas.",
        "explanation": "Блестяще! Vengas и hagas."
      },
      {
        "tag": "Флешбэк (Среда)",
        "prompt": "Вспоминаем вчерашнюю тему: «Вчера я смогла закончить все открытки!»",
        "options": [
          "Ayer pude terminar todas las tarjetas.",
          "Ayer podí terminar todas las tarjetas.",
          "Ayer puedo terminar todas las tarjetas."
        ],
        "correct": 0,
        "hint": "Прошедшее время от poder (yo) = pude.",
        "explanation": "Точно! «Ayer pude terminar...»."
      }
    ]
  },
  {
    "id": "w3_fri_es",
    "day": "Пятница • 25 дек",
    "lang": "es",
    "title": "¡Feliz Navidad! Большой финал",
    "grammarFocus": "Мега-итог 2 недель: Ser/Estar • Lo/La/Le • Indefinido • Subjuntivo • Por/Para",
    "text": "¡Feliz Navidad! Esta mañana me levanté súper emocionada y corrí a la sala donde está el árbol. Debajo encontré un regalo envuelto en papel azul que era para mí. Cuando lo abrí, ¡no pude creerlo! Era un cuaderno de acuarelas profesional y un juego de pinceles finos.\nInmediatamente le di un abrazo gigante a mis papás y les agradecí por el detalle tan lindo. Después llamé a mi abuela para saludarla y le dije: \"¡Feliz Navidad! Espero que estés muy feliz hoy y que disfrutes el día\". Ella estaba contentísima.\nPor la tarde voy a estrenar los pinceles y hacer mi primer dibujo navideño. Ayer hice planes con mis amigas para vernos la próxima semana. ¡Definitivamente esta Navidad es inolvidable!",
    "vocab": [
      {
        "term": "envuelto en papel azul",
        "ru": "завёрнутый в синюю бумагу"
      },
      {
        "term": "pinceles finos",
        "ru": "тонкие кисточки"
      },
      {
        "term": "estrenar",
        "ru": "обновить / использовать впервые новую вещь"
      },
      {
        "term": "inolvidable",
        "ru": "незабываемый"
      },
      {
        "term": "¡No pude creerlo!",
        "ru": "Я не могла в это поверить!"
      }
    ],
    "questions": [
      {
        "tag": "Проверка чтения",
        "prompt": "Что героиня нашла под ёлкой в синей обёртке?",
        "options": [
          "Новую электрогитару",
          "Профессиональный альбом для акварели и набор тонких кистей",
          "Билеты на концерт"
        ],
        "correct": 1,
        "hint": "Смотри конец первого абзаца.",
        "explanation": "Верно! Альбом для акварели и тонкие кисти."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Кому она позвонила, чтобы поздравить с Рождеством?",
        "options": [
          "Учительнице музыки",
          "Бабушке («a mi abuela»)",
          "Двоюродному брату Матео"
        ],
        "correct": 1,
        "hint": "Посмотри второе предложение второго абзаца.",
        "explanation": "Точно! Она позвонила бабушке."
      },
      {
        "tag": "Проверка чтения",
        "prompt": "Что означает глагол «estrenar» в третьем абзаце?",
        "options": [
          "Потерять вещь",
          "Использовать новую вещь впервые (обновить)",
          "Подарить кому-то"
        ],
        "correct": 1,
        "hint": "Посмотри словарь под текстом.",
        "explanation": "Правильно! Estrenar — очень классное испанское слово, аналога которому в одном слове по-русски почти нет."
      },
      {
        "tag": "Соедини пары",
        "type": "match",
        "prompt": "Финальная проверка всех правил за две недели! Соедини пару:",
        "pairs": [
          {
            "left": "Где стоит ёлка?",
            "right": "El árbol está en la sala"
          },
          {
            "left": "Открыла подарок (el regalo)",
            "right": "Lo abrí hoy"
          },
          {
            "left": "Не смогла поверить (вчера)",
            "right": "No pude creerlo"
          },
          {
            "left": "Пожелание на tú",
            "right": "Espero que estés feliz"
          }
        ],
        "explanation": "Вау! Все 4 ключевые темы в одной связке — на отлично!"
      },
      {
        "tag": "Ser vs. Estar",
        "prompt": "Выбери правильный вариант: «Подарок очень красивый, и я очень рада!»",
        "options": [
          "El regalo está muy bonito y yo soy muy contenta.",
          "El regalo es muy bonito y yo estoy muy contenta.",
          "El regalo es muy bonito y yo soy muy contenta."
        ],
        "correct": 1,
        "hint": "Характеристика вещи = es; твоя эмоция сегодня = estoy.",
        "explanation": "Идеально! Es bonito + estoy contenta."
      },
      {
        "tag": "Местоимения",
        "prompt": "Как сказать: «Я купила кисточки (los pinceles) и убрала их в коробку»?",
        "options": [
          "Compré los pinceles y los guardé en la caja.",
          "Compré los pinceles y las guardé en la caja.",
          "Compré los pinceles y le guardé en la caja."
        ],
        "correct": 0,
        "hint": "Los pinceles (м.р., мн.ч.) -> los.",
        "explanation": "Точно! «Los guardé»."
      },
      {
        "tag": "Аудио-ловушка",
        "type": "audio",
        "prompt": "Послушай фразу и выбери точный перевод:",
        "audioText": "Ayer hice un dibujo especial para mi abuela.",
        "options": [
          "Вчера я сделала особенный рисунок для моей бабушки",
          "Завтра я сделаю рисунок для бабушки",
          "Бабушка сделала рисунок для меня"
        ],
        "correct": 0,
        "hint": "Слушай «Ayer hice» (вчера сделала) + «para mi abuela» (для бабушки).",
        "explanation": "Отлично! Всё чётко услышано."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши предлог por или para (благодарность):",
        "sentence": "¡Gracias ___ este regalo tan increíble!",
        "answer": "por",
        "hint": "После gracias всегда один предлог.",
        "explanation": "Верно! «Gracias por este regalo»."
      },
      {
        "tag": "Впиши слово",
        "type": "fill",
        "prompt": "Впиши прошедшее время от ir (вчера я пошла):",
        "sentence": "Ayer ___ (ir) a casa de mi amiga para celebrar.",
        "answer": "fui",
        "hint": "Неправильная форма из 3 букв (без ударения).",
        "explanation": "Супер! «Ayer fui a casa de mi amiga»."
      },
      {
        "tag": "Конструктор фразы",
        "type": "builder",
        "prompt": "Собери фразу: «Надеюсь, что у тебя будет замечательный день»",
        "words": [
          "Espero",
          "que",
          "tengas",
          "tienes",
          "un",
          "día",
          "genial"
        ],
        "answer": [
          "Espero",
          "que",
          "tengas",
          "un",
          "día",
          "genial"
        ],
        "hint": "После «Espero que» нужен Subjuntivo (tengas).",
        "explanation": "Идеально! «Espero que tengas un día genial»."
      },
      {
        "tag": "Охота на баги",
        "prompt": "Найди и исправь ошибку в этой фразе:",
        "quote": "Mañana voy a pintar y tengo ganas de pinto un paisaje.",
        "options": [
          "Mañana voy a pintar y tengo ganas de pintar un paisaje.",
          "Mañana vas a pintar y tengo ganas de pintar un paisaje.",
          "Mañana voy pintar y tengo ganas de pintar un paisaje."
        ],
        "correct": 0,
        "hint": "После «tengo ganas de» глагол всегда стоит в начальной форме (pintar).",
        "explanation": "Браво! «Tengo ganas de pintar»."
      },
      {
        "tag": "Финальный выстрел",
        "prompt": "Последний вопрос двухнедельного марафона! Как вежливо сказать взрослому (usted): «Извините, хорошего Вам дня!»?",
        "options": [
          "Disculpa, que tienes un buen día.",
          "Disculpe, que tenga un buen día.",
          "Disculpe, que tiene un buen día."
        ],
        "correct": 1,
        "hint": "Оба глагола в вежливой форме на usted: disculpe + que tenga.",
        "explanation": "🎉 ПОЗДРАВЛЯЮ! Ты прошла все две недели миссий! Ты огромная молодец!"
      }
    ]
  }
];
