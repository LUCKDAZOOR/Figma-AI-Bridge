"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj2, key, value) => key in obj2 ? __defProp(obj2, key, { enumerable: true, configurable: true, writable: true, value }) : obj2[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

  // source/original.json
  var original_default = {
    icons: {
      x: "M6 6L18 18M6 18L18 6",
      back: "M15.5 4L7.5 12L15.5 20",
      next: "M9 5L16 12L9 19",
      tick: "M4 13L9.3 18.4L20.2 6.4",
      add: "M12 3V21M3 12H21",
      note: "M15 3H6Q4 3 4 5V19Q4 21 6 21H18Q20 21 20 19V8L15 3ZM14 3V9H20M8 12H16M8 16H13",
      grid: "M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z",
      graph: "M9 6L16 10M16 14L9 18M6 8V16M6 2A3 3 0 1 1 5.99 2ZM19 9A3 3 0 1 1 18.99 9ZM6 16A3 3 0 1 1 5.99 16Z",
      user: "M12 3A4 4 0 1 1 11.99 3ZM4 20V18C4 12 20 12 20 18V20Z",
      filter: "M3 5H21M6 12H18M10 19H14",
      search: "M10 3A7 7 0 1 1 9.99 3ZM15.5 15.5L21 21",
      link: "M10 14C12 16 15 16 17 14L21 10A5 5 0 0 0 14 3L12 5M14 10C12 8 9 8 7 10L3 14A5 5 0 0 0 10 21L12 19",
      sheets: "M3 5V19M8 5V19M13 5L20 19",
      point: "M12 3A9 9 0 1 1 11.99 3ZM8 12H16M12 8V16",
      trash: "M3 6H21M9 6V3H15V6M5 6L6 21H18L19 6M10 10V17M14 10V17",
      pen: "M4 16L16 4Q18 2 20 4Q22 6 20 8L8 20L3 21ZM14 6L18 10",
      more: "M5 12H5.1M12 12H12.1M19 12H19.1"
    },
    db: [
      {
        id: "m1",
        type: "scheme",
        title: "Переезд",
        tags: "Сербия",
        time: "12:21",
        nodes: [
          {
            id: 1,
            t: "Переезд",
            x: 201,
            y: 434
          },
          {
            id: 2,
            t: "Жильё",
            x: 105,
            y: 545
          },
          {
            id: 3,
            t: "Бюджет",
            x: 297,
            y: 545
          },
          {
            id: 4,
            ref: "n1",
            x: 105,
            y: 658
          },
          {
            id: 5,
            ref: "n2",
            x: 297,
            y: 658
          }
        ],
        edges: [
          [
            1,
            2
          ],
          [
            1,
            3
          ],
          [
            2,
            4
          ],
          [
            3,
            5
          ]
        ]
      },
      {
        id: "n1",
        type: "note",
        title: "Квартира в Белграде",
        tags: "Жильё, Сербия",
        time: "11:42",
        body: "Посмотреть квартиры в районе Врачар. Уточнить, входит ли отопление в стоимость аренды.\n\nНа просмотре проверить напор воды и скорость интернета."
      },
      {
        id: "n2",
        type: "note",
        title: "Расходы на месяц",
        tags: "Финансы",
        time: "10:36",
        body: "Прикинуть бюджет на аренду, транспорт и продукты. Отдельно заложить деньги на депозит."
      },
      {
        id: "n3",
        type: "note",
        title: "Интерфейс приложения",
        tags: "Дизайн",
        time: "09:15",
        body: "Собрать экраны библиотеки и продумать, как создавать новые связи между заметками."
      },
      {
        id: "n4",
        type: "note",
        title: "Вопросы для просмотра",
        tags: "Жильё",
        time: "Вчера",
        body: "Есть ли рядом остановка? Сколько идти до магазина? Можно ли оставить велосипед?"
      },
      {
        id: "n5",
        type: "note",
        title: "Портфолио",
        tags: "Дизайн",
        time: "Вчера",
        body: "Показать, как изменился первый экран приложения после тестов."
      }
    ],
    tone: {
      Сербия: [
        "#CD4987",
        "#F1A2C0"
      ],
      Жильё: [
        "#7DA91A",
        "#D9E991"
      ],
      Дизайн: [
        "#325DCE",
        "#9CB2ED"
      ],
      Финансы: [
        "#59595E",
        "#C1C1C5"
      ],
      Работа: [
        "#9D50CC",
        "#D5ABE8"
      ],
      Личное: [
        "#D47328",
        "#F5B882"
      ],
      "Без темы": [
        "#73757A",
        "#C8C9CE"
      ]
    },
    names: [
      "01 · Новая заметка",
      "02 · Новая схема",
      "03 · Ветки схемы",
      "04 · Выбор узла",
      "05 · Из библиотеки",
      "06 · Схема со ссылками",
      "07 · Библиотека",
      "08 · Связанная заметка",
      "09 · Карта тем",
      "10 · Сохранённая схема",
      "11 · Действия со ссылкой",
      "12 · Записи по теме"
    ],
    files: [
      "01-Note",
      "02-Scheme",
      "03-Branches",
      "04-New-node",
      "05-Link-note",
      "06-Linked-scheme",
      "07-Library",
      "08-Note-backlinks",
      "09-Topics",
      "10-Saved-scheme",
      "11-Node-actions",
      "12-Topic-library"
    ]
  };

  // source/spec.ts
  var { names, files, db } = original_default;
  var dark = "#282829";
  var white = "#FFFFFF";
  var mid = "#747477";
  var pale = "#F1F1F3";
  var green = "#53C45E";
  var muted = "#838385";
  var v = (name, opts, ...children) => __spreadProps(__spreadValues({ name, mode: "V", w: "fill", h: "hug" }, opts), { children });
  var h = (name, opts, ...children) => __spreadProps(__spreadValues({ name, mode: "H", w: "fill", h: "hug", align: "CENTER" }, opts), { children });
  var rect = (name, w, h2, bg, r = 0, o = {}) => __spreadProps(__spreadValues({ name, mode: "R", w, h: h2, bg, r }, o), { children: [] });
  function t(name, text, font, weight, lh, color = dark, opts = {}) {
    return __spreadProps(__spreadValues({ name, mode: "T", text, w: "hug", h: "hug", font, weight, lh, color }, opts), { children: [] });
  }
  var one = { w: "fill", lines: 1 };
  var center = __spreadProps(__spreadValues({}, one), { center: true });
  var glyphNames = { x: "Закрыть", back: "Назад", next: "Вперёд", tick: "Сохранить", add: "Добавить", note: "Заметка", graph: "Схема", grid: "Библиотека", user: "Профиль", filter: "Фильтр", search: "Поиск", link: "Связать", sheets: "Библиотека", point: "Новый узел", trash: "Убрать", pen: "Изменить", more: "Ещё" };
  function svg(name, w, height, view, content, opts = {}) {
    return __spreadValues({ mode: "S", name, w, h: height, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + height + '" viewBox="' + view + '" fill="none">' + content + "</svg>", children: [] }, opts);
  }
  var path = (d, c, stroke) => '<path d="' + d + '" stroke="' + c + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-linejoin="round"/>';
  function ic(k, size, c = dark, sw = 2) {
    return svg("Иконка · " + glyphNames[k], size, size, "0 0 24 24", path(original_default.icons[k], c, sw));
  }
  function control(k, c = dark, fg = white, size = 23, sw = 2.3) {
    return h("Кнопка · " + glyphNames[k], { w: 46, h: 46, bg: c, r: 23, justify: "CENTER", reuse: "Навигация / " + glyphNames[k] }, ic(k, size, fg, sw));
  }
  function header(title, editing = false, topic = false, map2 = false) {
    return h(
      "Заголовок экрана",
      { pad: [0, 17, 0, 17], h: 46, gap: 5 },
      editing ? control("x", pale, dark, 23, 2.45) : control(topic ? "back" : "user"),
      t("Заголовок", title, 25, 600, 31, dark, center),
      editing ? control("tick", green, white, 31, 2.9) : control(map2 ? "search" : "filter")
    );
  }
  function system() {
    return [
      h(
        "Dynamic Island",
        { w: 124, h: 36, r: 18, bg: "#050505", pad: [0, 12, 0, 0], justify: "MAX", pos: [139, 13, "CENTER", "MIN"], reuse: "iOS / Dynamic Island" },
        h("Камера", { w: 12, h: 12, bg: "#0E101B", r: 6, justify: "CENTER" }, rect("Объектив", 6, 6, "#171D35", 3))
      ),
      rect("Индикатор «Домой»", 134, 5, "#161617", 2.5, { pos: [134, 856, "CENTER", "MAX"] })
    ];
  }
  function backdrop() {
    const arr = [["Жильё", 101, 241, 59, "#A9CB48"], ["Дизайн", 324, 261, 43, "#5B87E4"], ["Сербия", 201, 443, 90, "#87888C"], ["Финансы", 132, 639, 42, "#D96D9E"]];
    return v(
      "Подложка · Карта тем",
      { w: 402, h: 874, pos: [0, 0, "STRETCH", "STRETCH"] },
      ...arr.map(([s, x, y, r, b]) => h(s, { w: r * 2, h: r * 2, bg: b, r, opacity: 0.098, blur: 10, justify: "CENTER", pos: [x - r, y - r, "SCALE", "SCALE"] }, t("Тема", s, Math.round(r * 0.32), 600, Math.floor(r * 0.42), white, center))),
      rect("Добавить", 56, 56, "#60CE70", 28, { opacity: 0.098, blur: 10, pos: [173, 771, "CENTER", "MAX"] }),
      rect("Док", 136, 68, "#99999C", 34, { opacity: 0.075, blur: 11, pos: [247, 765, "MAX", "MAX"] })
    );
  }
  function tag(label) {
    const paint = label === "Жильё" ? "#557C19" : original_default.tone[label][0];
    return h("Тег · " + label, { w: "hug", h: 25, bg: paint, r: 7, pad: [0, 10, 0, 10], justify: "CENTER", reuse: "Теги / " + label }, t("Название тега", label, 15, 500, 19, white));
  }
  function dock(map2) {
    const item = (k, sel) => h(glyphNames[k], { w: 56, h: 56, r: 28, bg: sel ? "#959698" : void 0, justify: "CENTER" }, ic(k, k === "graph" ? 29 : 26, white, k === "graph" ? 2.3 : 2.4));
    return h(
      "Док",
      { h: 68, gap: 18, pad: [0, 19, 0, 19] },
      h("Баланс", { w: "fill", h: 1 }),
      h("Новая запись", { w: 56, h: 56, bg: green, r: 28, justify: "CENTER", reuse: "Док / Добавить" }, ic("add", 39, white, 2.4)),
      h(
        "Разделы",
        { w: "fill", h: 68, justify: "MAX" },
        h("Переключатель", { w: "fill", maxW: 136, h: 68, r: 34, bg: "#5D5E60", pad: [6, 7, 6, 7], justify: "SPACE_BETWEEN", reuse: "Док / " + (map2 ? "Карта тем" : "Библиотека") }, item("graph", map2), item("grid", !map2))
      )
    );
  }
  var notesPreview = (i) => i === 0 ? "Жильё · Бюджет · Квартира в Белграде · Расходы на месяц" : (db[i].body || "").replace(/\n+/g, " ");
  function reasonLabel() {
    return h("Основание", { w: "fill", justify: "MAX" }, t("Совпадение", "По тексту", 13, 400, 17, "#D3D3D4"));
  }
  function card(i, topic) {
    const d = db[i], byText = topic && !d.tags.includes("Жильё");
    return v(
      "Карточка · " + d.title,
      { h: 130, bg: dark, r: 18, pad: [15, 16, 11, 16], gap: 6, clip: true, reuse: "Карточка / " + (i === 0 ? "Схема" : "Заметка") },
      h("Заголовок и время", { h: 24, gap: 9 }, ic(i === 0 ? "graph" : "note", 21, "#F9F9F9"), t("Заголовок", d.title, 19, 600, 23, white, one), t("Время", d.time, 16, 500, 20, "#EEEEEE")),
      t("Превью", notesPreview(i), 16.5, 400, 21, "#F2F2F3", { w: "fill", h: "fill", lines: 2 }),
      h(
        "Темы и совпадения",
        { gap: 7, h: 25 },
        ...d.tags.split(", ").map(tag),
        ...byText ? [reasonLabel()] : []
      )
    );
  }
  function library(topic) {
    const ids = topic ? [0, 1, 2, 4] : [0, 1, 2, 3, 4, 5];
    return v(
      "Библиотека · содержимое",
      { h: "fill", pad: [87, 0, 41, 0] },
      header(topic ? "Жильё" : "Библиотека", false, topic),
      v("Область записей", { h: "fill", pad: [31, 16, 21, 16] }, v("Прокрутка", { h: "fill", clip: true, scroll: true }, v("Список записей", { gap: 15 }, ...ids.map((i) => card(i, topic))))),
      dock(false)
    );
  }
  function topics() {
    const bubble = (s, n, x, y, r) => {
      const [bg, end] = original_default.tone[s], big = r === 78, c = big ? "#243610" : white;
      return v(
        "Тема · " + s,
        { w: 2 * r, h: 2 * r, r, bg, end, pos: [x - r, y - r, "SCALE", "SCALE"], align: "CENTER", justify: "CENTER", gap: 2 },
        t("Название", s, big ? 24 : 22, 700, 27, c, center),
        t("Количество", n + " записи", big ? 15 : 13, 500, 17, c, center)
      );
    };
    return v(
      "Темы · содержимое",
      { h: "fill", pad: [87, 0, 41, 0] },
      header("Карта тем", false, false, true),
      v("Поле тем", { h: "fill" }, bubble("Жильё", 4, 94, 106, 78), bubble("Дизайн", 2, 310, 131, 64), bubble("Сербия", 2, 205, 299, 64), bubble("Финансы", 2, 106, 476, 64)),
      dock(true)
    );
  }
  function tabs(note) {
    const tab = (label, k, on) => h(label, { w: "fill", h: "fill", gap: 12, justify: "CENTER", bg: on ? white : void 0, r: 12, border: on ? "#DFDFE1" : void 0, sw: 0.7 }, ic(k, 20, on ? dark : mid, k === "graph" ? 2.1 : 2), t("Тип", label, 17.5, on ? 600 : 500, 22, on ? dark : mid));
    return h("Тип записи", { h: 49, bg: "#EBEBED", r: 15, pad: [3, 3, 3, 3], gap: 4, reuse: "Тип записи / " + (note ? "Заметка" : "Схема") }, tab("Заметка", "note", note), tab("Схема", "graph", !note));
  }
  function fields(fresh2, note) {
    const blank = fresh2 && note;
    const fld = (name, ...children) => v(
      "Поле · " + name,
      { h: 48 },
      h("Значение", { h: "fill", gap: 7, pad: [0, 1, 0, 1] }, ...children),
      rect("Разделитель", "fill", 2, "#C2C2C5", 1)
    );
    return v(
      "Свойства записи",
      { pad: [0, 17, 0, 17], gap: 14 },
      fld("Теги", ...blank ? [t("Подсказка", "Теги", 21, 400, 26, muted)] : note ? [tag("Жильё"), tag("Сербия")] : [tag("Сербия")]),
      fld("Заголовок", t("Заголовок", blank ? "Заголовок" : note ? db[1].title : db[0].title, 22, blank ? 400 : 600, 27, blank ? muted : dark, one))
    );
  }
  function noteBody(fresh2) {
    if (fresh2) return v("Редактор заметки", { pad: [21, 17, 0, 17], h: "fill" }, h("Текст заметки", { gap: 2, h: 28 }, rect("Курсор", 2, 28, "#53BF60", 1), t("Текст", "Текст", 22, 400, 28, "#808082", { w: "fill" })));
    return v(
      "Текст и связи",
      { h: "fill", pad: [21, 17, 57, 17], gap: 12 },
      v("Текст заметки", { h: "fill", scroll: true, clip: true }, t("Текст", db[1].body || "", 19, 400, 27, "#222325", { w: "fill" })),
      v(
        "Связанные схемы",
        { gap: 16 },
        rect("Разделитель", "fill", 1, "#DEDEE1"),
        t("Раздел", "Связанные схемы", 17, 500, 25, mid, one),
        h("Связь · Переезд", { h: 66, pad: [0, 17, 0, 18], bg: pale, r: 17, gap: 14 }, ic("graph", 23, dark, 2.2), t("Название", "Переезд", 18, 600, 23, dark, one), ic("next", 18, mid))
      )
    );
  }
  function dots() {
    let dots2 = "";
    for (let y = 2; y <= 382; y += 20) for (let x = 21; x < 397; x += 20) dots2 += "M" + (x - 1) + " " + y + "a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z";
    return svg("Точечная сетка", 402, 384, "0 0 402 384", '<path fill="#CBCDCE" d="' + dots2 + '"/>', { opacity: 0.75, pos: [0, 0, "CENTER", "MIN"] });
  }
  function branch(title, root = false) {
    return h("Узел · " + title, { w: "hug", h: 49, maxW: 165, pad: [0, 26, 0, 26], bg: root ? dark : white, border: root ? dark : "#C9CBC9", r: 17, sw: 1.35, justify: "CENTER", shadow: true, reuse: "Схема / " + title }, t("Название", title, 16.5, 600, 19, root ? white : dark, { center: true }));
  }
  function linked(i) {
    return v(
      "Ссылка · " + db[i].title,
      { h: 76, pad: [8, 11, 7, 13], gap: 3, bg: white, border: "#A1CEA9", sw: 1.35, r: 15, shadow: true, reuse: "Схема / Ссылка" },
      h("Источник", { gap: 5, h: 20 }, ic("note", 16, "#288842", 2.2), t("Тип", "Заметка", 13, 600, 17, "#2A7C39", one), ic("more", 20, mid, 3.8)),
      t("Заголовок", db[i].title, 15.5, 600, 19, dark, { w: "fill", lines: 2 })
    );
  }
  function graph(empty, links, saved) {
    const row = (n, ...nodes) => h(n, { gap: 29, pad: [0, 23.5, 0, 23.5] }, ...nodes.map((sub, k) => h(k ? "Справа" : "Слева", { w: "fill", justify: "CENTER" }, sub)));
    const wire = (withRefs) => svg("Линии связей", 402, withRefs ? 226 : 113, "0 0 402 " + (withRefs ? 226 : 113), path("M201 1C201 56.5 105 56.5 105 112 M201 1C201 56.5 297 56.5 297 112" + (withRefs ? " M105 112V225 M297 112V225" : ""), "#959CA1", 2), { pos: [0, 73, "STRETCH", "MIN"] });
    const tree = v(
      "Структура схемы",
      { h: "fill", align: "CENTER", pad: [49.5, 0, 0, 0], gap: 62 },
      wire(links),
      branch("Переезд", true),
      row("Ветки", branch("Жильё"), branch("Бюджет")),
      ...links ? [v("Связанные заметки", { pad: [0, 0, 0, 0] }, row("Ссылки", linked(1), linked(2)))] : []
    );
    if (links) {
      const sub = tree.children.pop();
      const level = tree.children.pop();
      tree.children.push(v("Ветки и ссылки", { gap: 50.5 }, level, sub));
    }
    const first = h("Первый узел", { w: 208, h: 54, r: 17, bg: white, border: "#85B28B", sw: 1.6, dashed: true, gap: 12, justify: "CENTER" }, ic("add", 23, "#2C8040", 2.3), t("Действие", "Первый узел", 19, 600, 24, "#267739"));
    const add = h("Добавить узел", { w: 182, h: 50, bg: green, r: 13, gap: 10, justify: "CENTER", reuse: "Схема / Добавить" }, ic("add", 23, white, 2.4), t("Действие", "Добавить", 19, 600, 24, white));
    return v(
      "Редактор схемы",
      { h: "fill", pad: [saved ? 70 : 25, 0, 55, 0], align: "CENTER" },
      v("Холст", { h: "fill", align: "CENTER", justify: empty ? "CENTER" : "MIN", pad: empty ? [0, 0, 77, 0] : [0, 0, 0, 0] }, dots(), empty ? first : tree),
      ...!empty ? [add] : []
    );
  }
  function editor(i) {
    const note = i === 1 || i === 8, fresh2 = i < 7;
    return v(
      "Запись · содержимое",
      { h: "fill", pad: [89, 0, 0, 0] },
      header(fresh2 ? "Новая запись" : note ? "Заметка" : "Схема", true),
      ...fresh2 ? [v("Выбор формата", { pad: [23, 17, 18, 17] }, tabs(note))] : [],
      v("Данные записи", { h: "fill", pad: fresh2 ? [0, 0, 0, 0] : [45, 0, 0, 0] }, fields(fresh2, note), note ? noteBody(fresh2) : graph(i === 2, i >= 6, !fresh2))
    );
  }
  function option(icon, title, description = "", danger = false) {
    return h(
      "Действие · " + title,
      { h: 68, pad: [0, 13, 0, 17], gap: 11, bg: "#F3F4F5", r: 16 },
      ic(icon, 23, danger ? "#CB3A3A" : dark, 2.1),
      v(
        "Подписи",
        { gap: 2 },
        t("Действие", title, 17.5, 600, 22, danger ? "#BF3636" : dark, one),
        ...description ? [t("Пояснение", description, 14, 400, 17, mid, { w: "fill", lines: 2 })] : []
      ),
      ic("next", 16, mid)
    );
  }
  function picker() {
    const rows = db.slice(1).map((d, i) => v(
      "Запись · " + d.title,
      { h: 77 },
      h(
        "Заметка",
        { h: "fill", pad: [0, 13, 0, 9], gap: 13 },
        ic("note", 23),
        v("Подписи", { gap: 4 }, t("Заголовок", d.title, 17.5, 600, 22, dark, one), t("Теги", d.tags, 15, 400, 19, mid, one)),
        ic("add", 23, green, 2.4)
      ),
      ...i < 4 ? [v("Отступ разделителя", { pad: [0, 0, 0, 45] }, rect("Разделитель", "fill", 1, "#E5E5E5"))] : []
    ));
    return v(
      "Выбор заметки",
      { gap: 10, h: "fill" },
      h("Поиск", { h: 47, pad: [0, 13, 0, 13], bg: pale, r: 14, gap: 11 }, ic("search", 20, mid), t("Запрос", "Поиск", 17, 400, 21, mid, one)),
      v("Список заметок", { h: "fill", clip: true, scroll: true }, ...rows)
    );
  }
  function overlay(i) {
    const pick = i === 5, add = i === 4;
    const title = pick ? "Из библиотеки" : add ? "Добавить узел" : "Квартира в Белграде";
    const content = pick ? picker() : v(
      "Действия",
      { gap: 10, pad: [add ? 9 : 0, 0, 0, 0] },
      ...add ? [option("point", "Новый узел", "Ввести название"), option("sheets", "Из библиотеки", "Ссылка на существующую заметку")] : [option("note", "Открыть заметку", "Изменения будут видны во всех схемах"), option("add", "Добавить ветку"), option("link", "Связать с узлом"), option("trash", "Убрать из схемы", "Заметка останется в библиотеке", true)]
    );
    return v(
      "Модальное окно",
      { w: 402, h: 874, justify: "MAX", pos: [0, 0, "STRETCH", "STRETCH"] },
      rect("Затемнение", 402, 874, "#1D2027", 0, { opacity: 0.25, pos: [0, 0, "STRETCH", "STRETCH"] }),
      v(
        "Панель · " + title,
        { h: pick ? 613 : add ? 290 : 481, bg: white, rt: 28, align: "CENTER", pad: [10, 19, 0, 19] },
        rect("Индикатор", 44, 5, "#D6D6D8", 2.5),
        h(
          "Заголовок панели",
          { h: pick || add ? 66 : 64, pad: [10, 0, 0, 0], gap: 4 },
          h("Назад", { w: 44, h: 44, justify: "CENTER" }, ...pick ? [ic("back", 22, dark, 2.4)] : []),
          t("Заголовок", title, 21, 600, 26, dark, center),
          h("Закрыть", { w: 44, h: 44, justify: "CENTER" }, ic("x", 21, mid, 2.4))
        ),
        content
      )
    );
  }
  var marker = "Figma-AI-Bridge · Экран";
  function design(i) {
    const core = i === 7 || i === 12 ? library(i === 12) : i === 9 ? topics() : editor(i);
    return v(marker, { w: 402, h: 874, clip: true, bg: white }, ...i < 7 ? [backdrop()] : [], core, ...[4, 5, 11].includes(i) ? [overlay(i)] : [], ...system());
  }

  // source/render.ts
  var PAINT = (hex2) => ({ type: "SOLID", color: rgb(hex2) });
  function rgb(s) {
    return { r: parseInt(s.substr(1, 2), 16) / 255, g: parseInt(s.substr(3, 2), 16) / 255, b: parseInt(s.substr(5, 2), 16) / 255 };
  }
  var fonts = ["Regular", "Medium", "Semi Bold", "Bold"].map((style) => ({ family: "Inter", style }));
  async function preload(nodes) {
    const f = /* @__PURE__ */ new Map();
    function addFont(ff) {
      f.set(ff.family + "/" + ff.style, ff);
    }
    fonts.forEach(addFont);
    for (const node of nodes) if ("findAllWithCriteria" in node) for (const tx of node.findAllWithCriteria({ types: ["TEXT"] })) {
      if (tx.characters.length > 0) tx.getRangeAllFontNames(0, tx.characters.length).forEach(addFont);
      else if (tx.fontName !== figma.mixed) addFont(tx.fontName);
    }
    await Promise.all(Array.from(f.values()).map((ff) => figma.loadFontAsync(ff)));
  }
  function linear(n, mode, w, height) {
    n.layoutMode = mode === "H" ? "HORIZONTAL" : "VERTICAL";
    n.resize(w, height);
    n.layoutSizingHorizontal = "FIXED";
    n.layoutSizingVertical = "FIXED";
    n.paddingLeft = n.paddingRight = n.paddingTop = n.paddingBottom = 0;
    n.itemSpacing = 0;
    n.primaryAxisAlignItems = "MIN";
    n.counterAxisAlignItems = "MIN";
    n.clipsContent = false;
    n.fills = [];
    return n;
  }
  function frame(name, w, height, mode = "V") {
    const n = figma.createFrame();
    n.name = name;
    linear(n, mode, w, height);
    return n;
  }
  var keys = ["Заголовок", "Время", "Превью", "Тег", "Второй тег", "Показать второй тег", "По тексту"];
  function cardSpec(s) {
    const result = JSON.parse(JSON.stringify(s));
    const footer = result.children[2];
    const tag2 = footer.children[0];
    if (!footer || !tag2) throw Error("Карточка без тегов");
    const next = JSON.parse(JSON.stringify(tag2));
    tag2.name = "Основной тег";
    tag2.children[0].name = "Тег";
    next.name = "Дополнительный тег";
    next.children[0].name = "Второй тег";
    next.children[0].text = "Сербия";
    next.bg = "#CD4987";
    delete tag2.reuse;
    delete next.reuse;
    const reason = reasonLabel();
    footer.children = [tag2, next, reason];
    return result;
  }
  function required(n, name, type) {
    const found = n.findAll((item) => item.name === name && item.type === type);
    if (found.length !== 1) throw Error("Не найден слой «" + name + "»");
    return found[0];
  }
  function renderer(kit) {
    const library2 = /* @__PURE__ */ new Map();
    function visuals(n, s) {
      n.fills = s.bg ? [PAINT(s.bg)] : [];
      if (s.bg && s.end) n.fills = [{ type: "GRADIENT_LINEAR", gradientTransform: [[0.4, 0.8, -0.02], [-0.8, 0.4, 0.7]], gradientStops: [
        { position: 0, color: __spreadProps(__spreadValues({}, rgb(s.bg)), { a: 1 }) },
        { position: 1, color: __spreadProps(__spreadValues({}, rgb(s.end)), { a: 1 }) }
      ] }];
      if (s.r) n.cornerRadius = s.r;
      if (s.rt) n.topLeftRadius = n.topRightRadius = s.rt;
      if (s.border) {
        n.strokes = [PAINT(s.border)];
        n.strokeWeight = s.sw || 1;
        n.strokeAlign = "CENTER";
      }
      if (s.dashed) n.dashPattern = [6, 5];
      if (s.shadow) n.effects = [{ type: "DROP_SHADOW", color: { r: 0.09, g: 0.11, b: 0.15, a: 0.06 }, offset: { x: 0, y: 3 }, radius: 6, visible: true, blendMode: "NORMAL" }];
      if (s.blur) n.effects = [{ type: "LAYER_BLUR", blurType: "NORMAL", radius: s.blur, visible: true }];
    }
    function place(parent, n, s, isMaster = false) {
      if (n.parent !== parent) parent.appendChild(n);
      if (s.pos && !isMaster) {
        n.layoutPositioning = "ABSOLUTE";
        n.x = s.pos[0];
        n.y = s.pos[1];
        if ("constraints" in n) n.constraints = { horizontal: s.pos[2] || "MIN", vertical: s.pos[3] || "MIN" };
        return;
      }
      if (s.maxW) n.maxWidth = s.maxW;
      if (s.w === "fill" && !isMaster) n.layoutSizingHorizontal = "FILL";
      if (s.h === "fill" && !isMaster) n.layoutSizingVertical = "FILL";
      if (s.w === "hug" && (n.type === "TEXT" || n.type === "FRAME" || n.type === "COMPONENT")) n.layoutSizingHorizontal = "HUG";
      if (s.h === "hug" && (n.type === "TEXT" || n.type === "FRAME" || n.type === "COMPONENT")) n.layoutSizingVertical = "HUG";
    }
    function makeText(parent, s) {
      const n = figma.createText();
      parent.appendChild(n);
      n.name = s.name;
      n.fontName = fonts[((s.weight || 400) - 400) / 100];
      n.fontSize = s.font || 16;
      n.letterSpacing = { unit: "PERCENT", value: -2.2 };
      n.lineHeight = { unit: "PIXELS", value: s.lh || 20 };
      n.fills = [PAINT(s.color || "#282829")];
      n.characters = s.text || "";
      n.textAlignHorizontal = s.center ? "CENTER" : "LEFT";
      n.textAlignVertical = "CENTER";
      if (s.w === "fill") {
        n.textAutoResize = s.h === "fill" ? "NONE" : "HEIGHT";
        n.resize(Math.max(8, parent.width - parent.paddingLeft - parent.paddingRight), s.lh || 20);
        n.textAutoResize = s.h === "fill" ? "NONE" : "HEIGHT";
      } else n.textAutoResize = "WIDTH_AND_HEIGHT";
      if (s.lines) {
        n.textTruncation = "ENDING";
        n.maxLines = s.lines;
      }
      place(parent, n, s);
      return n;
    }
    function master(s) {
      const key = s.reuse;
      const prev = library2.get(key);
      if (prev) return prev;
      const isCard = key.indexOf("Карточка /") === 0;
      const shape = isCard ? cardSpec(s) : s;
      const node = figma.createComponent();
      kit.appendChild(node);
      node.name = key;
      container(kit, node, shape, true);
      const props = {};
      function bind(label, layer, flag) {
        const bool = flag !== void 0;
        const target = required(node, layer, bool ? "FRAME" : "TEXT");
        const id = bool ? node.addComponentProperty(label, "BOOLEAN", flag) : node.addComponentProperty(label, "TEXT", target.characters);
        target.componentPropertyReferences = bool ? { visible: id } : { characters: id };
        props[label] = id;
      }
      if (isCard) {
        keys.slice(0, 5).forEach((k) => bind(k, k));
        bind(keys[5], "Дополнительный тег", false);
        bind(keys[6], "Основание", false);
      } else if (key === "Схема / Ссылка") bind("Заголовок", "Заголовок");
      else if (key.indexOf("Теги /") === 0) bind("Название тега", "Название тега");
      const asset = { node, props };
      library2.set(key, asset);
      return asset;
    }
    function instance(parent, s) {
      const { node, props } = master(s);
      const n = node.createInstance();
      parent.appendChild(n);
      n.name = s.name;
      place(parent, n, s);
      const p = {};
      if (s.reuse.startsWith("Карточка /")) {
        const header2 = s.children[0].children, footer = s.children[2].children;
        const tags = footer.filter((v2) => v2.name.startsWith("Тег · "));
        const vals = [header2[1].text, header2[2].text, s.children[1].text, tags[0].children[0].text, tags.length > 1 ? tags[1].children[0].text : "Сербия", tags.length > 1, footer.some((f) => f.name === "Основание")];
        keys.forEach((key, i) => p[props[key]] = vals[i]);
        n.setProperties(p);
        const chip = required(n, "Основной тег", "FRAME");
        chip.fills = [PAINT(tags[0].bg)];
        if (tags.length > 1) required(n, "Дополнительный тег", "FRAME").fills = [PAINT(tags[1].bg)];
      } else if (props["Заголовок"]) {
        p[props["Заголовок"]] = s.children[1].text;
        n.setProperties(p);
      }
      if (Object.keys(p).length) {
        const applied = n.componentProperties;
        for (const k of Object.keys(p)) if (!applied[k] || applied[k].value !== p[k]) throw Error("Ошибка свойств " + n.name);
      }
      return n;
    }
    function container(parent, n, s, isMaster = false) {
      const isCard = !!s.reuse && s.reuse.startsWith("Карточка /");
      const initialWidth = typeof s.w === "number" ? s.w : isMaster ? s.maxW || (isCard ? 370 : s.reuse === "Схема / Ссылка" ? 163 : 368) : Math.max(1, parent.width - parent.paddingLeft - parent.paddingRight);
      const initialHeight = typeof s.h === "number" ? s.h : Math.max(1, s.h === "fill" ? parent.height - parent.paddingTop - parent.paddingBottom : 40);
      linear(n, s.mode === "V" ? "V" : "H", initialWidth, initialHeight);
      visuals(n, s);
      n.clipsContent = !!s.clip;
      const pad = s.pad || [0, 0, 0, 0];
      n.paddingTop = pad[0];
      n.paddingRight = pad[1];
      n.paddingBottom = pad[2];
      n.paddingLeft = pad[3];
      n.primaryAxisAlignItems = s.justify || "MIN";
      n.counterAxisAlignItems = s.align || "MIN";
      n.itemSpacing = s.gap || 0;
      place(parent, n, s, isMaster);
      for (const item of s.children) draw(n, item);
      if (s.w === "hug") n.layoutSizingHorizontal = "HUG";
      if (s.h === "hug") n.layoutSizingVertical = "HUG";
      if (s.scroll) n.overflowDirection = "VERTICAL";
    }
    function draw(parent, s) {
      if (s.reuse) return instance(parent, s);
      if (s.mode === "T") return makeText(parent, s);
      let n;
      if (s.mode === "S") {
        n = figma.createNodeFromSvg(s.svg);
        n.name = s.name;
        parent.appendChild(n);
        n.clipsContent = false;
        place(parent, n, s);
      } else if (s.mode === "R") {
        n = figma.createRectangle();
        parent.appendChild(n);
        n.name = s.name;
        n.resize(typeof s.w === "number" ? s.w : 1, typeof s.h === "number" ? s.h : 1);
        visuals(n, s);
        place(parent, n, s);
      } else {
        n = figma.createFrame();
        parent.appendChild(n);
        n.name = s.name;
        container(parent, n, s);
      }
      if (s.opacity !== void 0) n.opacity = s.opacity;
      return n;
    }
    function build(stage, index) {
      const root = frame(names[index - 1], 402, 874);
      stage.appendChild(root);
      root.clipsContent = true;
      root.fills = [PAINT("#FFFFFF")];
      const tree = design(index);
      const n = draw(root, __spreadProps(__spreadValues({}, tree), { w: "fill", h: "fill" }));
      if (n.width < 400 || n.height < 872 || n.layoutMode !== "VERTICAL" || !n.findOne((x) => x.type === "TEXT")) throw Error("Не удалось собрать " + root.name);
      return root;
    }
    return { build, library: library2 };
  }

  // source/migrate.ts
  var archiveName = "Figma-AI-Bridge · До Auto Layout";
  var stageName = "Figma-AI-Bridge · Подготовка макетов";
  var kitName = "Figma-AI-Bridge · Компоненты Auto Layout";
  var shelf = "Figma-AI-Bridge · Макеты Auto Layout";
  var libraryMarker = "Библиотека · Auto Layout";
  var isScreen = (name) => name === marker || name === "con.text · Экран";
  var skipNames = /* @__PURE__ */ new Set([archiveName, stageName, kitName, ...[archiveName, stageName, kitName].map((s) => s.replace("Figma-AI-Bridge · ", "con.text · "))]);
  function norm(s) {
    return s.toLowerCase().trim().replace(/\.svg(\s+\d+)?$/i, "").replace(/\s+(?:\(\d+\)|\d+)$/, "").replace(/\s+/g, " ");
  }
  var lookup = /* @__PURE__ */ new Map();
  names.forEach((s, i) => [s, files[i]].forEach((key) => lookup.set(norm(key), i + 1)));
  function projectParts(n) {
    if (n.id !== "741:469" || n.name !== "Библиотека" || !n.parent) return;
    const direct = (id) => n.children.find((x) => x.id === id);
    const top = direct("741:496"), profile = direct("741:506"), dock2 = direct("741:505");
    const pane = n.children.find((x) => x.type === "FRAME" && x.children.some((b) => b.type === "FRAME" && b.children.some((c) => c.id === "741:473")));
    if ((top == null ? void 0 : top.type) !== "GROUP" || (dock2 == null ? void 0 : dock2.type) !== "INSTANCE" || (profile == null ? void 0 : profile.type) !== "INSTANCE" || (pane == null ? void 0 : pane.type) !== "FRAME") return;
    const title = top.children.find((x) => x.type === "TEXT" && x.characters === "Библиотека");
    const sort = top.children.find((x) => x.id === "741:497");
    const list2 = pane.children.find((b) => b.type === "FRAME" && b.children.some((c) => c.id === "741:473"));
    if ((title == null ? void 0 : title.type) !== "TEXT" || (sort == null ? void 0 : sort.type) !== "GROUP" || (list2 == null ? void 0 : list2.type) !== "FRAME" || list2.layoutMode !== "VERTICAL" || pane.children.length !== 1 || top.children.length !== 2) return;
    return { top, profile, dock: dock2, pane, title, sort, list: list2 };
  }
  async function scan() {
    const all = [], skipped = [], loaded = [];
    const pages = figma.root.children.slice();
    for (const page of pages) {
      let walk2 = function(c) {
        for (const n of c.children) {
          if (!n.visible || skipNames.has(n.name)) continue;
          if (n.type === "SECTION") {
            walk2(n);
            continue;
          }
          if (n.type !== "FRAME" && n.type !== "GROUP") continue;
          if (n.id === "741:469" && n.type === "FRAME" && n.name === "Библиотека") {
            const done = n.children.some((x) => x.name === libraryMarker);
            if (done || projectParts(n)) all.push({ page, node: n, index: 13, done });
            else skipped.push("Библиотека v4 — изменилась структура слоёв");
            continue;
          }
          const index = lookup.get(norm(n.name));
          if (index) {
            const done = n.children.some((x) => isScreen(x.name) && x.type === "FRAME");
            const matches = Math.abs(n.width - 402) < 2 && Math.abs(n.height - 874) < 2 && Math.abs(n.rotation) < 0.01;
            if (done || matches) all.push({ page, node: n, index, done });
            else skipped.push(n.name + " — изменён размер или поворот");
            continue;
          }
          walk2(n);
        }
      };
      var walk = walk2;
      if (page.isPageDivider) continue;
      await page.loadAsync();
      loaded.push(page);
      walk2(page);
    }
    return { all, skipped, loaded };
  }
  function rightOf(page) {
    return Math.max(0, ...page.children.filter((n) => n.visible).map((n) => n.x + n.width)) + 160;
  }
  function pageOrigin(page) {
    const upper = page.children.filter((n) => n.visible).map((n) => n.y);
    return { x: upper.length ? rightOf(page) : 96, y: upper.length ? Math.min(...upper) : 96 };
  }
  function adopt(s, dest) {
    dest.appendChild(s);
    if ("layoutPositioning" in s) s.layoutPositioning = "AUTO";
  }
  function upgradeLibrary(n) {
    const p = projectParts(n);
    if (!p) throw Error("Изменилась структура Библиотеки v4");
    const { pane, profile, dock: dock2, sort, title, list: list2, top } = p;
    const side = profile.x;
    const bounds = { width: n.width, height: n.height };
    const rowY = profile.y, rowH = Math.max(profile.height, sort.height), edge = n.width - dock2.width - dock2.x;
    const middleGap = pane.y - (rowY + rowH), dockGap = dock2.y - pane.y - pane.height;
    const foot = bounds.height - dock2.y - dock2.height;
    const left = pane.x, right = n.width - pane.width - left;
    const rest = n.children.filter((x) => x !== pane && x !== profile && x !== top && x !== dock2).map((node) => ({ node, x: node.x, y: node.y }));
    if ([side, rowY, middleGap, dockGap, foot, left, right, edge].some((x) => x < 0)) throw Error("Изменились отступы библиотеки");
    const content = frame(libraryMarker, n.width, n.height);
    const head = frame("Шапка", n.width, rowH, "H");
    content.appendChild(head);
    head.layoutSizingHorizontal = "FILL";
    head.paddingLeft = head.paddingRight = side;
    head.counterAxisAlignItems = "CENTER";
    head.itemSpacing = 6;
    adopt(profile, head);
    adopt(title, head);
    adopt(sort, head);
    title.textAutoResize = "HEIGHT";
    title.resize(Math.max(10, n.width - 2 * side - profile.width - sort.width - 12), title.height);
    title.layoutSizingHorizontal = "FILL";
    title.textAlignHorizontal = "CENTER";
    title.textTruncation = "ENDING";
    title.maxLines = 1;
    const center2 = frame("Область записей", n.width, pane.height + middleGap + dockGap);
    content.appendChild(center2);
    center2.layoutSizingHorizontal = "FILL";
    center2.layoutSizingVertical = "FILL";
    center2.paddingTop = middleGap;
    center2.paddingBottom = dockGap;
    center2.paddingLeft = left;
    center2.paddingRight = right;
    const pw = pane.width, ph = pane.height;
    adopt(pane, center2);
    pane.name = "Прокрутка";
    pane.layoutMode = "VERTICAL";
    pane.resize(pw, ph);
    pane.paddingLeft = pane.paddingTop = pane.paddingRight = pane.paddingBottom = 0;
    pane.primaryAxisAlignItems = "MIN";
    pane.counterAxisAlignItems = "MIN";
    pane.itemSpacing = 0;
    pane.layoutSizingHorizontal = "FILL";
    pane.layoutSizingVertical = "FILL";
    pane.clipsContent = true;
    pane.overflowDirection = "VERTICAL";
    list2.name = "Список записей";
    list2.layoutSizingHorizontal = "FILL";
    list2.layoutSizingVertical = "HUG";
    const bottom = frame("Нижняя навигация", n.width, dock2.height, "H");
    content.appendChild(bottom);
    bottom.layoutSizingHorizontal = "FILL";
    bottom.primaryAxisAlignItems = "MAX";
    bottom.counterAxisAlignItems = "CENTER";
    bottom.paddingRight = edge;
    adopt(dock2, bottom);
    content.paddingTop = rowY;
    content.paddingBottom = foot;
    n.layoutMode = "VERTICAL";
    n.resize(bounds.width, bounds.height);
    n.layoutSizingHorizontal = "FIXED";
    n.layoutSizingVertical = "FIXED";
    n.paddingLeft = n.paddingRight = n.paddingTop = n.paddingBottom = n.itemSpacing = 0;
    n.primaryAxisAlignItems = "MIN";
    n.counterAxisAlignItems = "MIN";
    for (const { node, x, y } of rest) {
      if (!("layoutPositioning" in node)) continue;
      node.layoutPositioning = "ABSOLUTE";
      node.x = x;
      node.y = y;
      if ("constraints" in node) node.constraints = { horizontal: "STRETCH", vertical: y > 400 ? "MAX" : "MIN" };
    }
    const system2 = n.children.findIndex((x) => x.id === "741:681");
    n.insertChild(system2 < 0 ? n.children.length : system2, content);
    content.layoutSizingHorizontal = "FILL";
    content.layoutSizingVertical = "FILL";
    if (!top.removed && top.children.length === 0) top.remove();
    if (!list2.children.length || list2.width < 350 || pane.height < 550) throw Error("Проверь отступы в «Библиотеке»");
  }
  function newDeck(page, width, height, name) {
    const where = pageOrigin(page), n = frame(name, width, height);
    page.appendChild(n);
    n.x = where.x;
    n.y = where.y;
    n.itemSpacing = 64;
    n.layoutSizingVertical = "HUG";
    n.layoutSizingHorizontal = "HUG";
    return n;
  }
  function moveInto(n, src) {
    const designRoot = src.children[0];
    if (!designRoot || designRoot.type !== "FRAME" || designRoot.name !== marker) throw Error("Нет готового макета");
    const pw = n.width, ph = n.height;
    const oldH = n.layoutSizingHorizontal, oldV = n.layoutSizingVertical;
    for (const child of n.children.slice()) child.remove();
    n.layoutMode = "VERTICAL";
    n.resize(pw, ph);
    n.layoutSizingHorizontal = oldH === "FILL" ? "FILL" : "FIXED";
    n.layoutSizingVertical = oldV === "FILL" ? "FILL" : "FIXED";
    n.itemSpacing = n.paddingTop = n.paddingBottom = n.paddingLeft = n.paddingRight = 0;
    n.primaryAxisAlignItems = "MIN";
    n.counterAxisAlignItems = "MIN";
    n.clipsContent = true;
    n.fills = [PAINT("#FFFFFF")];
    n.appendChild(designRoot);
    designRoot.layoutSizingHorizontal = "FILL";
    designRoot.layoutSizingVertical = "FILL";
    src.remove();
  }
  function restore(n, backup) {
    for (const child of n.children.slice()) child.remove();
    n.layoutMode = "NONE";
    n.resize(backup.width, backup.height);
    n.fills = backup.fills;
    n.clipsContent = backup.clipsContent;
    for (const c of backup.children) {
      const copy = c.clone();
      n.appendChild(copy);
      copy.x = c.x;
      copy.y = c.y;
    }
  }
  function defaultPage(inventory) {
    var _a;
    return inventory.loaded.find((p) => p.id === "585:901" && p.name === "Черновики") || ((_a = inventory.all.find((e) => e.index <= 12)) == null ? void 0 : _a.page) || figma.currentPage;
  }
  function missing(inventory) {
    return names.map((_, i) => i + 1).filter((i) => !inventory.all.some((e) => e.index === i));
  }
  async function execute(inventory, selected, complete) {
    const entries = inventory.all.filter((e) => !e.done && selected.has(e.node.id));
    const add = complete ? missing(inventory) : [];
    if (!entries.length && !add.length) return { edited: 0, added: 0, issues: [], targets: [] };
    const issues = [], archive = /* @__PURE__ */ new Map();
    const destination = defaultPage(inventory);
    const targets = [];
    const updates = entries.filter((e) => e.index < 13);
    const built = /* @__PURE__ */ new Map();
    await preload([]);
    const unavailable = /* @__PURE__ */ new Set();
    for (const e of entries) {
      try {
        await preload([e.node]);
      } catch (_err) {
        unavailable.add(e.node.id);
        issues.push(e.node.name + " — недоступен один из шрифтов исходника. Экран пропущен.");
      }
    }
    let kit, stage;
    const additions = [];
    if (updates.length || add.length) {
      try {
        stage = frame(stageName, 402, 874);
        destination.appendChild(stage);
        stage.visible = false;
        stage.layoutSizingVertical = "HUG";
        kit = newDeck(destination, 370, 100, kitName);
        kit.fills = [PAINT("#ECEEEF")];
        kit.paddingTop = kit.paddingBottom = kit.paddingLeft = kit.paddingRight = 32;
        kit.itemSpacing = 20;
        kit.cornerRadius = 24;
        const factory = renderer(kit);
        for (const e of updates) if (!unavailable.has(e.node.id)) built.set(e, factory.build(stage, e.index));
        for (const i of add) additions.push(factory.build(stage, i));
      } catch (err2) {
        if (stage && !stage.removed) stage.remove();
        if (kit && !kit.removed) kit.remove();
        throw err2;
      }
    }
    function backup(e) {
      let a = archive.get(e.page);
      if (!a) {
        a = newDeck(e.page, 402, 874, archiveName);
        a.visible = false;
        a.itemSpacing = 24;
        archive.set(e.page, a);
      }
      const copy = e.node.clone();
      a.appendChild(copy);
      copy.layoutPositioning = "AUTO";
      copy.layoutSizingHorizontal = "FIXED";
      copy.layoutSizingVertical = "FIXED";
      copy.name = e.node.name;
      return copy;
    }
    for (const e of entries) {
      if (unavailable.has(e.node.id)) continue;
      let b;
      let started = false;
      const n = e.node;
      try {
        if (n.removed || !n.parent || n.children.some((c) => isScreen(c.name))) throw Error("Уже изменён");
        const ready = built.get(e);
        if (!ready && e.index !== 13) throw Error("Нет макета");
        if (e.index === 13 && n.type === "FRAME" && !projectParts(n)) throw Error("Изменилась структура");
        b = backup(e);
        if (n.type === "FRAME") {
          started = true;
          if (e.index === 13) upgradeLibrary(n);
          else moveInto(n, ready);
          targets.push({ page: e.page, node: n });
        } else if (ready) {
          const host = n.parent, at = host.children.indexOf(n), x = n.x, y = n.y;
          const auto = host.type === "FRAME" && host.layoutMode !== "NONE" && n.layoutPositioning !== "ABSOLUTE";
          if (at < 0) throw Error("Не найдена группа");
          ready.name = n.name;
          host.insertChild(at, ready);
          if (!auto) {
            if (host.type === "FRAME" && host.layoutMode !== "NONE") ready.layoutPositioning = "ABSOLUTE";
            ready.x = x;
            ready.y = y;
          }
          n.remove();
          targets.push({ page: e.page, node: ready });
        }
      } catch (err2) {
        if (started && (b == null ? void 0 : b.type) === "FRAME" && n.type === "FRAME" && !n.removed) restore(n, b);
        issues.push(n.name + " — " + String(err2));
      }
    }
    const edited = targets.length;
    if (additions.length) {
      const grid = newDeck(destination, 402, 874, shelf);
      let row = null;
      additions.forEach((root, j) => {
        if (j % 3 === 0 || !row) {
          row = frame("Ряд " + (1 + Math.floor(j / 3)), 402, 874, "H");
          grid.appendChild(row);
          row.layoutSizingHorizontal = "HUG";
          row.itemSpacing = 72;
        }
        row.appendChild(root);
        targets.push({ page: destination, node: root });
      });
    }
    if (stage && !stage.removed) stage.remove();
    if (!targets.length && kit && !kit.removed) kit.remove();
    const first = targets.find((q) => q.page === figma.currentPage) || targets[0];
    if (first) {
      try {
        if (first.page !== figma.currentPage) await figma.setCurrentPageAsync(first.page);
        const focus = targets.filter((t2) => t2.page === first.page).map((t2) => t2.node);
        figma.currentPage.selection = focus;
        figma.viewport.scrollAndZoomIntoView(focus);
      } catch (_err) {
        issues.push("Изменения внесены. Не удалось выделить экраны автоматически.");
      }
    }
    return { edited, added: additions.length, issues, targets };
  }

  // source/protocol.ts
  var fmt = "figma-ai-bridge/1";
  var guide = {
    format: fmt,
    example: { format: fmt, title: "Отступы", commands: [{ op: "set", target: "$selection", props: { layout: "VERTICAL", gap: 12, pad: [16, 16, 16, 16] } }] },
    ref: "Use node ID, $selection for one selected node on the active page, $page for the active page as parent, @key for a previously created object. Optional document must match the file name. Edits require the active page to match pageId when supplied. Import resolves IDs across the current file and creates frames on the active page regardless of pageId.",
    syntax: [
      "create {key,type,parent?,props} type FRAME|COMPONENT|TEXT|RECTANGLE|ELLIPSE. parent defaults to $page. For a text node set text. Default typeface Inter Regular.",
      'set {target,props,expect?} expect is an optional object checking old scalar values, e.g. {name:"Card",type:"FRAME",text:"Title"}.',
      "clone {target,key,parent?,props?} duplicates onto $page by default.",
      "move {target,parent,index?} reparent or reorder, index starts at 0. Cannot move pages, component sets, variants, or instance children.",
      "variants {key,name,items} combine 2+ newly created @component references under one parent. Name each like State=On or State=Off, then use @key for the set.",
      "instance {key,source,parent?,props?} source is a component, not a component set. Use props.values with exact property names on instances.",
      "link {target,to?,action?,trigger?,animation?,ms?,replace?} action NAVIGATE|CHANGE_TO|OVERLAY|SWAP|BACK|CLOSE, trigger ON_CLICK|ON_DRAG|ON_HOVER|ON_PRESS, animation INSTANT|SMART_ANIMATE|DISSOLVE, ms 10..5000. Omit to and animation for BACK/CLOSE. replace:true only to overwrite the same trigger."
    ],
    props: {
      geometry: "name, x, y (free or absolute), width, height, radius, opacity 0..1, visible, fill or stroke (#RRGGBB or null), strokeWidth, clip",
      layout: "layout HORIZONTAL|VERTICAL|NONE, gap, pad [top,right,bottom,left], align MIN|CENTER|MAX, justify MIN|CENTER|MAX|SPACE_BETWEEN, widthMode and heightMode FIXED|HUG|FILL, position AUTO|ABSOLUTE (in Auto Layout only)",
      text: "text, font {family,style}, fontSize, lineHeight (px), letterSpacing (px), textAlign LEFT|CENTER|RIGHT|JUSTIFIED, autoResize NONE|HEIGHT|WIDTH_AND_HEIGHT, maxLines (integer or null)",
      instance: "values {exact property name: string or boolean}"
    },
    limits: "1..500 commands. No arbitrary code, deletion or networking. Edits operate on one page. Import applies changes to copies. New root nodes are placed to the right if x and y omitted. Export describes structure and appearance, not an importable copy."
  };
  var example = { format: fmt, title: "Переключатель «Связанные записи»", commands: [
    { op: "create", type: "FRAME", key: "board", props: { name: "Figma-AI-Bridge · Пример", width: 378, height: 292, layout: "VERTICAL", pad: [26, 24, 26, 24], gap: 22, fill: "#F4F4F5", radius: 26 } },
    { op: "create", type: "TEXT", key: "title", parent: "@board", props: { name: "Заголовок", text: "Связанные записи", fontSize: 23, font: { family: "Inter", style: "Semi Bold" }, fill: "#262628" } },
    { op: "create", type: "COMPONENT", key: "off", parent: "@board", props: { name: "Режим=Выкл", width: 62, height: 36, radius: 18, layout: "HORIZONTAL", pad: [4, 4, 4, 4], align: "CENTER", justify: "MIN", fill: "#A5A7AB" } },
    { op: "create", type: "ELLIPSE", key: "offDot", parent: "@off", props: { name: "Ползунок", width: 28, height: 28, fill: "#FFFFFF" } },
    { op: "create", type: "COMPONENT", key: "on", parent: "@board", props: { name: "Режим=Вкл", width: 62, height: 36, radius: 18, layout: "HORIZONTAL", pad: [4, 4, 4, 4], align: "CENTER", justify: "MAX", fill: "#53C45E" } },
    { op: "create", type: "ELLIPSE", key: "onDot", parent: "@on", props: { name: "Ползунок", width: 28, height: 28, fill: "#FFFFFF" } },
    { op: "variants", key: "switch", name: "Переключатель", items: ["@off", "@on"] },
    { op: "set", target: "@switch", props: { layout: "HORIZONTAL", width: 330, height: 78, pad: [20, 18, 20, 18], gap: 20, align: "CENTER", fill: "#FFFFFF", radius: 16 } },
    { op: "link", target: "@off", to: "@on", action: "CHANGE_TO", animation: "SMART_ANIMATE", ms: 200 },
    { op: "link", target: "@on", to: "@off", action: "CHANGE_TO", animation: "SMART_ANIMATE", ms: 200 },
    { op: "create", type: "FRAME", key: "row", parent: "@board", props: { name: "Настройка", layout: "HORIZONTAL", width: 330, height: 72, pad: [18, 16, 18, 16], gap: 14, align: "CENTER", fill: "#282829", radius: 16 } },
    { op: "create", type: "TEXT", key: "note", parent: "@row", props: { name: "Подпись", text: "Показать связи", fontSize: 17, fill: "#FFFFFF", widthMode: "FILL", autoResize: "HEIGHT" } },
    { op: "instance", key: "demo", source: "@off", parent: "@row", props: { name: "Показать связи" } }
  ] };

  // source/export.ts
  var clean = (f) => f === figma.mixed ? "MIXED" : f;
  var fields2 = ["x", "y", "width", "height", "rotation", "opacity", "visible", "locked", "layoutMode", "layoutPositioning", "layoutSizingHorizontal", "layoutSizingVertical", "counterAxisAlignItems", "primaryAxisAlignItems", "layoutWrap", "itemSpacing", "paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "minWidth", "maxWidth", "minHeight", "maxHeight", "constraints", "clipsContent", "overflowDirection", "cornerRadius", "topLeftRadius", "bottomLeftRadius", "topRightRadius", "bottomRightRadius", "fills", "strokes", "strokeWeight", "strokeAlign", "effects", "fillStyleId", "strokeStyleId", "textStyleId", "effectStyleId", "boundVariables", "componentPropertyReferences", "variantProperties", "fontName", "fontSize", "textAlignHorizontal", "lineHeight", "letterSpacing", "textAutoResize", "textTruncation", "maxLines", "characters", "reactions"];
  var map = { characters: "text", fontName: "font", layoutMode: "layout", layoutSizingHorizontal: "widthMode", layoutSizingVertical: "heightMode", itemSpacing: "gap", cornerRadius: "radius", clipsContent: "clip", layoutPositioning: "position", textAlignHorizontal: "textAlign", textAutoResize: "autoResize", counterAxisAlignItems: "align", primaryAxisAlignItems: "justify" };
  function hex(c) {
    return "#" + [c.r, c.g, c.b].map((n) => Math.round(n * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
  }
  function paints(v2) {
    return v2.map((q) => {
      var _a;
      return q.type === "SOLID" ? { color: hex(q.color), opacity: (_a = q.opacity) != null ? _a : 1, visible: q.visible !== false, blendMode: q.blendMode } : q.type === "IMAGE" ? { type: "IMAGE", scaleMode: q.scaleMode, opacity: q.opacity } : q;
    });
  }
  function info(n, full = false) {
    var _a, _b;
    const result = { id: n.id, type: n.type, name: n.name, parentId: (_a = n.parent) == null ? void 0 : _a.id };
    if (n.type === "PAGE" || n.type === "DOCUMENT") return result;
    const node = n;
    for (const field of fields2) {
      if (!(field in node)) continue;
      let value = clean(node[field]);
      if (value === void 0 || value === null || value === "" || Array.isArray(value) && value.length === 0) continue;
      if (typeof value === "number") value = Math.round(value * 1e3) / 1e3;
      if ((field === "fills" || field === "strokes") && Array.isArray(value)) value = paints(value);
      if (field === "visible" && value === true || field === "locked" && value === false || field === "opacity" && value === 1 || field === "rotation" && value === 0) continue;
      if (field === "boundVariables" || field === "componentPropertyReferences") {
        if (Object.keys(value).length === 0) continue;
      }
      if (field.endsWith("Radius") && field !== "cornerRadius" && node.cornerRadius !== figma.mixed) continue;
      if (field === "layoutMode" && value === "NONE") continue;
      if (!node.layoutMode || node.layoutMode === "NONE") {
        if (field.startsWith("padding") || ["layoutWrap", "itemSpacing", "counterAxisAlignItems", "primaryAxisAlignItems"].includes(field)) continue;
      }
      result[map[field] || field] = value;
    }
    if (n.type === "INSTANCE") result.values = n.componentProperties;
    if (n.type === "COMPONENT_SET" || n.type === "COMPONENT" && ((_b = n.parent) == null ? void 0 : _b.type) !== "COMPONENT_SET") result.definitions = n.componentPropertyDefinitions;
    if (full && n.type === "TEXT" && n.characters.length && [n.fontName, n.fontSize, n.fills, n.lineHeight, n.letterSpacing].includes(figma.mixed)) {
      result.runs = n.getStyledTextSegments(["fontName", "fontSize", "lineHeight", "letterSpacing", "fills"]);
    }
    return result;
  }
  function pageFor(n) {
    let p = n;
    while (p && p.type !== "PAGE") p = p.parent;
    return p;
  }
  function selection() {
    var _a;
    const a = figma.currentPage.selection;
    return { page: figma.currentPage.name, pageId: figma.currentPage.id, count: a.length, first: ((_a = a[0]) == null ? void 0 : _a.name) || "", one: a.length === 1 ? a[0].id : null };
  }
  async function exportTree(scope, hidden) {
    const active = figma.currentPage;
    const pages = scope === "file" ? figma.root.children.filter((p) => !p.isPageDivider) : [active];
    const selected = active.selection.slice();
    if (scope === "selection" && !selected.length) throw Error("Сначала выдели фрейм или слой в Figma.");
    let count = 0, total = 0;
    const warnings = [];
    const output = { format: "figma-ai-bridge/snapshot-1", document: figma.root.name, activePageId: active.id, scope, includeHidden: hidden, commandGuide: guide, pages: [], warnings };
    async function walk(n, depth) {
      var _a;
      if (++count > 25e3 || depth > 120) throw Error("Слишком много слоёв. Выгрузи одну страницу или несколько выбранных фреймов.");
      let obj2;
      try {
        obj2 = info(n, true);
      } catch (e) {
        obj2 = { id: n.id, name: n.name, type: n.type };
        warnings.push("Частичные свойства " + n.id + " · " + String(e));
      }
      if (n.type === "INSTANCE") try {
        const m = await n.getMainComponentAsync();
        if (m) obj2.main = { id: m.id, name: m.name, setId: ((_a = m.parent) == null ? void 0 : _a.type) === "COMPONENT_SET" ? m.parent.id : void 0, remote: m.remote };
      } catch (_e) {
        warnings.push("Не удалось прочитать источник " + n.id);
      }
      total += JSON.stringify(obj2).length;
      if (total > 18e6) throw Error("Выгрузка слишком большая. Выдели часть макета и повтори экспорт.");
      if ("children" in n) {
        obj2.children = [];
        for (const child of n.children) if (hidden || child.visible) obj2.children.push(await walk(child, depth + 1));
      }
      return obj2;
    }
    for (const p of pages) {
      await p.loadAsync();
      const roots = scope === "selection" ? selected : p.children.filter((n) => hidden || n.visible);
      const part = { name: p.name, id: p.id, roots: [] };
      for (const root of roots) part.roots.push(await walk(root, 0));
      output.pages.push(part);
    }
    output.nodeCount = count;
    return { json: JSON.stringify(output), count, warnings: warnings.length };
  }

  // source/import.ts
  function importSources(view) {
    var _a;
    const roots = /* @__PURE__ */ new Map();
    function include(key) {
      const node = view.ids.get(key);
      if (!node || node.type === "PAGE") return;
      let root = node;
      while (root.parent && root.parent.type !== "SECTION" && root.parent.type !== "PAGE" && root.parent.type !== "DOCUMENT") {
        root = root.parent;
      }
      if (root.type === "SECTION" || !("clone" in root)) throw Error("Для импорта выбери экран внутри секции.");
      roots.set(root.id, root);
    }
    for (const cmd of view.commands) {
      if (["set", "move", "link"].includes(cmd.op)) include(cmd.target);
      if (cmd.op === "link" && cmd.to) {
        const target = view.ids.get(cmd.to);
        if (target && ((_a = pageFor(target)) == null ? void 0 : _a.id) !== view.page.id) include(cmd.to);
      }
      if (cmd.parent && cmd.parent !== "$page") include(cmd.parent);
    }
    return Array.from(roots.values());
  }
  function copyScreens(view, ids, made) {
    var _a;
    const copies = /* @__PURE__ */ new Map();
    const needed = new Set(Array.from(ids.values(), (n) => n.id));
    function pair(source, copy) {
      if (source.type !== copy.type) throw Error("Не удалось сопоставить слои копии.");
      if (needed.has(source.id)) copies.set(source.id, copy);
      if ("children" in source) {
        const from = source.children;
        if (!("children" in copy) || from.length !== copy.children.length) throw Error("Структура копии отличается от исходника.");
        const to = copy.children;
        for (let i = 0; i < from.length; i++) pair(from[i], to[i]);
      }
    }
    for (const root of view.sources) {
      const copy = root.clone();
      made.push(copy);
      if (((_a = copy.parent) == null ? void 0 : _a.id) !== view.page.id) view.page.appendChild(copy);
      pair(root, copy);
      copy.name = view.title === "Изменения макета" ? root.name + " · Копия" : view.sources.length === 1 ? view.title : root.name + " · " + view.title;
    }
    for (const [key, n] of ids) {
      const copy = copies.get(n.id);
      if (copy) ids.set(key, copy);
    }
  }
  function checkNew(node, made) {
    let current = node;
    while (current && current.type !== "PAGE" && current.type !== "DOCUMENT") {
      if (made.some((n) => !n.removed && n.id === current.id)) return;
      current = current.parent;
    }
    throw Error("Импорт остановлен, чтобы сохранить оригинал «" + node.name + "».");
  }
  function placeFrames(view, made, start) {
    const roots = made.filter((n) => {
      var _a;
      return !n.removed && ((_a = n.parent) == null ? void 0 : _a.id) === view.page.id;
    });
    const frames = roots.filter((n) => n.type === "FRAME");
    const loose = roots.filter((n) => n.type !== "FRAME");
    if (loose.length) {
      const wrap = figma.createFrame();
      made.push(wrap);
      wrap.name = view.title;
      wrap.fills = [];
      wrap.clipsContent = false;
      const left = Math.min(...loose.map((n) => n.x)), top = Math.min(...loose.map((n) => n.y));
      const right = Math.max(...loose.map((n) => n.x + n.width)), bottom = Math.max(...loose.map((n) => n.y + n.height));
      wrap.resize(Math.max(1, right - left), Math.max(1, bottom - top));
      for (const node of loose) {
        const x2 = node.x - left, y2 = node.y - top;
        wrap.appendChild(node);
        node.x = x2;
        node.y = y2;
      }
      frames.push(wrap);
    }
    if (!frames.length) throw Error("В пакете нет фреймов для импорта.");
    let x = start.x, y = start.y, height = 0;
    frames.forEach((frame2, i) => {
      if (i && i % 3 === 0) {
        x = start.x;
        y += height + 100;
        height = 0;
      }
      frame2.x = x;
      frame2.y = y;
      x += frame2.width + 100;
      height = Math.max(height, frame2.height);
    });
  }

  // source/engine.ts
  var err = (m) => {
    throw new Error(m);
  };
  function str(v2, label, max = 256) {
    if (typeof v2 !== "string" || !v2.trim() || v2.length > max) err("Проверь поле " + label);
    return v2;
  }
  function obj(v2, label) {
    if (!v2 || typeof v2 !== "object" || Array.isArray(v2)) err("Нужен объект " + label);
    return v2;
  }
  function allowed(v2, keys2) {
    for (const k of Object.keys(v2)) if (!keys2.includes(k)) err("Неизвестное поле «" + k + "»");
  }
  function num(v2, k, min, max, whole = false) {
    if (typeof v2 !== "number" || !Number.isFinite(v2) || v2 < min || v2 > max || whole && !Number.isInteger(v2)) err("Неверное значение " + k + " (" + min + "…" + max + ")");
  }
  function one2(v2, opts, label) {
    if (typeof v2 !== "string" || !opts.includes(v2)) err("Проверь " + label + ". Разрешены " + opts.join(", "));
  }
  var keysByOp = {
    create: ["key", "parent", "type", "props"],
    clone: ["key", "parent", "target", "props"],
    instance: ["key", "parent", "source", "props"],
    set: ["target", "props", "expect"],
    move: ["target", "parent", "index"],
    variants: ["key", "name", "items"],
    link: ["target", "to", "action", "trigger", "animation", "ms", "replace"]
  };
  var names2 = { create: "Создать", clone: "Дублировать", set: "Изменить", instance: "Экземпляр", move: "Перенести", variants: "Варианты", link: "Переход" };
  var kinds = ["FRAME", "COMPONENT", "TEXT", "ELLIPSE", "RECTANGLE"];
  var containers = ["PAGE", "SECTION", "FRAME", "COMPONENT"];
  var layouts = ["FRAME", "COMPONENT", "COMPONENT_SET"];
  var propEnums = {
    layout: ["NONE", "HORIZONTAL", "VERTICAL"],
    align: ["MIN", "CENTER", "MAX"],
    justify: ["MIN", "CENTER", "MAX", "SPACE_BETWEEN"],
    widthMode: ["FIXED", "FILL", "HUG"],
    heightMode: ["FIXED", "FILL", "HUG"],
    position: ["ABSOLUTE", "AUTO"],
    textAlign: ["LEFT", "RIGHT", "CENTER", "JUSTIFIED"],
    autoResize: ["NONE", "WIDTH_AND_HEIGHT", "HEIGHT"]
  };
  var nums = { opacity: [0, 1], x: [-1e6, 1e6], y: [-1e6, 1e6], width: [0.01, 1e5], height: [0.01, 1e5], radius: [0, 1e4], strokeWidth: [0, 200], gap: [-5e3, 1e4], fontSize: [1, 1500], letterSpacing: [-100, 500], lineHeight: [1, 3e3] };
  var propKeys = ["text", "font", "name", "fill", "stroke", "clip", "visible", "pad", "values", "maxLines", ...Object.keys(nums), ...Object.keys(propEnums)];
  function hasAuto(n) {
    return !!n && ["HORIZONTAL", "VERTICAL"].includes(n.mode || "");
  }
  function validateProps(p, n) {
    var _a, _b, _c;
    allowed(p, propKeys);
    const mode = (_a = p.layout) != null ? _a : n.mode;
    const auto = mode === "VERTICAL" || mode === "HORIZONTAL";
    const pos = (_b = p.position) != null ? _b : n.position;
    for (const [k, v2] of Object.entries(p)) {
      if (nums[k]) num(v2, k, nums[k][0], nums[k][1]);
      if (propEnums[k]) one2(v2, propEnums[k], k);
      if (["text", "font", "fontSize", "letterSpacing", "lineHeight", "maxLines", "autoResize", "textAlign"].includes(k) && n.type !== "TEXT") err(k + " относится к текстовому слою");
      if (["layout", "gap", "pad", "align", "justify", "clip"].includes(k) && !layouts.includes(n.type)) err("Контейнер " + n.type + " не поддерживает " + k);
      if (["gap", "pad", "align", "justify"].includes(k) && !auto) err("Для " + k + " сначала задай layout");
      if (k === "radius" && !["FRAME", "COMPONENT", "COMPONENT_SET", "RECTANGLE", "INSTANCE"].includes(n.type)) err("Скругление недоступно для " + n.type);
      if (k === "name") str(v2, k, 512);
      if (["GROUP", "SECTION", "SLICE"].includes(n.type) && !["x", "y", "visible", "opacity", "name", "width", "height"].includes(k)) err("Сначала выбери фрейм или слой внутри группы");
      if (["TEXT", "RECTANGLE", "ELLIPSE", "VECTOR", "LINE", "POLYGON", "STAR", "FRAME", "INSTANCE", "COMPONENT", "COMPONENT_SET", "SECTION", "SLICE", "GROUP"].indexOf(n.type) === -1) err("Неподдерживаемый тип слоя " + n.type);
      if (k === "text" && (typeof v2 !== "string" || v2.length > 1e5)) err("Нужен текст длиной до 100 000 символов");
      if (k === "maxLines" && v2 !== null) num(v2, k, 1, 1e3, true);
      if (k === "font") {
        allowed(obj(v2, k), ["family", "style"]);
        str(v2.family, "family");
        str(v2.style, "style");
      }
      if (["clip", "visible"].includes(k) && typeof v2 !== "boolean") err(k + " требует true или false");
      if (k === "fill" || k === "stroke") {
        if (v2 !== null && (typeof v2 !== "string" || !/^#[0-9a-f]{6}$/i.test(v2))) err("Нужен цвет #RRGGBB или null");
      }
      if (k === "pad") {
        if (!Array.isArray(v2) || v2.length !== 4) err("pad должен содержать 4 отступа");
        for (const a of v2) num(a, k, 0, 1e4);
      }
      if (k === "position" && !hasAuto(n.parent)) err("Для position нужен родитель с Auto Layout");
      if ((k === "x" || k === "y") && hasAuto(n.parent) && pos !== "ABSOLUTE") err("Внутри Auto Layout координаты требуют position ABSOLUTE");
      if (k === "widthMode" || k === "heightMode") {
        if (v2 === "FILL" && (!hasAuto(n.parent) || pos === "ABSOLUTE")) err("Для FILL нужен родитель с Auto Layout и обычное позиционирование");
        if (v2 === "HUG" && !auto && !(n.type === "TEXT" && hasAuto(n.parent))) err("HUG требует Auto Layout");
      }
      if (k === "values") {
        if (n.type !== "INSTANCE") err("values доступны только экземпляру");
        for (const [a, b] of Object.entries(obj(v2, k))) {
          if (!a || ["__proto__", "constructor", "prototype"].includes(a) || !["string", "boolean"].includes(typeof b)) err("Неверное свойство экземпляра " + a);
          if (((_c = n.node) == null ? void 0 : _c.type) === "INSTANCE" && !Object.prototype.hasOwnProperty.call(n.node.componentProperties, a)) err("Не найдено свойство экземпляра " + a);
        }
      }
      if (n.hasInstance && !["text", "font", "fontSize", "letterSpacing", "textAlign", "fill", "opacity", "visible", "values", "lineHeight"].includes(k)) err("Вложенный слой экземпляра. Измени основной компонент.");
    }
    n.mode = mode;
    n.position = pos;
  }
  var labels = { name: "Название", text: "Текст", font: "Шрифт", fontSize: "Кегль", lineHeight: "Высота строки", letterSpacing: "Трекинг", maxLines: "Строк", width: "Ширина", height: "Высота", radius: "Радиус", gap: "Интервал", pad: "Отступы", fill: "Заливка", stroke: "Обводка", strokeWidth: "Толщина", layout: "Auto Layout", align: "По поперечной оси", justify: "По главной оси", position: "Позиция", widthMode: "Ширина", heightMode: "Высота", visible: "Видимость", opacity: "Непрозрачность", clip: "Обрезка", textAlign: "Выравнивание", autoResize: "Размер текста", values: "Свойства" };
  var terms = { HORIZONTAL: "по горизонтали", VERTICAL: "по вертикали", MIN: "начало", MAX: "конец", CENTER: "центр", SPACE_BETWEEN: "распределить", ON_CLICK: "Нажатие", ON_HOVER: "Наведение", ON_PRESS: "Удержание", ON_DRAG: "Перетаскивание", CHANGE_TO: "сменить вариант", NAVIGATE: "перейти", BACK: "назад", CLOSE: "закрыть", SWAP: "заменить", OVERLAY: "наложение", SMART_ANIMATE: "Smart Animate", INSTANT: "мгновенно", DISSOLVE: "плавно" };
  var term = (v2) => Object.prototype.hasOwnProperty.call(terms, v2) ? terms[v2] : v2;
  function readable(k, v2) {
    if (v2 === null) return "нет";
    if (typeof v2 === "boolean") return v2 ? "да" : "нет";
    if (typeof v2 === "number") return k === "opacity" ? Math.round(v2 * 100) + "%" : String(v2);
    if (typeof v2 === "string") return ["name", "text"].includes(k) ? "«" + v2 + "»" : term(v2);
    if (k === "font" && v2.family) return v2.family + " " + v2.style;
    if (k === "pad") return v2.join(" / ");
    if (v2.unit) return v2.value === void 0 ? v2.unit : v2.value + (v2.unit === "PERCENT" ? "%" : "");
    return JSON.stringify(v2);
  }
  function describe(p, old) {
    const result = [];
    if (!old && p.width && p.height) result.push(p.width + " × " + p.height);
    for (const [k, v2] of Object.entries(p)) {
      if (!old && (k === "name" || p.width && p.height && (k === "width" || k === "height"))) continue;
      let before = old == null ? void 0 : old[k];
      if (old && k === "pad" && old.paddingTop !== void 0) before = [old.paddingTop, old.paddingRight, old.paddingBottom, old.paddingLeft];
      if (old && (k === "fill" || k === "stroke")) {
        const paints2 = old[k + "s"];
        if ((paints2 == null ? void 0 : paints2.length) === 1 && paints2[0].color) before = paints2[0].color;
      }
      const a = before === void 0 ? "" : readable(k, before) + " → ";
      result.push((labels[k] || k) + " " + a + readable(k, v2));
    }
    return result.join("  ·  ");
  }
  function refFromNode(node, seen) {
    const cached = seen.get(node.id);
    if (cached) return cached;
    const parent = node.parent && node.parent.type !== "DOCUMENT" ? refFromNode(node.parent, seen) : void 0;
    const r = { id: node.id, node, name: node.name, type: node.type, parent, mode: "layoutMode" in node ? node.layoutMode : void 0, position: "layoutPositioning" in node ? node.layoutPositioning : void 0, hasInstance: (parent == null ? void 0 : parent.type) === "INSTANCE" || !!(parent == null ? void 0 : parent.hasInstance) };
    seen.set(node.id, r);
    return r;
  }
  function readPlan(raw) {
    if (typeof raw !== "string" || raw.length > 2e6) err("Размер команды превышает 2 млн символов");
    let data;
    try {
      data = JSON.parse(raw.trim().replace(/^\x60\x60\x60(?:json)?\s*/i, "").replace(/\x60\x60\x60$/, ""));
    } catch (_e) {
      return err("Не удалось прочитать JSON. Вставь весь блок команды или открой файл .json.");
    }
    if (["figma-ai-bridge/snapshot-1", "con.text/snapshot-1"].includes(data == null ? void 0 : data.format)) err("Это экспорт для анализа. Пришли его в чат и загрузи полученные команды.");
    allowed(obj(data, "пакета"), ["format", "title", "document", "pageId", "commands"]);
    if (data.format !== fmt && data.format !== "con.text/1") err("Ожидается формат " + fmt);
    if (data.title !== void 0) str(data.title, "title", 180);
    if (!Array.isArray(data.commands) || data.commands.length < 1 || data.commands.length > 500) err("В пакете должно быть от 1 до 500 команд");
    return data;
  }
  function validateLink(c, src, dest) {
    var _a, _b, _c, _d;
    const trigger = (_a = c.trigger) != null ? _a : "ON_CLICK", action = (_b = c.action) != null ? _b : "NAVIGATE";
    one2(trigger, ["ON_CLICK", "ON_DRAG", "ON_HOVER", "ON_PRESS"], "trigger");
    one2(action, ["NAVIGATE", "CHANGE_TO", "OVERLAY", "SWAP", "BACK", "CLOSE"], "action");
    if (c.replace !== void 0 && typeof c.replace !== "boolean") err("replace должно быть логическим");
    if (c.ms !== void 0) num(c.ms, "ms", 10, 5e3);
    if (c.animation !== void 0) one2(c.animation, ["SMART_ANIMATE", "DISSOLVE", "INSTANT"], "animation");
    if (action === "BACK" || action === "CLOSE") {
      if (dest || c.animation || c.ms) err("Для возврата и закрытия убери to, animation и ms");
    } else if (!dest || !["COMPONENT", "FRAME", "INSTANCE"].includes(dest.type)) err("Нужна цель перехода to");
    if (action === "CHANGE_TO") {
      let host = src;
      while (host && host.type !== "COMPONENT") host = host.parent;
      if (!host || ((_c = host.parent) == null ? void 0 : _c.type) !== "COMPONENT_SET" || !dest || dest.type !== "COMPONENT" || ((_d = dest.parent) == null ? void 0 : _d.id) !== host.parent.id || dest.id === host.id) err("Для CHANGE_TO нужны разные варианты одного компонента");
    }
    if (src.node && !("setReactionsAsync" in src.node)) err("Этот слой не поддерживает переходы");
  }
  async function plan(raw, importing = false) {
    var _a, _b, _c;
    const d = readPlan(raw), page = figma.currentPage;
    if (d.document !== void 0 && d.document !== figma.root.name) err("Этот пакет для другого файла. Открой «" + String(d.document) + "».");
    if (!importing && d.pageId !== void 0 && d.pageId !== page.id) err("Открой страницу с ID " + String(d.pageId));
    const sourcePages = /* @__PURE__ */ new Map();
    const seen = /* @__PURE__ */ new Map(), ids = /* @__PURE__ */ new Map(), refs = /* @__PURE__ */ new Map(), fonts2 = /* @__PURE__ */ new Map();
    const snapshots = [], rows = [], triggers = /* @__PURE__ */ new Set();
    const pageRef = refFromNode(page, seen);
    const remember = (ff) => fonts2.set(ff.family + "\0" + ff.style, ff);
    function loadText(node) {
      if (node.characters.length) node.getRangeAllFontNames(0, node.characters.length).forEach(remember);
      else if (node.fontName !== figma.mixed) remember(node.fontName);
    }
    async function resolve(ref, canPage = false) {
      var _a2;
      str(ref, "ссылки");
      if (ref === "$page" && canPage) return pageRef;
      if (ref.startsWith("@")) return (_a2 = refs.get(ref)) != null ? _a2 : err("Не определена ссылка " + ref);
      const hit = ids.get(ref);
      if (hit) return refFromNode(hit, seen);
      if (ref === "$selection" && page.selection.length !== 1) err("Выдели ровно один слой.");
      if (ref !== "$selection" && !/^[I0-9:;.-]+$/.test(ref)) err("Укажи ID слоя, $selection или @ключ");
      const n = ref === "$selection" ? page.selection[0] : await figma.getNodeByIdAsync(ref);
      if (!n || n.type === "PAGE" || n.type === "DOCUMENT" || n.removed) return err("Слой " + ref + " не найден" + (importing ? " в этом файле. Проверь исходный файл и ID слоя." : ""));
      const owner = pageFor(n);
      if (!owner) return err("Не найдена страница слоя " + ref);
      if (!importing && owner.id !== page.id) err("Слой «" + n.name + "» на другой странице");
      if (importing && !sourcePages.has(owner.id)) {
        if (owner.id !== page.id) await owner.loadAsync();
        sourcePages.set(owner.id, owner.name);
      }
      ids.set(ref, n);
      const state2 = info(n);
      if ("children" in n) state2.childIds = n.children.map((child) => child.id);
      if (n.parent) state2.parent = info(n.parent);
      snapshots.push(state2);
      if (n.type === "TEXT") loadText(n);
      return refFromNode(n, seen);
    }
    function editable(r) {
      let a = r;
      while (a) {
        if (a.node && "locked" in a.node && a.node.locked) err("Заблокирован слой «" + a.name + "»");
        a = a.parent;
      }
    }
    async function holder(ref) {
      const n = await resolve(ref != null ? ref : "$page", true);
      if (!containers.includes(n.type) || n.hasInstance) err("Слой «" + n.name + "» не принимает вложенные элементы");
      editable(n);
      return n;
    }
    const commands = d.commands;
    for (let i = 0; i < commands.length; i++) {
      try {
        const c = obj(commands[i], "команды"), op = str(c.op, "op");
        if (!Object.prototype.hasOwnProperty.call(keysByOp, op)) err("Неизвестная команда " + op);
        allowed(c, ["op", ...keysByOp[op]]);
        if (importing && c.parent && c.parent !== "$page" && (await resolve(c.parent)).type === "SECTION") c.parent = "$page";
        const create = ["create", "clone", "instance", "variants"].includes(op);
        let r, detail = "", base = "";
        if (create) {
          str(c.key, "key", 80);
          if (!/^[A-Za-z][A-Za-z\d_-]*$/.test(c.key) || refs.has("@" + c.key)) err("Нужен уникальный латинский key");
          const id = "@" + c.key;
          if (op === "variants") {
            str(c.name, "name");
            if (!Array.isArray(c.items) || c.items.length < 2 || new Set(c.items).size !== c.items.length) err("Укажи минимум два разных варианта");
            const items = c.items.map((key) => {
              var _a2;
              return (_a2 = refs.get(key)) != null ? _a2 : err("Вариант должен быть создан в этом пакете");
            });
            if (items.some((t2) => {
              var _a2, _b2, _c2;
              return t2.type !== "COMPONENT" || ((_a2 = t2.parent) == null ? void 0 : _a2.id) !== ((_b2 = items[0].parent) == null ? void 0 : _b2.id) || ((_c2 = t2.parent) == null ? void 0 : _c2.type) === "COMPONENT_SET" || !t2.name.includes("=");
            }) || new Set(items.map((x) => x.name)).size !== items.length) err("Нужны разные компоненты одного родителя с именами вида Режим=Вкл");
            r = { name: c.name, id, type: "COMPONENT_SET", parent: items[0].parent };
            for (const item of items) item.parent = r;
            detail = items.map((x) => x.name).join(" · ");
          } else {
            const parent = await holder(c.parent);
            const src = op === "create" ? void 0 : await resolve(op === "instance" ? c.source : c.target);
            if (op === "create") one2(c.type, kinds, "type");
            if (op === "instance" && (src == null ? void 0 : src.type) !== "COMPONENT") err("source должен указывать на компонент");
            if (op === "clone" && src && (src.hasInstance || !kinds.concat(["GROUP", "INSTANCE", "VECTOR"]).includes(src.type))) err("Нельзя клонировать этот слой");
            const type = op === "create" ? c.type : op === "instance" ? "INSTANCE" : src.type;
            r = { id, type, name: ((_a = c.props) == null ? void 0 : _a.name) || (src == null ? void 0 : src.name) || c.key, parent, mode: (src == null ? void 0 : src.mode) || "NONE" };
            let a = parent;
            while (a) {
              if (a.id === (src == null ? void 0 : src.id)) err("Нельзя вложить объект в себя");
              a = a.parent;
            }
            if (type === "TEXT" && op === "create") remember({ family: "Inter", style: "Regular" });
            if ((src == null ? void 0 : src.node) && "findAllWithCriteria" in src.node) src.node.findAllWithCriteria({ types: ["TEXT"] }).forEach(loadText);
            base = (src ? "Из «" + src.name + "» · " : "") + "В «" + parent.name + "»";
          }
          refs.set(id, r);
        } else {
          r = await resolve(c.target);
          editable(r);
          if (op === "set") {
            if (c.expect !== void 0) {
              const old = r.node ? info(r.node) : { name: r.name, type: r.type };
              for (const [k, v2] of Object.entries(obj(c.expect, "expect"))) if (old[k] !== v2) err("Слой «" + r.name + "» изменился. Проверь " + k);
            }
          } else if (op === "move") {
            if (c.parent === void 0) err("Укажи parent");
            const parent = await holder(c.parent);
            if (((_b = r.parent) == null ? void 0 : _b.type) === "COMPONENT_SET" || r.hasInstance || r.type === "COMPONENT_SET" || r.type === "SECTION") err("Нельзя перенести этот слой");
            if (c.index !== void 0) num(c.index, "index", 0, 5e5, true);
            let a = parent;
            while (a) {
              if (a.id === r.id) err("Нельзя вложить слой в самого себя");
              a = a.parent;
            }
            r.parent = parent;
            r.position = "AUTO";
            detail = "В «" + parent.name + "»" + (c.index !== void 0 ? " · № " + (c.index + 1) : "");
          } else {
            const dest = c.to !== void 0 ? await resolve(c.to) : void 0;
            validateLink(c, r, dest);
            const tr = c.trigger || "ON_CLICK", tk = r.id + " / " + tr;
            if (triggers.has(tk)) err("Повтор перехода с тем же триггером");
            triggers.add(tk);
            if (r.node && "reactions" in r.node && r.node.reactions.some((a) => {
              var _a2;
              return ((_a2 = a.trigger) == null ? void 0 : _a2.type) === tr;
            }) && !c.replace) err("У слоя уже есть такой переход. Для замены нужен replace: true");
            detail = (c.replace ? "Замена · " : "") + term(tr) + " → " + term(c.action || "NAVIGATE") + (dest ? " «" + dest.name + "» · " + term(c.animation || "DISSOLVE") + (c.animation === "INSTANT" ? "" : " " + (c.ms || 200) + " мс") : "");
          }
        }
        if (c.props !== void 0 || op === "set" || op === "create") {
          const p = obj(c.props, "props");
          if (!Object.keys(p).length && op === "set") err("Пустой набор изменений");
          validateProps(p, r);
          if (p.font) remember(p.font);
          if (r.type === "INSTANCE" && ((_c = r.node) == null ? void 0 : _c.type) === "INSTANCE" && p.values) r.node.findAllWithCriteria({ types: ["TEXT"] }).forEach(loadText);
          detail = [base, describe(p, op === "set" ? r.node ? info(r.node) : {} : void 0)].filter(Boolean).join(" · ");
        }
        rows.push({ name: r.name, action: names2[op], ref: r.id, detail: detail || base });
      } catch (e) {
        err("Шаг " + (i + 1) + ". " + (e instanceof Error ? e.message : String(e)));
      }
    }
    const signature = JSON.stringify([page.id, figma.root.name, page.selection.map((x) => x.id), snapshots, rows]);
    const view = { rows, title: d.title || "Изменения макета", signature, ids, commands, fonts: Array.from(fonts2.values()), page };
    if (importing) {
      if (figma.currentPage.id !== page.id) err("Страница изменилась. Проверь импорт ещё раз.");
      view.sources = importSources(view);
      view.sourcePages = Array.from(sourcePages.values());
      view.signature += JSON.stringify([page.name, Array.from(sourcePages.entries()), view.sources.map((n) => {
        var _a2;
        return [n.id, n.name, (_a2 = n.parent) == null ? void 0 : _a2.id, n.width, n.height];
      })]);
    }
    return view;
  }
  async function fontsFor(view) {
    for (const f of view.fonts) {
      try {
        await figma.loadFontAsync(f);
      } catch (_e) {
        err("Нет шрифта " + f.family + " " + f.style + ". Изменения не применены.");
      }
    }
  }
  function properties(n, p) {
    var _a, _b;
    const a = n;
    if (p.name !== void 0) n.name = p.name;
    if (p.layout !== void 0 && a.layoutMode !== p.layout) {
      const w = n.width, h2 = n.height;
      a.layoutMode = p.layout;
      if (p.layout !== "NONE") {
        a.resize(Math.max(0.01, w), Math.max(0.01, h2));
        a.layoutSizingHorizontal = "FIXED";
        a.layoutSizingVertical = "FIXED";
      }
    }
    if (p.position !== void 0) a.layoutPositioning = p.position;
    if (p.width !== void 0 || p.height !== void 0) {
      const wm = a.layoutSizingHorizontal, hm = a.layoutSizingVertical;
      a.resize((_a = p.width) != null ? _a : Math.max(0.01, n.width), (_b = p.height) != null ? _b : Math.max(0.01, n.height));
      if (p.width === void 0 && wm && wm !== "FIXED") a.layoutSizingHorizontal = wm;
      if (p.height === void 0 && hm && hm !== "FIXED") a.layoutSizingVertical = hm;
    }
    if (p.pad) [a.paddingTop, a.paddingRight, a.paddingBottom, a.paddingLeft] = p.pad;
    for (const [k, v2] of [["gap", "itemSpacing"], ["align", "counterAxisAlignItems"], ["justify", "primaryAxisAlignItems"], ["x", "x"], ["y", "y"], ["radius", "cornerRadius"], ["strokeWidth", "strokeWeight"], ["opacity", "opacity"], ["clip", "clipsContent"], ["visible", "visible"]]) {
      if (p[k] !== void 0) a[v2] = p[k];
    }
    if (n.type === "TEXT") {
      if (p.font) n.fontName = p.font;
      if (p.fontSize !== void 0) n.fontSize = p.fontSize;
      if (p.text !== void 0) n.characters = p.text;
      if (p.lineHeight !== void 0) n.lineHeight = { unit: "PIXELS", value: p.lineHeight };
      if (p.letterSpacing !== void 0) n.letterSpacing = { unit: "PIXELS", value: p.letterSpacing };
      if (p.textAlign) n.textAlignHorizontal = p.textAlign;
      if (p.autoResize === "HEIGHT" || !p.autoResize && (p.widthMode === "FILL" || p.width !== void 0) && n.textAutoResize === "WIDTH_AND_HEIGHT") {
        n.textAutoResize = "HEIGHT";
        n.resize(Math.max(n.width, 1), Math.max(n.height, 1));
        n.textAutoResize = "HEIGHT";
      } else if (p.autoResize) n.textAutoResize = p.autoResize;
      if (p.maxLines !== void 0) {
        n.textTruncation = "ENDING";
        n.maxLines = p.maxLines;
        if (p.maxLines === null) n.textTruncation = "DISABLED";
      }
    }
    if (p.fill !== void 0) a.fills = p.fill ? [PAINT(p.fill)] : [];
    if (p.stroke !== void 0) a.strokes = p.stroke ? [PAINT(p.stroke)] : [];
    if (p.widthMode) a.layoutSizingHorizontal = p.widthMode;
    if (p.heightMode) a.layoutSizingVertical = p.heightMode;
    if (n.type === "INSTANCE" && p.values) n.setProperties(p.values);
  }
  function fresh(type) {
    switch (type) {
      case "FRAME":
        return figma.createFrame();
      case "COMPONENT":
        return figma.createComponent();
      case "TEXT":
        return figma.createText();
      case "RECTANGLE":
        return figma.createRectangle();
      case "ELLIPSE":
        return figma.createEllipse();
      default:
        return err("Тип слоя неизвестен");
    }
  }
  async function apply(view) {
    var _a, _b, _c, _d, _e, _f;
    if (view.page !== figma.currentPage && view.page.id !== figma.currentPage.id) err("Страница изменилась. Проверь команды ещё раз.");
    const ids = new Map(view.ids), made = [], changed = /* @__PURE__ */ new Set();
    const ref = (key) => {
      const n = ids.get(key);
      return !n || n.type === "PAGE" || n.removed ? err("Слой " + key + " недоступен") : n;
    };
    const host = (key) => {
      const p = !key || key === "$page" ? view.page : ref(key);
      if (!("appendChild" in p)) return err("Не удалось добавить слой");
      if (view.sources && p.type !== "PAGE") checkNew(p, made);
      return p;
    };
    function origin() {
      const nodes = figma.currentPage.children.filter((n) => view.sources || n.visible);
      if (!nodes.length) return { x: Math.round(figma.viewport.center.x - 190), y: Math.round(figma.viewport.center.y - 180) };
      return { x: Math.max(...nodes.map((n) => n.x + n.width)) + 100, y: Math.min(...nodes.map((n) => n.y)) };
    }
    const start = origin();
    let step = 0;
    figma.commitUndo();
    try {
      if (view.sources) copyScreens(view, ids, made);
      for (const c of view.commands) {
        step++;
        const p = c.props || {};
        if (view.sources && ["link", "move", "set"].includes(c.op)) {
          const target = ref(c.target);
          checkNew(target, made);
          if (c.op === "move" && !made.includes(target)) made.push(target);
        }
        if (c.op === "link") {
          const n = ref(c.target);
          if (!("setReactionsAsync" in n)) return err("Переход не поддерживается");
          const trigger = { type: c.trigger || "ON_CLICK" };
          const action = c.action || "NAVIGATE";
          const transition = c.animation === "INSTANT" ? null : { type: c.animation || "DISSOLVE", duration: ((_a = c.ms) != null ? _a : 200) / 1e3, easing: { type: "EASE_IN_AND_OUT" } };
          const actionData = action === "BACK" || action === "CLOSE" ? { type: action } : { type: "NODE", destinationId: ref(c.to).id, navigation: action, transition };
          const old = n.reactions.slice();
          if (!c.replace && old.some((a) => {
            var _a2;
            return ((_a2 = a.trigger) == null ? void 0 : _a2.type) === trigger.type;
          })) err("Триггер уже занят");
          const list2 = old.filter((item) => {
            var _a2;
            return ((_a2 = item.trigger) == null ? void 0 : _a2.type) !== trigger.type;
          });
          list2.push({ trigger, actions: [actionData] });
          await n.setReactionsAsync(list2);
          if (view.sources && figma.currentPage.id !== view.page.id) err("Страница изменилась. Проверь импорт ещё раз.");
          changed.add(n);
        } else if (c.op === "move") {
          const n = ref(c.target), dest = host(c.parent);
          if (c.index === void 0) dest.appendChild(n);
          else {
            if (c.index > dest.children.length) err("Индекс больше количества слоёв");
            dest.insertChild(c.index, n);
          }
          changed.add(n);
        } else if (c.op === "set") {
          const n = ref(c.target);
          properties(n, p);
          changed.add(n);
        } else if (c.op === "variants") {
          const parts = c.items.map((key) => ref(key));
          if (view.sources) parts.forEach((n) => checkNew(n, made));
          const dest = (_b = parts[0]) == null ? void 0 : _b.parent;
          if (!dest || !("appendChild" in dest) || dest.type === "DOCUMENT") return err("Нет родителя у вариантов");
          const set = figma.combineAsVariants(parts, dest);
          made.push(set);
          ids.set("@" + c.key, set);
          set.name = c.name;
        } else {
          const dest = host(c.parent);
          let n;
          if (c.op === "clone") n = ref(c.target).clone();
          else if (c.op === "instance") {
            const source = ref(c.source);
            if (source.type !== "COMPONENT") return err("Нет исходного компонента");
            n = source.createInstance();
          } else n = fresh(c.type);
          made.push(n);
          if (((_c = n.parent) == null ? void 0 : _c.id) !== dest.id) dest.appendChild(n);
          if (c.op === "create") {
            n.name = p.name || c.key;
            if (n.type === "FRAME" || n.type === "COMPONENT") {
              n.fills = [];
              n.clipsContent = false;
            }
            if (n.type === "TEXT") {
              n.fontName = (_d = p.font) != null ? _d : { family: "Inter", style: "Regular" };
              n.fontSize = 16;
              n.fills = [PAINT("#282829")];
              n.textAutoResize = "WIDTH_AND_HEIGHT";
            }
          }
          if (dest.type === "PAGE") {
            n.x = (_e = p.x) != null ? _e : Math.max(start.x, ...made.filter((x) => {
              var _a2;
              return x !== n && !x.removed && ((_a2 = x.parent) == null ? void 0 : _a2.id) === dest.id;
            }).map((x) => x.x + x.width + 72));
            n.y = (_f = p.y) != null ? _f : start.y;
          }
          ids.set("@" + c.key, n);
          properties(n, p);
        }
      }
      if (view.sources) placeFrames(view, made, start);
    } catch (e) {
      if (view.sources) {
        let partial = false;
        for (const n of made.slice().reverse()) try {
          if (!n.removed) n.remove();
        } catch (_err) {
          partial = true;
        }
        figma.commitUndo();
        return err((step ? "Шаг " + step + ". " : "") + (e instanceof Error ? e.message : String(e)) + (partial ? " Отмени незавершённый импорт через Ctrl+Z или ⌘Z." : " Импорт отменён."));
      }
      figma.commitUndo();
      return err("Шаг " + step + ". " + (e instanceof Error ? e.message : String(e)) + " Если на холсте есть частичные изменения, отмени их через Ctrl+Z или ⌘Z.");
    }
    figma.commitUndo();
    const roots = made.filter((n) => {
      var _a2;
      return !n.removed && ((_a2 = n.parent) == null ? void 0 : _a2.id) === view.page.id;
    });
    const focus = roots.length ? roots : Array.from(changed).concat(made).filter((n) => !n.removed && n.visible).slice(0, 1);
    if (focus.length) try {
      view.page.selection = focus;
      figma.viewport.scrollAndZoomIntoView(focus);
    } catch (_e2) {
    }
    return { created: made.length, edited: Array.from(changed).filter((n) => !made.includes(n)).length, count: step, frames: roots.length };
  }

  // source/app.ts
  figma.showUI(__html__, { width: 440, height: 612, title: "Figma-AI-Bridge", themeColors: true });
  var busy = false;
  var pending = null;
  var previous = "";
  function post(type, data = {}) {
    figma.ui.postMessage(__spreadValues({ type }, data));
  }
  function state() {
    post("state", __spreadProps(__spreadValues({}, selection()), { document: figma.root.name }));
  }
  figma.on("selectionchange", state);
  figma.on("currentpagechange", state);
  async function list() {
    const inv = await scan();
    const items = inv.all.map((e) => ({ id: e.node.id, label: e.node.name, index: e.index, page: e.page.name, done: e.done })).sort((a, b) => a.index - b.index);
    const add = missing(inv).map((i) => names[i - 1]);
    const page = defaultPage(inv);
    const identity = JSON.stringify([items, page.id, add, inv.all.map((e) => [e.node.width, e.node.height, e.node.children.map((c) => c.id)])]);
    return { inv, items, add, page, identity };
  }
  async function request(m) {
    var _a;
    switch (m.type) {
      case "ready":
        state();
        post("example", { text: JSON.stringify(example, null, 2) });
        return;
      case "close":
        figma.closePlugin();
        return;
      case "export": {
        if (!["selection", "page", "file"].includes(m.scope)) throw Error("Выбери область экспорта");
        const result = await exportTree(m.scope, !!m.hidden);
        post("exported", __spreadProps(__spreadValues({}, result), { mode: m.mode, name: "figma-ai-bridge-" + m.scope + ".json" }));
        return;
      }
      case "png": {
        const arr = figma.currentPage.selection.slice();
        if (arr.length !== 1 || !("exportAsync" in arr[0])) throw Error("Для PNG выдели один фрейм или слой.");
        const n = arr[0];
        const bytes = await n.exportAsync({ format: "PNG", constraint: Math.max(n.width, n.height) > 2048 ? { type: n.width > n.height ? "WIDTH" : "HEIGHT", value: 2048 } : { type: "SCALE", value: 1 } });
        post("image", { bytes });
        return;
      }
      case "preview":
      case "previewImport": {
        pending = null;
        const importing = m.type === "previewImport";
        const view = await plan(m.raw, importing);
        await fontsFor(view);
        if (importing && figma.currentPage.id !== view.page.id) throw Error("Страница изменилась. Проверь импорт ещё раз.");
        pending = { raw: m.raw, signature: view.signature, importing, pageId: view.page.id };
        post("preview", { rows: view.rows, title: view.title, page: view.page.name, importing, copies: (_a = view.sources) == null ? void 0 : _a.map((n) => n.name), sourcePages: view.sourcePages });
        return;
      }
      case "apply":
      case "applyImport": {
        const batch = pending;
        pending = null;
        if (!batch || batch.importing !== (m.type === "applyImport")) throw Error("Сначала проверь пакет.");
        if (batch.importing && batch.pageId !== figma.currentPage.id) throw Error("Ты сменил страницу. Проверь импорт ещё раз на нужной странице.");
        const view = await plan(batch.raw, batch.importing);
        if (batch.signature !== view.signature) throw Error("После проверки изменились слои или выделение. Проверь пакет заново.");
        const r = await apply(view);
        if (batch.importing) {
          post("success", { title: "Импорт завершён", message: "Новых фреймов — " + r.frames + ". Они выделены на странице «" + view.page.name + "». Исходные слои сохранены." });
          return;
        }
        post("success", { title: "Правки применены", message: "Выполнено команд — " + r.count + ". Создано слоёв — " + r.created + ". Изменено существующих — " + r.edited + "." });
        return;
      }
      case "inventory": {
        const { items, add, page, identity, inv } = await list();
        previous = identity;
        post("inventory", { items, add, where: page.name, skipped: inv.skipped });
        return;
      }
      case "migrate": {
        const cur = await list();
        if (!previous || cur.identity !== previous) throw Error("Список макетов изменился. Обнови его перед применением.");
        previous = "";
        figma.commitUndo();
        try {
          const result = await execute(cur.inv, new Set(m.selected), !!m.complete);
          post("success", { title: result.issues.length ? "Сборка с замечаниями" : "Auto Layout готов", message: "Обновлено экранов — " + result.edited + ". Добавлено — " + result.added + ".", issues: result.issues });
        } finally {
          figma.commitUndo();
        }
        return;
      }
      default:
        throw Error("Неизвестный запрос.");
    }
  }
  figma.ui.onmessage = async (m) => {
    if (busy) return;
    busy = true;
    try {
      await request(m);
    } catch (e) {
      post("error", { message: e instanceof Error ? e.message : String(e), request: m.type });
    } finally {
      busy = false;
    }
  };
})();
