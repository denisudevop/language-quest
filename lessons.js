// ============================================================================
// БЕЗОПАСНОЕ ПОДКЛЮЧЕНИЕ К GOOGLE APPS SCRIPT
// Никаких токенов Telegram здесь нет — файл полностью безопасен для GitHub Pages!
// Вставь сюда ссылку Web App, которую выдаст Google Apps Script при публикации.
// ============================================================================
const APP_CONFIG = {
  webhookUrl: "https://script.google.com/macros/s/AKfycbzr-qKwl4HmhjWL4xvkqS-qOFIPseaeMYqdd9nNr_ecHdI_9bwbgOxY47nslQX3Woghbw/exec"
};

// ============================================================================
// БАЗА УРОКОВ (Пн-Пт: Español 🇨🇷 | Сб-Вс: English 🇬🇧)
// В каждом уроке 9 заданий: Чтение + Грамматика + Ввод слова + Пары + Аудио + Конструктор
// ============================================================================
const LESSONS = [
  {
    id: "w1_mon_es",
    day: "Понедельник",
    lang: "es",
    title: "Una chica nueva en la clase de baile",
    grammarFocus: "Conocer vs. Saber • Предлог 'a' • Костариканский vos",
    text: `Ayer en la clase de baile conocí a una chica nueva que se llama Valeria. Al principio yo no sabía su nombre, pero la profe nos presentó antes de empezar la música. Valeria vive cerca del parque, aunque todavía no conoce bien el barrio ni la escuela.
Después del ensayo hablamos un rato. Ella me preguntó: "¿Vos sabés dónde queda una tienda para comprar agua?". Yo le dije que sí y fuimos juntas. Me cayó súper bien y mañana voy a presentarle a mis amigas.`,
    vocab: [
      { term: "conocí a...", ru: "познакомилась с... (первая встреча)" },
      { term: "no sabía su nombre", ru: "не знала её имя (факт)" },
      { term: "¿Vos sabés...?", ru: "Ты знаешь...? (форма на vos)" },
      { term: "me cayó súper bien", ru: "она мне очень понравилась (как человек)" }
    ],
    questions: [
      {
        tag: "Проверка чтения",
        prompt: "Почему в начале занятия героиня не знала имя Валерии?",
        options: [
          "Валерия опоздала на тренировку",
          "Они познакомились только вчера на танцах",
          "В зале играла слишком громкая музыка"
        ],
        correct: 1,
        hint: "Посмотри первое предложение: «Ayer en la clase de baile conocí a una chica nueva».",
        explanation: "Верно! Они познакомились только вчера, до этого она её не знала."
      },
      {
        tag: "Проверка чтения",
        prompt: "Куда девочки пошли после репетиции?",
        options: [
          "В парк возле дома",
          "В магазин купить воды",
          "Домой к подругам"
        ],
        correct: 1,
        hint: "Валерия спросила про магазин («una tienda para comprar agua»).",
        explanation: "Точно! Они пошли вместе в магазин за водой."
      },
      {
        tag: "Соедини пары",
        type: "match",
        prompt: "Соедини местоимение или ситуацию с правильной формой глагола conocer:",
        pairs: [
          { left: "yo (сейчас)", right: "conozco" },
          { left: "vos (сейчас)", right: "conocés" },
          { left: "ayer yo (встреча)", right: "conocí" },
          { left: "antes yo (уже знала)", right: "conocía" }
        ],
        explanation: "Отлично! Эти 4 формы закрывают 80% ситуаций с глаголом conocer."
      },
      {
        tag: "Conocer vs. Saber",
        prompt: "Как правильно сказать: «Я знаю её имя, но не знакома с её мамой»?",
        options: [
          "Conozco su nombre, pero no sé a su mamá.",
          "Sé su nombre, pero no conozco a su mamá.",
          "Sé su nombre, pero no conozco su mamá."
        ],
        correct: 1,
        hint: "Имя — это факт (saber). Человек — это conocer, и перед человеком обязательно нужен предлог 'a'.",
        explanation: "Идеально! Факт = sé, человек = conozco + предлог 'a'."
      },
      {
        tag: "Аудио-ловушка",
        type: "audio",
        prompt: "Послушай фразу и определи, о чём идёт речь:",
        audioText: "Ayer conocí a la profesora nueva.",
        options: [
          "Я уже давно знала эту учительницу",
          "Вчера я впервые познакомилась с новой учительницей",
          "Завтра я познакомлюсь с новой учительницей"
        ],
        correct: 1,
        hint: "Послушай чёткое ударение на последний слог: conocí (точка в прошлом).",
        explanation: "Молодец! Ухо отлично поймало форму conocí."
      },
      {
        tag: "Впиши слово",
        type: "fill",
        prompt: "Впиши правильную форму глагола conocer (прошлое, первая встреча):",
        sentence: "El lunes pasado yo ___ (conocer) a tu prima en el parque.",
        answer: "conocí",
        hint: "Прошлое-точка от первого лица (yo): корень conoc- + окончание -í.",
        explanation: "Супер! «El lunes pasado yo conocí a tu prima»."
      },
      {
        tag: "Костариканский vos",
        prompt: "Ты спрашиваешь подругу в школе на «vos»: «Ты знакома с новым учителем музыки?»",
        options: [
          "¿Conocés vos al profe nuevo de música?",
          "¿Conoces vos el profe nuevo de música?",
          "¿Sabés vos al profe nuevo de música?"
        ],
        correct: 0,
        hint: "На vos ударение падает на конец (conocés), а 'a + el' сливается в 'al'.",
        explanation: "Отлично! Conocés (на vos) + al (a + el) перед конкретным человеком."
      },
      {
        tag: "Конструктор фразы",
        type: "builder",
        prompt: "Собери фразу: «Вчера я познакомилась с новой учительницей»",
        words: ["Ayer", "conocía", "conocí", "a", "la profe", "nueva"],
        answer: ["Ayer", "conocí", "a", "la profe", "nueva"],
        hint: "Первая встреча вчера — это точка в прошлом (conocí), плюс не забудь 'a' перед учительницей.",
        explanation: "Супер! «Ayer conocí a la profe nueva»."
      },
      {
        tag: "Охота на баги",
        prompt: "В этой фразе есть ошибка. Выбери исправленный вариант:",
        quote: "Yo conozco bien a San José, pero no sé a tus amigos.",
        options: [
          "Yo sé bien San José, pero no conozco tus amigos.",
          "Yo conozco bien San José, pero no conozco a tus amigos.",
          "Yo conozco bien a San José, pero no conozco tus amigos."
        ],
        correct: 1,
        hint: "Перед городом (San José) предлог 'a' НЕ ставится, а перед друзьями (tus amigos) — ставится.",
        explanation: "Браво! Город: conozco San José (без 'a'). Люди: conozco a tus amigos (с 'a')."
      }
    ]
  },

  {
    id: "w1_tue_es",
    day: "Вторник",
    lang: "es",
    title: "Tarde de guitarra y dibujo",
    grammarFocus: "Неправильные формы 'yo' • Связки tener ganas de / acabar de",
    text: `Cuando salgo del colegio, casi siempre pongo mi mochila en el sofá y hago la tarea rápido. Hoy tengo muchas ganas de practicar una canción nueva en la guitarra, porque el viernes tenemos un pequeño concierto en clase.
Acabo de ver un video de cómo tocar los acordes difíciles. También tengo un cuaderno nuevo donde dibujo personajes cuando oigo música tranquila. Mi hermano dice que dibujo súper bien, pero yo sé que todavía tengo que practicar más.`,
    vocab: [
      { term: "salgo / pongo / hago / oigo", ru: "выхожу / кладу / делаю / слышу (формы 'yo')" },
      { term: "tener ganas de + гл.", ru: "очень хотеть что-то сделать" },
      { term: "acabar de + гл.", ru: "только что сделать что-то" },
      { term: "tener que + гл.", ru: "быть должным / нужно сделать" }
    ],
    questions: [
      {
        tag: "Проверка чтения",
        prompt: "Почему героиня хочет сегодня порепетировать на гитаре?",
        options: [
          "У неё завтра экзамен по музыке",
          "В пятницу в классе будет небольшой концерт",
          "Она купила новую гитару"
        ],
        correct: 1,
        hint: "Ищи слово 'viernes' в первом абзаце.",
        explanation: "Верно! В пятницу в классе планируется небольшой концерт."
      },
      {
        tag: "Проверка чтения",
        prompt: "Что она делает, когда слушает спокойную музыку?",
        options: [
          "Делает домашку по математике",
          "Спит на диване",
          "Рисует персонажей в новом блокноте"
        ],
        correct: 2,
        hint: "Посмотри второе предложение второго абзаца: «...donde dibujo personajes...».",
        explanation: "Точно! Она рисует персонажей в новом блокноте."
      },
      {
        tag: "Соедини пары",
        type: "match",
        prompt: "Соедини начальную форму глагола с его формой от первого лица (yo):",
        pairs: [
          { left: "salir (выходить)", right: "salgo" },
          { left: "poner (класть)", right: "pongo" },
          { left: "hacer (делать)", right: "hago" },
          { left: "oír (слышать)", right: "oigo" }
        ],
        explanation: "Отлично! Все эти глаголы в 'yo' получают букву -g-."
      },
      {
        tag: "Живые связки",
        prompt: "Как сказать: «Я только что закончила домашку»?",
        options: [
          "Acabo de terminar la tarea.",
          "Tengo ganas de terminar la tarea.",
          "Voy a terminar la tarea."
        ],
        correct: 0,
        hint: "Для действия, которое произошло секунду назад, используем конструкцию «acabar de».",
        explanation: "Правильно! Acabo de + инфинитив = «только что сделала»."
      },
      {
        tag: "Впиши слово",
        type: "fill",
        prompt: "Впиши форму 'yo' от глагола salir (выходить):",
        sentence: "Todos los días yo ___ (salir) de casa a las siete.",
        answer: "salgo",
        hint: "Не 'salo'! Добавь букву -g- перед -o.",
        explanation: "Идеально! «Salgo de casa a las siete»."
      },
      {
        tag: "Аудио-ловушка",
        type: "audio",
        prompt: "Послушай фразу и выбери точный перевод:",
        audioText: "Acabo de llegar a mi casa.",
        options: [
          "Я собираюсь пойти домой",
          "Я только что пришла домой",
          "Я очень хочу домой"
        ],
        correct: 1,
        hint: "В начале звучит связка «Acabo de...».",
        explanation: "Верно! «Acabo de llegar» = только что пришла."
      },
      {
        tag: "Конструктор фразы",
        type: "builder",
        prompt: "Собери фразу: «Мне очень хочется порисовать сегодня»",
        words: ["Hoy", "tengo", "ganas", "de", "dibujar", "dibujo"],
        answer: ["Hoy", "tengo", "ganas", "de", "dibujar"],
        hint: "После устойчивой связки «tengo ganas de» следующий глагол всегда стоит в начальной форме.",
        explanation: "Супер! «Hoy tengo ganas de dibujar»."
      },
      {
        tag: "Охота на баги",
        prompt: "Найди правильный вариант фразы «Я кладу гитару на кровать и слушаю музыку»:",
        options: [
          "Pono la guitarra en la cama y oyo música.",
          "Pongo la guitarra en la cama y oigo música.",
          "Pongo la guitarra en la cama y oyo música."
        ],
        correct: 1,
        hint: "Оба глагола (poner и oír) имеют нестандартную форму 'yo' с буквой -g-.",
        explanation: "Точно в цель! Yo pongo и yo oigo."
      },
      {
        tag: "Флешбэк (Понедельник)",
        prompt: "Проверяем память со вчера: как сказать «Я знаю твоего брата»?",
        options: [
          "Yo sé a tu hermano.",
          "Yo conozco a tu hermano.",
          "Yo conozco tu hermano."
        ],
        correct: 1,
        hint: "Человек = conocer + обязательный предлог 'a'.",
        explanation: "Молодец, правило из понедельника закрепилось!"
      }
    ]
  },

  {
    id: "w1_wed_es",
    day: "Среда",
    lang: "es",
    title: "El festival de talentos",
    grammarFocus: "Прошедшее: Indefinido (действие) vs. Imperfecto (фон и описание)",
    text: `El sábado pasado hubo un festival de talentos en mi colegio. El gimnasio estaba lleno de gente y todos los estudiantes hablaban súper emocionados. Yo llevaba una camiseta negra y tenía un poco de nervios antes de subir al escenario.
Cuando empezó nuestra canción, me olvidé del miedo. Bailamos súper bien y al final todo el público aplaudió muchísimo. Después del show, mis papás me compraron un helado porque estaban muy orgullosos.`,
    vocab: [
      { term: "hubo (от haber)", ru: "состоялся / был (событие)" },
      { term: "estaba lleno / llevaba", ru: "был полон / была одета в (фон, описание)" },
      { term: "empezó / bailamos / aplaudió", ru: "началась / станцевали / зааплодировал (действия)" },
      { term: "me olvidé de...", ru: "я забыла про..." }
    ],
    questions: [
      {
        tag: "Проверка чтения",
        prompt: "Что героиня чувствовала прямо перед выходом на сцену?",
        options: [
          "Ей было скучно",
          "Она немного нервничала",
          "Она хотела уйти домой"
        ],
        correct: 1,
        hint: "В первом абзаце: «...tenía un poco de nervios antes de subir al escenario».",
        explanation: "Верно! Она немного нервничала перед выступлением."
      },
      {
        tag: "Проверка чтения",
        prompt: "Что произошло, когда заиграла их песня?",
        options: [
          "Она забыла про страх, и они отлично станцевали",
          "Сломался микрофон",
          "Родители ушли из зала"
        ],
        correct: 0,
        hint: "Посмотри первое предложение второго абзаца: «Cuando empezó nuestra canción, me olvidé del miedo».",
        explanation: "Точно! Страх сразу пропал."
      },
      {
        tag: "Соедини пары",
        type: "match",
        prompt: "Раздели фразы на «Действие-точка» и «Фон / Описание»:",
        pairs: [
          { left: "empezó la canción", right: "резкое событие (началась)" },
          { left: "estaba lleno", right: "описание зала (был полон)" },
          { left: "me compraron", right: "законченное действие (купили)" },
          { left: "llevaba camiseta", right: "внешний вид / фон (была в футболке)" }
        ],
        explanation: "Супер! Именно так носители чувствуют разницу между Indefinido и Imperfecto."
      },
      {
        tag: "Фон vs. Действие",
        prompt: "Описываем обстановку (фон) вчерашнего дня: «Вчера шёл дождь и было холодно»",
        options: [
          "Ayer llovió mucho y hizo frío.",
          "Ayer llovía y hacía frío.",
          "Ayer llueve y hace frío."
        ],
        correct: 1,
        hint: "Погода и декорации на заднем плане в прошлом — это всегда Imperfecto (-ía).",
        explanation: "Верно! Llovía y hacía frío — классический фон в Imperfecto."
      },
      {
        tag: "Аудио-ловушка",
        type: "audio",
        prompt: "Послушай внимательно ударение! Кто совершил действие и когда?",
        audioText: "Habló con el director ayer.",
        options: [
          "Я говорю с директором (hablo)",
          "Он/она поговорил(а) с директором вчера (habló)",
          "Мы говорили с директором"
        ],
        correct: 1,
        hint: "Ударение на последний слог (-ó) — это прошедшее время для él/ella.",
        explanation: "Круто! Одна буква с ударением полностью меняет смысл: hablo (я) vs habló (он/она вчера)."
      },
      {
        tag: "Снайпер окончаний",
        prompt: "Выбери правильную связку: «Когда я рисовала (фон), зазвонил телефон (резкое действие)»",
        options: [
          "Cuando dibujé, sonaba el teléfono.",
          "Cuando dibujaba, sonó el teléfono.",
          "Cuando dibujaba, sonaba el teléfono."
        ],
        correct: 1,
        hint: "Длительный процесс (рисовала) = Imperfecto (-aba). Внезапное событие (зазвонил) = Indefinido (-ó).",
        explanation: "Идеально! Dibujaba (процесс) -> sonó (точка)."
      },
      {
        tag: "Впиши слово",
        type: "fill",
        prompt: "Впиши глагол tener в Imperfecto (фон: «раньше у меня была»):",
        sentence: "Antes yo ___ (tener) una guitarra azul.",
        answer: "tenía",
        hint: "Для глаголов на -er/-ir в Imperfecto окончание -ía.",
        explanation: "Точно! «Antes yo tenía una guitarra azul»."
      },
      {
        tag: "Конструктор фразы",
        type: "builder",
        prompt: "Собери фразу: «Вчера мы танцевали в школе»",
        words: ["Ayer", "bailábamos", "bailamos", "en", "el colegio"],
        answer: ["Ayer", "bailamos", "en", "el colegio"],
        hint: "Есть четкое указание на законченное действие вчера (ayer) — нужен Indefinido.",
        explanation: "Отлично! Для глаголов на -ar форма 'nosotros' в Indefinido — bailamos."
      },
      {
        tag: "Флешбэк (Вторник)",
        prompt: "Проверяем память со вторника: «Я делаю домашку и выхожу погулять»",
        options: [
          "Haco la tarea y salo a caminar.",
          "Hago la tarea y salgo a caminar.",
          "Hago la tarea y salo a caminar."
        ],
        correct: 1,
        hint: "Оба глагола (hacer, salir) получают -g- в форме 'yo'.",
        explanation: "Отлично! Hago и salgo сидят в памяти крепко."
      }
    ]
  },

  {
    id: "w1_thu_es",
    day: "Четверг",
    lang: "es",
    title: "Planes para el viernes",
    grammarFocus: "Будущее (ir a + инф.) • Querer que + Subjuntivo",
    text: `Mañana es viernes y mis amigas y yo vamos a reunirnos en mi casa después de clases. Primero tenemos que terminar un proyecto de arte, pero luego vamos a escuchar música y ver videos.
Mi mamá quiere que ordenemos la sala antes de empezar, así que vamos a hacerlo rápido. Yo quiero que mi amiga Sofía traiga su cuaderno de bocetos para enseñarme sus dibujos nuevos. ¡Va a ser una tarde genial!`,
    vocab: [
      { term: "vamos a reunirnos", ru: "мы собираемся встретиться (ближайшее будущее)" },
      { term: "quiere que ordenemos", ru: "хочет, чтобы мы прибрали (Subjuntivo)" },
      { term: "quiero que traiga", ru: "хочу, чтобы она принесла (Subjuntivo)" },
      { term: "cuaderno de bocetos", ru: "скетчбук (блокнот для набросков)" }
    ],
    questions: [
      {
        tag: "Проверка чтения",
        prompt: "Что девочки должны сделать в первую очередь, когда придут домой?",
        options: [
          "Сразу включить видео",
          "Закончить проект по искусству (и прибрать в гостиной)",
          "Пойти гулять в торговый центр"
        ],
        correct: 1,
        hint: "Смотри слова «Primero tenemos que...» и просьбу мамы.",
        explanation: "Верно! Сначала дела и порядок, потом отдых."
      },
      {
        tag: "Проверка чтения",
        prompt: "Что героиня хочет, чтобы принесла София?",
        options: [
          "Новую гитару",
          "Свой скетчбук с новыми рисунками",
          "Настольную игру"
        ],
        correct: 1,
        hint: "Посмотри предпоследнее предложение текста.",
        explanation: "Точно! Скетчбук («cuaderno de bocetos»)."
      },
      {
        tag: "Живое будущее",
        prompt: "В Коста-Рике вместо сложного будущего почти всегда говорят «ir a + глагол». Как сказать: «Завтра я буду практиковаться на гитаре»?",
        options: [
          "Mañana voy a practicar guitarra.",
          "Mañana voy practicar guitarra.",
          "Mañana vas a practicar guitarra."
        ],
        correct: 0,
        hint: "Не забудь предлог 'a' между 'voy' и инфинитивом.",
        explanation: "Правильно! Voy a + инфинитив."
      },
      {
        tag: "Соедини пары",
        type: "match",
        prompt: "Соедини обычную форму (факт) с формой после «quiero que...» (пожелание):",
        pairs: [
          { left: "hago (я делаю)", right: "haga (чтобы я сделала)" },
          { left: "conozco (я знаю)", right: "conozca (чтобы я узнала)" },
          { left: "trae (она приносит)", right: "traiga (чтобы принесла)" },
          { left: "venís (ты приходишь)", right: "vengás (чтобы ты пришёл)" }
        ],
        explanation: "Круто! Видишь закономерность: после 'quiero que' окончание меняется на противоположное (-a)."
      },
      {
        tag: "После «хочу, чтобы...»",
        prompt: "Выбери правильный вариант на «vos»: «Я хочу, чтобы ты пришёл на мой концерт»",
        options: [
          "Quiero que venís a mi concierto.",
          "Quiero que vengás a mi concierto.",
          "Quiero que vienes a mi concierto."
        ],
        correct: 1,
        hint: "У глагола venir в Subjuntivo появляется -g- (venga / vengás).",
        explanation: "Отлично! «Quiero que vengás» — живой костариканский Subjuntivo."
      },
      {
        tag: "Впиши слово",
        type: "fill",
        prompt: "Впиши глагол hacer в правильной форме после «quiere que»:",
        sentence: "Mi mamá quiere que yo ___ (hacer) la tarea antes de cenar.",
        answer: "haga",
        hint: "От формы 'hago' меняем -o на -a.",
        explanation: "Точно! «Quiere que yo haga la tarea»."
      },
      {
        tag: "Аудио-ловушка",
        type: "audio",
        prompt: "Послушай фразу. Кто собирается убирать комнату?",
        audioText: "Vamos a ordenar la sala rápido.",
        options: [
          "Я собираюсь прибрать комнату",
          "Мы собираемся быстро прибрать гостиную",
          "Мама собирается прибрать гостиную"
        ],
        correct: 1,
        hint: "Слушай первое слово: «Vamos a...» (мы собираемся).",
        explanation: "Верно! Vamos a = мы собираемся."
      },
      {
        tag: "Конструктор фразы",
        type: "builder",
        prompt: "Собери фразу: «Мама хочет, чтобы я сделала домашку»",
        words: ["Mamá", "quiere", "que", "hago", "haga", "la tarea"],
        answer: ["Mamá", "quiere", "que", "haga", "la tarea"],
        hint: "После «quiere que» глагол hacer меняет окончание с -o на -a (haga).",
        explanation: "Идеально! «Mamá quiere que haga la tarea»."
      },
      {
        tag: "Охота на баги",
        prompt: "Найди правильный вариант фразы «Мы собираемся купить билеты завтра»:",
        options: [
          "Vamos comprar las entradas mañana.",
          "Vamos a comprar las entradas mañana.",
          "Vamos a compramos las entradas mañana."
        ],
        correct: 1,
        hint: "После 'vamos a' второй глагол не спрягается, а стоит в начальной форме.",
        explanation: "Верно! Vamos a comprar."
      }
    ]
  },

  {
    id: "w1_fri_es",
    day: "Пятница",
    lang: "es",
    title: "Misión de viernes: ¡Pura vida!",
    grammarFocus: "Разговорные связки Коста-Рики • Итоговый контроль недели",
    text: `¡Por fin es viernes! Hoy en el recreo mi amiga me enseñó una canción súper chiva. Al principio pensé que era difícil, pero me di cuenta de que el ritmo es muy fácil.
Luego fuimos a la cafetería. Ella me preguntó si quería jugo de naranja o de fresa, y yo le dije: "Me da igual, los dos son ricos". Llevé mi suéter en la mochila por si acaso, porque en San José a veces llueve por la tarde. ¡Pura vida!`,
    vocab: [
      { term: "¡Qué chiva! / súper chiva", ru: "Круто! / очень классный (главное слово в Коста-Рике)" },
      { term: "darse cuenta de que...", ru: "понять / осознать, что..." },
      { term: "me da igual", ru: "мне без разницы / всё равно" },
      { term: "por si acaso", ru: "на всякий случай" }
    ],
    questions: [
      {
        tag: "Проверка чтения",
        prompt: "Почему героиня взяла с собой свитер в рюкзаке?",
        options: [
          "Потому что в классе сломался кондиционер",
          "На всякий случай, так как в Сан-Хосе днём иногда идёт дождь",
          "Она обещала отдать его подруге"
        ],
        correct: 1,
        hint: "Ищи фразу «por si acaso» во втором абзаце.",
        explanation: "Точно! На всякий случай из-за дневного дождя."
      },
      {
        tag: "Соедини пары",
        type: "match",
        prompt: "Соедини живые испанские фразы с их значением:",
        pairs: [
          { left: "me da igual", right: "мне без разницы" },
          { left: "por si acaso", right: "на всякий случай" },
          { left: "me di cuenta", right: "я поняла / осознала" },
          { left: "súper chiva", right: "очень крутой (Коста-Рика)" }
        ],
        explanation: "Отлично! Эти 4 фразы сразу делают речь живой и естественной."
      },
      {
        tag: "Живые фразы",
        prompt: "Подруга спрашивает, какой фильм смотреть, а тебе оба нравятся. Как сказать по-испански «Мне всё равно (без разницы)»?",
        options: [
          "Me da igual.",
          "No me importa nada.",
          "Me doy cuenta."
        ],
        correct: 0,
        hint: "Вежливая и естественная фраза из текста.",
        explanation: "Верно! «Me da igual» — звучит очень естественно."
      },
      {
        tag: "Аудио-ловушка",
        type: "audio",
        prompt: "Послушай фразу. Что просит сделать говорящий?",
        audioText: "¡Escuchá esta canción, es súper chiva!",
        options: [
          "Он спрашивает, слушала ли ты песню",
          "Он говорит на vos: «Послушай эту песню, она супер крутая!»",
          "Он говорит, что песня скучная"
        ],
        correct: 1,
        hint: "Ударение на последний слог без -s (escuchá) — это просьба/приказ на vos.",
        explanation: "Молодец! Escuchá — классическое костариканское повелительное наклонение."
      },
      {
        tag: "Впиши слово",
        type: "fill",
        prompt: "Впиши повелительную форму на «vos» от глагола conocer («познакомься!»):",
        sentence: "¡___ (conocer) a mis amigas nuevas!",
        answer: "conocé",
        hint: "На vos в приказе убираем -r в конце и ставим ударение на последнюю гласную: conocé.",
        explanation: "Браво! ¡Conocé a mis amigas!"
      },
      {
        tag: "Охота на баги (Итог недели)",
        prompt: "В этой фразе спрятана ошибка из тем этой недели. Как правильно?",
        quote: "Ayer yo no sabía a la chica nueva, pero hoy la conozco.",
        options: [
          "Ayer yo no conocía a la chica nueva, pero hoy la sé.",
          "Ayer yo no conocía a la chica nueva, pero hoy la conozco.",
          "Ayer yo no conocí la chica nueva, pero hoy la conozco."
        ],
        correct: 1,
        hint: "Знать человека — это всегда глагол conocer (в прошлом фоне — conocía), а не saber.",
        explanation: "Блестяще! Ты поймала подмену saber/conocer."
      },
      {
        tag: "Флешбэк (Среда)",
        prompt: "Выбери правильную пару времён: «Когда я слушала музыку (фон), пришла моя подруга (точка)»",
        options: [
          "Cuando escuché música, llegaba mi amiga.",
          "Cuando escuchaba música, llegó mi amiga.",
          "Cuando escuchaba música, llegaba mi amiga."
        ],
        correct: 1,
        hint: "Процесс = Imperfecto (escuchaba). Внезапный приход = Indefinido (llegó).",
        explanation: "Супер! Логика двух прошедших времён работает идеально."
      },
      {
        tag: "Конструктор фразы",
        type: "builder",
        prompt: "Собери фразу: «Я возьму зонт на всякий случай»",
        words: ["Voy", "a", "llevar", "un paraguas", "por si acaso"],
        answer: ["Voy", "a", "llevar", "un paraguas", "por si acaso"],
        hint: "Конструкция будущего «voy a llevar» + объект + устойчивое выражение в конце.",
        explanation: "Идеально! «Voy a llevar un paraguas por si acaso»."
      },
      {
        tag: "Снайпер окончаний",
        prompt: "Финальный выстрел недели! Скажи подруге на «vos»: «Послушай эту песню, она очень крутая!»",
        options: [
          "¡Escuchá esta canción, es súper chiva!",
          "¡Escucha esta canción, es súper chiva!",
          "¡Escuchás esta canción, es súper chiva!"
        ],
        correct: 0,
        hint: "Повелительное наклонение на vos образуется без -s на конце и с ударением на последний слог: escuchá.",
        explanation: "Поздравляю! Учебная неделя по испанскому закрыта на отлично!"
      }
    ]
  },

  {
    id: "w1_sat_en",
    day: "Суббота",
    lang: "en",
    title: "The Sketchbook Mystery",
    grammarFocus: "Phrasal Verbs: figure out, end up, run out of, hang out",
    text: `On Saturday morning, Maya wanted to finish a drawing of her favorite singer, but she ran out of black ink in her favorite pen. She decided to hang out with her friend Leo and go to an art store downtown.
At first, they couldn't figure out which bus to take because the street was closed for a music festival. They ended up walking for twenty minutes, listening to street musicians along the way. By the time they got to the shop, Maya found an even better set of markers!`,
    vocab: [
      { term: "run out of...", ru: "закончиться (о запасах: чернила, время, деньги)" },
      { term: "hang out (with)", ru: "тусить / проводить время с друзьями" },
      { term: "figure out", ru: "разобраться / понять / выяснить" },
      { term: "end up + -ing", ru: "в итоге сделать что-то (неожиданный результат)" }
    ],
    questions: [
      {
        tag: "Reading Check",
        prompt: "Why did Maya go to the art store downtown?",
        options: [
          "She lost her sketchbook on the bus",
          "Her favorite black pen ran out of ink",
          "She wanted to buy concert tickets"
        ],
        correct: 1,
        hint: "Check the first sentence: «she ran out of black ink...».",
        explanation: "Spot on! «Ran out of ink» means there was no ink left."
      },
      {
        tag: "Reading Check",
        prompt: "How did Maya and Leo finally get to the shop?",
        options: [
          "They took a taxi",
          "They waited two hours for the bus",
          "They ended up walking for twenty minutes"
        ],
        correct: 2,
        hint: "Look at the sentence starting with «They ended up...».",
        explanation: "Correct! Since the street was closed, they walked instead."
      },
      {
        tag: "Match Pairs",
        type: "match",
        prompt: "Соедини фразовые глаголы с их реальным значением:",
        pairs: [
          { left: "figure out", right: "разобраться / понять" },
          { left: "run out of", right: "закончиться (о запасах)" },
          { left: "hang out", right: "тусить / гулять с друзьями" },
          { left: "end up", right: "в итоге оказаться / сделать" }
        ],
        explanation: "Awesome! Эти 4 фразовых глагола носители используют каждый день."
      },
      {
        tag: "Phrasal Verbs",
        prompt: "Какой фразовый глагол нужен в ситуации: «Задача сложная, но я в ней разберусь»?",
        options: [
          "It's hard, but I will run out of it.",
          "It's hard, but I will figure it out.",
          "It's hard, but I will hang it out."
        ],
        correct: 1,
        hint: "«Разобраться / найти решение» по-английски — figure out.",
        explanation: "Awesome! «Figure it out» — один из самых частых фразовых глаголов у носителей."
      },
      {
        tag: "Audio Trap",
        type: "audio",
        prompt: "Послушай фразу на английском и выбери её точный смысл:",
        audioText: "We ran out of time before the show started.",
        options: [
          "Мы выбежали на сцену вовремя",
          "У нас закончилось время до начала шоу",
          "Мы опоздали на автобус после шоу"
        ],
        correct: 1,
        hint: "Слушай связку «ran out of time».",
        explanation: "Great ear! «Run out of time» = время вышло / закончилось."
      },
      {
        tag: "Fill the Word",
        type: "fill",
        prompt: "Впиши пропущенный предлог (одно маленькое слово) в фразовый глагол:",
        sentence: "I need to figure ___ how to play this guitar chord.",
        answer: "out",
        hint: "Разобраться = figure ___.",
        explanation: "Spot on! «Figure out»."
      },
      {
        tag: "Phrasal Verbs",
        prompt: "Закончи фразу: «We planned to watch a movie, but we ___ playing guitar all evening.» (В итоге мы весь вечер играли на гитаре)",
        options: [
          "ended up",
          "figured out",
          "ran out of"
        ],
        correct: 0,
        hint: "Когда всё пошло не по плану и пришло к какому-то итогу, используем end up.",
        explanation: "Yes! Notice that after «end up», the next verb takes -ing (ended up playing)."
      },
      {
        tag: "Sentence Builder",
        type: "builder",
        prompt: "Собери фразу: «У нас закончилось молоко»",
        words: ["We", "ran", "out", "of", "milk", "off"],
        answer: ["We", "ran", "out", "of", "milk"],
        hint: "Точная связка: run + out + of (не перепутай 'of' и 'off').",
        explanation: "Perfect! «We ran out of milk»."
      },
      {
        tag: "Real-Life English",
        prompt: "Как носители обычно спрашивают друга: «Хочешь потусить / погулять после школы?»",
        options: [
          "Do you want to hang out after school?",
          "Do you want to figure out after school?",
          "Do you want to end up after school?"
        ],
        correct: 0,
        hint: "«Проводить время вместе без официальных планов» = hang out.",
        explanation: "Great job! «Hang out» звучит намного естественнее учебникового «spend time together»."
      }
    ]
  },

  {
    id: "w1_sun_en",
    day: "Воскресенье",
    lang: "en",
    title: "Music Jam & Real-Life Grammar",
    grammarFocus: "Past Simple vs. Present Perfect • Spoken Chunks (no big deal, by the way)",
    text: `On Sunday afternoon, Daniel invited his cousin over to jam on the guitar. Daniel has played guitar for two years, so he already knows plenty of chords. His cousin, however, had never tried playing an electric guitar before.
"By the way, don't worry if you hit a wrong note, it's no big deal," Daniel said. Yesterday, Daniel learned a cool riff from a rock song, and today he taught it to his cousin. By evening, they sounded like a real band!`,
    vocab: [
      { term: "has played for two years", ru: "играет уже 2 года (начал в прошлом и играет до сих пор)" },
      { term: "Yesterday, Daniel learned...", ru: "Вчера Дэниел выучил... (точное время в прошлом = Past Simple)" },
      { term: "By the way", ru: "Кстати (смена или дополнение темы)" },
      { term: "No big deal", ru: "Ничего страшного / не проблема" }
    ],
    questions: [
      {
        tag: "Reading Check",
        prompt: "How long has Daniel played the guitar?",
        options: [
          "Since yesterday",
          "For two years",
          "He has never tried it before"
        ],
        correct: 1,
        hint: "Check the second sentence of the story.",
        explanation: "Correct! He has played for two years."
      },
      {
        tag: "Match Pairs",
        type: "match",
        prompt: "Соедини маркер времени с нужным временем глагола:",
        pairs: [
          { left: "yesterday", right: "saw (Past Simple)" },
          { left: "Have you ever...?", right: "been (Present Perfect)" },
          { left: "for two years (до сих пор)", right: "has played" },
          { left: "last weekend", right: "went (Past Simple)" }
        ],
        explanation: "Идеально! Точная дата в прошлом = Past Simple; опыт или связь с настоящим = Present Perfect."
      },
      {
        tag: "Spoken Chunks",
        prompt: "Твой друг случайно уронил твой карандаш и извиняется. Как ответить по-английски «Да ладно, ничего страшного»?",
        options: [
          "By the way!",
          "No big deal!",
          "It depends on!"
        ],
        correct: 1,
        hint: "Разговорная фраза из прямой речи Дэниела.",
        explanation: "Spot on! «No big deal» (или «No worries») — золотой стандарт живого английского."
      },
      {
        tag: "Grammar Sniper",
        prompt: "Есть точное время «вчера» (yesterday). Какое время выбираем?",
        options: [
          "Yesterday I have seen a great dance video.",
          "Yesterday I saw a great dance video.",
          "Yesterday I see a great dance video."
        ],
        correct: 1,
        hint: "Если в предложении есть слова yesterday, last week, in 2024 — Present Perfect (have + V3) запрещён! Нужен Past Simple.",
        explanation: "Точно! Есть «yesterday» -> только Past Simple (saw)."
      },
      {
        tag: "Audio Trap",
        type: "audio",
        prompt: "Послушай вопрос и выбери, о чём спрашивает собеседник:",
        audioText: "Have you ever been to a live concert?",
        options: [
          "Ты ходила на концерт вчера?",
          "Ты когда-нибудь была на живом концерте?",
          "Ты собираешься пойти на концерт?"
        ],
        correct: 1,
        hint: "В начале звучит шаблон «Have you ever been...» (опыт за всю жизнь).",
        explanation: "Awesome! «Have you ever been to...?» — важнейшая разговорная конструкция."
      },
      {
        tag: "Fill the Word",
        type: "fill",
        prompt: "Впиши неправильный глагол see в Past Simple (вчера):",
        sentence: "Yesterday I ___ (see) my friend at the mall.",
        answer: "saw",
        hint: "Три формы глагола: see — saw — seen. Для вчера нужна вторая форма.",
        explanation: "Perfect! «Yesterday I saw my friend»."
      },
      {
        tag: "Sentence Builder",
        type: "builder",
        prompt: "Собери фразу: «Кстати, я уже закончила свой рисунок»",
        words: ["By the way,", "I", "have", "already", "finished", "my drawing"],
        answer: ["By the way,", "I", "have", "already", "finished", "my drawing"],
        hint: "Сначала вводное «By the way,», затем подлежащее + have + already + глагол.",
        explanation: "Идеально! Естественная и грамотная английская фраза."
      },
      {
        tag: "Bug Hunter",
        prompt: "Найди и исправь ошибку в этом предложении:",
        quote: "I live in Costa Rica since 2023.",
        options: [
          "I am living in Costa Rica in 2023.",
          "I have lived in Costa Rica since 2023.",
          "I lived in Costa Rica since 2023."
        ],
        correct: 1,
        hint: "Когда действие началось в прошлом (since 2023) и продолжается прямо сейчас, носители используют have lived.",
        explanation: "Супер! Слово 'since' почти всегда требует have + V3."
      },
      {
        tag: "Flashback (Saturday)",
        prompt: "Проверяем память со вчера: «Мы хотели поехать на автобусе, но в итоге пошли пешком»",
        options: [
          "We wanted to take a bus, but we ran out of walking.",
          "We wanted to take a bus, but we ended up walking.",
          "We wanted to take a bus, but we figured out walking."
        ],
        correct: 1,
        hint: "«В итоге сделали что-то» = ended up + -ing.",
        explanation: "Блестяще! Вся неделя (и испанский, и английский) полностью закрыта!"
      }
    ]
  }
];
