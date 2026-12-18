/* Дані сайту. Назви водойм і ділянки — з твого списку.
   Координати (center) ОРІЄНТОВНІ — заміниш на реальні, коли надішлеш точки.
   Дні (days) — один демо-запис, щоб було видно структуру. */
window.SITE = {
  types: {
    river: { ua: "Річки", en: "Rivers" },
    lake:  { ua: "Озера та кар'єри", en: "Lakes & quarries" },
    city:  { ua: "Міські водойми", en: "City waters" }
  },

  waters: [
    {
      id: "siverskyi-donets", type: "river", size: "large",
      name: { ua: "Сіверський Донець", en: "Siverskyi Donets" },
      short: { ua: "Велика річка з десятками ділянок — від течій до тихих заток.", en: "A large river with dozens of stretches — from currents to quiet bays." },
      desc: { ua: "Тут буде мій опис водойми: глибини, дно, течія, сезонність.", en: "My description of the water: depths, bottom, current, seasonality." },
      perch: { ua: "Тут буде опис того, як веде себе окунь на цій водоймі: де стоїть, коли активний, на що реагує.", en: "How perch behaves on this water: where it holds, when it is active, what it reacts to." },
      lures: { ua: "Приманки дня — буде додано.", en: "Lures of the day — coming soon." },
      center: [49.7, 36.5], zoom: 9,
      sections: [
        { id: "eskhar", name: { ua: "Есхар", en: "Eskhar" } },
        { id: "korobovi-khutora", name: { ua: "Коробові хутора", en: "Korobovi Khutora" } },
        { id: "zmiiv", name: { ua: "У Змієві", en: "In Zmiiv" } },
        { id: "mokhnach", name: { ua: "Біля Мохнача", en: "Near Mokhnach" } },
        { id: "hnylytsia-mouth", name: { ua: "Біля впадіння річки Гнилиці в Сіверський Донець", en: "Where the Hnylytsia flows into the Siverskyi Donets" } },
        { id: "korobovi-right", name: { ua: "За Коробовими хуторами управо", en: "Beyond Korobovi Khutora, to the right" } }
      ]
    },
    { id: "zhykhorets", type: "river", name: { ua: "Річка Жихорець", en: "Zhykhorets River" }, center: [50.03, 36.4], zoom: 12 },
    { id: "zhuravlivka", type: "city", name: { ua: "Журавлівка", en: "Zhuravlivka" }, center: [49.99, 36.35], zoom: 13 },
    { id: "kharkiv-embankment", type: "city", name: { ua: "Набережна на річці Харків", en: "Kharkiv River embankment" }, center: [49.99, 36.24], zoom: 14 },
    { id: "nemyshlia-quarry", type: "lake", name: { ua: "Немишлянський кар'єр", en: "Nemyshlia quarry" }, center: [49.96, 36.37], zoom: 14 },
    { id: "airport-lake", type: "lake", name: { ua: "Озеро Аеропорт", en: "Airport Lake" }, center: [49.93, 36.28], zoom: 14 },
    { id: "mzha", type: "river", name: { ua: "Річка Мжа", en: "Mzha River" }, center: [49.78, 36.0], zoom: 11 },
    { id: "roshcha-lake", type: "lake", name: { ua: "Озеро за санаторієм Роща", en: "Lake behind the Roshcha sanatorium" }, center: [49.89, 36.32], zoom: 14 },
    {
      id: "udy", type: "river",
      name: { ua: "Уди", en: "Udy" },
      center: [49.95, 36.15], zoom: 11,
      sections: [
        { id: "arrow-donets", name: { ua: "Стрілка з Сіверським Дінцем", en: "Confluence with the Siverskyi Donets" } },
        { id: "near-osnova", name: { ua: "Біля Основи", en: "Near Osnova" } }
      ]
    },
    { id: "lopan-embankment", type: "city", name: { ua: "Набережна на річці Лопань", en: "Lopan River embankment" }, center: [50.0, 36.2], zoom: 14 },
    { id: "osnova", type: "city", name: { ua: "Основа", en: "Osnova" }, center: [49.96, 36.22], zoom: 14 },
    { id: "nemyshlia", type: "river", name: { ua: "Річка Немишля", en: "Nemyshlia River" }, center: [49.95, 36.3], zoom: 13 },
    { id: "hnylytsia", type: "river", name: { ua: "Річка Гнилиця", en: "Hnylytsia River" }, center: [49.7, 36.4], zoom: 12 }
  ],

  /* Дні виїздів. Додаєш за зразком. fish[].img — шлях до фото в img/ */
  days: [
    {
      id: "demo-1", water: "siverskyi-donets", section: "eskhar", date: "2026-12-10", demo: true,
      title: { ua: "Демо-день: холодний ранок на Есхарі", en: "Demo day: a cold morning at Eskhar" },
      text: {
        ua: "Це приклад запису. Тут буде мій опис дня: як шукав рибу, де був окунь, що спрацювало, а що ні.",
        en: "This is a sample entry. Here goes my description of the day: how I searched, where the perch was, what worked."
      },
      weather: { temp: -2, pressure: 752, wind: { ua: "ПЗ, 3 м/с", en: "NW, 3 m/s" }, sky: { ua: "Хмарно", en: "Overcast" } },
      spots: [ { name: "Точка 1", lat: 49.77, lng: 36.34, note: { ua: "Яма біля обриву", en: "Hole by the drop-off" } } ],
      fish: [ { img: "", place: { ua: "Точка 1", en: "Spot 1" }, lure: { ua: "Приманка буде вказана", en: "Lure to be added" } } ]
    }
  ]
};
