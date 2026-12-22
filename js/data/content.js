// @ts-check
/*
 * ТЕКСТЫ БЛОКОВ «Почему мы», «Знакомо?», «Сами или с нами», «Вопросы»
 * ru — русский, kk — казахский, en — английский. Пункты можно добавлять, удалять и менять местами.
 * icon — одна из иконок: users, chat, target, calendar, chart, swap
 */
/** @type {import("../types.js").Content} */
export const CONTENT = {
  why: [
    {
      icon: "users",
      ru: {
        t: "Мини-группы до 8 человек",
        d: "Преподаватель успевает уделить внимание каждому: больше практики и меньше стеснения.",
      },
      kk: {
        t: "8 адамға дейінгі шағын топтар",
        d: "Мұғалім әр оқушыға көңіл бөле алады: практика көбірек, ұялу азырақ.",
      },
      en: {
        t: "Mini-groups of up to 8 people",
        d: "The teacher has time for everyone: more practice and less shyness.",
      },
    },
    {
      icon: "chat",
      ru: {
        t: "Говорим с первого урока",
        d: "Минимум скучной теории — максимум живой речи, диалогов и игр.",
      },
      kk: {
        t: "Бірінші сабақтан сөйлейміз",
        d: "Іш пыстыратын теория аз — жанды сөйлеу, диалогтар мен ойындар көп.",
      },
      en: {
        t: "Speaking from the first lesson",
        d: "Minimum boring theory, maximum real conversation, dialogues and games.",
      },
    },
    {
      icon: "target",
      ru: {
        t: "Индивидуальный план",
        d: "Перед стартом определяем уровень и цель и подстраиваем программу под вас.",
      },
      kk: {
        t: "Жеке жоспар",
        d: "Бастамас бұрын деңгей мен мақсатты анықтап, бағдарламаны сізге бейімдейміз.",
      },
      en: {
        t: "Individual plan",
        d: "Before we start, we assess your level and goals and tailor the program to you.",
      },
    },
    {
      icon: "calendar",
      ru: {
        t: "Удобное расписание",
        d: "Утренние, дневные и вечерние группы, есть занятия по выходным.",
      },
      kk: {
        t: "Ыңғайлы кесте",
        d: "Таңғы, күндізгі және кешкі топтар, демалыс күндері де сабақ бар.",
      },
      en: {
        t: "Convenient schedule",
        d: "Morning, afternoon and evening groups, with weekend classes too.",
      },
    },
    {
      icon: "chart",
      ru: {
        t: "Видимый прогресс",
        d: "Регулярные тесты и отчёты об успехах — вы всегда знаете, чего уже достигли.",
      },
      kk: {
        t: "Көрінетін нәтиже",
        d: "Тұрақты тесттер мен жетістіктер туралы есептер — қандай нәтижеге жеткеніңізді үнемі білесіз.",
      },
      en: {
        t: "Visible progress",
        d: "Regular tests and progress reports, so you always know what you have achieved.",
      },
    },
    {
      icon: "swap",
      ru: {
        t: "Онлайн и офлайн — как удобно",
        d: "Занимайтесь в центре, онлайн или совмещайте оба формата.",
      },
      kk: {
        t: "Онлайн және офлайн — қалай ыңғайлы",
        d: "Орталықта, онлайн немесе екі форматты қатар оқыңыз.",
      },
      en: {
        t: "Online and offline, as you prefer",
        d: "Study at our center, online, or combine both formats.",
      },
    },
  ],

  pains: [
    {
      ru: {
        q: "Учу язык годами, но так и не могу заговорить",
        a: "Делаем упор на разговор: на каждом уроке вы говорите больше, чем преподаватель.",
      },
      kk: {
        q: "Тілді жылдар бойы үйренемін, бірақ әлі сөйлей алмаймын",
        a: "Сөйлеуге басымдық береміз: әр сабақта мұғалімнен гөрі сіз көбірек сөйлейсіз.",
      },
      en: {
        q: "I have studied the language for years but still can't speak",
        a: "We focus on speaking: in every lesson you talk more than the teacher.",
      },
    },
    {
      ru: {
        q: "Боюсь ошибаться и стесняюсь говорить",
        a: "Дружелюбная атмосфера и маленькие группы — ошибаться здесь нормально.",
      },
      kk: {
        q: "Қателесуден қорқамын, сөйлеуге ұяламын",
        a: "Достық атмосфера және шағын топтар — мұнда қателесу қалыпты жағдай.",
      },
      en: {
        q: "I'm afraid of making mistakes and shy about speaking",
        a: "A friendly atmosphere and small groups: making mistakes here is normal.",
      },
    },
    {
      ru: {
        q: "Нет времени ездить на курсы",
        a: "Занимайтесь онлайн из дома — с тем же преподавателем и по той же программе.",
      },
      kk: {
        q: "Курсқа барып-келуге уақыт жоқ",
        a: "Үйден онлайн оқыңыз — сол мұғаліммен, сол бағдарлама бойынша.",
      },
      en: {
        q: "No time to travel to classes",
        a: "Study online from home, with the same teacher and the same program.",
      },
    },
    {
      ru: {
        q: "Нужен IELTS к конкретной дате",
        a: "Составим план подготовки под ваш дедлайн и целевой балл.",
      },
      kk: {
        q: "IELTS белгілі бір мерзімге керек",
        a: "Мерзіміңіз бен мақсатты балыңызға сай дайындық жоспарын құрамыз.",
      },
      en: {
        q: "I need IELTS by a specific date",
        a: "We will build a preparation plan around your deadline and target score.",
      },
    },
  ],

  compare: {
    self: {
      ru: [
        "Приложения и видео без системы",
        "Не с кем практиковать разговор",
        "Никто не исправляет ошибки",
        "Мотивация пропадает через пару недель",
        "Непонятно, есть ли прогресс",
      ],
      kk: [
        "Жүйесіз қосымшалар мен бейнелер",
        "Сөйлеуді жаттықтыратын адам жоқ",
        "Қателерді ешкім түзетпейді",
        "Мотивация бірнеше аптадан кейін жоғалады",
        "Прогресс бар ма, белгісіз",
      ],
      en: [
        "Apps and videos with no system",
        "No one to practice speaking with",
        "No one corrects your mistakes",
        "Motivation fades after a couple of weeks",
        "Hard to tell if you are making progress",
      ],
    },
    us: {
      ru: [
        "Программа по уровням от A1 до C1",
        "Разговорная практика на каждом уроке",
        "Преподаватель сразу исправляет ошибки",
        "Расписание и группа держат в ритме",
        "Регулярные тесты показывают результат",
      ],
      kk: [
        "A1-ден C1-ге дейінгі деңгейлер бойынша бағдарлама",
        "Әр сабақта ауызекі практика",
        "Мұғалім қателерді бірден түзетеді",
        "Кесте мен топ ырғақтан шығармайды",
        "Тұрақты тесттер нәтижені көрсетеді",
      ],
      en: [
        "A level-based program from A1 to C1",
        "Speaking practice in every lesson",
        "The teacher corrects mistakes right away",
        "A schedule and a group keep you on track",
        "Regular tests show your results",
      ],
    },
  },

  faq: [
    {
      ru: {
        q: "С какого возраста можно заниматься?",
        a: "Принимаем детей с 7 лет, подростков и взрослых. Группы формируем по возрасту и уровню.",
      },
      kk: {
        q: "Неше жастан бастап оқуға болады?",
        a: "7 жастан бастап балаларды, жасөспірімдер мен ересектерді қабылдаймыз. Топтарды жасы мен деңгейіне қарай құрамыз.",
      },
      en: {
        q: "From what age can you study with us?",
        a: "We accept children from age 7, teenagers and adults. Groups are formed by age and level.",
      },
    },
    {
      ru: {
        q: "Я совсем не знаю язык. Можно начать с нуля?",
        a: "Да, есть группы для начинающих: с уровня A1 по английскому и HSK 1 по китайскому.",
      },
      kk: {
        q: "Тілді мүлдем білмеймін. Нөлден бастауға бола ма?",
        a: "Иә, бастаушыларға арналған топтар бар: ағылшын тілі бойынша A1, қытай тілі бойынша HSK 1 деңгейінен.",
      },
      en: {
        q: "I don't know the language at all. Can I start from scratch?",
        a: "Yes, we have beginner groups: from A1 in English and HSK 1 in Chinese.",
      },
    },
    {
      ru: {
        q: "Сколько длится урок и как часто занятия?",
        a: "Урок длится 60 минут, обычно 2–3 раза в неделю. Точное расписание подберём вместе.",
      },
      kk: {
        q: "Сабақ қанша уақытқа созылады, қаншалықты жиі өтеді?",
        a: "Сабақ 60 минутқа созылады, әдетте аптасына 2–3 рет. Нақты кестені бірге таңдаймыз.",
      },
      en: {
        q: "How long is a lesson and how often are classes?",
        a: "A lesson lasts 60 minutes, usually 2–3 times a week. We will work out the exact schedule together.",
      },
    },
    {
      ru: {
        q: "Можно перейти с офлайна на онлайн?",
        a: "Да, формат можно менять: например, заниматься в центре, а в поездке продолжать онлайн.",
      },
      kk: {
        q: "Офлайннан онлайнға ауысуға бола ма?",
        a: "Иә, форматты өзгертуге болады: мысалы, орталықта оқып, сапар кезінде онлайн жалғастыру.",
      },
      en: {
        q: "Can I switch from offline to online?",
        a: "Yes, you can change the format: for example, study at the center and continue online while traveling.",
      },
    },
    {
      ru: {
        q: "Сколько времени нужно на подготовку к IELTS?",
        a: "Зависит от текущего уровня и целевого балла. Обычно от 2 до 6 месяцев — точный срок скажем после теста.",
      },
      kk: {
        q: "IELTS-ке дайындалуға қанша уақыт керек?",
        a: "Қазіргі деңгейіңіз бен мақсатты балыңызға байланысты. Әдетте 2-ден 6 айға дейін — нақты мерзімді тесттен кейін айтамыз.",
      },
      en: {
        q: "How long does IELTS preparation take?",
        a: "It depends on your current level and target score. Usually 2 to 6 months; we will give you an exact timeline after the test.",
      },
    },
    {
      ru: {
        q: "Сколько стоит обучение?",
        a: "Цены указаны в карточках курсов. Пробный урок и тест уровня — бесплатно.",
      },
      kk: {
        q: "Оқу қанша тұрады?",
        a: "Бағалар курс карточкаларында көрсетілген. Сынақ сабақ пен деңгей тесті — тегін.",
      },
      en: {
        q: "How much does it cost?",
        a: "Prices are shown on the course cards. The trial lesson and level test are free.",
      },
    },
    {
      ru: {
        q: "Как проходит пробный урок?",
        a: "Знакомимся, определяем ваш уровень и проводим мини-урок. Это бесплатно и ни к чему не обязывает.",
      },
      kk: {
        q: "Сынақ сабақ қалай өтеді?",
        a: "Танысамыз, деңгейіңізді анықтаймыз және шағын сабақ өткіземіз. Бұл тегін және ешқандай міндеттеме жүктемейді.",
      },
      en: {
        q: "How does the trial lesson work?",
        a: "We get to know you, assess your level and run a mini-lesson. It is free and there is no obligation.",
      },
    },
  ],
};
