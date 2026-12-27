(function () {
  const STORAGE_KEY = "mir_lang";

  const translations = {
    ru: {
      "nav.home": "Главная",
      "nav.seminars": "Семинары",
      "nav.videoLessons": "Видео уроки",
      "nav.reviews": "Отзывы",
      "nav.gallery": "Галерея",
      "nav.contacts": "Контакты",
      "nav.courses": "Курсы",
      "nav.about": "О нас",

      "hero.title": "МИР — система диагностики и здорового долголетия",
      "hero.btn.treatment": "ЛЕЧЕНИЕ",
      "hero.btn.education": "ОБУЧЕНИЕ",
      "hero.btn.consult": "Записаться на консультацию",
      "hero.subtitle": "Авторская медицинская система диагностики, восстановления и обучения<br>Доктора Миркамиля",
      "hero.pill.visceral": "✔ Висцеральная терапия",
      "hero.pill.gi": "✔ Лечение ЖКТ",
      "hero.pill.spine": "✔ Восстановление позвоночника",
      "hero.pill.seminars": "✔ Семинары и обучение",

      "stats.patients": "пациентов системы МИР",
      "stats.graduates": "выпускников и студентов",
      "stats.years": "лет практики",
      "stats.cities": "городов и международные семинары",

      "video.title": "Видео уроки",
      "video.subtitle": "Скоро здесь появятся бесплатные видеоуроки по ключевым темам системы МИР",
      "video.comingSoon": "Скоро",
      "video.free": "Бесплатно",
      "video.card1.title": "Основы висцеральной терапии",
      "video.card1.desc": "Введение в методику работы с внутренними органами и ЖКТ",
      "video.card2.title": "Диагностика позвоночника",
      "video.card2.desc": "Базовые приёмы ручной диагностики опорно-двигательного аппарата",
      "video.card3.title": "Техники самомассажа",
      "video.card3.desc": "Простые упражнения для ежедневного восстановления дома",
      "video.notify": "Заполните форму ниже — и мы сообщим о выходе первых бесплатных уроков",

      "popup.title": "Получите скидку 15% на первое посещение",
      "popup.text": "Заполните форму и получите бесплатный урок! Также оставьте заявку и получите скидку на первый сеанс терапии.",
      "popup.name": "Имя *",
      "popup.namePlaceholder": "Ваше имя",
      "popup.phone": "Телефон *",
      "popup.interest": "Что вас интересует?",
      "popup.interest.treatment": "Лечение",
      "popup.interest.education": "Обучение",
      "popup.submit": "Оставить заявку",
      "popup.close": "Закрыть",

      "fab.contact": "СВЯЗАТЬСЯ",
      "mobile.whatsapp": "WhatsApp",
      "mobile.call": "Звонок",
      "mobile.booking": "Запись",

      "footer.nav": "Навигация",
      "footer.courses": "Курсы",
      "finder.title": "Подберите свой курс",
      "finder.subtitle": "Два вопроса — и мы подскажем, с чего начать",
      "finder.q1": "Какой у вас опыт в массаже?",
      "finder.q1.a1": "Начинаю с нуля",
      "finder.q1.a2": "Уже практикую",
      "finder.q2": "Что вам ближе?",
      "finder.q2.a1": "Оздоровление и релаксация",
      "finder.q2.a2": "Лечение и реабилитация",
      "finder.q2.a3": "Работа с детьми",
      "finder.back": "Назад",
      "finder.restart": "Пройти заново",
      "finder.result": "Вам подойдёт",
      "finder.classic.title": "Классический массаж",
      "finder.classic.text": "Базовый курс: техники и приёмы, на которых строится любая специализация.",
      "finder.classic.next": "Медицинский массаж — следующий шаг: для него нужен базовый курс классического массажа.",
      "finder.medical.title": "Медицинский массаж",
      "finder.medical.text": "Специализация для работы с реабилитацией и лечением различных заболеваний.",
      "finder.kids.title": "Детский массаж",
      "finder.kids.text": "Специальные техники для работы с детьми от рождения до подросткового возраста.",
      "finder.details": "Подробнее о курсе",
      "breath.open": "Дыхание",
      "breath.title": "Минута дыхания",
      "breath.intro": "Три медленных цикла по схеме 4–7–8. Сядьте удобно и следуйте за кругом.",
      "breath.start": "Начать",
      "breath.stop": "Остановить",
      "breath.again": "Повторить",
      "breath.ready": "Готовы?",
      "breath.in": "Вдох",
      "breath.hold": "Пауза",
      "breath.out": "Выдох",
      "breath.done": "Готово. Если напряжение возвращается — давайте найдём причину.",
      "breath.note": "Упражнение помогает расслабиться и не заменяет лечение.",
      "breath.close": "Закрыть",
      "footer.copyright": "© 2024 Мир Массажа. Ташкент, Узбекистан. Все права защищены."
    },

    uz: {
      "nav.home": "Bosh sahifa",
      "nav.seminars": "Seminarlar",
      "nav.videoLessons": "Video darslar",
      "nav.reviews": "Sharhlar",
      "nav.gallery": "Galereya",
      "nav.contacts": "Aloqa",
      "nav.courses": "Kurslar",
      "nav.about": "Biz haqimizda",

      "hero.title": "MIR — diagnostika va sog'lom uzoq umrlik tizimi",
      "hero.btn.treatment": "DAVOLASH",
      "hero.btn.education": "O'QITISH",
      "hero.btn.consult": "Konsultatsiyaga yozilish",
      "hero.subtitle": "Doktor Mirkamilning mualliflik tibbiy diagnostika, tiklanish va o'qitish tizimi",
      "hero.pill.visceral": "✔ Vistseral terapiya",
      "hero.pill.gi": "✔ OVQ davolash",
      "hero.pill.spine": "✔ Umurtqa pog'onasini tiklash",
      "hero.pill.seminars": "✔ Seminarlar va o'qitish",

      "stats.patients": "MIR tizimi bemorlari",
      "stats.graduates": "bitiruvchilar va talabalar",
      "stats.years": "yillik amaliyot",
      "stats.cities": "shaharlar va xalqaro seminarlar",

      "video.title": "Video darslar",
      "video.subtitle": "Tez orada MIR tizimining asosiy mavzulari bo'yicha bepul video darslar paydo bo'ladi",
      "video.comingSoon": "Tez kunda",
      "video.free": "Bepul",
      "video.card1.title": "Vistseral terapiya asoslari",
      "video.card1.desc": "Ichki organlar va OVQ bilan ishlash metodikasiga kirish",
      "video.card2.title": "Umurtqa pog'onasini diagnostika qilish",
      "video.card2.desc": "Harakat apparatini qo'lda diagnostika qilishning asosiy usullari",
      "video.card3.title": "O'z-o'zini massaj qilish texnikalari",
      "video.card3.desc": "Uyda kundalik tiklanish uchun oddiy mashqlar",
      "video.notify": "Quyidagi formani to'ldiring — birinchi bepul darslar chiqqanda xabar beramiz",

      "popup.title": "Birinchi tashrif uchun 15% chegirma oling",
      "popup.text": "Formani to'ldiring va bepul dars oling! Shuningdek, ariza qoldiring va birinchi terapiya seansi uchun chegirma oling.",
      "popup.name": "Ism *",
      "popup.namePlaceholder": "Ismingiz",
      "popup.phone": "Telefon *",
      "popup.interest": "Sizni nima qiziqtiradi?",
      "popup.interest.treatment": "Davolash",
      "popup.interest.education": "O'qitish",
      "popup.submit": "Ariza qoldirish",
      "popup.close": "Yopish",

      "fab.contact": "BOG'LANISH",
      "mobile.whatsapp": "WhatsApp",
      "mobile.call": "Qo'ng'iroq",
      "mobile.booking": "Yozilish",

      "footer.nav": "Navigatsiya",
      "footer.courses": "Kurslar",
      "finder.title": "O'zingizga mos kursni tanlang",
      "finder.subtitle": "Ikkita savol — qayerdan boshlashni aytib beramiz",
      "finder.q1": "Massajda tajribangiz qanday?",
      "finder.q1.a1": "Noldan boshlayman",
      "finder.q1.a2": "Allaqachon amaliyot qilaman",
      "finder.q2": "Sizga nima yaqinroq?",
      "finder.q2.a1": "Sog'lomlashtirish va relaksatsiya",
      "finder.q2.a2": "Davolash va reabilitatsiya",
      "finder.q2.a3": "Bolalar bilan ishlash",
      "finder.back": "Orqaga",
      "finder.restart": "Qaytadan o'tish",
      "finder.result": "Sizga mos keladi",
      "finder.classic.title": "Klassik massaj",
      "finder.classic.text": "Asosiy kurs: har qanday ixtisoslik tayanadigan texnika va usullar.",
      "finder.classic.next": "Tibbiy massaj — keyingi qadam: unga klassik massajning asosiy kursi kerak.",
      "finder.medical.title": "Tibbiy massaj",
      "finder.medical.text": "Reabilitatsiya va turli kasalliklarni davolash bilan ishlash uchun ixtisoslik.",
      "finder.kids.title": "Bolalar massaji",
      "finder.kids.text": "Tug'ilgandan o'smirlik yoshigacha bo'lgan bolalar bilan ishlash uchun maxsus texnikalar.",
      "finder.details": "Kurs haqida batafsil",
      "breath.open": "Nafas",
      "breath.title": "Bir daqiqa nafas",
      "breath.intro": "4–7–8 sxemasi bo'yicha uchta sekin sikl. Qulay o'tiring va doiraga ergashing.",
      "breath.start": "Boshlash",
      "breath.stop": "To'xtatish",
      "breath.again": "Takrorlash",
      "breath.ready": "Tayyormisiz?",
      "breath.in": "Nafas oling",
      "breath.hold": "Pauza",
      "breath.out": "Nafas chiqaring",
      "breath.done": "Tayyor. Zo'riqish qaytsa — sababini birga topamiz.",
      "breath.note": "Mashq dam olishga yordam beradi va davolashni almashtirmaydi.",
      "breath.close": "Yopish",
      "footer.copyright": "© 2024 Mir Massaj. Toshkent, O'zbekiston. Barcha huquqlar himoyalangan."
    },

    kk: {
      "nav.home": "Басты бет",
      "nav.seminars": "Семинарлар",
      "nav.videoLessons": "Бейне сабақтар",
      "nav.reviews": "Пікірлер",
      "nav.gallery": "Галерея",
      "nav.contacts": "Байланыс",
      "nav.courses": "Курстар",
      "nav.about": "Біз туралы",

      "hero.title": "МИР — диагностика және сау ұзақ өмір сүру жүйесі",
      "hero.btn.treatment": "ЕМДЕУ",
      "hero.btn.education": "ОҚЫТУ",
      "hero.btn.consult": "Консультацияға жазылу",
      "hero.subtitle": "Доктор Миркамилдің авторлық медициналық диагностика, қалпына келтіру және оқыту жүйесі",
      "hero.pill.visceral": "✔ Висцеральды терапия",
      "hero.pill.gi": "✔ АІЖ емдеу",
      "hero.pill.spine": "✔ Омыртқаны қалпына келтіру",
      "hero.pill.seminars": "✔ Семинарлар және оқыту",

      "stats.patients": "МИР жүйесі науқандары",
      "stats.graduates": "түлектер мен студенттер",
      "stats.years": "жыл практика",
      "stats.cities": "қалалар және халықаралық семинарлар",

      "video.title": "Бейне сабақтар",
      "video.subtitle": "Жақын арада МИР жүйесінің негізгі тақырыптары бойынша тегін бейне сабақтар пайда болады",
      "video.comingSoon": "Жақында",
      "video.free": "Тегін",
      "video.card1.title": "Висцеральды терапия негіздері",
      "video.card1.desc": "Ішкі органдармен және АІЖ-мен жұмыс әдістемесіне кіріспе",
      "video.card2.title": "Омыртқаны диагностикалау",
      "video.card2.desc": "Қимыл-қозғалыс аппаратын қолмен диагностикалаудың негізгі әдістері",
      "video.card3.title": "Өзін-өзі массаж техникалары",
      "video.card3.desc": "Үйде күнделікті қалпына келтіру үшін қарапайым жаттығулар",
      "video.notify": "Төмендегі форманы толтырыңыз — алғашқы тегін сабақтар шыққанда хабарлаймыз",

      "popup.title": "Алғашқы келуге 15% жеңілдік алыңыз",
      "popup.text": "Форманы толтырып, тегін сабақ алыңыз! Сондай-ақ өтінім қалдырып, алғашқы терапия сеансына жеңілдік алыңыз.",
      "popup.name": "Аты *",
      "popup.namePlaceholder": "Атыңыз",
      "popup.phone": "Телефон *",
      "popup.interest": "Сізді не қызықтырады?",
      "popup.interest.treatment": "Емдеу",
      "popup.interest.education": "Оқыту",
      "popup.submit": "Өтінім қалдыру",
      "popup.close": "Жабу",

      "fab.contact": "БАЙЛАНЫС",
      "mobile.whatsapp": "WhatsApp",
      "mobile.call": "Қоңырау",
      "mobile.booking": "Жазылу",

      "footer.nav": "Навигация",
      "footer.courses": "Курстар",
      "finder.title": "Өзіңізге сай курсты таңдаңыз",
      "finder.subtitle": "Екі сұрақ — қайдан бастау керегін айтамыз",
      "finder.q1": "Массаждағы тәжірибеңіз қандай?",
      "finder.q1.a1": "Нөлден бастаймын",
      "finder.q1.a2": "Бұрыннан жұмыс істеймін",
      "finder.q2": "Сізге не жақынырақ?",
      "finder.q2.a1": "Сауықтыру және релаксация",
      "finder.q2.a2": "Емдеу және оңалту",
      "finder.q2.a3": "Балалармен жұмыс",
      "finder.back": "Артқа",
      "finder.restart": "Қайта өту",
      "finder.result": "Сізге сай келеді",
      "finder.classic.title": "Классикалық массаж",
      "finder.classic.text": "Базалық курс: кез келген мамандану сүйенетін техника мен тәсілдер.",
      "finder.classic.next": "Медициналық массаж — келесі қадам: ол үшін классикалық массаждың базалық курсы қажет.",
      "finder.medical.title": "Медициналық массаж",
      "finder.medical.text": "Оңалту және түрлі ауруларды емдеумен жұмыс істеуге арналған мамандану.",
      "finder.kids.title": "Балалар массажы",
      "finder.kids.text": "Туғаннан жасөспірім шағына дейінгі балалармен жұмыс істеуге арналған арнайы техникалар.",
      "finder.details": "Курс туралы толығырақ",
      "breath.open": "Тыныс",
      "breath.title": "Бір минут тыныс",
      "breath.intro": "4–7–8 сызбасы бойынша үш баяу цикл. Ыңғайлы отырып, шеңберді бақылаңыз.",
      "breath.start": "Бастау",
      "breath.stop": "Тоқтату",
      "breath.again": "Қайталау",
      "breath.ready": "Дайынсыз ба?",
      "breath.in": "Дем алыңыз",
      "breath.hold": "Үзіліс",
      "breath.out": "Дем шығарыңыз",
      "breath.done": "Дайын. Кернеу қайта оралса — себебін бірге табайық.",
      "breath.note": "Жаттығу босаңсуға көмектеседі, емдеуді алмастырмайды.",
      "breath.close": "Жабу",
      "footer.copyright": "© 2024 Mir Massaj. Ташкент, Өзбекстан. Барлық құқықтар қорғалған."
    }
  };

  const langLabels = { ru: "RU", uz: "UZ", kk: "KK" };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && translations[saved] ? saved : "ru";
  }


  /* ------------------------------------------------------------------
     Phrase-level auto translation (text nodes + a few attributes).
     Source text stays Russian in the HTML; UZ / KK come from
     window.MIR_PHRASES (js/i18n-phrases.js). Works for content that
     scripts add later (booking, auth, body map, diagnostic test).
     ------------------------------------------------------------------ */
  const AUTO_ATTRS = ["placeholder", "aria-label", "title", "alt"];
  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, IFRAME: 1 };
  const origText = new WeakMap();
  const origAttrs = new WeakMap();
  let origTitle = null;
  let currentLang = "ru";
  let compiledPatterns = {};

  function phrasesFor(lang) {
    const all = window.MIR_PHRASES || {};
    return all[lang] || null;
  }

  function patternsFor(lang) {
    if (compiledPatterns[lang]) return compiledPatterns[lang];
    const all = (window.MIR_PHRASES && window.MIR_PHRASES.patterns) || [];
    const idx = lang === "uz" ? 1 : lang === "kk" ? 2 : 0;
    compiledPatterns[lang] = idx
      ? all.map(function (p) { return [new RegExp(p[0]), p[idx]]; })
      : [];
    return compiledPatterns[lang];
  }

  function lookup(raw, lang) {
    const dict = phrasesFor(lang);
    if (!dict) return null;
    const key = raw.replace(/\s+/g, " ").trim();
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    const pats = patternsFor(lang);
    for (let i = 0; i < pats.length; i++) {
      if (pats[i][0].test(key)) return key.replace(pats[i][0], pats[i][1]);
    }
    return null;
  }

  function handledByKey(el, lang) {
    const holder = el.closest && el.closest("[data-i18n]");
    if (!holder) return false;
    const dict = translations[lang];
    return !!(dict && dict[holder.getAttribute("data-i18n")]);
  }

  function autoNode(node, lang) {
    if (node.nodeType === 3) {
      const parent = node.parentNode;
      if (!parent || SKIP_TAGS[parent.nodeName]) return;
      if (lang !== "ru" && handledByKey(parent, lang)) return;
      const saved = origText.get(node);
      if (lang === "ru") {
        if (saved !== undefined) node.nodeValue = saved;
        return;
      }
      const base = saved !== undefined ? saved : node.nodeValue;
      const tr = lookup(base, lang);
      if (tr === null) { if (saved !== undefined) node.nodeValue = saved; return; }
      if (saved === undefined) origText.set(node, base);
      const lead = (base.match(/^\s*/) || [""])[0];
      const trail = (base.match(/\s*$/) || [""])[0];
      node.nodeValue = lead + tr + trail;
      return;
    }
    if (node.nodeType !== 1 || node.nodeName === "SCRIPT" || node.nodeName === "STYLE") return;
    AUTO_ATTRS.forEach(function (attr) {
      if (!node.hasAttribute(attr)) return;
      let saved = origAttrs.get(node);
      if (!saved) { saved = {}; origAttrs.set(node, saved); }
      if (!(attr in saved)) saved[attr] = node.getAttribute(attr);
      if (lang !== "ru" && node.hasAttribute("data-i18n-" + (attr === "aria-label" ? "aria" : attr))) return;
      const tr = lang === "ru" ? null : lookup(saved[attr], lang);
      node.setAttribute(attr, tr === null ? saved[attr] : tr);
    });
  }

  function autoTree(root, lang) {
    if (!root) return;
    autoNode(root, lang);
    const walker = document.createTreeWalker(root, 1 | 4, null);
    let n = walker.nextNode();
    while (n) { autoNode(n, lang); n = walker.nextNode(); }
  }

  function autoTranslate(lang) {
    currentLang = lang;
    autoTree(document.body, lang);
    if (origTitle === null) origTitle = document.title;
    if (lang === "ru") { document.title = origTitle; return; }
    const tt = lookup(origTitle, lang);
    document.title = tt === null ? origTitle : tt;
  }

  let observer = null;
  function watchDom() {
    if (observer || !("MutationObserver" in window)) return;
    observer = new MutationObserver(function (records) {
      if (currentLang === "ru") return;
      records.forEach(function (r) {
        r.addedNodes.forEach(function (n) { autoTree(n, currentLang); });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function setLang(lang) {
    if (!translations[lang]) return;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === "kk" ? "kk" : lang === "uz" ? "uz" : "ru";
    applyTranslations(lang);
    autoTranslate(lang);
    updateSwitcher(lang);
    document.dispatchEvent(new CustomEvent("mir:langchange", { detail: { lang } }));
  }

  function applyTranslations(lang) {
    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.placeholder = dict[key];
    });
    document.querySelectorAll("[data-i18n-option]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-option");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key]) el.setAttribute("aria-label", dict[key]);
    });
  }

  function updateSwitcher(lang) {
    document.querySelectorAll(".lang-switcher__btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
  }

  function initSwitcher() {
    document.querySelectorAll(".lang-switcher").forEach(function (switcher) {
      if (switcher.dataset.initialized) return;
      switcher.dataset.initialized = "1";

      Object.keys(langLabels).forEach(function (code) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lang-switcher__btn";
        btn.dataset.lang = code;
        btn.textContent = langLabels[code];
        btn.setAttribute("aria-label", code.toUpperCase());
        btn.addEventListener("click", function () {
          setLang(code);
        });
        switcher.appendChild(btn);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initSwitcher();
    setLang(getLang());
    watchDom();
  });

  window.MirI18n = { getLang: getLang, setLang: setLang, translations: translations };
})();
