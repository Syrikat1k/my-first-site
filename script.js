// ================= СЛОВАРИ ПЕРЕВОДА =================
const translations = {
    ru: {
        title: "Праздники по месяцам",
        backToMonths: "← Назад к месяцам",
        backToCal: "← Назад к календарю",
        holidaySubtitle: "Праздники и памятные даты",
        months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
        monthsGenitive: ["Января", "Февраля", "Марта", "Апреля", "Мая", "Июня", "Июля", "Августа", "Сентября", "Октября", "Ноября", "Декабря"],
        daysOfWeek: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
        noHolidays: "В этот день нет известных праздников в нашем списке.",
        langBtn: "EN"
    },
    en: {
        title: "Holidays by Month",
        backToMonths: "← Back to months",
        backToCal: "← Back to calendar",
        holidaySubtitle: "Holidays and memorable dates",
        months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        monthsGenitive: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        noHolidays: "There are no known holidays in our list for this day.",
        langBtn: "RU"
    }
};

// ================= БАЗА ДАННЫХ ПРАЗДНИКОВ =================
/*
  КАК ЗАПОЛНЯТЬ БАЗУ:
  Структура: { КлючМесяца: { КлючДня: [ { ru: "...", en: "..." }, ... ] } }
  
  - КлючМесяца: от 0 (Январь) до 11 (Декабрь).
  - КлючДня: число от 1 до 31.
  - Внутри массива каждый праздник — это объект с двумя языками: { ru: "Название", en: "Название" }.
  
  Пример:
  0: { // Январь
      1: [
          { ru: "Новый год", en: "New Year's Day" }
      ]
  }
*/
const holidaysData = {
    // 0: Январь
    0: {
        1: [
            { ru: "Новый год", en: "New Year's Day" },
            { ru: "Всемирный день мира", en: "World Day of Peace" },
            { ru: "Международный день похмелья", en: "International Hangover Day" },
            { ru: "Торжество Пресвятой Богородицы", en: "" },
            { ru:"День общественного достояния", en:""}
        ],
        2: [
            { ru: "День научной фантастики", en: "Science Fiction Day" },
            { ru: "Всемирный день интроверта", en: "World Introvert Day" },
            { ru: "Второй день Нового года", en:""},
            { ru: "День Бертольда в Швейцарии", en:""},
            { ru: "Игнатьев день", en:""},
            { ru: "День памяти праведного Иоанна Кронштадтского", en:""},
            { ru: "День мотивации и вдохновения ", en:""}
        ],
        3: [
            { ru: "День катания на санках (Россия)", en: "Sledding Day (Russia)" },
            { ru: "Международный день рождения соломинки для коктейлей", en: "International Straw Day" },
            { ru: "Праздник сонного дня ", en:""},
            { ru: "День банковских и финансовых работников в Беларуси", en:""},
            { ru: "Международный день здоровья души и тела", en:""},
            { ru:"День памяти святителя Петр", en:""},
            { ru: "День мандаринок", en:""}

        ],
        4: [
            {ru: "Всемирный день азбуки Брайля", en: "World Braille Day"},
            {ru: "День независимости Мьянмы", en: "Myanmar Independence Day"},
            {ru: "Всемирный день гипноза ", en: "World Hypnosis Day"},
            {ru: "День Ньютона", en: "Newton Day"},
            {ru: "Национальный день спагетти", en: "National Spaghetti Day"},
            {ru: "День зимних сладостей", en: "Winter Sweets Day"},
            {ru: "День страстей по лимонной карамельке", en: "A Day of Passion Over a Lemon Hard Candy"}
        ],
        5: [
            {ru: "Международный разгрузочный день", en:""},
            {ru: "Международный день бойскаутов", en:""},
            {ru: "День маленьких историй", en:""},
            {ru: "День похода на ёлку", en:""},
            {ru: "День работников социальной защиты в Беларуси", en:""},
            {ru: "Федулов день", en:""},
        ],
        6: [
        { ru: "Рождественский сочельник (православие)", en: "Orthodox Christmas Eve" },
        { ru: "Богоявление у западных христиан", en: "Epiphany (Western Christianity)" },
        { ru: "Международный день детей-сирот войны", en: "International War Orphans Day" },
        { ru: "День объятий", en: "Hug Day" },
        { ru: "День любителей хурмы", en: "Persimmon Lovers Day" },
        { ru: "День марунов (Ямайка)", en: "Maroon Day (Jamaica)" }
    ],
    7: [
        { ru: "Рождество Христово (православие)", en: "Orthodox Christmas" },
        { ru: "День победы над Наполеоном", en: "Victory over Napoleon Day" },
        { ru: "Международный день программиста", en: "International Programmer's Day" },
        { ru: "День глупой походки", en: "Silly Walk Day" },
        { ru: "Праздник семи трав «Дзиндзицу» (Япония)", en: "Seven Herbs Festival (Japan)" }
    ],
    8: [
        { ru: "Собор Пресвятой Богородицы (православие)", en: "Synaxis of the Theotokos (Orthodox)" },
        { ru: "День вращения Земли", en: "Earth's Rotation Day" },
        { ru: "Всемирный день компьютерного набора", en: "World Typing Day" },
        { ru: "День распространения микробов радости", en: "Day of Spreading Joy Germs" },
        { ru: "День узора из ромбов", en: "Argyle Day" }
    ],
    9: [
        { ru: "День игры в прятки с зимой (Россия)", en: "Hide-and-Seek with Winter Day (Russia)" },
        { ru: "Международный день хореографа", en: "International Choreographers Day" },
        { ru: "День путешествия на воздушном шаре", en: "Balloon Ascension Day" },
        { ru: "День памяти первомученика Стефана (православие)", en: "St. Stephen's Day (Orthodox)" }
    ],
    10: [
        { ru: "День соавторов", en: "Co-Authors Day" },
        { ru: "День инженера-механика ВМФ России", en: "Russian Navy Mechanical Engineer Day" },
        { ru: "День своеобразных людей", en: "Peculiar People Day" },
        { ru: "День спасения орлов (США)", en: "Save the Eagles Day (USA)" },
        { ru: "День рождения имбирного пряника", en: "Gingerbread Birthday" }
    ],
    11: [
        { ru: "Международный день «Спасибо»", en: "International Thank You Day" },
        { ru: "День заповедников и национальных парков (Россия)", en: "Nature Reserves and National Parks Day (Russia)" },
        { ru: "Международный день равенства на работе", en: "International Day of Equality at Work" },
        { ru: "Всемирный день скетчноутинга", en: "World Sketchnote Day" }
    ],
    12: [
        { ru: "День работника прокуратуры России", en: "Russian Prosecutor's Office Day" },
        { ru: "Международный день марципана", en: "International Marzipan Day" },
        { ru: "День горячего чая", en: "Hot Tea Day" },
        { ru: "День памяти мученицы Анисии Солунской (православие)", en: "St. Anysia of Salonika Day (Orthodox)" }
    ],
    13: [
        { ru: "День российской печати", en: "Russian Press Day" },
        { ru: "День осуществления мечты", en: "Make Your Dream Come True Day" },
        { ru: "День наклейки", en: "Sticker Day" },
        { ru: "День резиновой утки", en: "Rubber Duck Day" },
        { ru: "День памяти мучеников Ермила и Стратоника (православие)", en: "Martyrs Hermylus and Stratonicus Day (Orthodox)" }
    ],
    14: [
        { ru: "Старый Новый год", en: "Old New Year" },
        { ru: "Всемирный день логики", en: "World Logic Day" },
        { ru: "Обрезание Господне (православие)", en: "Circumcision of Christ (Orthodox)" },
        { ru: "День народного целителя", en: "Folk Healer Day" },
        { ru: "День белоснежных птиц", en: "Snow-White Birds Day" }
    ],
     15: [
        { ru: "Всемирный день шаурмы", en: "World Shawarma Day" },
        { ru: "День рождения «Википедии»", en: "Wikipedia Day" },
        { ru: "День зимующих птиц в России", en: "Wintering Birds Day in Russia" },
        { ru: "День Главного штаба ВМФ России", en: "Russian Navy Main Staff Day" },
        { ru: "День фигурного катания", en: "Figure Skating Day" },
        { ru: "День головного убора / День шляпы", en: "Hat Day" }
    ],
    16: [
        { ru: "Всемирный день The Beatles", en: "World Beatles Day" },
        { ru: "День ледовара", en: "Ice Resurfacer Day" },
        { ru: "Международный день горячей и острой пищи", en: "International Hot and Spicy Food Day" },
        { ru: "День учителя в Таиланде", en: "Teacher's Day in Thailand" },
        { ru: "День свободы вероисповедания в США", en: "Religious Freedom Day in the USA" }
    ],
    17: [
        { ru: "День детских изобретений", en: "Kid Inventors' Day" },
        { ru: "День нарушения новогодних обещаний", en: "Ditch New Year's Resolutions Day" },
        { ru: "День снежных котов", en: "Snow Cats Day" },
        { ru: "День канатной дороги", en: "Cable Car Day" },
        { ru: "День творчества и вдохновения", en: "Creativity and Inspiration Day" }
    ],
    18: [
        { ru: "Крещенский сочельник (православие)", en: "Orthodox Epiphany Eve" },
        { ru: "Всемирный день снеговика", en: "World Snowman Day" },
        { ru: "День Винни-Пуха", en: "Winnie-the-Pooh Day" },
        { ru: "День рождения детского телевидения в России", en: "Russian Children's TV Day" },
        { ru: "День толкового словаря", en: "Explanatory Dictionary Day" },
        { ru: "Всемирный день снега", en: "World Snow Day" },
        { ru: "День зажигания маяка", en: "Lighthouse Lighting Day" }
    ],
    19: [
        { ru: "Крещение Господне / Богоявление (православие)", en: "Orthodox Epiphany / Theophany" },
        { ru: "День патологоанатома (Россия)", en: "Pathologist Day (Russia)" },
        { ru: "День попкорна", en: "Popcorn Day" },
        { ru: "День рождения консервной банки", en: "Canned Food Day" },
        { ru: "День Мартина Лютера Кинга (США)", en: "Martin Luther King Jr. Day (USA)" }
    ],
    20: [
        { ru: "Всемирный день религий", en: "World Religion Day" },
        { ru: "Всемирный день снега", en: "World Snow Day" },
        { ru: "День любителей сыра", en: "Cheese Lovers Day" },
        { ru: "День прогулки на свежем воздухе", en: "Take a Walk Outdoors Day" },
        { ru: "Удивительный день совпадений", en: "Amazing Coincidence Day" }
    ],
    21: [
        { ru: "Международный день объятий", en: "International Hug Day" },
        { ru: "День инженерных войск России", en: "Russian Engineering Troops Day" },
        { ru: "День аспиранта", en: "Graduate Students Day" }
    ],
    22: [
        { ru: "День попкорна", en: "Popcorn Day" },
        { ru: "День проветривания блокнотных записей", en: "Notebook Ventilation Day" },
        { ru: "Температурный праздник", en: "Temperature Day" }
    ],
    23: [
        { ru: "Всемирный день пирога", en: "World Pie Day" },
        { ru: "День ручного письма (День почерка)", en: "Handwriting Day" },
        { ru: "День травяного чая", en: "Herbal Tea Day" },
        { ru: "День зеленого света", en: "Green Light Day" },
        { ru: "Праздник слухов", en: "Rumor Festival" }
    ],
     24: [
        { ru: "Международный день образования", en: "International Day of Education" },
        { ru: "Международный день эскимо", en: "International Eskimo Pie Day" },
        { ru: "День государственного служащего в России", en: "Civil Servant Day in Russia" },
        { ru: "День рождения баночного пива", en: "Canned Beer Birthday" },
        { ru: "День белого зайца", en: "White Rabbit Day" },
        { ru: "Международный день женского спорта", en: "International Women's Sports Day" },
        { ru: "Федосеев день (народный)", en: "Feodosiev Day (Folk)" },
        { ru: "Всемирный день африканской культуры", en: "World Day for African Culture" },
        { ru: "День объединения Румынских княжеств", en: "Day of the Unification of the Romanian Principalities" }
    ],
    25: [
        { ru: "Татьянин день (День российского студенчества)", en: "Tatiana Day (Russian Students' Day)" },
        { ru: "Международный день без интернета", en: "International Internet-Free Day" },
        { ru: "День счастливых снеговиков", en: "Happy Snowmen Day" },
        { ru: "День рождения МГУ", en: "Moscow State University Birthday" },
        { ru: "Всемирный день помощи больным проказой", en: "World Leprosy Day" },
        { ru: "День ирландского кофе", en: "Irish Coffee Day" },
        { ru: "День белорусской науки", en: "Belarusian Science Day" }
    ],
    26: [
        { ru: "Международный день таможенника", en: "International Customs Day" },
        { ru: "День супругов", en: "Spouses Day" },
        { ru: "День памяти мучеников Ермила и Стратоника (православие)", en: "Martyrs Hermylus and Stratonicus Day (Orthodox)" },
        { ru: "Ермилов день (народный)", en: "Ermilov Day (Folk)" }
    ],
    27: [
        { ru: "Международный день памяти жертв Холокоста", en: "International Holocaust Remembrance Day" },
        { ru: "День полного освобождения Ленинграда от фашистской блокады", en: "Day of the Complete Liberation of Leningrad from the Fascist Blockade" },
        { ru: "День жизнелюба", en: "Life Lover's Day" },
        { ru: "Международный день портвейна", en: "International Port Wine Day" },
        { ru: "День танца со своей тенью", en: "Dance with Your Shadow Day" },
        { ru: "День катания на сноуборде", en: "Snowboarding Day" },
        { ru: "День памяти равноапостольной Нины (православие)", en: "St. Nino's Day (Orthodox)" }
    ],
    28: [
        { ru: "Международный день защиты персональных данных", en: "International Data Privacy Day" },
        { ru: "Международный день конструктора «Лего»", en: "International LEGO Day" },
        { ru: "Всемирный день безработных", en: "World Day of the Unemployed" },
        { ru: "День поп-арта", en: "Pop Art Day" },
        { ru: "День армии в Армении", en: "Army Day in Armenia" },
        { ru: "День солений", en: "Pickles Day" },
        { ru: "День высших специальных офицерских классов ВМФ РФ", en: "Russian Navy Higher Special Officer Classes Day" },
        { ru: "День архива Военно-морского флота России", en: "Russian Navy Archive Day" },
        { ru: "Павлов день (народный)", en: "Pavlov Day (Folk)" }
    ],
    29: [
        { ru: "День первооткрывателя (Россия)", en: "Discoverer's Day (Russia)" },
        { ru: "Всемирный день автомобиля", en: "World Automobile Day" },
        { ru: "День необязательств", en: "Day of No Obligations" },
        { ru: "День неспешного заплетания кос", en: "Unhurried Braiding Day" },
        { ru: "День пунша", en: "Punch Day" },
        { ru: "Поклонение честным веригам апостола Петра (православие)", en: "Veneration of the Chains of St. Peter (Orthodox)" }
    ],
    30: [
        { ru: "День Деда Мороза и Снегурочки", en: "Father Frost and Snow Maiden Day" },
        { ru: "Всемирный день принцессы Анастасии", en: "World Princess Anastasia Day" },
        { ru: "Школьный день ненасилия и мира", en: "School Day of Non-violence and Peace" },
        { ru: "Всемирный день круассанов", en: "World Croissant Day" },
        { ru: "День веселья на работе", en: "Fun at Work Day" },
        { ru: "День памяти преподобного Антония Великого (православие)", en: "St. Anthony the Great Day (Orthodox)" },
        { ru: "Антон Перезимник (народный)", en: "Anton Perezymnik (Folk)" }
    ],
    31: [
        { ru: "День рождения русской водки", en: "Russian Vodka Birthday" },
        { ru: "День рисования солнца на снегу", en: "Drawing the Sun on Snow Day" },
        { ru: "День ювелира", en: "Jeweler's Day" },
        { ru: "День скотча", en: "Scotch Tape Day" },
        { ru: "День «Вдохнови свое сердце искусством»", en: "Inspire Your Heart with Art Day" },
        { ru: "День памяти святителей Афанасия и Кирилла (православие)", en: "Sts. Athanasius and Cyril Day (Orthodox)" }
    ]

    },

    // 1: Февраль
    1: {

        1: [ { ru: "Международный день десерта", en: "..." },
             { ru: "Всемирный день хиджаба", en: "..." },
             { ru: "День «Измените свой пароль»", en: "..." },
             { ru: "День работника лифтового хозяйства", en: "..." } ],

       2: [
        { ru: "Всемирный день водно-болотных угодий", en: "World Wetlands Day" },
        { ru: "День сурка", en: "Groundhog Day" },
        { ru: "День разгрома немецко-фашистских войск в Сталинградской битве", en: "Battle of Stalingrad Victory Day" },
        { ru: "День буквы «Ы»", en: "Letter 'Y' Day" },
        { ru: "День ежа", en: "Hedgehog Day" },
        { ru: "Всемирный день гавайской гитары", en: "World Ukulele Day" }
    ],
    3: [
        { ru: "Международный день нежности", en: "International Tenderness Day" },
        { ru: "Всемирный день борьбы с ненормативной лексикой", en: "World Day against Profanity" },
        { ru: "День золотистого ретривера", en: "Golden Retriever Day" },
        { ru: "День волшебства варежек на резинке", en: "Magic Mittens on Elastic Day" }
    ],
    4: [
        { ru: "Всемирный день борьбы против рака", en: "World Cancer Day" },
        { ru: "Праздник хорошего настроения", en: "Good Mood Day" },
        { ru: "День неандертальца", en: "Neanderthal Day" },
        { ru: "День рождения резиновых калош", en: "Rubber Galoshes Birthday" }
    ],
    5: [
        { ru: "Агафьев день (Агафий Полухлебник)", en: "Agafyev Day (Agathius Half-Bread Day)" },
        { ru: "День эрудита", en: "Erudite Day" },
        { ru: "Международный день «Нутеллы»", en: "World Nutella Day" },
        { ru: "День памяти дипкурьеров, погибших при исполнении обязанностей (Россия)", en: "Diplomatic Couriers Remembrance Day (Russia)" }
    ],
    6: [
        { ru: "Международный день бармена", en: "International Bartenders Day" },
        { ru: "Праздник мыслей", en: "Thoughts Day" },
        { ru: "День витаминных напитков", en: "Vitamin Drinks Day" },
        { ru: "День замороженного йогурта", en: "Frozen Yogurt Day" }
    ],
    7: [
        { ru: "День рождения огнетушителя", en: "Fire Extinguisher Birthday" },
        { ru: "День мороженого на завтрак", en: "Ice Cream for Breakfast Day" },
        { ru: "День полетов на луну", en: "Day of Flights to the Moon" },
        { ru: "День числа Эйлера", en: "Euler's Number Day" }
    ],
    8: [
        { ru: "День зимней рыбалки", en: "Winter Fishing Day" },
        { ru: "День подбрасывания монетки", en: "Coin Toss Day" },
        { ru: "Всемирный день брака", en: "World Marriage Day" },
        { ru: "Международный день шотландского виски", en: "International Scotch Whisky Day" }
    ],
    9: [
        { ru: "Международный день стоматолога", en: "International Dentist Day" },
        { ru: "Международный день пиццы", en: "International Pizza Day" },
        { ru: "День рождения волейбола", en: "Volleyball Birthday" },
        { ru: "День апростохорошо", en: "Just Good Day" }
    ],
    10: [
        { ru: "День памяти Александра Сергеевича Пушкина", en: "Alexander Pushkin Memorial Day" },
        { ru: "День дипломатического работника (Россия)", en: "Diplomatic Worker's Day (Russia)" },
        { ru: "Всемирный день зернобобовых", en: "World Pulses Day" },
        { ru: "День рождения утюга", en: "Iron Birthday" }
    ],
    11: [
        { ru: "Всемирный день больного", en: "World Day of the Sick" },
        { ru: "Международный день женщин и девочек в науке", en: "International Day of Women and Girls in Science" },
        { ru: "День рождения парохода", en: "Steamboat Birthday" },
        { ru: "День волшебных сказок на ночь", en: "Magical Bedtime Stories Day" }
    ],
    12: [
        { ru: "День Дарвина", en: "Darwin Day" },
        { ru: "Международный день науки и гуманизма", en: "International Day of Science and Humanism" },
        { ru: "Международный день брачных агентств", en: "International Marriage Agency Day" },
        { ru: "День прокладывания тропинок", en: "Trailblazing Day" }
    ],
    13: [
        { ru: "Всемирный день радио", en: "World Radio Day" },
        { ru: "Международный день презерватива", en: "International Condom Day" },
        { ru: "День рождения кинокамеры", en: "Movie Camera Birthday" },
        { ru: "День подруг", en: "Galentine's Day" },
        { ru: "День сладких снов", en: "Sweet Dreams Day" }
    ],
    14: [
        { ru: "День святого Валентина", en: "Valentine's Day" },
        { ru: "Международный день дарения книг", en: "International Book Giving Day" },
        { ru: "День компьютерщика", en: "Computer Geek Day" },
        { ru: "Международный день чудаков-одиночек", en: "International Singles Awareness Day" }
    ],
    15: [
        { ru: "Сретение Господне (православие)", en: "Presentation of Jesus (Orthodox)" },
        { ru: "День памяти воинов-интернационалистов", en: "Internationalist Warriors Day" },
        { ru: "Всемирный день детей, больных раком", en: "International Childhood Cancer Day" },
        { ru: "Всемирный день китов", en: "World Whale Day" }
    ],
    16: [
        { ru: "Всемирный день миндаля", en: "World Almond Day" },
        { ru: "День валенок", en: "Felt Boots Day" },
        { ru: "Славянский праздник «Починки»", en: "Slavic Festival 'Pochinki'" },
        { ru: "Встреча Масленицы (начало масленичной недели)", en: "Maslenitsa Meeting (Start of Pancake Week)" }
    ],
    17: [
        { ru: "День спонтанного проявления доброты", en: "Random Acts of Kindness Day" },
        { ru: "Международный день блина", en: "International Pancake Day" },
        { ru: "Всемирный день капусты", en: "World Cabbage Day" },
        { ru: "Китайский Новый год", en: "Chinese New Year" }
    ],
    18: [
        { ru: "День батарейки", en: "Battery Day" },
        { ru: "День транспортной полиции России", en: "Russian Transport Police Day" },
        { ru: "День пельменей", en: "Dumpling Day" },
        { ru: "День Плутона", en: "Pluto Day" },
        { ru: "Праздник всех легкомысленных", en: "Festival of All Frivolous People" },
        { ru: "День благодарности большому пальцу", en: "Thumb Appreciation Day" },
        { ru: "День памяти мученицы Агафии (Агафья Коровница)", en: "Martyr Agatha's Day (Agafya the Cowkeeper)" },
        { ru: "День продовольственной и вещевой службы ВС России", en: "Russian Armed Forces Food and Clothing Service Day" }
    ],
    19: [
        { ru: "Всемирный день защиты морских млекопитающих (День китов)", en: "World Whale and Marine Mammals Day" },
        { ru: "День орнитолога в России", en: "Russian Ornithologist Day" },
        { ru: "Международный день перетягивания каната", en: "International Tug of War Day" },
        { ru: "День предотвращения плагиата", en: "Plagiarism Prevention Day" },
        { ru: "День мятного шоколада", en: "Mint Chocolate Day" },
        { ru: "День дарения книг в Армении", en: "Book Giving Day in Armenia" },
        { ru: "Всемирный день управления информацией", en: "World Information Management Day" },
        { ru: "День рождения синоптической карты", en: "Synoptic Chart Birthday" },
        { ru: "День памяти преподобного Вукола (Вукол Телятник)", en: "St. Vukol's Day (Vukol the Calf Herder)" },
        { ru: "Начало месяца Рамадан (2026)", en: "Start of Ramadan (2026)" }
    ],
    20: [
        { ru: "День леденцовых петушков (Россия)", en: "Lollipop Rooster Day (Russia)" },
        { ru: "День любви к своему питомцу", en: "Love Your Pet Day" },
        { ru: "Всемирный день социальной справедливости", en: "World Day of Social Justice" },
        { ru: "День вишневого пирога", en: "Cherry Pie Day" },
        { ru: "День антропологии", en: "Anthropology Day" }
    ],
    21: [
        { ru: "Международный день родного языка", en: "International Mother Language Day" },
        { ru: "Всемирный день экскурсовода", en: "World Tour Guide Day" },
        { ru: "День фельдшера (Россия)", en: "Paramedic Day (Russia)" },
        { ru: "День работников землеустроительной и картографо-геодезической службы (Беларусь)", en: "Land Management and Cartography Workers Day (Belarus)" },
        { ru: "День женского счастья", en: "Women's Happiness Day" }
    ],
    22: [
        { ru: "Прощёное воскресенье", en: "Forgiveness Sunday" },
        { ru: "Международный день поддержки жертв преступлений", en: "International Day of Support for Victims of Crime" },
        { ru: "Всемирный день энцефалита", en: "World Encephalitis Day" },
        { ru: "Международный день бойскаутов", en: "International Boy Scout Day" },
        { ru: "День женщин в Исландии", en: "Women's Day in Iceland" },
        { ru: "Проводы Масленицы", en: "Maslenitsa Farewell" }
    ],
    23: [
        { ru: "День защитника Отечества (Россия)", en: "Defender of the Fatherland Day (Russia)" },
        { ru: "День иконы Божией Матери «Огневидная»", en: "Day of the 'Fiery' Icon of the Mother of God" },
        { ru: "Прохор Весновей (народный)", en: "Prokhor Vesnovey (Folk)" }
    ],
    24: [
        { ru: "Всемирный день бармена", en: "World Bartender Day" },
        { ru: "День рождения лотереи", en: "Lottery Birthday" },
        { ru: "День полосок и пятнышек", en: "Stripes and Spots Day" },
        { ru: "Праздник съехавшей крыши", en: "Off the Rails Day" }
    ],
    25: [
        { ru: "День открытия спирта", en: "Spirit Discovery Day" },
        { ru: "День рождения револьвера", en: "Revolver Birthday" },
        { ru: "День рисования карт фантастических земель", en: "Fantasy Map Drawing Day" },
        { ru: "День шоколада с арахисом", en: "Chocolate Peanut Day" }
    ],
    26: [
        { ru: "День мойщиков окон", en: "Window Cleaners Day" },
        { ru: "Международный день тех, кто никуда не спешит", en: "International Day of Those in No Hurry" },
        { ru: "День фисташек", en: "Pistachio Day" },
        { ru: "День сказочников", en: "Storytellers Day" }
    ],
    27: [
        { ru: "Международный день полярного медведя", en: "International Polar Bear Day" },
        { ru: "Международный день оптимиста", en: "International Optimist Day" },
        { ru: "День улыбок глазами", en: "Smile with Your Eyes Day" },
        { ru: "День покемона", en: "Pokémon Day" }
    ],
    28: [
        { ru: "Всемирный день портного", en: "World Tailor Day" },
        { ru: "Европейский день редких болезней", en: "Rare Disease Day" },
        { ru: "День оверклокера", en: "Overclocker Day" },
        { ru: "Всемирный день скауза", en: "World Scouse Day" },
        { ru: "День ухода зимы", en: "Winter Farewell Day" }
    ]
    },

    // 2: Март
    2: {
         1: [
        { ru: "Всемирный день гражданской обороны", en: "World Civil Defence Day" },
        { ru: "Международный день борьбы с наркоманией и наркобизнесом", en: "International Day Against Drug Abuse and Illicit Trafficking" },
        { ru: "Международный день детского телевидения и радиовещания", en: "International Children's Day of Broadcasting" },
        { ru: "День хостинг-провайдера", en: "Hosting Provider Day" },
        { ru: "Всемирный день комплимента", en: "World Compliment Day" },
        { ru: "Российский день кошек", en: "Russian Cat Day" },
        { ru: "День арахисового масла", en: "Peanut Butter Day" },
        { ru: "Всемирный день музыкальной терапии", en: "World Music Therapy Day" },
        { ru: "День осведомленности об управлении общественными рисками", en: "Public Risk Management Awareness Day" },
        { ru: "Торжество Православия (православие)", en: "Triumph of Orthodoxy (Orthodox)" }
    ],
    2: [
        { ru: "Международный день спасения кошек", en: "International Rescue Cat Day" },
        { ru: "День подсчета ворон", en: "Count the Crows Day" },
        { ru: "День старых вещей", en: "Old Stuff Day" },
        { ru: "День спички", en: "Match Day" },
        { ru: "День изобретения CD-диска", en: "CD Invention Day" },
        { ru: "Всемирный день психического здоровья подростков", en: "World Teen Mental Wellness Day" },
        { ru: "Всемирный день тенниса", en: "World Tennis Day" },
        { ru: "День книжного чтения", en: "Book Reading Day" },
        { ru: "Праздник ворон", en: "Crow Festival" }
    ],
    3: [
        { ru: "Всемирный день писателя", en: "World Writers' Day" },
        { ru: "Всемирный день дикой природы", en: "World Wildlife Day" },
        { ru: "Всемирный день сохранения слуха", en: "World Hearing Day" },
        { ru: "День ожидания чуда", en: "Waiting for a Miracle Day" },
        { ru: "День вкусного завтрака", en: "Tasty Breakfast Day" },
        { ru: "День кукол (Япония)", en: "Doll's Day (Japan)" },
        { ru: "День поиска тезок", en: "Namesake Search Day" },
        { ru: "Ярилин день / День овсянки (народный)", en: "Yarilo's Day / Oatmeal Day (Folk)" }
    ],
    4: [
        { ru: "Всемирный день инженерии", en: "World Engineering Day" },
        { ru: "Всемирный день борьбы с ожирением", en: "World Obesity Day" },
        { ru: "Международный день очкарика", en: "International Day of the Bespectacled" },
        { ru: "День изобретения микрофона", en: "Microphone Invention Day" },
        { ru: "День грамматики", en: "Grammar Day" },
        { ru: "День апельсиновых котов", en: "Orange Cat Day" },
        { ru: "Всемирный день очков", en: "World Glasses Day" },
        { ru: "День игрушечных солдатиков", en: "Toy Soldier Day" },
        { ru: "День милиции (Беларусь)", en: "Militia Day (Belarus)" },
        { ru: "День святого Казимира (Литва)", en: "St. Casimir's Day (Lithuania)" },
        { ru: "Национальный день вальса (США)", en: "National Waltz Day (USA)" },
        { ru: "День памяти апостолов Архиппа и Филимона (православие)", en: "Apostles Archippus and Philemon Day (Orthodox)" }
    ],
    5: [
        { ru: "Всемирный день энергоэффективности", en: "World Energy Efficiency Day" },
        { ru: "Международный день выключенных гаджетов", en: "International Day of Unplugging" },
        { ru: "День рождения киностудии «Ленфильм»", en: "Lenfilm Studio Birthday" },
        { ru: "Всемирный день книги", en: "World Book Day" },
        { ru: "День рождения степлера", en: "Stapler Birthday" },
        { ru: "Европейский день геодезии и геоинформации", en: "European Geodesy and Geoinformation Day" },
        { ru: "День Катыша / Льва Катанского (народный)", en: "Katysh Day / St. Leo of Catania (Folk)" },
        { ru: "День физической культуры и спорта (Азербайджан)", en: "Physical Culture and Sports Day (Azerbaijan)" }
    ],
        6: [
        { ru: "Международный день зубного врача", en: "International Dentist Day" },
        { ru: "Международный день борьбы с мировой безработицей", en: "International Day Against Global Unemployment" },
        { ru: "Всероссийский день гурмана", en: "All-Russian Gourmet Day" },
        { ru: "День возвращения Синей птицы", en: "Blue Bird Return Day" },
        { ru: "День появления первого научного журнала", en: "First Scientific Journal Day" },
        { ru: "День рождения аспирина", en: "Aspirin Birthday" },
        { ru: "День отключения от сети", en: "Day of Disconnecting from the Network" },
        { ru: "День Всероссийских отрядов юных инспекторов движения (ЮИД)", en: "All-Russian Young Traffic Inspectors Day" },
        { ru: "Национальный день замороженных пищевых продуктов (США)", en: "National Frozen Food Day (USA)" },
        { ru: "Тимофей Весновей (народный)", en: "Timofey Vesnovey (Folk)" },
        { ru: "Празднование в честь Козельщанской иконы Божией Матери (православие)", en: "Feast of the Kozelshchyna Icon of the Mother of God (Orthodox)" }
    ],
    7: [
        { ru: "День рождения телефонного аппарата", en: "Telephone Birthday" },
        { ru: "Международный день тюльпанов", en: "International Tulip Day" },
        { ru: "День прогуливания уроков", en: "Skip School Day" },
        { ru: "День теплых одеял", en: "Warm Blankets Day" },
        { ru: "День основания Общества спасения на водах в России", en: "Russian Water Rescue Society Foundation Day" },
        { ru: "День учителя в Албании", en: "Teacher's Day in Albania" },
        { ru: "День журналиста в Азербайджане", en: "Journalist's Day in Azerbaijan" },
        { ru: "День работников комплекса транспорта и связи в Туркмении", en: "Transport and Communications Workers Day in Turkmenistan" },
        { ru: "Маврикиев день (народный)", en: "Mavrikyev Day (Folk)" }
    ],
    8: [
        { ru: "Международный женский день", en: "International Women's Day" },
        { ru: "День работников геодезии и картографии России", en: "Russian Geodesy and Cartography Workers Day" },
        { ru: "День корректуры", en: "Proofreading Day" },
        { ru: "День весенних крыльев", en: "Spring Wings Day" },
        { ru: "Международный день женского пивоварения", en: "International Women's Brewing Day" },
        { ru: "День матери в Таджикистане", en: "Mother's Day in Tajikistan" },
        { ru: "День обретения мощей блаженной Матроны Московской (православие)", en: "Finding of the Relics of Blessed Matrona of Moscow (Orthodox)" },
        { ru: "Поликарпов день (народный)", en: "Polikarpov Day (Folk)" }
    ],
    9: [
        { ru: "Всемирный день диджея", en: "World DJ Day" },
        { ru: "День нестандартно мыслящих людей", en: "Non-Standard Thinkers Day" },
        { ru: "День домашних насекомых", en: "Pet Insects Day" },
        { ru: "День рождения куклы Барби", en: "Barbie Doll Birthday" },
        { ru: "День Содружества наций", en: "Commonwealth Day" },
        { ru: "День учителя в Ливане", en: "Teacher's Day in Lebanon" },
        { ru: "День выметания скверных мыслей", en: "Sweeping Away Bad Thoughts Day" },
        { ru: "Национальный день фрикаделек (США)", en: "National Meatball Day (USA)" },
        { ru: "День музыки в Индонезии", en: "Music Day in Indonesia" },
        { ru: "Иванов день (народный)", en: "Ivanov Day (Folk)" }
    ],
    10: [
        { ru: "Международный день женщин-судей", en: "International Day of Women Judges" },
        { ru: "День архивов в России", en: "Russian Archives Day" },
        { ru: "День диетолога", en: "Dietitian Day" },
        { ru: "Международный день волынки", en: "International Bagpipe Day" },
        { ru: "День Марио", en: "Mario Day" },
        { ru: "День облачных слонов", en: "Cloud Elephants Day" },
        { ru: "День Гарриет Табмен", en: "Harriet Tubman Day" },
        { ru: "День стационарного телефона", en: "Landline Telephone Day" },
        { ru: "День Тараса Бессонного (народный)", en: "Taras the Sleepless Day (Folk)" }
    ],
        11: [
        { ru: "День сотрудников частных охранных агентств (Россия)", en: "Private Security Agency Employees Day (Russia)" },
        { ru: "День работника органов наркоконтроля (Россия)", en: "Drug Control Agency Worker's Day (Russia)" },
        { ru: "День народного подвига (Урал, Россия)", en: "People's Feat Day (Urals, Russia)" },
        { ru: "Всемирный день водопровода (День сантехника)", en: "World Plumbing Day" },
        { ru: "Всемирный день мусульманской культуры, мира, диалога и кино", en: "World Day of Muslim Culture, Peace, Dialogue and Film" },
        { ru: "День маленькой революции", en: "Little Revolution Day" },
        { ru: "День пандемии коронавируса", en: "Coronavirus Pandemic Day" },
        { ru: "Праздник голубых слонов", en: "Blue Elephants Festival" },
        { ru: "День памяти святителя Порфирия Газского (православие)", en: "St. Porphyrius of Gaza Day (Orthodox)" }
    ],
    12: [
        { ru: "Всемирный день ананаса", en: "World Pineapple Day" },
        { ru: "День запрета на уныние", en: "Ban on Gloom Day" },
        { ru: "День Солнца-Земли", en: "Sun-Earth Day" },
        { ru: "День компьютерного глюка", en: "Computer Glitch Day" },
        { ru: "Всемирный день борьбы с киберцензурой", en: "World Day Against Cyber Censorship" },
        { ru: "Всемирный день почки", en: "World Kidney Day" },
        { ru: "Всемирный день борьбы с глаукомой", en: "World Glaucoma Day" },
        { ru: "Международный день школьного питания", en: "International School Meals Day" },
        { ru: "День организации домашнего офиса", en: "Home Office Organization Day" },
        { ru: "День работников уголовно-исполнительной системы Минюста РФ", en: "Russian Penal System Workers Day" }
    ],
    13: [
        { ru: "Всемирный день сна", en: "World Sleep Day" },
        { ru: "Всемирный день почки", en: "World Kidney Day" },
        { ru: "День калмыцкой поэзии (Россия)", en: "Kalmyk Poetry Day (Russia)" },
        { ru: "День тайского слона (Таиланд)", en: "Thai Elephant Day (Thailand)" },
        { ru: "День любителей попкорна (США)", en: "Popcorn Lovers Day (USA)" },
        { ru: "Всемирный день рислинга", en: "World Riesling Day" },
        { ru: "Всемирный день осведомленности об эндометриозе", en: "World Endometriosis Awareness Day" },
        { ru: "День романтической выпивки", en: "Romantic Drink Day" },
        { ru: "День неприятностей «Пятница, тринадцатое»", en: "Friday the 13th Day" }
    ],
    14: [
        { ru: "Международный день числа Пи", en: "International Pi Day" },
        { ru: "Всемирный день сна", en: "World Sleep Day" },
        { ru: "День православной книги (Россия)", en: "Orthodox Book Day (Russia)" },
        { ru: "День рождения бутерброда", en: "Sandwich Birthday" },
        { ru: "Международный день действий против плотин", en: "International Day of Action for Rivers" },
        { ru: "День безобразно хорошего настроения", en: "Ugly Good Mood Day" },
        { ru: "День рождения видеомагнитофона", en: "VCR Birthday" },
        { ru: "День детского творчества", en: "Children's Creativity Day" },
        { ru: "Белый день (Япония, Корея, Тайвань)", en: "White Day (Japan, Korea, Taiwan)" },
        { ru: "День спасения пауков (США)", en: "Save a Spider Day (USA)" },
        { ru: "Авдотья Весновка (народный)", en: "Avdotya Vesnovka (Folk)" }
    ],
    15: [
        { ru: "Всемирный день защиты прав потребителей", en: "World Consumer Rights Day" },
        { ru: "День Конституции Республики Беларусь", en: "Constitution Day of the Republic of Belarus" },
        { ru: "День работников бытового обслуживания и ЖКХ (Россия)", en: "Russian Consumer Services and Housing Workers Day" },
        { ru: "Всемирный день уважения", en: "World Respect Day" },
        { ru: "Международный день борьбы с исламофобией", en: "International Day to Combat Islamophobia" },
        { ru: "День мечтания о розовых кустах", en: "Day of Dreaming of Rose Bushes" },
        { ru: "День рождения эскалатора", en: "Escalator Birthday" },
        { ru: "День любителей арахиса (США)", en: "Peanut Lovers Day (USA)" },
        { ru: "Федот Ветронос (народный)", en: "Fedot Vetronos (Folk)" }
    ],
        16: [
        { ru: "День работников бытового обслуживания населения и ЖКХ (Россия)", en: "Russian Consumer Services and Housing Workers Day" },
        { ru: "День подразделений экономической безопасности органов внутренних дел (Россия)", en: "Russian Economic Security Units Day" },
        { ru: "День цветных карандашей", en: "Colored Pencils Day" },
        { ru: "День без селфи", en: "No Selfie Day" },
        { ru: "День «Ты все делаешь правильно»", en: "You Are Doing Great Day" },
        { ru: "День спонтанности", en: "Spontaneity Day" },
        { ru: "День туши для ресниц", en: "Mascara Day" },
        { ru: "День свободы информации", en: "Freedom of Information Day" },
        { ru: "День панды", en: "Panda Day" },
        { ru: "День любви к натуральным кудрям (США)", en: "Natural Curls Appreciation Day (USA)" },
        { ru: "Евтропиев день / Медвежье пробуждение (народный)", en: "Evtropiev Day / Bear Awakening (Folk)" }
    ],
    17: [
        { ru: "День гречневой каши", en: "Buckwheat Porridge Day" },
        { ru: "Праздник шепота", en: "Whisper Festival" },
        { ru: "День подводной лодки", en: "Submarine Day" },
        { ru: "День встречи ветра с Южного Полюса", en: "Meeting of the Wind from the South Pole Day" },
        { ru: "Всемирный день социальной работы", en: "World Social Work Day" },
        { ru: "День святого Патрика", en: "St. Patrick's Day" },
        { ru: "День девочек у костра (США)", en: "Girl Scouts Day (USA)" },
        { ru: "День защиты детей (Бангладеш)", en: "Children's Day (Bangladesh)" },
        { ru: "День рождения калифорния", en: "Californium Birthday" },
        { ru: "Герасим Грачевник (народный)", en: "Gerasim Grachevnik (Folk)" }
    ],
    18: [
        { ru: "День Внутренних войск Республики Беларусь", en: "Internal Troops Day of the Republic of Belarus" },
        { ru: "День яичницы", en: "Scrambled Eggs Day" },
        { ru: "День ящиков, ящичков и коробочек", en: "Boxes, Boxes and Little Boxes Day" },
        { ru: "Праздник вещих снов", en: "Prophetic Dreams Festival" },
        { ru: "День рождения электрической бритвы", en: "Electric Razor Birthday" },
        { ru: "День Парижской коммуны", en: "Paris Commune Day" },
        { ru: "Всемирный день вторичной переработки отходов", en: "World Recycling Day" },
        { ru: "Национальный день неловких моментов (США)", en: "National Awkward Moments Day (USA)" },
        { ru: "День Шилы (Ирландия)", en: "Sheila's Day (Ireland)" },
        { ru: "Конон Огородник (народный)", en: "Konon Ogorodnik (Folk)" }
    ],
    19: [
        { ru: "Международный день «Почитай мне!»", en: "International Read to Me Day" },
        { ru: "День клиента", en: "Client's Day" },
        { ru: "Первый день без шапки", en: "First Day Without a Hat" },
        { ru: "День моряка-подводника", en: "Submariner's Day" },
        { ru: "День шприца", en: "Syringe Day" },
        { ru: "День «Давайте смеяться»", en: "Let's Laugh Day" },
        { ru: "День черепашек-ниндзя (США)", en: "Teenage Mutant Ninja Turtles Day (USA)" },
        { ru: "День отца (Италия)", en: "Father's Day (Italy)" },
        { ru: "Международный день таксономиста", en: "International Taxonomist Day" }
    ],
    20: [
        { ru: "Международный день счастья", en: "International Day of Happiness" },
        { ru: "Всемирный день рассказывания историй", en: "World Storytelling Day" },
        { ru: "День весеннего равноденствия", en: "Spring Equinox Day" },
        { ru: "Международный день астрологии", en: "International Astrology Day" },
        { ru: "Международный день Франкофонии", en: "International Francophonie Day" },
        { ru: "Всемирный день сна", en: "World Sleep Day" },
        { ru: "День радиоэлектронной разведки", en: "Electronic Warfare Day" },
        { ru: "Всемирный день лягушки", en: "World Frog Day" },
        { ru: "День поцелуя жениха (США)", en: "Kiss Your Fiancé Day (USA)" },
        { ru: "День «Закрой разрыв» (Австралия)", en: "Close the Gap Day (Australia)" },
        { ru: "Василий Капельник (народный)", en: "Vasily Kapelnik (Folk)" }
    ],
        21: [
        { ru: "Международный день лесов", en: "International Day of Forests" },
        { ru: "Международный день борьбы за ликвидацию расовой дискриминации", en: "International Day for the Elimination of Racial Discrimination" },
        { ru: "Всемирный день людей с синдромом Дауна", en: "World Down Syndrome Day" },
        { ru: "Международный день кукольника", en: "World Puppetry Day" },
        { ru: "Всемирный день поэзии", en: "World Poetry Day" },
        { ru: "Международный день Навруз", en: "International Day of Nowruz" },
        { ru: "День французского хлеба (США)", en: "French Bread Day (USA)" },
        { ru: "День красного носа (Великобритания)", en: "Red Nose Day (UK)" },
        { ru: "День гармонии (Австралия)", en: "Harmony Day (Australia)" },
        { ru: "Хакасский Новый год Чыл Пазы (Россия)", en: "Khakass New Year Chyl Pazy (Russia)" },
        { ru: "Родительская суббота (православие)", en: "Parents' Saturday (Orthodox)" },
        { ru: "День памяти иконы Божией Матери «Знамение» Курско-Коренной (православие)", en: "Kursk-Korennaya Icon of the Mother of God 'The Sign' Day (Orthodox)" }
    ],
    22: [
        { ru: "Всемирный день водных ресурсов", en: "World Water Day" },
        { ru: "Международный день Балтийского моря", en: "International Baltic Sea Day" },
        { ru: "Международный день таксиста", en: "International Taxi Driver Day" },
        { ru: "День работников бытового обслуживания населения и ЖКХ (Россия)", en: "Russian Consumer Services and Housing Workers Day" },
        { ru: "День берлинского медведя (Германия)", en: "Berlin Bear Day (Germany)" },
        { ru: "День брокколи (США)", en: "Broccoli Day (USA)" },
        { ru: "День гордости Гриффиндора", en: "Gryffindor Pride Day" },
        { ru: "День пения (Северная Америка)", en: "Singing Day (North America)" },
        { ru: "День первого кинопоказа", en: "First Cinema Screening Day" },
        { ru: "Сороки / День памяти 40 Севастийских мучеников (православие)", en: "Soroki / 40 Martyrs of Sebaste Day (Orthodox)" }
    ],
    23: [
        { ru: "Всемирный метеорологический день", en: "World Meteorological Day" },
        { ru: "День работников гидрометеорологической службы России", en: "Russian Hydrometeorological Service Workers Day" },
        { ru: "Всемирный день медведя", en: "World Bear Day" },
        { ru: "День красивого взгляда (День специалиста по бровям и ресницам)", en: "Beautiful Look Day (Brow and Lash Specialist Day)" },
        { ru: "День атеиста", en: "Atheist Day" },
        { ru: "День Конституции Чеченской Республики (Россия)", en: "Constitution Day of the Chechen Republic (Russia)" },
        { ru: "Национальный день щенков (США)", en: "National Puppy Day (USA)" },
        { ru: "День чиа (США)", en: "Chia Day (USA)" },
        { ru: "День моря (Боливия)", en: "Sea Day (Bolivia)" },
        { ru: "День Республики (Пакистан)", en: "Republic Day (Pakistan)" },
        { ru: "День памяти преподобномученика Никона (православие)", en: "St. Nikon the Martyr Day (Orthodox)" }
    ],
    24: [
        { ru: "Всемирный день борьбы с туберкулезом", en: "World Tuberculosis Day" },
        { ru: "Международный день права на установление истины", en: "International Day for the Right to the Truth" },
        { ru: "Международный день борьбы с депрессией", en: "International Day Against Depression" },
        { ru: "День штурманской службы ВВС России", en: "Russian Air Force Navigator Service Day" },
        { ru: "День мастера маникюра", en: "Manicurist Day" },
        { ru: "День вверх тормашками", en: "Upside Down Day" },
        { ru: "День рождения куриного окорочка", en: "Chicken Drumstick Birthday" },
        { ru: "День рождения паровоза", en: "Steam Locomotive Birthday" },
        { ru: "День памяти святителя Евфимия Новгородского (православие)", en: "St. Euthymius of Novgorod Day (Orthodox)" }
    ],
    25: [
        { ru: "День работника культуры России", en: "Russian Cultural Worker's Day" },
        { ru: "Международный день памяти жертв рабства и трансатлантической работорговли", en: "International Day of Remembrance of the Victims of Slavery" },
        { ru: "Международный день солидарности с сотрудниками ООН, содержащимися под стражей", en: "International Day of Solidarity with Detained UN Staff" },
        { ru: "Международный день спортивного кино", en: "International Sports Film Day" },
        { ru: "Международный день прокрастинации", en: "International Procrastination Day" },
        { ru: "Международный день вафель", en: "International Waffle Day" },
        { ru: "День чтения произведений Джона Толкина", en: "Tolkien Reading Day" },
        { ru: "Праздник баламута", en: "Balamut Festival" },
        { ru: "День почтовой открытки", en: "Postcard Day" },
        { ru: "День добрых дел", en: "Good Deeds Day" },
        { ru: "День Воли (Беларусь)", en: "Freedom Day (Belarus)" },
        { ru: "День независимости Греции", en: "Independence Day (Greece)" }
    ],
        26: [
        { ru: "День рождения медицинского пластыря", en: "Medical Plaster Birthday" },
        { ru: "День отправки весточки весне на воздушном шарике", en: "Day of Sending a Message to Spring on a Balloon" },
        { ru: "День одиночества", en: "Loneliness Day" },
        { ru: "День собственного праздника", en: "Own Holiday Day" },
        { ru: "Фиолетовый день (День борьбы с эпилепсией)", en: "Purple Day (Epilepsy Awareness Day)" },
        { ru: "Праздник грустных осликов", en: "Sad Donkeys Festival" },
        { ru: "День сотрудников подразделений по борьбе с хищениями на транспорте (Россия)", en: "Russian Transport Theft Units Day" },
        { ru: "Никифоров день (народный)", en: "Nikiforov Day (Folk)" },
        { ru: "Четверток Великого канона / Мариино стояние (православие)", en: "Thursday of the Great Canon / St. Mary of Egypt Standing (Orthodox)" }
    ],
    27: [
        { ru: "Всемирный день театра", en: "World Theatre Day" },
        { ru: "Международный день виски", en: "International Whisky Day" },
        { ru: "День нефролога", en: "Nephrologist Day" },
        { ru: "День летающих свинок", en: "Flying Pigs Day" },
        { ru: "День гусиной кожи", en: "Goosebumps Day" },
        { ru: "День памяти преподобного Венедикта Нурсийского (православие)", en: "St. Benedict of Nursia Day (Orthodox)" },
        { ru: "Феодоровская икона Божией Матери (православие)", en: "Feodorovskaya Icon of the Mother of God (Orthodox)" }
    ],
    28: [
        { ru: "День уважения кошки", en: "Respect Your Cat Day" },
        { ru: "День эскимо", en: "Eskimo Pie Day" },
        { ru: "День больших перемен", en: "Big Changes Day" },
        { ru: "Всемирный день историка", en: "World Historian Day" },
        { ru: "Международный день нутрициолога", en: "International Nutritionist Day" },
        { ru: "Час Земли", en: "Earth Hour" },
        { ru: "День рождения стиральной машины", en: "Washing Machine Birthday" },
        { ru: "День резиновых калош", en: "Rubber Galoshes Day" },
        { ru: "Похвала Пресвятой Богородицы / Суббота Акафиста (православие)", en: "Praise of the Theotokos / Saturday of the Akathist (Orthodox)" }
    ],
    29: [
        { ru: "Международный день русалки", en: "International Mermaid Day" },
        { ru: "День скакания на одной ножке", en: "Hop on One Leg Day" },
        { ru: "День шампиньонов", en: "Champignon Day" },
        { ru: "День самопознания", en: "Self-Discovery Day" },
        { ru: "Неделя 5-я Великого поста / Мария Египетская (православие)", en: "5th Sunday of Great Lent / St. Mary of Egypt (Orthodox)" }
    ],
    30: [
        { ru: "Международный день за мир без отходов", en: "International Day of Zero Waste" },
        { ru: "День обнимания с солнцем", en: "Hugging the Sun Day" },
        { ru: "День карандаша", en: "Pencil Day" },
        { ru: "День бездомного человека", en: "Homeless Person Day" },
        { ru: "День прогулки по парку", en: "Walk in the Park Day" },
        { ru: "Всемирный день биполярного расстройства", en: "World Bipolar Day" },
        { ru: "День памяти преподобного Алексия, человека Божия (православие)", en: "St. Alexius, Man of God Day (Orthodox)" }
    ],
    31: [
        { ru: "Международный день резервного копирования (День бэкапа)", en: "World Backup Day" },
        { ru: "День разноцветных глаз (День гетерохромии)", en: "Heterochromia Day (Different Colored Eyes Day)" },
        { ru: "День Эйфелевой башни", en: "Eiffel Tower Day" },
        { ru: "День взятия Парижа", en: "Capture of Paris Day" },
        { ru: "Всемирный день липодистрофии", en: "World Lipodystrophy Day" },
        { ru: "Кирилл — Дери полоз (народный)", en: "Kirill - Deri Poloz (Folk)" }
    ]
    },

    // 3: Апрель
    3: {
            1: [
        { ru: "День смеха (День дурака)", en: "April Fools' Day" },
        { ru: "Международный день птиц", en: "International Bird Day" },
        { ru: "День математика (Россия)", en: "Mathematician's Day (Russia)" },
        { ru: "День коньяка", en: "Cognac Day" },
        { ru: "День съедобной книги", en: "Edible Book Day" },
        { ru: "День возвращения Снусмумрика", en: "Snufkin's Return Day" },
        { ru: "День пробуждения домового", en: "Domovoi Awakening Day" },
        { ru: "День рождения доллара", en: "Dollar Birthday" },
        { ru: "Международный день фриволите", en: "International Tatting Day" },
        { ru: "День детской йоги", en: "Children's Yoga Day" },
        { ru: "День прыжков по грязным лужам", en: "Jump in Muddy Puddles Day" }
    ],
    2: [
        { ru: "Международный день детской книги", en: "International Children's Book Day" },
        { ru: "День единения народов России и Белоруссии", en: "Day of Unity of the Peoples of Russia and Belarus" },
        { ru: "Всемирный день распространения информации о проблеме аутизма", en: "World Autism Awareness Day" },
        { ru: "Международный день проверки фактов", en: "International Fact-Checking Day" },
        { ru: "День хорьков", en: "Ferret Day" },
        { ru: "День апельсиновых сосулек", en: "Orange Icicle Day" },
        { ru: "День битвы подушками", en: "Pillow Fight Day" },
        { ru: "День бутерброда с арахисовой пастой и желе", en: "Peanut Butter and Jelly Sandwich Day" }
    ],
    3: [
        { ru: "Всемирный день вечеринки", en: "World Party Day" },
        { ru: "Всемирный день водных животных", en: "World Aquatic Animal Day" },
        { ru: "День рождения мобильного телефона", en: "Mobile Phone Birthday" },
        { ru: "День рождения кофемолки", en: "Coffee Grinder Birthday" },
        { ru: "День рождения штрихкода", en: "Barcode Birthday" },
        { ru: "День придумывания хороших примет", en: "Day of Inventing Good Omens" },
        { ru: "День Водяного", en: "Vodyanoy Day" },
        { ru: "День детской йоги", en: "Children's Yoga Day" },
        { ru: "День хороших людей", en: "Good People Day" },
        { ru: "День буррито", en: "Burrito Day" },
        { ru: "День ухода с нелюбимой работы", en: "Quit Your Unloved Job Day" }
    ],
    4: [
        { ru: "Международный день Интернета", en: "International Internet Day" },
        { ru: "Международный день разминирования", en: "International Mine Awareness Day" },
        { ru: "Международный день моркови", en: "International Carrot Day" },
        { ru: "День витамина С", en: "Vitamin C Day" },
        { ru: "Всемирный день крысы", en: "World Rat Day" },
        { ru: "День рождения НАТО", en: "NATO Birthday" },
        { ru: "День веб-мастера", en: "Webmaster Day" },
        { ru: "День прогулки вокруг чего-либо (США)", en: "Walk Around Something Day (USA)" },
        { ru: "День чистого света (Цинмин, Китай)", en: "Qingming Festival (China)" },
        { ru: "День «кордон блю» (США)", en: "Cordon Bleu Day (USA)" }
    ],
    5: [
        { ru: "Вербное воскресенье (Вход Господень в Иерусалим)", en: "Palm Sunday" },
        { ru: "День геолога", en: "Geologist's Day" },
        { ru: "Международный день супа", en: "International Soup Day" },
        { ru: "Международный день нравственности", en: "International Day of Conscience" },
        { ru: "День русской нации (Россия)", en: "Russian Nation Day (Russia)" },
        { ru: "День неонатолога (Россия)", en: "Neonatologist Day (Russia)" },
        { ru: "День закупщика и тендерного специалиста (Россия)", en: "Procurement and Tender Specialist Day (Russia)" },
        { ru: "День звона бубенцов на кошачьих ошейниках", en: "Cat Collar Bell Ringing Day" },
        { ru: "Праздник талой воды", en: "Meltwater Festival" },
        { ru: "День посадки деревьев (Южная Корея)", en: "Tree Planting Day (South Korea)" },
        { ru: "День одуванчика (США)", en: "Dandelion Day (USA)" }
    ],
        6: [
        { ru: "Международный день спорта на благо развития и мира", en: "International Day of Sport for Development and Peace" },
        { ru: "Всемирный день мультфильмов", en: "World Animation Day" },
        { ru: "День образования органов предварительного следствия в системе МВД России", en: "Russian MVD Preliminary Investigation Bodies Day" },
        { ru: "День рождения московского трамвая", en: "Moscow Tram Birthday" },
        { ru: "День разноцветных ленточек", en: "Multi-Colored Ribbons Day" },
        { ru: "Великий Понедельник (Страстная седмица)", en: "Great Monday (Holy Week)" },
        { ru: "День памяти святителя Артемия Солунского (православие)", en: "St. Artemius of Thessalonica Day (Orthodox)" }
    ],
    7: [
        { ru: "Благовещение Пресвятой Богородицы", en: "Annunciation of the Blessed Virgin Mary" },
        { ru: "Всемирный день здоровья", en: "World Health Day" },
        { ru: "День рождения Рунета", en: "Runet Birthday" },
        { ru: "Международный день бобра", en: "International Beaver Day" },
        { ru: "День памяти погибших подводников", en: "Day of Remembrance for Fallen Submariners" },
        { ru: "День косметолога", en: "Cosmetologist Day" },
        { ru: "День легкого пива", en: "Light Beer Day" },
        { ru: "Международный день памяти о геноциде в Руанде", en: "International Day of Reflection on the Genocide in Rwanda" },
        { ru: "Великий Вторник (Страстная седмица)", en: "Great Tuesday (Holy Week)" }
    ],
    8: [
        { ru: "Международный день цыган", en: "International Romani Day" },
        { ru: "День сотрудников военных комиссариатов России", en: "Russian Military Commissariat Employees Day" },
        { ru: "День рисования птиц", en: "Draw a Bird Day" },
        { ru: "День рождения пожарной лестницы", en: "Fire Escape Birthday" },
        { ru: "День сброса зимней шкурки", en: "Shedding Winter Skin Day" },
        { ru: "Праздник куража", en: "Courage Festival" },
        { ru: "Великая Среда (Страстная седмица)", en: "Great Wednesday (Holy Week)" },
        { ru: "Собор Архангела Гавриила (православие)", en: "Synaxis of Archangel Gabriel (Orthodox)" }
    ],
    9: [
        { ru: "День работников клининговой отрасли (Россия)", en: "Russian Cleaning Industry Workers Day" },
        { ru: "День взятия Кенигсберга", en: "Capture of Königsberg Day" },
        { ru: "День единорога", en: "Unicorn Day" },
        { ru: "День осведомленности об АСМР", en: "ASMR Awareness Day" },
        { ru: "День финского языка", en: "Finnish Language Day" },
        { ru: "Всемирный день конкани", en: "World Konkani Day" },
        { ru: "Великий Четверток (Страстная седмица)", en: "Great Thursday (Holy Week)" },
        { ru: "День памяти мученицы Матроны Солунской (православие)", en: "Martyr Matrona of Thessalonica Day (Orthodox)" }
    ],
    10: [
        { ru: "Международный день движения Сопротивления", en: "International Resistance Movement Day" },
        { ru: "Всемирный день гомеопатии", en: "World Homeopathy Day" },
        { ru: "День братьев и сестер", en: "Siblings Day" },
        { ru: "Глобальный день работы из дома", en: "Global Work from Home Day" },
        { ru: "День рождения английской булавки", en: "Safety Pin Birthday" },
        { ru: "День гречки", en: "Buckwheat Day" },
        { ru: "День банана", en: "Banana Day" },
        { ru: "День рождения спички", en: "Match Birthday" },
        { ru: "Великий Пяток (Страстная седмица)", en: "Great Friday (Holy Week)" }
    ],
        11: [
        { ru: "Всемирный день борьбы с болезнью Паркинсона", en: "World Parkinson's Disease Day" },
        { ru: "Всемирный день анимешника", en: "World Anime Day" },
        { ru: "День Конституции Республики Крым (Россия)", en: "Constitution Day of the Republic of Crimea (Russia)" },
        { ru: "День специалиста радиационной, химической и биологической защиты ВМФ РФ", en: "Russian Navy NBC Protection Specialist Day" },
        { ru: "Международный день «Луи Луи»", en: "International Louie Louie Day" },
        { ru: "Великая суббота (Страстная седмица)", en: "Holy Saturday (Holy Week)" },
        { ru: "День трех драконов", en: "Day of Three Dragons" },
        { ru: "Праздник неумелых рук", en: "Clumsy Hands Festival" },
        { ru: "День фастфуда путин (Канада)", en: "National Poutine Day (Canada)" }
    ],
    12: [
        { ru: "День космонавтики (Россия)", en: "Cosmonautics Day (Russia)" },
        { ru: "Международный день полета человека в космос", en: "International Day of Human Space Flight" },
        { ru: "Всемирный день авиации и космонавтики", en: "World Aviation and Cosmonautics Day" },
        { ru: "День войск противовоздушной обороны (Россия)", en: "Russian Air Defense Forces Day" },
        { ru: "Пасха (Светлое Христово Воскресение)", en: "Easter (Resurrection of Christ)" },
        { ru: "Международный день осознанных сновидений", en: "International Lucid Dreaming Day" },
        { ru: "Всемирный день хомяка", en: "World Hamster Day" },
        { ru: "День весеннего дождя", en: "Spring Rain Day" },
        { ru: "День добрых дел", en: "Good Deeds Day" },
        { ru: "День плетения из солнечных лучей", en: "Weaving from Sunbeams Day" }
    ],
    13: [
        { ru: "Всемирный день рок-н-ролла", en: "World Rock'n'Roll Day" },
        { ru: "День мецената и благотворителя (Россия)", en: "Patron and Philanthropist Day (Russia)" },
        { ru: "Всемирный день благодарности растениям", en: "World Plant Appreciation Day" },
        { ru: "День рождения троллейбуса", en: "Trolleybus Birthday" },
        { ru: "День общения с духом безмятежности", en: "Day of Communication with the Spirit of Serenity" },
        { ru: "День собак породы йоркширский терьер", en: "Yorkshire Terrier Day" },
        { ru: "День планирования обеда", en: "Plan Your Lunch Day" },
        { ru: "День настольной игры «Скрэббл»", en: "Scrabble Day" },
        { ru: "Светлая седмица (сплошная)", en: "Bright Week (Continuous)" }
    ],
    14: [
        { ru: "Всемирный квантовый день", en: "World Quantum Day" },
        { ru: "День медицинского сотрудника уголовно-исполнительной системы РФ", en: "Russian Penal System Medical Worker Day" },
        { ru: "Международный день внезапного смеха", en: "International Moment of Laughter Day" },
        { ru: "День воздушных шаров", en: "Balloon Day" },
        { ru: "День хрюкочущих зелюков", en: "Day of the Chortling Zelyuks" },
        { ru: "День «Достигни большего»", en: "Achieve More Day" },
        { ru: "День чизкейка с печеньем «Орео»", en: "Oreo Cheesecake Day" },
        { ru: "День бывших супругов и возлюбленных (США)", en: "Ex-Spouses and Lovers Day (USA)" },
        { ru: "Черный день (Южная Корея)", en: "Black Day (South Korea)" },
        { ru: "День памяти преподобной Марии Египетской (православие)", en: "St. Mary of Egypt Day (Orthodox)" },
        { ru: "Иверская икона Божией Матери (православие)", en: "Iveron Icon of the Mother of God (Orthodox)" }
    ],
    15: [
        { ru: "Международный день культуры", en: "International Day of Culture" },
        { ru: "День специалистов радиоэлектронной борьбы (Россия)", en: "Russian Electronic Warfare Specialist Day" },
        { ru: "День экологических знаний", en: "Environmental Knowledge Day" },
        { ru: "День лысых мужчин", en: "Bald Men Day" },
        { ru: "День «Макдоналдса»", en: "McDonald's Day" },
        { ru: "Всемирный день без мобильной связи", en: "World Day Without Mobile Connection" },
        { ru: "День путешествий налегке", en: "Travel Light Day" },
        { ru: "День кочегара", en: "Stoker Day" },
        { ru: "День нытиков", en: "Whiners Day" },
        { ru: "День микроволонтерства", en: "Microvolunteering Day" },
        { ru: "Тит Ледолом (народный)", en: "Tit Ledolom (Folk)" },
        { ru: "День памяти мученика Поликарпа Александрийского (православие)", en: "Martyr Polycarp of Alexandria Day (Orthodox)" },
        { ru: "День памяти преподобного Тита Чудотворца (православие)", en: "St. Titus the Wonderworker Day (Orthodox)" }
    ],
        16: [
        { ru: "Всемирный день голоса", en: "World Voice Day" },
        { ru: "День Чарли Чаплина", en: "Charlie Chaplin Day" },
        { ru: "День «Спасите слона»", en: "Save the Elephant Day" },
        { ru: "День коричного ветра", en: "Cinnamon Wind Day" },
        { ru: "День яиц Бенедикт", en: "Eggs Benedict Day" },
        { ru: "День осведомленности о стрессе", en: "Stress Awareness Day" },
        { ru: "Всемирный день точки с запятой", en: "World Semicolon Day" },
        { ru: "Никита Водопол / Праздник рыболовов (народный)", en: "Nikita Vodopol / Fishermen's Festival (Folk)" },
        { ru: "День памяти преподобного Никиты Исповедника (православие)", en: "St. Nikita the Confessor Day (Orthodox)" },
        { ru: "День иконы Божией Матери «Неувядаемый Цвет» (православие)", en: "Icon of the Mother of God 'Unfading Flower' Day (Orthodox)" }
    ],
    17: [
        { ru: "Всемирный день гемофилии", en: "World Hemophilia Day" },
        { ru: "Международный день денег", en: "International Day of Money" },
        { ru: "Международный день кофе (День эспрессо)", en: "International Coffee Day (Espresso Day)" },
        { ru: "День гармошечного зова", en: "Harmonica Call Day" },
        { ru: "День поэзии хайку", en: "Haiku Poetry Day" },
        { ru: "Международный день «Ford Mustang»", en: "International Ford Mustang Day" },
        { ru: "День бла-бла-бла", en: "Blah Blah Blah Day" },
        { ru: "День сырных шариков (США)", en: "Cheese Ball Day (USA)" },
        { ru: "День речных раков (США)", en: "Crawfish Day (USA)" },
        { ru: "Праздник иконы Божией Матери «Живоносный Источник» (православие)", en: "Icon of the Mother of God 'Life-Giving Spring' Day (Orthodox)" }
    ],
    18: [
        { ru: "Всемирный день радиолюбителя", en: "World Amateur Radio Day" },
        { ru: "Международный день памятников и исторических мест", en: "International Day for Monuments and Sites" },
        { ru: "Международный день цирка", en: "International Circus Day" },
        { ru: "Международный день жонглеров", en: "International Juggler's Day" },
        { ru: "День пляски в проснувшемся лесу", en: "Dance in the Awakened Forest Day" },
        { ru: "День воинской славы России (Ледовое побоище)", en: "Day of Military Glory of Russia (Battle on the Ice)" },
        { ru: "День дактилоскопии", en: "Fingerprint Day" },
        { ru: "Всемирный день игры «Марблс»", en: "World Marbles Day" },
        { ru: "День печенья в форме животных", en: "Animal Cracker Day" },
        { ru: "День очистки вашей аптечки", en: "Clean Out Your Medicine Cabinet Day" },
        { ru: "День благодарности электромонтеру", en: "Lineman Appreciation Day" },
        { ru: "Светлая суббота (православие)", en: "Bright Saturday (Orthodox)" }
    ],
    19: [
        { ru: "Антипасха / Фомино воскресенье (православие)", en: "Antipascha / Thomas Sunday (Orthodox)" },
        { ru: "Красная горка (народный)", en: "Krasnaya Gorka (Folk)" },
        { ru: "День поэзии и творческого мышления", en: "Poetry and Creative Thinking Day" },
        { ru: "День подснежника", en: "Snowdrop Day" },
        { ru: "День владельцев домашних животных", en: "Pet Owners Day" },
        { ru: "День велосипеда", en: "Bicycle Day" },
        { ru: "Всемирный день здоровья печени", en: "World Liver Day" },
        { ru: "День путешествующей улыбки", en: "Traveling Smile Day" },
        { ru: "День принятия Крыма, Тамани и Кубани в состав Российской империи", en: "Day of Acceptance of Crimea, Taman and Kuban into the Russian Empire" },
        { ru: "День советской науки", en: "Soviet Science Day" },
        { ru: "Шутливый день", en: "Joking Day" },
        { ru: "Праздник читателя этикеток", en: "Label Reader's Day" },
        { ru: "День российской полиграфии", en: "Russian Printing Day" },
        { ru: "День памяти жертв геноцида советского народа", en: "Day of Remembrance of the Victims of the Soviet People's Genocide" },
        { ru: "День юридической службы МВД РФ", en: "Russian MVD Legal Service Day" },
        { ru: "День работников службы занятости РФ", en: "Russian Employment Service Workers Day" },
        { ru: "Всемирный день синдрома раздраженного кишечника", en: "World Irritable Bowel Syndrome Day" },
        { ru: "День работника ломоперерабатывающей отрасли", en: "Scrap Processing Industry Worker's Day" },
        { ru: "День врождённой диафрагмальной грыжи", en: "Congenital Diaphragmatic Hernia Day" },
        { ru: "Всемирный день филэллина", en: "World Philhellene Day" }
    ],
    20: [
        { ru: "Национальный день донора в России", en: "National Blood Donor Day in Russia" },
        { ru: "День китайского языка (ООН)", en: "Chinese Language Day (UN)" },
        { ru: "День поисков смысла жизни", en: "Search for the Meaning of Life Day" },
        { ru: "День двойников", en: "Doppelganger Day" },
        { ru: "День охоты на королевского кракозябра", en: "Royal Squiggle Hunt Day" },
        { ru: "День вилкокрута и ложкочерпия", en: "Forktwister and Spoonladle Day" },
        { ru: "День карельской и вепсской письменности (Россия)", en: "Karelian and Veps Writing Day (Russia)" },
        { ru: "Акулина Гречишница / День задабривания русалок (народный)", en: "Akulina Grechishnitsa / Day of Appeasing Mermaids (Folk)" }
    ],
        21: [
        { ru: "Международный день пряника", en: "International Gingerbread Day" },
        { ru: "День главного бухгалтера (День Главбуха)", en: "Chief Accountant Day" },
        { ru: "День чемоданов", en: "Suitcase Day" },
        { ru: "Всемирный день творчества и инновационной деятельности", en: "World Creativity and Innovation Day" },
        { ru: "День прекрасных бульдогов (США)", en: "Beautiful Bulldog Day (USA)" },
        { ru: "День чая (Великобритания)", en: "Tea Day (UK)" },
        { ru: "Радоница (православие)", en: "Radonitsa (Orthodox)" },
        { ru: "День памяти апостолов от 70 Иродиона, Агава, Асинкрита, Руфа, Флегонта, Ерма", en: "Apostles Herodion, Agabus, Asyncritus, Rufus, Phlegon, Hermes Day (Orthodox)" }
    ],
    22: [
        { ru: "День Земли", en: "Earth Day" },
        { ru: "Праздник мухлевщиков", en: "Fly Fishers Festival" },
        { ru: "День старого программиста", en: "Old Programmer's Day" },
        { ru: "День весенних брудершафтов", en: "Spring Bruderschaft Day" },
        { ru: "Международный день секретаря", en: "International Secretary Day" },
        { ru: "Всемирный день селфи Земли", en: "World Earth Selfie Day" },
        { ru: "День родников и ключей", en: "Springs and Keys Day" },
        { ru: "День жевательного мармелада (США)", en: "Gummy Candy Day (USA)" },
        { ru: "День памяти мученика Евпсихия", en: "Martyr Evpsychius Day (Orthodox)" }
    ],
    23: [
        { ru: "Всемирный день книги и авторского права", en: "World Book and Copyright Day" },
        { ru: "Международный день английского языка", en: "International English Language Day" },
        { ru: "День свиданий под Луной", en: "Moonlight Date Day" },
        { ru: "День кактусовода", en: "Cactus Grower Day" },
        { ru: "День «Воспользуйся шансом»", en: "Take a Chance Day" },
        { ru: "Всемирный день лабораторий", en: "World Laboratory Day" },
        { ru: "Всемирный день настольного тенниса", en: "World Table Tennis Day" },
        { ru: "День вишневого чизкейка (США)", en: "Cherry Cheesecake Day (USA)" },
        { ru: "Ночь книги (Великобритания)", en: "World Book Night (UK)" },
        { ru: "День памяти мучеников Терентия, Помпия, Африкана и иных", en: "Martyrs Terence, Pompeius, Africanus Day (Orthodox)" }
    ],
    24: [
        { ru: "Международный день солидарности молодежи", en: "International Youth Solidarity Day" },
        { ru: "Всемирный день защиты подопытных животных", en: "World Day for Laboratory Animals" },
        { ru: "День витражных сказок", en: "Stained Glass Fairy Tale Day" },
        { ru: "День рождения газированной воды", en: "Carbonated Water Birthday" },
        { ru: "День модной революции", en: "Fashion Revolution Day" },
        { ru: "День сосиски в тесте", en: "Hot Dog Day" },
        { ru: "День собак-поводырей", en: "Guide Dog Day" },
        { ru: "День памяти священномученика Антипы", en: "Hieromartyr Antipas Day (Orthodox)" }
    ],
    25: [
        { ru: "День ДНК", en: "DNA Day" },
        { ru: "Всемирный день борьбы против малярии", en: "World Malaria Day" },
        { ru: "День дочери", en: "Daughter's Day" },
        { ru: "День бумажных самолетиков", en: "Paper Airplane Day" },
        { ru: "Всемирный день пингвинов", en: "World Penguin Day" },
        { ru: "День биолога", en: "Biologist's Day" },
        { ru: "День астрономии", en: "Astronomy Day" },
        { ru: "Международный день делегата", en: "International Delegate's Day" },
        { ru: "Всемирный день тайцзи и цигун", en: "World Tai Chi and Qigong Day" },
        { ru: "День чувашского языка", en: "Chuvash Language Day" },
        { ru: "Всемирный день ветеринарного врача", en: "World Veterinary Day" },
        { ru: "День памяти преподобного Василия исповедника", en: "St. Basil the Confessor Day (Orthodox)" }
    ],
        26: [
        { ru: "День памяти погибших в радиационных авариях и катастрофах", en: "Day of Remembrance for Radiation Accident and Catastrophe Victims" },
        { ru: "Международный день интеллектуальной собственности", en: "World Intellectual Property Day" },
        { ru: "Всемирный день породненных городов", en: "World Day of Sister Cities" },
        { ru: "День нотариата в России", en: "Notary Day in Russia" },
        { ru: "День сметчика в России", en: "Estimator Day in Russia" },
        { ru: "Международный день памяти о чернобыльской катастрофе", en: "International Chernobyl Disaster Remembrance Day" },
        { ru: "День массажиста", en: "Massage Therapist Day" },
        { ru: "Международный день варки картофеля", en: "International Potato Cooking Day" },
        { ru: "День вылазок в параллельные миры", en: "Day of Trips to Parallel Worlds" },
        { ru: "Праздник незнакомых людей", en: "Strangers Festival" },
        { ru: "Неделя 3-я по Пасхе, святых жен-мироносиц", en: "3rd Week after Easter, Sunday of the Myrrh-Bearing Women" },
        { ru: "Фомаида Медуница (народный)", en: "Fomaida Medunitsa (Folk)" }
    ],
    27: [
        { ru: "День российского парламентаризма", en: "Russian Parliamentarism Day" },
        { ru: "Всемирный день графического дизайна", en: "World Graphic Design Day" },
        { ru: "День Республики Саха (Якутия)", en: "Sakha Republic (Yakutia) Day" },
        { ru: "День азбуки Морзе", en: "Morse Code Day" },
        { ru: "День работников вахтового метода (День вахтовика)", en: "Shift Workers Day" },
        { ru: "Международный день ворон и воронов", en: "International Crow and Raven Day" },
        { ru: "День рождения «памперсов»", en: "Diaper Birthday" },
        { ru: "День ветеринарного врача", en: "Veterinarian Day" },
        { ru: "День родителей домашних животных", en: "Pet Parents Day" },
        { ru: "День скульптуры", en: "Sculpture Day" },
        { ru: "День лягушек", en: "Frog Day" },
        { ru: "Мартын Лисогон (народный)", en: "Martyn Lisogon (Folk)" }
    ],
    28: [
        { ru: "Всемирный день охраны труда", en: "World Day for Safety and Health at Work" },
        { ru: "День работников скорой медицинской помощи", en: "Emergency Medical Services Workers Day" },
        { ru: "Международный день памяти рабочих", en: "International Workers' Memorial Day" },
        { ru: "День химической безопасности", en: "Chemical Safety Day" },
        { ru: "День шифровальной службы МВД РФ", en: "Russian MVD Cryptographic Service Day" },
        { ru: "День французского бульдога", en: "French Bulldog Day" },
        { ru: "День рождения воздушного кондиционера", en: "Air Conditioner Birthday" },
        { ru: "День космического туриста", en: "Space Tourist Day" },
        { ru: "День супергероев", en: "Superhero Day" },
        { ru: "Пудов день / День пасечника (народный)", en: "Pudov Day / Beekeeper's Day (Folk)" }
    ],
    29: [
        { ru: "Международный день танца", en: "International Dance Day" },
        { ru: "Всемирный день исполнения детских желаний", en: "World Day of Children's Wishes" },
        { ru: "День памяти жертв применения химического оружия", en: "Day of Remembrance for all Victims of Chemical Warfare" },
        { ru: "День рождения застежки-молнии", en: "Zipper Birthday" },
        { ru: "День загадочных чердаков", en: "Mysterious Attics Day" },
        { ru: "День паркура", en: "Parkour Day" },
        { ru: "День жареных креветок", en: "Fried Shrimp Day" },
        { ru: "Арина — урви берега (народный)", en: "Arina — Urvi Berega (Folk)" }
    ],
    30: [
        { ru: "День пожарной охраны России", en: "Russian Fire Protection Day" },
        { ru: "Международный день джаза", en: "International Jazz Day" },
        { ru: "День коренных малочисленных народов РФ", en: "Russian Indigenous Peoples Day" },
        { ru: "Вальпургиева ночь / Белтейн", en: "Walpurgis Night / Beltane" },
        { ru: "День свечника", en: "Candlemaker Day" },
        { ru: "День честности", en: "Honesty Day" },
        { ru: "День стильной прически", en: "Stylish Hairstyle Day" },
        { ru: "День изюма", en: "Raisin Day" },
        { ru: "Зосима Пчельник (народный)", en: "Zosima Pchelnik (Folk)" }
    ]
    },

    // 4: Май
    4: { // Май
    1: [
        { ru: "Праздник Весны и Труда", en: "Spring and Labour Day" },
        { ru: "День международной солидарности трудящихся", en: "International Workers' Day" },
        { ru: "День Гавайских гирлянд", en: "Lei Day" },
        { ru: "День рождения почтовой марки", en: "Postage Stamp Day" },
        { ru: "Всемирный день лабиринта", en: "World Labyrinth Day" },
        { ru: "День бесплатных комиксов", en: "Free Comic Book Day" },
        { ru: "День любви на Гаити", en: "Haitian Love Day" },
        { ru: "День шоколадного парфе", en: "National Chocolate Parfait Day" }
    ],
    2: [
        { ru: "Православная Пасха", en: "Orthodox Easter" },
        { ru: "Всемирный день смеха", en: "World Laughter Day" },
        { ru: "Всемирный день тунца", en: "World Tuna Day" },
        { ru: "Международный день Гарри Поттера", en: "International Harry Potter Day" },
        { ru: "День братьев и сестёр", en: "Brothers and Sisters Day" },
        { ru: "День шоколадных трюфелей", en: "National Truffle Day" },
        { ru: "Всемирный день скрапбукинга", en: "World Scrapbooking Day" },
        { ru: "День игры на укулеле", en: "National Play Your Ukulele Day" }
    ],
    3: [
        { ru: "Всемирный день свободы печати", en: "World Press Freedom Day" },
        { ru: "Всемирный день Солнца", en: "World Sun Day" },
        { ru: "Международный день леопарда", en: "International Leopard Day" },
        { ru: "День конституции Польши", en: "Polish Constitution Day" },
        { ru: "День конституции Японии", en: "Constitution Memorial Day in Japan" },
        { ru: "День шоколадного заварного крема", en: "National Chocolate Custard Day" },
        { ru: "День обуви разного цвета", en: "National Two Different Colored Shoes Day" },
        { ru: "День паранормальных явлений", en: "National Paranormal Day" }
    ],
    4: [
        { ru: "Международный день пожарных", en: "International Firefighters' Day" },
        { ru: "День Звёздных войн", en: "Star Wars Day" },
        { ru: "Всемирный день борьбы с астмой", en: "World Asthma Day" },
        { ru: "День зелени в Японии", en: "Greenery Day" },
        { ru: "День молодёжи Китая", en: "Chinese Youth Day" },
        { ru: "День апельсинового сока", en: "National Orange Juice Day" },
        { ru: "День засахаренной апельсиновой корки", en: "National Candied Orange Peel Day" },
        { ru: "День уважения к курам", en: "International Respect for Chickens Day" }
    ],
    5: [
        { ru: "Международный день акушерки", en: "International Day of the Midwife" },
        { ru: "Всемирный день гигиены рук", en: "World Hand Hygiene Day" },
        { ru: "День водолаза в России", en: "Divers' Day in Russia" },
        { ru: "День шифровальщика в России", en: "Cryptographers' Day in Russia" },
        { ru: "День детей в Японии", en: "Children's Day in Japan" },
        { ru: "День детей в Южной Корее", en: "Children's Day in South Korea" },
        { ru: "Синко де Майо", en: "Cinco de Mayo" },
        { ru: "Всемирный день португальского языка", en: "World Portuguese Language Day" },
        { ru: "День карикатуриста", en: "National Cartoonists Day" }
    ],
    6: [
        { ru: "Международный день против диет", en: "International No Diet Day" },
        { ru: "День святого Георгия Победоносца", en: "Saint George's Day" },
        { ru: "День герба и флага Москвы", en: "Moscow Coat of Arms and Flag Day" },
        { ru: "День независимости вегетарианцев", en: "Vegetarian Independence Day" },
        { ru: "День медсестры в США", en: "National Nurses Day" },
        { ru: "День напитков", en: "National Beverage Day" },
        { ru: "День блинчиков сюзетт", en: "National Crepe Suzette Day" },
        { ru: "День домашнего задания без заданий", en: "No Homework Day" }
    ],
    7: [
        { ru: "День радио в России", en: "Radio Day in Russia" },
        { ru: "День создания Вооружённых Сил России", en: "Russian Armed Forces Foundation Day" },
        { ru: "День связиста и специалиста радиотехнической службы ВМФ", en: "Russian Navy Radio Engineering Day" },
        { ru: "Всемирный день сирот СПИДа", en: "World AIDS Orphans Day" },
        { ru: "День космоса в США", en: "National Space Day" },
        { ru: "День героев школьных обедов", en: "School Lunch Hero Day" },
        { ru: "День лимонада", en: "National Lemonade Day" },
        { ru: "День жареной бараньей ноги", en: "National Roast Leg of Lamb Day" }
    ],
    8: [
        { ru: "Всемирный день Красного Креста и Красного Полумесяца", en: "World Red Cross and Red Crescent Day" },
        { ru: "День Победы в Европе", en: "Victory in Europe Day" },
        { ru: "Всемирный день борьбы с раком яичников", en: "World Ovarian Cancer Day" },
        { ru: "Всемирный день мигрирующих птиц", en: "World Migratory Bird Day" },
        { ru: "Всемирный день справедливой торговли", en: "World Fair Trade Day" },
        { ru: "Международный день талассемии", en: "International Thalassemia Day" },
        { ru: "День рождения Кока-Колы", en: "Coca-Cola Birthday" },
        { ru: "День пирога с кокосовым кремом", en: "National Coconut Cream Pie Day" }
    ],
    9: [
        { ru: "День Победы", en: "Victory Day" },
        { ru: "День Европы", en: "Europe Day" },
        { ru: "День матери в США и ряде других стран", en: "Mother's Day" },
        { ru: "День Гоку", en: "Goku Day" },
        { ru: "День памяти и примирения", en: "Time of Remembrance and Reconciliation" },
        { ru: "День потерянных носков", en: "National Lost Sock Memorial Day" },
        { ru: "День ирисок с маслом", en: "National Butterscotch Brownie Day" },
        { ru: "День независимости Румынии", en: "Romanian Independence Day" }
    ],
    10: [
        { ru: "День матери в Мексике", en: "Mother's Day in Mexico" },
        { ru: "Всемирный день борьбы с волчанкой", en: "World Lupus Day" },
        { ru: "Всемирный день движения для здоровья", en: "World Move for Health Day" },
        { ru: "День банковского работника Кыргызстана", en: "Bank Workers' Day in Kyrgyzstan" },
        { ru: "День книги в Германии", en: "Book Day in Germany" },
        { ru: "День креветок", en: "National Shrimp Day" },
        { ru: "День уборки в комнате", en: "National Clean Up Your Room Day" },
        { ru: "День малого бизнеса в США", en: "National Small Business Day" }
    ],
    11: [
        { ru: "Радоница", en: "Radonitsa" },
        { ru: "Национальный день технологий в Индии", en: "National Technology Day in India" },
        { ru: "День гимна Аргентины", en: "Argentine National Anthem Day" },
        { ru: "День рождения Мюнхгаузена", en: "Baron Munchausen's Birthday" },
        { ru: "День сумеречной зоны", en: "National Twilight Zone Day" },
        { ru: "День еды без ограничений", en: "National Eat What You Want Day" },
        { ru: "День пенных роликов", en: "National Foam Rolling Day" },
        { ru: "День фраппе с мокко", en: "National Mocha Frappe Day" }
    ],
    12: [
        { ru: "Международный день медицинской сестры", en: "International Nurses Day" },
        { ru: "Международный день здоровья растений", en: "International Day of Plant Health" },
        { ru: "День экологического образования в России", en: "Environmental Education Day in Russia" },
        { ru: "Всемирный день осведомлённости о фибромиалгии", en: "Fibromyalgia Awareness Day" },
        { ru: "Международный день синдрома хронической усталости", en: "International ME/CFS Awareness Day" },
        { ru: "День одометра", en: "National Odometer Day" },
        { ru: "День ореховой помадки", en: "National Nutty Fudge Day" },
        { ru: "День лимонного пирога в США", en: "National Limerick Day" }
    ],
    13: [
        { ru: "День Черноморского флота России", en: "Russian Black Sea Fleet Day" },
        { ru: "День охранно-конвойной службы МВД России", en: "Russian Police Escort Service Day" },
        { ru: "Международный день хумуса", en: "International Hummus Day" },
        { ru: "Всемирный день коктейля", en: "World Cocktail Day" },
        { ru: "День яблочного пирога", en: "National Apple Pie Day" },
        { ru: "День фруктового коктейля", en: "National Fruit Cocktail Day" },
        { ru: "День прыжков лягушек", en: "National Frog Jumping Day" },
        { ru: "День настольных игр", en: "National Board Game Day" }
    ],
    14: [
        { ru: "День фрилансера в России", en: "Freelancer Day in Russia" },
        { ru: "Всемирный день борьбы с гипертонией лёгких", en: "Pulmonary Hypertension Awareness Day" },
        { ru: "День рождения вазелина", en: "Vaseline Birthday" },
        { ru: "День танца маленьких утят", en: "National Dance Like a Chicken Day" },
        { ru: "День печенья с пахтой", en: "National Buttermilk Biscuit Day" },
        { ru: "День любителей чихуахуа", en: "International Chihuahua Appreciation Day" },
        { ru: "День приличия", en: "National Decency Day" },
        { ru: "День независимости Парагвая", en: "Paraguay Independence Day" }
    ],
    15: [
        { ru: "Международный день семей", en: "International Day of Families" },
        { ru: "Международный день климата", en: "International Climate Day" },
        { ru: "День Московского метрополитена", en: "Moscow Metro Day" },
        { ru: "День осетинского языка и литературы", en: "Ossetian Language and Literature Day" },
        { ru: "Международный день астрономии", en: "International Astronomy Day" },
        { ru: "День шоколадной крошки", en: "National Chocolate Chip Day" },
        { ru: "День соломенной шляпы", en: "National Straw Hat Day" },
        { ru: "День учителя в Мексике", en: "Teachers' Day in Mexico" },
        { ru: "День учителя в Южной Корее", en: "Teachers' Day in South Korea" }
    ],
    16: [
        { ru: "Международный день света", en: "International Day of Light" },
        { ru: "Международный день мирного сосуществования", en: "International Day of Living Together in Peace" },
        { ru: "День биографов", en: "National Biographers Day" },
        { ru: "День любви к деревьям", en: "National Love a Tree Day" },
        { ru: "День морских обезьянок", en: "National Sea Monkey Day" },
        { ru: "День барбекю", en: "National Barbecue Day" },
        { ru: "День мимозы", en: "National Mimosa Day" },
        { ru: "День официантов", en: "National Waitstaff Day" }
    ],
    17: [
        { ru: "Всемирный день электросвязи и информационного общества", en: "World Telecommunication and Information Society Day" },
        { ru: "Всемирный день борьбы с гипертонией", en: "World Hypertension Day" },
        { ru: "Международный день борьбы с гомофобией, трансфобией и бифобией", en: "International Day Against Homophobia, Transphobia and Biphobia" },
        { ru: "День Конституции Норвегии", en: "Norwegian Constitution Day" },
        { ru: "День Военно-морского флота Аргентины", en: "Argentine Navy Day" },
        { ru: "День выпечки", en: "World Baking Day" },
        { ru: "День вишнёвого коблера", en: "National Cherry Cobbler Day" },
        { ru: "День любителей грецких орехов", en: "National Walnut Day" }
    ],
    18: [
        { ru: "Международный день музеев", en: "International Museum Day" },
        { ru: "День Балтийского флота России", en: "Russian Baltic Fleet Day" },
        { ru: "Всемирный день вакцины против СПИДа", en: "World AIDS Vaccine Day" },
        { ru: "Международный день женщин в морском секторе", en: "International Day for Women in Maritime" },
        { ru: "День сиреневого цвета", en: "National Visit Your Relatives Day" },
        { ru: "День сырного суфле", en: "National Cheese Souffle Day" },
        { ru: "День грязной посуды", en: "National No Dirty Dishes Day" },
        { ru: "День логопеда в США", en: "National Speech-Language Pathologist Day" }
    ],
    19: [
        { ru: "День пионерии", en: "Young Pioneer Day" },
        { ru: "День русской печи", en: "Russian Stove Day" },
        { ru: "Всемирный день борьбы с воспалительными заболеваниями кишечника", en: "World IBD Day" },
        { ru: "Всемирный день семейного врача", en: "World Family Doctor Day" },
        { ru: "День молодёжи и спорта в Турции", en: "Youth and Sports Day in Turkey" },
        { ru: "День адвоката в США", en: "National May Ray Day" },
        { ru: "День шоколадного торта с орехами", en: "National Devil's Food Cake Day" },
        { ru: "День рождения Кубика Рубика", en: "Rubik's Cube Birthday" }
    ],
    20: [
        { ru: "Всемирный день пчёл", en: "World Bee Day" },
        { ru: "Всемирный день метрологии", en: "World Metrology Day" },
        { ru: "День Волги", en: "Volga River Day" },
        { ru: "Всемирный день травматолога", en: "World Traumatologist Day" },
        { ru: "День независимости Восточного Тимора", en: "Timor-Leste Independence Day" },
        { ru: "День собак из приютов", en: "National Rescue Dog Day" },
        { ru: "День клубники", en: "National Pick Strawberries Day" },
        { ru: "День пирога киш лорен", en: "National Quiche Lorraine Day" }
    ],
    21: [
        { ru: "Всемирный день культурного разнообразия во имя диалога и развития", en: "World Day for Cultural Diversity for Dialogue and Development" },
        { ru: "Международный день чая", en: "International Tea Day" },
        { ru: "День полярника в России", en: "Polar Explorer Day in Russia" },
        { ru: "День Тихоокеанского флота России", en: "Russian Pacific Fleet Day" },
        { ru: "День военного переводчика в России", en: "Military Translator Day in Russia" },
        { ru: "День инвентаризатора в России", en: "Inventory Specialist Day in Russia" },
        { ru: "День независимости Черногории", en: "Montenegro Independence Day" },
        { ru: "День официантов", en: "National Waitstaff Day" },
        { ru: "День клубники со сливками", en: "National Strawberries and Cream Day" }
    ],
    22: [
        { ru: "Международный день биологического разнообразия", en: "International Day for Biological Diversity" },
        { ru: "День Шерлока Холмса", en: "Sherlock Holmes Day" },
        { ru: "День рождения игры Pac-Man", en: "Pac-Man Day" },
        { ru: "День биткоин-пиццы", en: "Bitcoin Pizza Day" },
        { ru: "День Республики Йемен", en: "Yemen Unity Day" },
        { ru: "День ванильного пудинга", en: "National Vanilla Pudding Day" },
        { ru: "День покупки музыкального инструмента", en: "National Buy a Musical Instrument Day" },
        { ru: "День святителя Николая Чудотворца", en: "Feast of Saint Nicholas" }
    ],
    23: [
        { ru: "Всемирный день черепахи", en: "World Turtle Day" },
        { ru: "Международный день борьбы с акушерскими свищами", en: "International Day to End Obstetric Fistula" },
        { ru: "День Конституции Германии", en: "German Constitution Day" },
        { ru: "День труда на Ямайке", en: "Labour Day in Jamaica" },
        { ru: "День студента в Мексике", en: "Students' Day in Mexico" },
        { ru: "День ирисок", en: "National Taffy Day" },
        { ru: "День счастливой монетки", en: "National Lucky Penny Day" },
        { ru: "День одевания домашних животных", en: "National Pet Day" }
    ],
    24: [
        { ru: "День славянской письменности и культуры", en: "Slavic Writing and Culture Day" },
        { ru: "День кадрового работника в России", en: "Human Resources Day in Russia" },
        { ru: "Европейский день парков", en: "European Day of Parks" },
        { ru: "День независимости Эритреи", en: "Eritrea Independence Day" },
        { ru: "День битвы при Пичинче в Эквадоре", en: "Battle of Pichincha Day" },
        { ru: "День братьев", en: "National Brother's Day" },
        { ru: "День эскарго", en: "National Escargot Day" },
        { ru: "День тиары", en: "International Tiara Day" }
    ],
    25: [
        { ru: "День Африки", en: "Africa Day" },
        { ru: "Международный день пропавших детей", en: "International Missing Children's Day" },
        { ru: "Всемирный день футбола", en: "World Football Day" },
        { ru: "День филолога в России", en: "Philologist Day in Russia" },
        { ru: "День полотенца", en: "Towel Day" },
        { ru: "День гордости гиков", en: "Geek Pride Day" },
        { ru: "День щитовидной железы", en: "World Thyroid Day" },
        { ru: "День независимости Иордании", en: "Jordan Independence Day" },
        { ru: "День революции в Аргентине", en: "May Revolution Day in Argentina" }
    ],
    26: [
        { ru: "День российского предпринимательства", en: "Russian Entrepreneurship Day" },
        { ru: "День независимости Грузии", en: "Georgia Independence Day" },
        { ru: "День независимости Гайаны", en: "Guyana Independence Day" },
        { ru: "День матери в Польше", en: "Mother's Day in Poland" },
        { ru: "Всемирный день рыжих", en: "World Redhead Day" },
        { ru: "Национальный день извинений в Австралии", en: "National Sorry Day in Australia" },
        { ru: "День бумажного самолётика", en: "National Paper Airplane Day" },
        { ru: "День вишнёвого десерта", en: "National Cherry Dessert Day" }
    ],
    27: [
        { ru: "Общероссийский день библиотек", en: "All-Russian Library Day" },
        { ru: "День города Санкт-Петербурга", en: "Saint Petersburg City Day" },
        { ru: "День детей в Нигерии", en: "Children's Day in Nigeria" },
        { ru: "День матери в Боливии", en: "Mother's Day in Bolivia" },
        { ru: "День сопротивления во Франции", en: "National Resistance Day in France" },
        { ru: "День солнцезащитного крема", en: "National Sunscreen Day" },
        { ru: "День виноградного мороженого", en: "National Grape Popsicle Day" },
        { ru: "День шерстяного пледа", en: "National Cellophane Tape Day" }
    ],
    28: [
        { ru: "День пограничника в России", en: "Border Guards Day in Russia" },
        { ru: "Международный день действий за женское здоровье", en: "International Day of Action for Women's Health" },
        { ru: "Всемирный день менструальной гигиены", en: "Menstrual Hygiene Day" },
        { ru: "День Республики Армения", en: "Republic Day in Armenia" },
        { ru: "День независимости Азербайджана", en: "Azerbaijan Independence Day" },
        { ru: "Международный день гамбургера", en: "International Hamburger Day" },
        { ru: "День грудинки", en: "National Brisket Day" },
        { ru: "День Amnesty International", en: "Amnesty International Day" }
    ],
    29: [
        { ru: "Международный день миротворцев ООН", en: "International Day of UN Peacekeepers" },
        { ru: "День военного автомобилиста в России", en: "Military Motorist Day in Russia" },
        { ru: "День ветеранов таможенной службы России", en: "Russian Customs Veterans Day" },
        { ru: "Всемирный день здорового пищеварения", en: "World Digestive Health Day" },
        { ru: "Международный день Эвереста", en: "International Everest Day" },
        { ru: "День печенья в Великобритании", en: "National Biscuit Day in the UK" },
        { ru: "День скрепки", en: "National Paperclip Day" },
        { ru: "День петуха", en: "National Coq Au Vin Day" }
    ],
    30: [
        { ru: "Всемирный день борьбы с рассеянным склерозом", en: "World MS Day" },
        { ru: "Международный день картофеля", en: "International Day of Potato" },
        { ru: "День химика в России", en: "Chemist's Day in Russia" },
        { ru: "День матери во Франции", en: "Mother's Day in France" },
        { ru: "День Канарских островов", en: "Canary Islands Day" },
        { ru: "День государственности Хорватии", en: "Croatian Statehood Day" },
        { ru: "День творчества", en: "National Creativity Day" },
        { ru: "День мятного джулепа", en: "National Mint Julep Day" },
        { ru: "День полива цветов", en: "National Water a Flower Day" }
    ],
    31: [
        { ru: "Всемирный день без табака", en: "World No Tobacco Day" },
        { ru: "День российской адвокатуры", en: "Russian Bar Association Day" },
        { ru: "Всемирный день блондинок", en: "World Blonde Day" },
        { ru: "День памяти в США", en: "Memorial Day in the USA" },
        { ru: "День независимости Южно-Африканской Республики", en: "South African Republic Day" },
        { ru: "День миндального печенья", en: "National Macaroon Day" },
        { ru: "День улыбки", en: "National Smile Day" },
        { ru: "День автономных транспортных средств", en: "National Autonomous Vehicle Day" },
        { ru: "День братьев и сестёр в Европе", en: "European Siblings Day" }
    ]
},

    // 5: Июнь
    5: { // Июнь
    1: [
        { ru: "Международный день защиты детей", en: "International Children's Day" },
        { ru: "Всемирный день родителей", en: "Global Day of Parents" },
        { ru: "Всемирный день молока", en: "World Milk Day" },
        { ru: "Всемирный день коралловых рифов", en: "World Reef Awareness Day" },
        { ru: "День Северного флота России", en: "Russian Northern Fleet Day" },
        { ru: "Международный день друзей по переписке", en: "International Pen Pal Day" },
        { ru: "День хождения босиком", en: "National Go Barefoot Day" },
        { ru: "День оливок", en: "National Olive Day" },
        { ru: "День торта с фундуком", en: "National Hazelnut Cake Day" },
        { ru: "День независимости Самоа", en: "Samoa Independence Day" }
    ],
    2: [
        { ru: "День Республики в Италии", en: "Italian Republic Day" },
        { ru: "Всемирный день бега", en: "Global Running Day" },
        { ru: "Всемирный день борьбы с расстройствами пищевого поведения", en: "World Eating Disorders Action Day" },
        { ru: "Международный день очистки водоёмов от загрязнений", en: "International Water Cleanup Day" },
        { ru: "День образования штата Телангана в Индии", en: "Telangana Formation Day" },
        { ru: "День мороженого с орехами и шоколадом", en: "National Rocky Road Day" },
        { ru: "День курицы-гриль", en: "National Rotisserie Chicken Day" },
        { ru: "День отказа от излишеств в еде", en: "Healthy Eating and Food Abstinence Day" },
        { ru: "День Христо Ботева в Болгарии", en: "Hristo Botev Day in Bulgaria" }
    ],
    3: [
        { ru: "Всемирный день велосипеда", en: "World Bicycle Day" },
        { ru: "День провозглашения независимости Черногории", en: "Montenegro Declaration of Independence Day" },
        { ru: "День мучеников Уганды", en: "Uganda Martyrs' Day" },
        { ru: "День Мабо в Австралии", en: "Mabo Day in Australia" },
        { ru: "День яйца", en: "National Egg Day" },
        { ru: "День шоколадного кокосового печенья", en: "National Chocolate Macaroon Day" },
        { ru: "День повторений", en: "National Repeat Day" },
        { ru: "День рождения королевы Таиланда Сутхиды", en: "Queen Suthida's Birthday" }
    ],
    4: [
        { ru: "Международный день невинных детей — жертв агрессии", en: "International Day of Innocent Children Victims of Aggression" },
        { ru: "Всемирный день корги", en: "International Corgi Day" },
        { ru: "День государственных символов Казахстана", en: "State Symbols Day in Kazakhstan" },
        { ru: "День флага Сил обороны Финляндии", en: "Finnish Defence Forces Flag Day" },
        { ru: "День освобождения в Тонге", en: "Emancipation Day in Tonga" },
        { ru: "День пончиков", en: "National Doughnut Day" },
        { ru: "День сыра", en: "National Cheese Day" },
        { ru: "День объятий с кошкой", en: "National Hug Your Cat Day" },
        { ru: "День коньяка", en: "National Cognac Day" }
    ],
    5: [
        { ru: "Всемирный день окружающей среды", en: "World Environment Day" },
        { ru: "День эколога в России", en: "Ecologist's Day in Russia" },
        { ru: "Международный день борьбы с незаконным рыболовством", en: "International Day for the Fight Against Illegal Fishing" },
        { ru: "День Конституции Дании", en: "Constitution Day in Denmark" },
        { ru: "День отца в Дании", en: "Father's Day in Denmark" },
        { ru: "День туристических троп в США", en: "National Trails Day" },
        { ru: "День имбирного пряника", en: "National Gingerbread Day" },
        { ru: "День домашнего самогона", en: "National Moonshine Day" },
        { ru: "День людей, живущих с ВИЧ длительное время", en: "HIV Long-Term Survivors Awareness Day" }
    ],
    6: [
        { ru: "День русского языка", en: "Russian Language Day" },
        { ru: "Пушкинский день России", en: "Pushkin Day in Russia" },
        { ru: "Национальный день Швеции", en: "National Day of Sweden" },
        { ru: "День памяти в Южной Корее", en: "Memorial Day in South Korea" },
        { ru: "День высадки союзников в Нормандии", en: "D-Day Anniversary" },
        { ru: "День рождения игры Тетрис", en: "Tetris Birthday" },
        { ru: "День йо-йо", en: "National Yo-Yo Day" },
        { ru: "День садоводства как физического упражнения", en: "National Gardening Exercise Day" },
        { ru: "День яблочного пирога с крошкой", en: "National Applesauce Cake Day" },
        { ru: "День Вооружённых сил Канады", en: "Canadian Armed Forces Day" }
    ],
    7: [
        { ru: "Всемирный день безопасности пищевых продуктов", en: "World Food Safety Day" },
        { ru: "День расторжения унии в Норвегии", en: "Union Dissolution Day in Norway" },
        { ru: "День памяти событий 7 июня на Мальте", en: "Sette Giugno in Malta" },
        { ru: "День флага Перу", en: "Flag Day in Peru" },
        { ru: "Международный день распространения информации о синдроме Туретта", en: "International Tourette Syndrome Awareness Day" },
        { ru: "День шоколадного мороженого", en: "National Chocolate Ice Cream Day" },
        { ru: "День видеомагнитофона", en: "National VCR Day" },
        { ru: "День журналиста в Аргентине", en: "Journalist's Day in Argentina" }
    ],
    8: [
        { ru: "Всемирный день океанов", en: "World Oceans Day" },
        { ru: "День социального работника в России", en: "Social Worker's Day in Russia" },
        { ru: "Всемирный день борьбы с опухолями головного мозга", en: "World Brain Tumor Day" },
        { ru: "День лучших друзей", en: "National Best Friends Day" },
        { ru: "День Баунти на острове Норфолк", en: "Bounty Day on Norfolk Island" },
        { ru: "День Приможа Трубара в Словении", en: "Primoz Trubar Day in Slovenia" },
        { ru: "День хорошего настроения с самого утра", en: "National Upsy Daisy Day" },
        { ru: "День выбора любимого напитка", en: "National Name Your Poison Day" }
    ],
    9: [
        { ru: "Международный день архивов", en: "International Archives Day" },
        { ru: "Международный день друзей", en: "International Friends Day" },
        { ru: "Всемирный день аккредитации", en: "World Accreditation Day" },
        { ru: "День Кораллового треугольника", en: "Coral Triangle Day" },
        { ru: "День рождения Дональда Дака", en: "Donald Duck Day" },
        { ru: "День героев в Уганде", en: "Heroes' Day in Uganda" },
        { ru: "День региона Мурсия в Испании", en: "Day of the Region of Murcia" },
        { ru: "День региона Ла-Риоха в Испании", en: "La Rioja Day" },
        { ru: "День клубничного пирога с ревенем", en: "National Strawberry Rhubarb Pie Day" }
    ],
    10: [
        { ru: "Вознесение Господне", en: "Orthodox Ascension Day" },
        { ru: "Всемирный день модерна", en: "World Art Nouveau Day" },
        { ru: "Международный день геральдики", en: "International Heraldry Day" },
        { ru: "День Португалии", en: "Portugal Day" },
        { ru: "День армии Иордании", en: "Jordanian Army Day" },
        { ru: "День холодного чая", en: "National Iced Tea Day" },
        { ru: "День трав и специй", en: "National Herbs and Spices Day" },
        { ru: "День рождения шариковой ручки", en: "Ballpoint Pen Day" },
        { ru: "День отмены рабства во Французской Гвиане", en: "Abolition of Slavery Day in French Guiana" }
    ],
    11: [
        { ru: "Международный день игры", en: "International Day of Play" },
        { ru: "Международный день рыси", en: "International Lynx Day" },
        { ru: "Шавуот", en: "Shavuot" },
        { ru: "День короля Камеамеа на Гавайях", en: "King Kamehameha Day" },
        { ru: "День студента в Гондурасе", en: "Student's Day in Honduras" },
        { ru: "День кукурузы в початках", en: "National Corn on the Cob Day" },
        { ru: "День немецкого шоколадного торта", en: "National German Chocolate Cake Day" },
        { ru: "День памяти святителя Луки Крымского", en: "Saint Luke of Crimea Day" }
    ],
    12: [
        { ru: "День России", en: "Russia Day" },
        { ru: "Всемирный день борьбы с детским трудом", en: "World Day Against Child Labour" },
        { ru: "День независимости Филиппин", en: "Philippines Independence Day" },
        { ru: "День демократии в Нигерии", en: "Democracy Day in Nigeria" },
        { ru: "День влюблённых в Бразилии", en: "Lovers' Day in Brazil" },
        { ru: "День межрасовых браков в США", en: "Loving Day" },
        { ru: "День рождения Анны Франк", en: "Anne Frank's Birthday" },
        { ru: "День печенья с арахисовой пастой", en: "National Peanut Butter Cookie Day" },
        { ru: "День красной розы", en: "National Red Rose Day" },
        { ru: "Всемирный день вязания на публике", en: "World Wide Knit in Public Day" }
    ],
    13: [
        { ru: "Международный день распространения информации об альбинизме", en: "International Albinism Awareness Day" },
        { ru: "День работников лёгкой промышленности в России", en: "Light Industry Workers' Day in Russia" },
        { ru: "Всемирный день софтбола", en: "World Softball Day" },
        { ru: "День святого Антония Падуанского", en: "Feast of Saint Anthony of Padua" },
        { ru: "День венгерских изобретателей", en: "Hungarian Inventors' Day" },
        { ru: "День швейной машинки", en: "National Sewing Machine Day" },
        { ru: "День прополки сада", en: "National Weed Your Garden Day" },
        { ru: "День неумелых поваров", en: "National Kitchen Klutzes of America Day" },
        { ru: "День уполномоченных по правам человека в России", en: "Human Rights Commissioners' Day in Russia" }
    ],
    14: [
        { ru: "Всемирный день донора крови", en: "World Blood Donor Day" },
        { ru: "Международный день блогера", en: "International Bloggers' Day" },
        { ru: "День флага США", en: "Flag Day in the USA" },
        { ru: "День рождения армии США", en: "United States Army Birthday" },
        { ru: "День работника миграционной службы России", en: "Migration Service Workers' Day in Russia" },
        { ru: "Международный день принятия ванны", en: "International Bath Day" },
        { ru: "День клубничного песочного торта", en: "National Strawberry Shortcake Day" },
        { ru: "День бурбона", en: "National Bourbon Day" },
        { ru: "День скорби и надежды в Литве", en: "Day of Mourning and Hope in Lithuania" }
    ],
    15: [
        { ru: "Всемирный день ветра", en: "Global Wind Day" },
        { ru: "Всемирный день распространения информации о злоупотреблениях в отношении пожилых людей", en: "World Elder Abuse Awareness Day" },
        { ru: "День борьбы с лихорадкой денге в странах АСЕАН", en: "ASEAN Dengue Day" },
        { ru: "День фотографии природы", en: "Nature Photography Day" },
        { ru: "День омара", en: "National Lobster Day" },
        { ru: "День Великой хартии вольностей", en: "Magna Carta Day" },
        { ru: "День Вальдемара в Дании", en: "Valdemar's Day in Denmark" },
        { ru: "День улыбки природы", en: "National Smile Power Day" },
        { ru: "День государственного флага Дании", en: "Danish Flag Day" }
    ],
    16: [
        { ru: "Международный день семейных денежных переводов", en: "International Day of Family Remittances" },
        { ru: "Международный день африканского ребёнка", en: "Day of the African Child" },
        { ru: "Всемирный день морских черепах", en: "World Sea Turtle Day" },
        { ru: "День молодёжи в Южно-Африканской Республике", en: "Youth Day in South Africa" },
        { ru: "День Блума в Ирландии", en: "Bloomsday" },
        { ru: "День Сассекса в Англии", en: "Sussex Day" },
        { ru: "День сливочной помадки", en: "National Fudge Day" },
        { ru: "День рождения Выставки достижений народного хозяйства", en: "VDNKh Foundation Day" }
    ],
    17: [
        { ru: "Всемирный день борьбы с опустыниванием и засухой", en: "World Day to Combat Desertification and Drought" },
        { ru: "День независимости Исландии", en: "Icelandic National Day" },
        { ru: "День памяти оккупации Латвии", en: "Occupation of Latvia Remembrance Day" },
        { ru: "Всемирный день работников по сбору отходов", en: "Global Garbage Man Day" },
        { ru: "День употребления овощей", en: "National Eat Your Vegetables Day" },
        { ru: "День яблочного штруделя", en: "National Apple Strudel Day" },
        { ru: "День талисманов спортивных команд", en: "National Mascot Day" },
        { ru: "День вишнёвого пирога в тарталетках", en: "National Cherry Tart Day" }
    ],
    18: [
        { ru: "День устойчивой гастрономии", en: "Sustainable Gastronomy Day" },
        { ru: "Международный день борьбы с языком ненависти", en: "International Day for Countering Hate Speech" },
        { ru: "Международный день суши", en: "International Sushi Day" },
        { ru: "Международный день пикника", en: "International Picnic Day" },
        { ru: "День аутичной гордости", en: "Autistic Pride Day" },
        { ru: "День Конституции Сейшельских Островов", en: "Constitution Day in Seychelles" },
        { ru: "День службы военных сообщений России", en: "Russian Military Communications Service Day" },
        { ru: "День рыбалки", en: "National Go Fishing Day" },
        { ru: "День разорения кошелька", en: "National Splurge Day" }
    ],
    19: [
        { ru: "Международный день борьбы с сексуальным насилием в условиях конфликта", en: "International Day for the Elimination of Sexual Violence in Conflict" },
        { ru: "Всемирный день серповидноклеточной анемии", en: "World Sickle Cell Day" },
        { ru: "Всемирный день альбатросов", en: "World Albatross Day" },
        { ru: "Международный день сёрфинга", en: "International Surfing Day" },
        { ru: "День освобождения рабов в США", en: "Juneteenth" },
        { ru: "День труда в Тринидаде и Тобаго", en: "Labour Day in Trinidad and Tobago" },
        { ru: "День рождения кота Гарфилда", en: "Garfield the Cat Day" },
        { ru: "День наручных часов", en: "National Watch Day" },
        { ru: "День шоколадного мартини", en: "National Chocolate Martini Day" }
    ],
    20: [
        { ru: "День Святой Троицы", en: "Orthodox Pentecost" },
        { ru: "День медицинского работника в России", en: "Medical Workers' Day in Russia" },
        { ru: "Всемирный день беженцев", en: "World Refugee Day" },
        { ru: "День отца в США и ряде других стран", en: "Father's Day" },
        { ru: "Всемирный день продуктивности", en: "World Productivity Day" },
        { ru: "День флага Аргентины", en: "Flag Day in Argentina" },
        { ru: "День штата Западная Виргиния", en: "West Virginia Day" },
        { ru: "День ванильного молочного коктейля", en: "National Vanilla Milkshake Day" },
        { ru: "День мороженого с газировкой", en: "National Ice Cream Soda Day" }
    ],
    21: [
        { ru: "День летнего солнцестояния", en: "Summer Solstice" },
        { ru: "Международный день йоги", en: "International Day of Yoga" },
        { ru: "Всемирный день музыки", en: "World Music Day" },
        { ru: "Всемирный день жирафа", en: "World Giraffe Day" },
        { ru: "Международный день скейтбординга", en: "Go Skateboarding Day" },
        { ru: "Духов день", en: "Orthodox Holy Spirit Monday" },
        { ru: "День кинолога в России", en: "Dog Handler's Day in Russia" },
        { ru: "Национальный день коренных народов Канады", en: "National Indigenous Peoples Day in Canada" },
        { ru: "День государственности Гренландии", en: "Greenland National Day" },
        { ru: "День смузи", en: "National Smoothie Day" }
    ],
    22: [
        { ru: "День памяти и скорби в России", en: "Day of Remembrance and Sorrow in Russia" },
        { ru: "День всенародной памяти жертв Великой Отечественной войны в Беларуси", en: "National Remembrance Day in Belarus" },
        { ru: "Всемирный день тропических лесов", en: "World Rainforest Day" },
        { ru: "День антифашистской борьбы в Хорватии", en: "Anti-Fascist Struggle Day in Croatia" },
        { ru: "День Виндраш в Великобритании", en: "Windrush Day in the UK" },
        { ru: "День луковых колец", en: "National Onion Rings Day" },
        { ru: "День шоколадного эклера", en: "National Chocolate Eclair Day" },
        { ru: "День поцелуев в США", en: "National Kissing Day in the USA" }
    ],
    23: [
        { ru: "Международный олимпийский день", en: "Olympic Day" },
        { ru: "День государственной службы ООН", en: "United Nations Public Service Day" },
        { ru: "Международный день вдов", en: "International Widows' Day" },
        { ru: "Международный день женщин-инженеров", en: "International Women in Engineering Day" },
        { ru: "Национальный день Люксембурга", en: "Luxembourg National Day" },
        { ru: "День Победы в Эстонии", en: "Victory Day in Estonia" },
        { ru: "День Лиго в Латвии", en: "Midsummer Eve in Latvia" },
        { ru: "День пишущей машинки", en: "National Typewriter Day" },
        { ru: "День розового цвета", en: "National Pink Day" },
        { ru: "День печенья с орехами пекан", en: "National Pecan Sandies Day" }
    ],
    24: [
        { ru: "Международный день женщин в дипломатии", en: "International Day of Women in Diplomacy" },
        { ru: "Рождество Иоанна Крестителя у западных христиан", en: "Nativity of Saint John the Baptist" },
        { ru: "Янов день в Латвии", en: "Jani Day in Latvia" },
        { ru: "Янов день в Эстонии", en: "Midsummer Day in Estonia" },
        { ru: "Национальный праздник Квебека", en: "Quebec National Holiday" },
        { ru: "День крестьянина в Перу", en: "Farmers' Day in Peru" },
        { ru: "Праздник Солнца Инти Райми", en: "Inti Raymi Festival" },
        { ru: "Международный день фей", en: "International Fairy Day" },
        { ru: "День пралине", en: "National Pralines Day" }
    ],
    25: [
        { ru: "День моряка", en: "Day of the Seafarer" },
        { ru: "Всемирный день борьбы с витилиго", en: "World Vitiligo Day" },
        { ru: "Всемирный день группы The Beatles", en: "Global Beatles Day" },
        { ru: "День независимости Мозамбика", en: "Mozambique Independence Day" },
        { ru: "День государственности Словении", en: "Statehood Day in Slovenia" },
        { ru: "День независимости Хорватии", en: "Croatian Independence Day" },
        { ru: "День дружбы и единения славян", en: "Slavic Friendship and Unity Day" },
        { ru: "День сома", en: "National Catfish Day" },
        { ru: "День клубничного парфе", en: "National Strawberry Parfait Day" },
        { ru: "День собак на работе", en: "Take Your Dog to Work Day" }
    ],
    26: [
        { ru: "День молодёжи России", en: "Youth Day in Russia" },
        { ru: "Международный день борьбы со злоупотреблением наркотиками и их незаконным оборотом", en: "International Day Against Drug Abuse and Illicit Trafficking" },
        { ru: "Международный день ООН в поддержку жертв пыток", en: "United Nations International Day in Support of Victims of Torture" },
        { ru: "Всемирный день холода", en: "World Refrigeration Day" },
        { ru: "День независимости Мадагаскара", en: "Madagascar Independence Day" },
        { ru: "День Вооружённых сил Азербайджана", en: "Armed Forces Day in Azerbaijan" },
        { ru: "День каноэ в Канаде", en: "National Canoe Day in Canada" },
        { ru: "День кокоса", en: "National Coconut Day" },
        { ru: "День шоколадного пудинга", en: "National Chocolate Pudding Day" },
        { ru: "День косметолога", en: "National Beautician's Day" }
    ],
    27: [
        { ru: "День микро-, малых и средних предприятий", en: "Micro-, Small and Medium-sized Enterprises Day" },
        { ru: "Всемирный день рыболовства", en: "World Fisheries Day" },
        { ru: "День независимости Джибути", en: "Djibouti Independence Day" },
        { ru: "День мультикультурализма в Канаде", en: "Canadian Multiculturalism Day" },
        { ru: "День распространения информации о посттравматическом стрессовом расстройстве", en: "National PTSD Awareness Day" },
        { ru: "День солнцезащитных очков", en: "National Sunglasses Day" },
        { ru: "День ананаса", en: "International Pineapple Day" },
        { ru: "День Хелен Келлер", en: "Helen Keller Day" },
        { ru: "День цветов апельсинового дерева", en: "National Orange Blossom Day" },
        { ru: "День промышленности в Мексике", en: "Industrial Development Day in Mexico" }
    ],
    28: [
        { ru: "День Конституции Украины", en: "Constitution Day of Ukraine" },
        { ru: "Видовдан в Сербии", en: "Vidovdan in Serbia" },
        { ru: "Международный день гордости ЛГБТ", en: "International LGBT Pride Day" },
        { ru: "День математической константы Тау", en: "Tau Day" },
        { ru: "День страхования", en: "National Insurance Awareness Day" },
        { ru: "День севиче", en: "National Ceviche Day" },
        { ru: "День тапиоки", en: "National Tapioca Day" },
        { ru: "День Каролины в США", en: "Carolina Day" },
        { ru: "День памяти святого Иринея Лионского", en: "Feast of Saint Irenaeus" }
    ],
    29: [
        { ru: "Международный день тропиков", en: "International Day of the Tropics" },
        { ru: "День кораблестроителя в России", en: "Shipbuilder's Day in Russia" },
        { ru: "День партизан и подпольщиков в России", en: "Partisans and Underground Fighters Day in Russia" },
        { ru: "Всемирный день промышленного дизайна", en: "World Industrial Design Day" },
        { ru: "День независимости Сейшельских Островов", en: "Seychelles Independence Day" },
        { ru: "День святых апостолов Петра и Павла у западных христиан", en: "Feast of Saints Peter and Paul" },
        { ru: "День рыбака в Перу", en: "Fisherman's Day in Peru" },
        { ru: "День фотоаппарата", en: "National Camera Day" },
        { ru: "День миндального хрустящего печенья", en: "National Almond Buttercrunch Day" },
        { ru: "День вафельницы", en: "National Waffle Iron Day" }
    ],
    30: [
        { ru: "Международный день астероида", en: "International Asteroid Day" },
        { ru: "Международный день парламентаризма", en: "International Day of Parliamentarism" },
        { ru: "День социальных сетей", en: "Social Media Day" },
        { ru: "День независимости Демократической Республики Конго", en: "Democratic Republic of the Congo Independence Day" },
        { ru: "День революции в Египте", en: "June Revolution Day in Egypt" },
        { ru: "День Вооружённых сил Гватемалы", en: "Armed Forces Day in Guatemala" },
        { ru: "День наблюдения за метеорами", en: "National Meteor Watch Day" },
        { ru: "День шотландской песни и танца", en: "National Scottish Music and Dance Day" },
        { ru: "День май тай", en: "National Mai Tai Day" },
        { ru: "День экономиста в Беларуси", en: "Economist's Day in Belarus" }
    ]
},

    // 6: Июль
    6: { // Июль
    1: [
        { ru: "День ветеранов боевых действий в России", en: "Combat Veterans Day in Russia" },
        { ru: "Международный день шутки", en: "International Joke Day" },
        { ru: "День Канады", en: "Canada Day" },
        { ru: "День независимости Руанды", en: "Rwanda Independence Day" },
        { ru: "День независимости Бурунди", en: "Burundi Independence Day" },
        { ru: "День независимости Сомали", en: "Somalia Independence Day" },
        { ru: "День образования Гонконгского специального административного района", en: "Hong Kong SAR Establishment Day" },
        { ru: "День врача в Индии", en: "National Doctors' Day in India" },
        { ru: "День почтового работника в США", en: "National Postal Worker Day" },
        { ru: "День имбирного печенья", en: "National Gingersnap Day" }
    ],
    2: [
        { ru: "Международный день спортивного журналиста", en: "World Sports Journalists Day" },
        { ru: "Всемирный день НЛО", en: "World UFO Day" },
        { ru: "День независимости штата Баия в Бразилии", en: "Bahia Independence Day" },
        { ru: "День флага Кюрасао", en: "Curacao Flag Day" },
        { ru: "Праздник Палио в Сиене", en: "Palio di Siena" },
        { ru: "День лесных пожарных в США", en: "National Wildland Firefighter Day" },
        { ru: "День анисового ликёра", en: "National Anisette Day" },
        { ru: "День рождения писателя Германа Гессе", en: "Hermann Hesse's Birthday" }
    ],
    3: [
        { ru: "День ГИБДД России", en: "Traffic Police Day in Russia" },
        { ru: "День независимости Республики Беларусь", en: "Independence Day of Belarus" },
        { ru: "Международный день кооперативов", en: "International Day of Cooperatives" },
        { ru: "Международный день отказа от пластиковых пакетов", en: "International Plastic Bag Free Day" },
        { ru: "День шоколадных вафель", en: "National Chocolate Wafer Day" },
        { ru: "День жареных моллюсков", en: "National Fried Clam Day" },
        { ru: "День употребления фасоли", en: "National Eat Your Beans Day" },
        { ru: "День рождения Франца Кафки", en: "Franz Kafka's Birthday" }
    ],
    4: [
        { ru: "День работников морского и речного флота России", en: "Sea and River Fleet Workers' Day in Russia" },
        { ru: "День независимости США", en: "Independence Day in the USA" },
        { ru: "День освобождения Руанды", en: "Liberation Day in Rwanda" },
        { ru: "День филиппино-американской дружбы", en: "Philippine-American Friendship Day" },
        { ru: "День Алисы в Стране чудес", en: "Alice in Wonderland Day" },
        { ru: "День жареных рёбрышек", en: "National Barbecued Spareribs Day" },
        { ru: "День салата Цезарь", en: "National Caesar Salad Day" },
        { ru: "День кантри-музыки в США", en: "National Country Music Day" }
    ],
    5: [
        { ru: "День Конституции Армении", en: "Constitution Day in Armenia" },
        { ru: "День независимости Венесуэлы", en: "Venezuela Independence Day" },
        { ru: "День независимости Алжира", en: "Algeria Independence Day" },
        { ru: "День независимости Кабо-Верде", en: "Cape Verde Independence Day" },
        { ru: "День Тинвальда на острове Мэн", en: "Tynwald Day" },
        { ru: "День святых Кирилла и Мефодия в Чехии и Словакии", en: "Saints Cyril and Methodius Day in Czechia and Slovakia" },
        { ru: "Всемирный день бикини", en: "International Bikini Day" },
        { ru: "День крекеров Грэма", en: "National Graham Cracker Day" },
        { ru: "День яблочного пирога с начинкой", en: "National Apple Turnover Day" }
    ],
    6: [
        { ru: "Всемирный день поцелуя", en: "International Kissing Day" },
        { ru: "День столицы Казахстана", en: "Capital City Day in Kazakhstan" },
        { ru: "День государственности Литвы", en: "Statehood Day in Lithuania" },
        { ru: "День независимости Малави", en: "Malawi Independence Day" },
        { ru: "День независимости Коморских Островов", en: "Comoros Independence Day" },
        { ru: "День памяти Яна Гуса в Чехии", en: "Jan Hus Day in Czechia" },
        { ru: "День жареной курицы", en: "National Fried Chicken Day" },
        { ru: "День рождения Далай-ламы XIV", en: "Dalai Lama's Birthday" }
    ],
    7: [
        { ru: "Иван Купала", en: "Ivan Kupala Day" },
        { ru: "Рождество Иоанна Предтечи", en: "Orthodox Nativity of Saint John the Baptist" },
        { ru: "Всемирный день шоколада", en: "World Chocolate Day" },
        { ru: "Всемирный день языка суахили", en: "World Kiswahili Language Day" },
        { ru: "Праздник звёзд Танабата в Японии", en: "Tanabata Festival in Japan" },
        { ru: "День независимости Соломоновых Островов", en: "Solomon Islands Independence Day" },
        { ru: "Праздник Саба-Саба в Танзании", en: "Saba Saba Day in Tanzania" },
        { ru: "День клубничного мороженого с сиропом", en: "National Strawberry Sundae Day" },
        { ru: "День правды", en: "National Tell the Truth Day" }
    ],
    8: [
        { ru: "День семьи, любви и верности", en: "Family, Love and Fidelity Day" },
        { ru: "День святых Петра и Февронии", en: "Saints Peter and Fevronia Day" },
        { ru: "Всемирный день борьбы с аллергией", en: "World Allergy Day" },
        { ru: "День видеоигр", en: "Video Games Day" },
        { ru: "День математики 2.0", en: "Math 2.0 Day" },
        { ru: "День черники", en: "National Blueberry Day" },
        { ru: "День миндаля в шоколаде с молоком", en: "National Chocolate with Almonds Day" },
        { ru: "День замороженного фруктового льда", en: "National Freezer Pop Day" },
        { ru: "День принятия лысой головы", en: "National Be a Kid Again Day" }
    ],
    9: [
        { ru: "День независимости Аргентины", en: "Argentina Independence Day" },
        { ru: "День независимости Южного Судана", en: "South Sudan Independence Day" },
        { ru: "День Конституции Палау", en: "Constitution Day in Palau" },
        { ru: "День Нунавута в Канаде", en: "Nunavut Day in Canada" },
        { ru: "День Конституционной революции в Сан-Паулу", en: "Constitutionalist Revolution Day in Sao Paulo" },
        { ru: "День сахарного печенья", en: "National Sugar Cookie Day" },
        { ru: "День моды", en: "Fashion Day" },
        { ru: "День рождения Николая Шереметева", en: "Nikolai Sheremetev's Birthday" }
    ],
    10: [
        { ru: "День воинской славы России — Полтавская битва", en: "Russian Military Glory Day — Battle of Poltava" },
        { ru: "День независимости Багамских Островов", en: "Bahamas Independence Day" },
        { ru: "День государственного флага Монголии", en: "National Flag Day in Mongolia" },
        { ru: "День Николы Теслы", en: "Nikola Tesla Day" },
        { ru: "День науки в Сербии", en: "Science Day in Serbia" },
        { ru: "День котёнка", en: "National Kitten Day" },
        { ru: "День пикника с плюшевым мишкой", en: "Teddy Bear Picnic Day" },
        { ru: "День сбора черники", en: "National Pick Blueberries Day" },
        { ru: "День коктейля Пина Колада", en: "National Pina Colada Day" }
    ],
    11: [
        { ru: "День рыбака в России", en: "Fisherman's Day in Russia" },
        { ru: "День российской почты", en: "Russian Post Day" },
        { ru: "Всемирный день народонаселения", en: "World Population Day" },
        { ru: "Всемирный день шоколада по популярному российскому календарю", en: "Chocolate Day in the Russian Holiday Calendar" },
        { ru: "Национальный праздник Наадам в Монголии", en: "Naadam Festival in Mongolia" },
        { ru: "День фламандского сообщества в Бельгии", en: "Flemish Community Day in Belgium" },
        { ru: "Международный день памяти геноцида в Сребренице", en: "International Day of Reflection and Commemoration of the Srebrenica Genocide" },
        { ru: "День черничного маффина", en: "National Blueberry Muffin Day" },
        { ru: "День домашних питомцев на фотографиях", en: "All American Pet Photo Day" },
        { ru: "День коктейля Мохито", en: "National Mojito Day" }
    ],
    12: [
        { ru: "День святых апостолов Петра и Павла", en: "Orthodox Feast of Saints Peter and Paul" },
        { ru: "Международный день Малалы", en: "Malala Day" },
        { ru: "День независимости Кирибати", en: "Kiribati Independence Day" },
        { ru: "День независимости Сан-Томе и Принсипи", en: "Sao Tome and Principe Independence Day" },
        { ru: "День оранжистов в Северной Ирландии", en: "Orangemen's Day in Northern Ireland" },
        { ru: "День бумажного пакета", en: "Paper Bag Day" },
        { ru: "День простоты", en: "National Simplicity Day" },
        { ru: "День орехового пирога с пеканом", en: "National Pecan Pie Day" },
        { ru: "День разноцветных глаз", en: "National Different Colored Eyes Day" }
    ],
    13: [
        { ru: "Всемирный день рок-н-ролла", en: "World Rock Day" },
        { ru: "День государственности Черногории", en: "Montenegro Statehood Day" },
        { ru: "День работников органов национальной безопасности Казахстана", en: "National Security Officers' Day in Kazakhstan" },
        { ru: "День гиков", en: "National Embrace Your Geekness Day" },
        { ru: "День музыки в стиле барбершоп", en: "Barbershop Music Appreciation Day" },
        { ru: "День фасоли с сосисками", en: "National Beans 'N' Franks Day" },
        { ru: "Начало праздника Обон в Токио", en: "Beginning of Obon in Tokyo" },
        { ru: "Собор славных и всехвальных двенадцати апостолов", en: "Synaxis of the Twelve Apostles" }
    ],
    14: [
        { ru: "День взятия Бастилии", en: "Bastille Day" },
        { ru: "Всемирный день шимпанзе", en: "World Chimpanzee Day" },
        { ru: "Всемирный день косатки", en: "World Orca Day" },
        { ru: "День распространения информации об акулах", en: "Shark Awareness Day" },
        { ru: "Международный день небинарных людей", en: "International Non-Binary People's Day" },
        { ru: "День макарон с сыром", en: "National Mac and Cheese Day" },
        { ru: "День ликёра Гран Марнье", en: "National Grand Marnier Day" },
        { ru: "День измерительной рулетки", en: "National Tape Measure Day" },
        { ru: "День рождения Густава Климта", en: "Gustav Klimt's Birthday" }
    ],
    15: [
        { ru: "Всемирный день навыков молодёжи", en: "World Youth Skills Day" },
        { ru: "День демократии и национального единства в Турции", en: "Democracy and National Unity Day in Turkey" },
        { ru: "День святого Свитуна в Великобритании", en: "Saint Swithin's Day" },
        { ru: "День благотворительности в социальных сетях", en: "Social Media Giving Day" },
        { ru: "День пожарной безопасности домашних животных", en: "National Pet Fire Safety Day" },
        { ru: "День мармеладных червячков", en: "National Gummi Worm Day" },
        { ru: "День пудинга из тапиоки", en: "National Tapioca Pudding Day" },
        { ru: "День раздачи подарков", en: "National Give Something Away Day" },
        { ru: "День знакомства с клиентами", en: "Get to Know Your Customers Day" }
    ],
    16: [
        { ru: "Всемирный день змей", en: "World Snake Day" },
        { ru: "День морской свинки", en: "Guinea Pig Appreciation Day" },
        { ru: "День искусственного интеллекта", en: "National Artificial Intelligence Appreciation Day" },
        { ru: "День бухгалтера и аудитора на Украине", en: "Accountant and Auditor Day in Ukraine" },
        { ru: "День Богоматери Кармельской", en: "Our Lady of Mount Carmel Day" },
        { ru: "День свежего шпината", en: "Fresh Spinach Day" },
        { ru: "День кукурузных оладий", en: "National Corn Fritters Day" },
        { ru: "День рождения Григория Лепса", en: "Grigory Leps' Birthday" },
        { ru: "Годовщина запуска космического корабля Аполлон-11", en: "Apollo 11 Launch Anniversary" }
    ],
    17: [
        { ru: "Всемирный день эмодзи", en: "World Emoji Day" },
        { ru: "Всемирный день международного уголовного правосудия", en: "World Day for International Justice" },
        { ru: "День этнографа в России", en: "Ethnographer's Day in Russia" },
        { ru: "День морской авиации ВМФ России", en: "Russian Naval Aviation Day" },
        { ru: "День суверенитета Словакии", en: "Declaration of Sovereignty Day in Slovakia" },
        { ru: "День рождения Диснейленда", en: "Disneyland Anniversary" },
        { ru: "День татуировки", en: "National Tattoo Day" },
        { ru: "День персикового мороженого", en: "National Peach Ice Cream Day" },
        { ru: "День лотереи", en: "National Lottery Day" },
        { ru: "День парков Канады", en: "Canada's Parks Day" }
    ],
    18: [
        { ru: "Международный день Нельсона Манделы", en: "Nelson Mandela International Day" },
        { ru: "День металлурга в России", en: "Metallurgist's Day in Russia" },
        { ru: "День Конституции Уругвая", en: "Constitution Day in Uruguay" },
        { ru: "День мороженого в США", en: "National Ice Cream Day" },
        { ru: "День икры", en: "National Caviar Day" },
        { ru: "День кислых конфет", en: "National Sour Candy Day" },
        { ru: "День любителей страхования", en: "Insurance Nerd Day" },
        { ru: "День рождения Евгения Евтушенко", en: "Yevgeny Yevtushenko's Birthday" }
    ],
    19: [
        { ru: "День юридической службы МВД России", en: "Russian Interior Ministry Legal Service Day" },
        { ru: "День Сандинистской революции в Никарагуа", en: "Sandinista Revolution Day in Nicaragua" },
        { ru: "День мучеников в Мьянме", en: "Martyrs' Day in Myanmar" },
        { ru: "День коктейля Дайкири", en: "National Daiquiri Day" },
        { ru: "День малинового торта", en: "National Raspberry Cake Day" },
        { ru: "День новых друзей", en: "New Friends Day" },
        { ru: "День высунутого языка", en: "Stick Out Your Tongue Day" },
        { ru: "День примирения после ссоры", en: "National Get Out of the Doghouse Day" },
        { ru: "День рождения Владимира Маяковского", en: "Vladimir Mayakovsky's Birthday" }
    ],
    20: [
        { ru: "Международный день шахмат", en: "International Chess Day" },
        { ru: "Международный день Луны", en: "International Moon Day" },
        { ru: "День независимости Колумбии", en: "Colombia Independence Day" },
        { ru: "День друзей в Аргентине", en: "Friend's Day in Argentina" },
        { ru: "День леденцов на палочке", en: "National Lollipop Day" },
        { ru: "День печенья с предсказаниями", en: "National Fortune Cookie Day" },
        { ru: "День зубных ретейнеров", en: "International Retainer Day" },
        { ru: "День космических исследований", en: "Space Exploration Day" },
        { ru: "Годовщина первой высадки человека на Луну", en: "First Moon Landing Anniversary" }
    ],
    21: [
        { ru: "День Казанской иконы Божией Матери", en: "Feast of Our Lady of Kazan" },
        { ru: "Национальный день Бельгии", en: "Belgian National Day" },
        { ru: "День освобождения Гуама", en: "Guam Liberation Day" },
        { ru: "День расовой гармонии в Сингапуре", en: "Racial Harmony Day in Singapore" },
        { ru: "День нездоровой пищи", en: "National Junk Food Day" },
        { ru: "День хот-дога в США", en: "National Hot Dog Day" },
        { ru: "День пирожного ламингтон в Австралии", en: "National Lamington Day" },
        { ru: "День рождения Эрнеста Хемингуэя", en: "Ernest Hemingway's Birthday" },
        { ru: "День рождения Робина Уильямса", en: "Robin Williams' Birthday" }
    ],
    22: [
        { ru: "Всемирный день мозга", en: "World Brain Day" },
        { ru: "День приближённого значения числа Пи", en: "Pi Approximation Day" },
        { ru: "Всемирный день манго", en: "National Mango Day" },
        { ru: "День гамака", en: "National Hammock Day" },
        { ru: "День крысолова", en: "Rat Catcher's Day" },
        { ru: "День Саравака в Малайзии", en: "Sarawak Day in Malaysia" },
        { ru: "День святой Марии Магдалины", en: "Feast of Saint Mary Magdalene" },
        { ru: "День карамельной помадки пенуче", en: "National Penuche Fudge Day" },
        { ru: "День рождения Селены Гомес", en: "Selena Gomez's Birthday" }
    ],
    23: [
        { ru: "Всемирный день китов и дельфинов", en: "World Whale and Dolphin Day" },
        { ru: "День революции в Египте", en: "Revolution Day in Egypt" },
        { ru: "День революции в Эфиопии — день рождения Хайле Селассие", en: "Haile Selassie's Birthday" },
        { ru: "День ванильного мороженого", en: "National Vanilla Ice Cream Day" },
        { ru: "День великолепных бабушек", en: "Gorgeous Grandma Day" },
        { ru: "День шоколада с арахисовой пастой", en: "National Peanut Butter and Chocolate Day" },
        { ru: "День святой Бригитты Шведской", en: "Feast of Saint Bridget of Sweden" },
        { ru: "День рождения актёра Дэниела Рэдклиффа", en: "Daniel Radcliffe's Birthday" }
    ],
    24: [
        { ru: "День работника торговли в России", en: "Trade Workers' Day in Russia" },
        { ru: "Международный день заботы о себе", en: "International Self-Care Day" },
        { ru: "День рождения Симона Боливара", en: "Simon Bolivar's Birthday" },
        { ru: "День Военно-морского флота Венесуэлы", en: "Venezuelan Navy Day" },
        { ru: "День пионеров в штате Юта", en: "Pioneer Day in Utah" },
        { ru: "День двоюродных братьев и сестёр", en: "National Cousins Day" },
        { ru: "День текилы", en: "National Tequila Day" },
        { ru: "День автомобильных ресторанов быстрого обслуживания", en: "National Drive-Thru Day" },
        { ru: "День рождения Александра Дюма", en: "Alexandre Dumas' Birthday" }
    ],
    25: [
        { ru: "День Военно-Морского Флота России", en: "Russian Navy Day" },
        { ru: "День сотрудника органов следствия России", en: "Investigator's Day in Russia" },
        { ru: "Всемирный день предотвращения утоплений", en: "World Drowning Prevention Day" },
        { ru: "День Республики Тунис", en: "Republic Day in Tunisia" },
        { ru: "Национальный день Галисии", en: "National Day of Galicia" },
        { ru: "День святого Иакова", en: "Feast of Saint James" },
        { ru: "День Конституции Пуэрто-Рико", en: "Constitution Day in Puerto Rico" },
        { ru: "День родителей в США", en: "Parents' Day in the USA" },
        { ru: "День вина и сыра", en: "National Wine and Cheese Day" },
        { ru: "День карусели", en: "National Carousel Day" }
    ],
    26: [
        { ru: "Международный день сохранения мангровых экосистем", en: "International Day for the Conservation of the Mangrove Ecosystem" },
        { ru: "День парашютиста в России", en: "Parachutist's Day in Russia" },
        { ru: "День национального восстания на Кубе", en: "National Rebellion Day in Cuba" },
        { ru: "День независимости Либерии", en: "Liberia Independence Day" },
        { ru: "День независимости Мальдив", en: "Maldives Independence Day" },
        { ru: "День дяди и тёти", en: "National Aunt and Uncle Day" },
        { ru: "День кофейного молочного коктейля", en: "National Coffee Milkshake Day" },
        { ru: "День всего или ничего", en: "National All or Nothing Day" },
        { ru: "День святых Иоакима и Анны", en: "Feast of Saints Joachim and Anne" }
    ],
    27: [
        { ru: "День памяти погибших на войне во Вьетнаме", en: "War Invalids and Martyrs Day in Vietnam" },
        { ru: "День перемирия в Корейской войне", en: "Korean War Armistice Day" },
        { ru: "День сони в Финляндии", en: "National Sleepy Head Day in Finland" },
        { ru: "День шотландского виски", en: "National Scotch Day" },
        { ru: "День крем-брюле", en: "National Creme Brulee Day" },
        { ru: "День хождения на ходулях", en: "Take Your Houseplant for a Walk Day" },
        { ru: "День волынки", en: "Bagpipe Appreciation Day" },
        { ru: "День прогулки с комнатным растением", en: "Take Your Houseplant for a Walk Day" },
        { ru: "День рождения русского писателя Владимира Короленко", en: "Vladimir Korolenko's Birthday" }
    ],
    28: [
        { ru: "День Крещения Руси", en: "Day of the Baptism of Rus" },
        { ru: "День памяти князя Владимира", en: "Saint Vladimir's Day" },
        { ru: "Всемирный день борьбы с гепатитом", en: "World Hepatitis Day" },
        { ru: "Всемирный день охраны природы", en: "World Nature Conservation Day" },
        { ru: "День PR-специалиста в России", en: "Public Relations Specialist Day in Russia" },
        { ru: "День независимости Перу", en: "Peru Independence Day" },
        { ru: "День рождения короля Таиланда", en: "King of Thailand's Birthday" },
        { ru: "День молочного шоколада", en: "National Milk Chocolate Day" },
        { ru: "Канун праздника Оулавсёка на Фарерских островах", en: "Saint Olav's Eve in the Faroe Islands" }
    ],
    29: [
        { ru: "Международный день тигра", en: "International Tiger Day" },
        { ru: "День государственного гимна Румынии", en: "National Anthem Day in Romania" },
        { ru: "Национальный день Фарерских островов", en: "Faroe Islands National Day" },
        { ru: "День Конституции Молдовы", en: "Constitution Day in Moldova" },
        { ru: "День святого Олафа", en: "Saint Olav's Day" },
        { ru: "День лазаньи", en: "National Lasagna Day" },
        { ru: "День куриных крылышек", en: "National Chicken Wing Day" },
        { ru: "День губной помады", en: "National Lipstick Day" },
        { ru: "Годовщина подписания закона о создании НАСА", en: "NASA Founding Act Anniversary" }
    ],
    30: [
        { ru: "Международный день дружбы", en: "International Day of Friendship" },
        { ru: "Всемирный день борьбы с торговлей людьми", en: "World Day Against Trafficking in Persons" },
        { ru: "День системного администратора", en: "System Administrator Appreciation Day" },
        { ru: "День независимости Вануату", en: "Vanuatu Independence Day" },
        { ru: "День трона в Марокко", en: "Throne Day in Morocco" },
        { ru: "День чизкейка", en: "National Cheesecake Day" },
        { ru: "День книг в мягкой обложке", en: "Paperback Book Day" },
        { ru: "День тестя и свёкра", en: "National Father-in-Law Day" },
        { ru: "День рождения Генри Форда", en: "Henry Ford's Birthday" }
    ],
    31: [
        { ru: "Всемирный день рейнджера", en: "World Ranger Day" },
        { ru: "День африканских женщин", en: "Pan-African Women's Day" },
        { ru: "День авокадо", en: "National Avocado Day" },
        { ru: "День беспородных собак", en: "National Mutt Day" },
        { ru: "День малинового торта", en: "National Raspberry Cake Day" },
        { ru: "День восстановления суверенитета Гавайев", en: "Hawaiian Sovereignty Restoration Day" },
        { ru: "День рождения Гарри Поттера", en: "Harry Potter's Birthday" },
        { ru: "День рождения Джоан Роулинг", en: "J. K. Rowling's Birthday" },
        { ru: "День рождения Луи де Фюнеса", en: "Louis de Funes' Birthday" },
        { ru: "День рождения индийского писателя Премчанда", en: "Premchand's Birthday" }
    ]
},

    // 7: Август
    7: { // Август
    1: [
        { ru: "День железнодорожника в Беларуси", en: "Railway Workers' Day in Belarus" },
        { ru: "День железнодорожника в России", en: "Railway Workers' Day in Russia" },
        { ru: "День Тыла Вооружённых сил России", en: "Russian Armed Forces Logistics Day" },
        { ru: "День образования Службы специальной связи России", en: "Russian Special Communications Service Foundation Day" },
        { ru: "День памяти российских воинов, погибших в Первой мировой войне", en: "Remembrance Day for Russian Soldiers Fallen in World War I" },
        { ru: "Международный день клоуна", en: "International Clown Day" },
        { ru: "Всемирный день борьбы с раком лёгкого", en: "World Lung Cancer Day" },
        { ru: "Международный день маджонга", en: "International Mahjong Day" },
        { ru: "День сестёр", en: "National Sisters Day" },
        { ru: "День дружбы в США", en: "Friendship Day in the USA" },
        { ru: "День подружек", en: "National Girlfriends Day" },
        { ru: "День малинового пирога со сливками", en: "National Raspberry Cream Pie Day" },
        { ru: "Национальный день Швейцарии", en: "Swiss National Day" },
        { ru: "Макринин день", en: "Makrina's Day" }
    ],
    2: [
        { ru: "День десантников и сил специальных операций Беларуси", en: "Airborne Troops and Special Operations Forces Day in Belarus" },
        { ru: "День Воздушно-десантных войск России", en: "Russian Airborne Forces Day" },
        { ru: "Ильин день", en: "Saint Elijah's Day" },
        { ru: "День рождения почтового ящика", en: "Mailbox Birthday" },
        { ru: "День сидения на подоконниках", en: "Window Sill Sitting Day" },
        { ru: "День книжки-раскраски", en: "National Coloring Book Day" },
        { ru: "День сэндвича с мороженым", en: "National Ice Cream Sandwich Day" },
        { ru: "День динозавров в розовом", en: "Dinosaurs in Pink Day" },
        { ru: "День Республики Северная Македония", en: "Republic Day of North Macedonia" },
        { ru: "День гражданского праздника в Канаде", en: "Civic Holiday in Canada" }
    ],
    3: [
        { ru: "День арбуза", en: "National Watermelon Day" },
        { ru: "День вкусных орешков", en: "Tasty Nuts Day" },
        { ru: "День протирания зеркал", en: "Mirror Cleaning Day" },
        { ru: "День поцелуев с друзьями", en: "Kiss Your Friends Day" },
        { ru: "День ночёвки под звёздами", en: "National Grab Some Nuts Day" },
        { ru: "День горсти орехов", en: "National Grab Some Nuts Day" },
        { ru: "День независимости Нигера", en: "Niger Independence Day" },
        { ru: "День флага Венесуэлы", en: "Venezuela Flag Day" },
        { ru: "Онуфрий Молчаливый", en: "Onuphrius the Silent Day" },
        { ru: "День рождения российского художника Ильи Репина по старому стилю", en: "Ilya Repin's Birthday in the Old Style Calendar" }
    ],
    4: [
        { ru: "День рождения белорусского писателя Янки Брыля", en: "Belarusian Writer Yanka Bryl's Birthday" },
        { ru: "День рождения шампанского", en: "Champagne Birthday" },
        { ru: "День одиноких работающих женщин", en: "Single Working Women's Day" },
        { ru: "День печенья с шоколадной крошкой", en: "National Chocolate Chip Cookie Day" },
        { ru: "День береговой охраны США", en: "United States Coast Guard Day" },
        { ru: "День Конституции Островов Кука", en: "Cook Islands Constitution Day" },
        { ru: "День возвращения по родному адресу", en: "Return to Your Home Address Day" },
        { ru: "День рождения Луи Армстронга", en: "Louis Armstrong's Birthday" },
        { ru: "Марья Ягодница", en: "Mary the Berry Gatherer Day" }
    ],
    5: [
        { ru: "Международный день светофора", en: "International Traffic Light Day" },
        { ru: "День города Орла", en: "Oryol City Day" },
        { ru: "День освобождения Белгорода", en: "Belgorod Liberation Day" },
        { ru: "День города Белгорода", en: "Belgorod City Day" },
        { ru: "День рождения русского художника Ильи Репина", en: "Ilya Repin's Birthday" },
        { ru: "Всемирный день устриц", en: "National Oyster Day" },
        { ru: "День нижнего белья", en: "National Underwear Day" },
        { ru: "День собак-помощников", en: "Assistance Dog Day" },
        { ru: "День пива IPA", en: "IPA Day" },
        { ru: "День независимости Буркина-Фасо", en: "Burkina Faso Independence Day" },
        { ru: "Трофим Бессонник", en: "Trofim the Sleepless Day" }
    ],
    6: [
        { ru: "День белорусского книгопечатания — годовщина выхода первой книги Франциска Скорины", en: "Anniversary of Francysk Skaryna's First Printed Book" },
        { ru: "День Железнодорожных войск России", en: "Russian Railway Troops Day" },
        { ru: "Международный день пива", en: "International Beer Day" },
        { ru: "Международный день левшей, пишущих правой рукой", en: "Right-Hand-Writing Left-Handers Day" },
        { ru: "Всемирный день борьбы за запрещение ядерного оружия", en: "World Day Against Nuclear Weapons" },
        { ru: "День памяти жертв атомной бомбардировки Хиросимы", en: "Hiroshima Memorial Day" },
        { ru: "День свежего дыхания", en: "National Fresh Breath Day" },
        { ru: "День коктейля на основе корневого пива и мороженого", en: "National Root Beer Float Day" },
        { ru: "День независимости Боливии", en: "Bolivia Independence Day" },
        { ru: "День независимости Ямайки", en: "Jamaica Independence Day" },
        { ru: "Борис и Глеб Летние", en: "Summer Feast of Saints Boris and Gleb" }
    ],
    7: [
        { ru: "День Службы специальной связи и информации ФСО России", en: "Russian Special Communications and Information Service Day" },
        { ru: "День холостяка", en: "Bachelor's Day" },
        { ru: "День собирания звёзд", en: "Star Collecting Day" },
        { ru: "День маяка", en: "National Lighthouse Day" },
        { ru: "День малины со сливками", en: "National Raspberries and Cream Day" },
        { ru: "День горчицы", en: "National Mustard Day" },
        { ru: "День пляжных дискотек", en: "Beach Party Day" },
        { ru: "День Пурпурного сердца в США", en: "Purple Heart Day" },
        { ru: "День независимости Кот-д'Ивуара", en: "Ivory Coast Independence Day" },
        { ru: "День битвы при Бояке в Колумбии", en: "Battle of Boyaca Day" },
        { ru: "Анна Летняя", en: "Saint Anna's Summer Day" }
    ],
    8: [
        { ru: "День строителя в Беларуси", en: "Builder's Day in Belarus" },
        { ru: "День строителя в России", en: "Builder's Day in Russia" },
        { ru: "Всемирный день кошек", en: "International Cat Day" },
        { ru: "Международный день альпинизма", en: "International Mountaineering Day" },
        { ru: "Международный день офтальмологии", en: "International Ophthalmology Day" },
        { ru: "Всемирный день бесконечности", en: "International Infinity Day" },
        { ru: "День рождения холодильника", en: "Refrigerator Birthday" },
        { ru: "День тайного подкладывания кабачков соседям", en: "Sneak Some Zucchini onto Your Neighbor's Porch Day" },
        { ru: "День замороженного заварного крема", en: "National Frozen Custard Day" },
        { ru: "День счастья", en: "Happiness Happens Day" },
        { ru: "День АСЕАН", en: "ASEAN Day" },
        { ru: "Ермолаев день", en: "Yermolai's Day" }
    ],
    9: [
        { ru: "День воинской славы России — Гангутское сражение", en: "Russian Military Glory Day — Battle of Gangut" },
        { ru: "Международный день коренных народов мира", en: "International Day of the World's Indigenous Peoples" },
        { ru: "День рождения белорусской поэтессы Ларисы Гениюш", en: "Belarusian Poet Larysa Hienijus's Birthday" },
        { ru: "Всемирный день книголюбов", en: "Book Lovers Day" },
        { ru: "День воздушных поцелуев", en: "Air Kisses Day" },
        { ru: "День рисового пудинга", en: "National Rice Pudding Day" },
        { ru: "День независимости Сингапура", en: "Singapore National Day" },
        { ru: "Национальный день женщин в ЮАР", en: "National Women's Day in South Africa" },
        { ru: "День памяти жертв атомной бомбардировки Нагасаки", en: "Nagasaki Memorial Day" },
        { ru: "День святого Пантелеймона Целителя", en: "Saint Panteleimon the Healer Day" },
        { ru: "Пантелеймон Кочанный", en: "Panteleimon Cabbage Day" }
    ],
    10: [
        { ru: "Всемирный день льва", en: "World Lion Day" },
        { ru: "Международный день биодизеля", en: "International Biodiesel Day" },
        { ru: "День попутного ветра", en: "Fair Wind Day" },
        { ru: "День лени", en: "National Lazy Day" },
        { ru: "День балования своей собаки", en: "National Spoil Your Dog Day" },
        { ru: "День кострового десерта смор", en: "National S'mores Day" },
        { ru: "День независимости Эквадора", en: "Ecuador Independence Day" },
        { ru: "День ветеранов в Индонезии", en: "Veterans Day in Indonesia" },
        { ru: "День рождения русского композитора Александра Глазунова", en: "Alexander Glazunov's Birthday" },
        { ru: "Прохоры и Пармены", en: "Prochorus and Parmenas Day" }
    ],
    11: [
        { ru: "День рождения российского телевидения в цвете", en: "Russian Color Television Anniversary" },
        { ru: "День полёта на воздушном шарике", en: "Balloon Flight Day" },
        { ru: "День песочницы", en: "Play in the Sand Day" },
        { ru: "День президентской шутки", en: "Presidential Joke Day" },
        { ru: "День малинового торта с кремом", en: "National Raspberry Bombe Day" },
        { ru: "День сына и дочери", en: "National Son and Daughter Day" },
        { ru: "День гор в Японии", en: "Mountain Day in Japan" },
        { ru: "День независимости Чада", en: "Chad Independence Day" },
        { ru: "День работников таможенной службы Ирана", en: "Customs Workers' Day in Iran" },
        { ru: "Калинник", en: "Kalinnik Day" }
    ],
    12: [
        { ru: "День Военно-воздушных сил России", en: "Russian Air Force Day" },
        { ru: "Международный день молодёжи", en: "International Youth Day" },
        { ru: "Всемирный день слонов", en: "World Elephant Day" },
        { ru: "День памяти погибших моряков подводной лодки Курск", en: "Kursk Submarine Memorial Day" },
        { ru: "День встреченного рассвета", en: "Greeting the Sunrise Day" },
        { ru: "День виниловой пластинки", en: "National Vinyl Record Day" },
        { ru: "День среднего ребёнка", en: "National Middle Child Day" },
        { ru: "День картофеля фри по-жульенски", en: "National Julienne Fries Day" },
        { ru: "День рождения персонального компьютера IBM", en: "IBM Personal Computer Anniversary" },
        { ru: "День матери в Таиланде", en: "Mother's Day in Thailand" },
        { ru: "Силуан и Сила", en: "Silvanus and Silas Day" }
    ],
    13: [
        { ru: "Международный день левшей", en: "International Left-Handers Day" },
        { ru: "Пятница, 13-е", en: "Friday the 13th" },
        { ru: "День встреч", en: "Meeting Day" },
        { ru: "День шумящих ракушек", en: "Singing Seashells Day" },
        { ru: "День просекко", en: "National Prosecco Day" },
        { ru: "День филе-миньон", en: "National Filet Mignon Day" },
        { ru: "Всемирный день донорства органов", en: "World Organ Donation Day" },
        { ru: "День женщин в Тунисе", en: "National Women's Day in Tunisia" },
        { ru: "Международный день броненосца", en: "International Armadillo Day" },
        { ru: "День рождения Альфреда Хичкока", en: "Alfred Hitchcock's Birthday" },
        { ru: "Евдокимов день", en: "Eudocimus Day" }
    ],
    14: [
        { ru: "Медовый Спас", en: "Honey Spas" },
        { ru: "Маковей", en: "Makovei Festival" },
        { ru: "Начало Успенского поста", en: "Beginning of the Dormition Fast" },
        { ru: "День физкультурника в России", en: "Physical Culture Day in Russia" },
        { ru: "День подразделения по борьбе с преступлениями в сфере информационных технологий МВД России", en: "Russian Cybercrime Police Day" },
        { ru: "Всемирный день ящериц", en: "World Lizard Day" },
        { ru: "День выгула черепахи", en: "Walking Your Turtle Day" },
        { ru: "День фруктового мороженого", en: "National Creamsicle Day" },
        { ru: "День избавления от страха", en: "National Courage Day" },
        { ru: "День независимости Пакистана", en: "Pakistan Independence Day" },
        { ru: "День рождения Даниила Страхова", en: "Daniil Strakhov's Birthday" }
    ],
    15: [
        { ru: "День Военно-воздушных сил Беларуси", en: "Belarusian Air Force Day" },
        { ru: "День Воздушного флота России", en: "Russian Air Fleet Day" },
        { ru: "День археолога", en: "Archaeologist's Day" },
        { ru: "Успение Пресвятой Богородицы у католиков", en: "Assumption of Mary" },
        { ru: "Всемирный день великой победы чая над кофе", en: "Great Victory of Tea over Coffee Day" },
        { ru: "День релаксации", en: "National Relaxation Day" },
        { ru: "День неудач", en: "National Failures Day" },
        { ru: "День лимонного пирога с безе", en: "National Lemon Meringue Pie Day" },
        { ru: "День независимости Индии", en: "India Independence Day" },
        { ru: "День освобождения Кореи", en: "National Liberation Day of Korea" },
        { ru: "День независимости Республики Конго", en: "Republic of the Congo Independence Day" },
        { ru: "Степан Сеновал", en: "Stepan Hayloft Day" }
    ],
    16: [
        { ru: "День малинового варенья", en: "Raspberry Jam Day" },
        { ru: "День основания Международной академии астронавтики", en: "International Academy of Astronautics Foundation Day" },
        { ru: "День рассказывания анекдотов", en: "National Tell a Joke Day" },
        { ru: "День настоящей любви навсегда", en: "True Love Forever Day" },
        { ru: "День любителей американских горок", en: "National Roller Coaster Day" },
        { ru: "День рома", en: "National Rum Day" },
        { ru: "День воздушно-десантных войск США", en: "National Airborne Day in the USA" },
        { ru: "День восстановления независимости Доминиканской Республики", en: "Dominican Restoration Day" },
        { ru: "День рождения певицы Мадонны", en: "Madonna's Birthday" },
        { ru: "Антон Вихровей", en: "Anton the Whirlwind Day" }
    ],
    17: [
        { ru: "День рождения русской тельняшки", en: "Russian Striped Sailor Shirt Day" },
        { ru: "День проснувшихся улиток", en: "Awakened Snails Day" },
        { ru: "День чёрного кота", en: "Black Cat Appreciation Day" },
        { ru: "День командира воздушного судна", en: "Aircraft Captain's Day" },
        { ru: "День благотворительных организаций", en: "National Nonprofit Day" },
        { ru: "День секонд-хенда", en: "National Thrift Shop Day" },
        { ru: "День ванильного заварного крема", en: "National Vanilla Custard Day" },
        { ru: "День независимости Индонезии", en: "Indonesia Independence Day" },
        { ru: "День независимости Габона", en: "Gabon Independence Day" },
        { ru: "День национального флага Боливии", en: "Bolivian Flag Day" },
        { ru: "Авдотья Малиновка", en: "Avdotya Raspberry Day" }
    ],
    18: [
        { ru: "День географа в России", en: "Geographer's Day in Russia" },
        { ru: "День основания Русского географического общества", en: "Russian Geographical Society Foundation Day" },
        { ru: "День общего языка", en: "Common Language Day" },
        { ru: "День смеющихся ангелов", en: "Laughing Angels Day" },
        { ru: "День плохой поэзии", en: "Bad Poetry Day" },
        { ru: "День доставки почтовых каталогов", en: "National Mail Order Catalog Day" },
        { ru: "День пирога с мороженым", en: "National Ice Cream Pie Day" },
        { ru: "День пино-нуара", en: "National Pinot Noir Day" },
        { ru: "День Конституции Индонезии", en: "Indonesian Constitution Day" },
        { ru: "Евстигней Житник", en: "Eustigney the Grain Keeper Day" }
    ],
    19: [
        { ru: "Яблочный Спас", en: "Apple Spas" },
        { ru: "Преображение Господне", en: "Orthodox Feast of the Transfiguration" },
        { ru: "День рождения русской тельняшки по официальной исторической дате", en: "Russian Sailor Shirt Historical Anniversary" },
        { ru: "День работников гаражного хозяйства Беларуси", en: "Garage Workers' Day in Belarus" },
        { ru: "Всемирный день фотографии", en: "World Photography Day" },
        { ru: "Всемирный день гуманитарной помощи", en: "World Humanitarian Day" },
        { ru: "Международный день орангутана", en: "International Orangutan Day" },
        { ru: "День превращения в бабочку", en: "Butterfly Transformation Day" },
        { ru: "День картофеля", en: "National Potato Day" },
        { ru: "День авиации в США", en: "National Aviation Day" },
        { ru: "День независимости Афганистана", en: "Afghanistan Independence Day" },
        { ru: "День рождения Коко Шанель", en: "Coco Chanel's Birthday" }
    ],
    20: [
        { ru: "Всемирный день комара", en: "World Mosquito Day" },
        { ru: "День рождения Чебурашки", en: "Cheburashka's Birthday" },
        { ru: "День шоколадного пирога с орехами пекан", en: "National Chocolate Pecan Pie Day" },
        { ru: "День радио в США", en: "National Radio Day in the USA" },
        { ru: "День любителей бекона", en: "Bacon Lovers Day" },
        { ru: "День лимонада", en: "National Lemonade Day" },
        { ru: "День восстановления независимости Эстонии", en: "Estonian Restoration of Independence Day" },
        { ru: "День святого Иштвана в Венгрии", en: "Saint Stephen's Day in Hungary" },
        { ru: "День революции короля и народа в Марокко", en: "Revolution of the King and the People Day in Morocco" },
        { ru: "Марина-Пимены", en: "Marina and Pimen Day" }
    ],
    21: [
        { ru: "День офицера России", en: "Russian Officers' Day" },
        { ru: "Всемирный день бездомных животных", en: "International Homeless Animals Day" },
        { ru: "Международный день памяти и поминовения жертв терроризма", en: "International Day of Remembrance and Tribute to the Victims of Terrorism" },
        { ru: "День сбора диких трав", en: "Wild Herb Gathering Day" },
        { ru: "День поэта", en: "Poet's Day" },
        { ru: "День заботы об интернете", en: "Internet Self-Care Day" },
        { ru: "День сладкого чая", en: "National Sweet Tea Day" },
        { ru: "День пожилых людей в США", en: "National Senior Citizens Day" },
        { ru: "День молодёжи в Марокко", en: "Youth Day in Morocco" },
        { ru: "День Ниноя Акино на Филиппинах", en: "Ninoy Aquino Day" },
        { ru: "Мирон Ветрогон", en: "Miron the Wind Chaser Day" }
    ],
    22: [
        { ru: "День Государственного флага Российской Федерации", en: "Russian National Flag Day" },
        { ru: "День Коми", en: "Komi Republic Day" },
        { ru: "Международный день памяти жертв насилия на основе религии или убеждений", en: "International Day Commemorating the Victims of Acts of Violence Based on Religion or Belief" },
        { ru: "Всемирный день растительного молока", en: "World Plant Milk Day" },
        { ru: "День зубной феи", en: "National Tooth Fairy Day" },
        { ru: "День похода с кошкой к ветеринару", en: "National Take Your Cat to the Vet Day" },
        { ru: "День бездельничанья", en: "National Be an Angel Day" },
        { ru: "День добрых ангелов", en: "National Be an Angel Day" },
        { ru: "День приготовления персикового десерта", en: "National Eat a Peach Day" },
        { ru: "День бао — китайских паровых булочек", en: "National Bao Day" },
        { ru: "Матфей Змеесос", en: "Matthew the Snake Charmer Day" }
    ],
    23: [
        { ru: "День работников государственной статистики Беларуси", en: "State Statistics Workers' Day in Belarus" },
        { ru: "День рождения белорусского поэта Пимена Панченко", en: "Belarusian Poet Pimen Panchenko's Birthday" },
        { ru: "День воинской славы России — разгром немецко-фашистских войск в Курской битве", en: "Russian Military Glory Day — Victory in the Battle of Kursk" },
        { ru: "Международный день памяти о работорговле и её ликвидации", en: "International Day for the Remembrance of the Slave Trade and Its Abolition" },
        { ru: "День полёта божьих коровок", en: "Ladybug Flight Day" },
        { ru: "День объятий со своей второй половинкой", en: "National Hug Your Sweetheart Day" },
        { ru: "День дешёвых авиабилетов", en: "National Cheap Flight Day" },
        { ru: "День бисквитного торта", en: "National Sponge Cake Day" },
        { ru: "День езды по ветру", en: "Ride the Wind Day" },
        { ru: "День государственного флага Украины", en: "Ukrainian National Flag Day" },
        { ru: "Лаврентьев день", en: "Lawrence Day" }
    ],
    24: [
        { ru: "День рождения картофельных чипсов", en: "Potato Chips Birthday" },
        { ru: "Международный день странной музыки", en: "International Strange Music Day" },
        { ru: "День разжалования Плутона в карликовые планеты", en: "Pluto Demoted Day" },
        { ru: "День консервного ножа", en: "Can Opener Day" },
        { ru: "День пирога с персиками", en: "National Peach Pie Day" },
        { ru: "День вафель", en: "National Waffle Day" },
        { ru: "День ностальгии по старым играм", en: "Retro Gaming Nostalgia Day" },
        { ru: "День независимости Украины", en: "Independence Day of Ukraine" },
        { ru: "День флага Либерии", en: "Liberia Flag Day" },
        { ru: "Евпатий Коловрат", en: "Evpaty Kolovrat Day" }
    ],
    25: [
        { ru: "Годовщина придания Декларации о государственном суверенитете Беларуси статуса конституционного закона", en: "Anniversary of Belarusian Sovereignty Declaration Gaining Constitutional Status" },
        { ru: "День рождения операционной системы Linux", en: "Linux Announcement Anniversary" },
        { ru: "День рождения консервной банки", en: "Tin Can Birthday" },
        { ru: "День лазания по деревьям", en: "Tree Climbing Day" },
        { ru: "День примирения", en: "Kiss and Make Up Day" },
        { ru: "День секонд-хенда для одежды", en: "National Secondhand Wardrobe Day" },
        { ru: "День бананового сплита", en: "National Banana Split Day" },
        { ru: "День коктейля Виски Сауэр", en: "National Whiskey Sour Day" },
        { ru: "День независимости Уругвая", en: "Uruguay Independence Day" },
        { ru: "День освобождения Парижа", en: "Liberation of Paris Day" },
        { ru: "Фотя Поветенный", en: "Photius Day" }
    ],
    26: [
        { ru: "Всемирный день собак", en: "International Dog Day" },
        { ru: "Международный день актёра", en: "International Actor's Day" },
        { ru: "День шариковой ручки в кармане", en: "Ballpoint Pen in Your Pocket Day" },
        { ru: "День туалетной бумаги", en: "National Toilet Paper Day" },
        { ru: "День веб-мастера", en: "Webmaster Day" },
        { ru: "День вишнёвого фруктового льда", en: "National Cherry Popsicle Day" },
        { ru: "День равенства женщин в США", en: "Women's Equality Day" },
        { ru: "День героев Намибии", en: "Heroes' Day in Namibia" },
        { ru: "День покаяния в Папуа — Новой Гвинее", en: "National Repentance Day in Papua New Guinea" },
        { ru: "День рождения Матери Терезы", en: "Mother Teresa's Birthday" },
        { ru: "Тихон Страстной", en: "Tikhon the Passionate Day" }
    ],
    27: [
        { ru: "День российского кино", en: "Russian Cinema Day" },
        { ru: "День первого поцелуя", en: "First Kiss Day" },
        { ru: "День просто так", en: "National Just Because Day" },
        { ru: "Всемирный день игры Камень, ножницы, бумага", en: "World Rock Paper Scissors Day" },
        { ru: "День запечённого банана с мороженым", en: "National Banana Lovers Day" },
        { ru: "День любителей бананов", en: "National Banana Lovers Day" },
        { ru: "День десерта Пот-де-крем", en: "National Pots de Creme Day" },
        { ru: "День независимости Молдовы", en: "Moldova Independence Day" },
        { ru: "День национального восстановления в Литве", en: "National Restoration Day in Lithuania" },
        { ru: "День рождения Ивана Франко", en: "Ivan Franko's Birthday" },
        { ru: "Михей Тиховей", en: "Micah the Quiet Wind Day" }
    ],
    28: [
        { ru: "Успение Пресвятой Богородицы", en: "Orthodox Dormition of the Mother of God" },
        { ru: "День мечты", en: "Dream Day" },
        { ru: "День надутых губ", en: "Pouting Day" },
        { ru: "День компьютерной мыши", en: "Computer Mouse Day" },
        { ru: "День галстука-бабочки", en: "National Bow Tie Day" },
        { ru: "День красного вина", en: "National Red Wine Day" },
        { ru: "День вишнёвой слойки", en: "National Cherry Turnover Day" },
        { ru: "День памяти домашних животных у Радужного моста", en: "Rainbow Bridge Remembrance Day" },
        { ru: "День бабушек и дедушек в Мексике", en: "Grandparents' Day in Mexico" },
        { ru: "День рождения Иоганна Вольфганга Гёте", en: "Johann Wolfgang von Goethe's Birthday" },
        { ru: "Дожинки — народный праздник окончания жатвы", en: "Traditional Harvest Completion Festival" }
    ],
    29: [
        { ru: "День шахтёра в Беларуси", en: "Miner's Day in Belarus" },
        { ru: "День шахтёра в России", en: "Miner's Day in Russia" },
        { ru: "Ореховый Спас", en: "Nut Spas" },
        { ru: "Хлебный Спас", en: "Bread Spas" },
        { ru: "Спас Нерукотворный", en: "Feast of the Holy Mandylion" },
        { ru: "Международный день действий против ядерных испытаний", en: "International Day against Nuclear Tests" },
        { ru: "День рождения мотоцикла", en: "Motorcycle Birthday" },
        { ru: "День гуляния по крышам", en: "Rooftop Walking Day" },
        { ru: "День лимонного сока", en: "National Lemon Juice Day" },
        { ru: "День чоп-суи", en: "National Chop Suey Day" },
        { ru: "День национального восстания в Словакии", en: "Slovak National Uprising Anniversary" },
        { ru: "День спорта в Индии", en: "National Sports Day in India" },
        { ru: "День рождения Майкла Джексона", en: "Michael Jackson's Birthday" }
    ],
    30: [
        { ru: "День Республики Татарстан", en: "Republic of Tatarstan Day" },
        { ru: "День города Казани", en: "Kazan City Day" },
        { ru: "День освобождения Таганрога", en: "Taganrog Liberation Day" },
        { ru: "Международный день жертв насильственных исчезновений", en: "International Day of the Victims of Enforced Disappearances" },
        { ru: "Международный день китовой акулы", en: "International Whale Shark Day" },
        { ru: "День доставленных посылок", en: "Delivered Packages Day" },
        { ru: "День пляжа", en: "National Beach Day" },
        { ru: "День поджаренного маршмеллоу", en: "National Toasted Marshmallow Day" },
        { ru: "День Франкенштейна", en: "Frankenstein Day" },
        { ru: "День Конституции Казахстана", en: "Constitution Day in Kazakhstan" },
        { ru: "День Победы в Турции", en: "Victory Day in Turkey" },
        { ru: "День рождения писательницы Мэри Шелли", en: "Mary Shelley's Birthday" },
        { ru: "Мирон Ветрогон", en: "Miron the Wind Chaser Day" }
    ],
    31: [
        { ru: "День ветеринарного работника в России", en: "Veterinary Workers' Day in Russia" },
        { ru: "День блога", en: "Blog Day" },
        { ru: "День прощания с летом", en: "Farewell to Summer Day" },
        { ru: "День рождённого под открытым небом настроения", en: "Outdoor Happiness Day" },
        { ru: "День еды на свежем воздухе", en: "National Eat Outside Day" },
        { ru: "День смеси орехов и сухофруктов", en: "National Trail Mix Day" },
        { ru: "День бакенбардов и бороды", en: "Facial Hair Appreciation Day" },
        { ru: "Международный день распространения информации о передозировке", en: "International Overdose Awareness Day" },
        { ru: "Международный день лиц африканского происхождения", en: "International Day for People of African Descent" },
        { ru: "День независимости Кыргызстана", en: "Kyrgyzstan Independence Day" },
        { ru: "День независимости Малайзии", en: "Malaysia Independence Day" },
        { ru: "День независимости Тринидада и Тобаго", en: "Trinidad and Tobago Independence Day" },
        { ru: "День румынского языка", en: "Romanian Language Day" },
        { ru: "Флор и Лавр — Лошадиный праздник", en: "Saints Florus and Laurus Horse Festival" }
    ]
},

    // 8: Сентябрь
    8: { // Сентябрь
    1: [
        { ru: "День знаний в Беларуси", en: "Knowledge Day in Belarus" },
        { ru: "День знаний в России", en: "Knowledge Day in Russia" },
        { ru: "Всемирный день написания писем", en: "World Letter Writing Day" },
        { ru: "Международный день приматов", en: "International Primate Day" },
        { ru: "День рождения осени", en: "First Day of Meteorological Autumn" },
        { ru: "Всемирный день мира в Германии", en: "Anti-War Day in Germany" },
        { ru: "День независимости Узбекистана", en: "Uzbekistan Independence Day" },
        { ru: "День Конституции Словакии", en: "Constitution Day in Slovakia" },
        { ru: "День шахмат в США", en: "American Chess Day" },
        { ru: "День вишнёвого поповера", en: "National Cherry Popover Day" },
        { ru: "День отказа от рифмы", en: "National No Rhyme Nor Reason Day" },
        { ru: "Фёкла Свекольница", en: "Thecla the Beetroot Gatherer Day" }
    ],
    2: [
        { ru: "День российской гвардии", en: "Russian Guards Day" },
        { ru: "День патрульно-постовой службы полиции России", en: "Russian Police Patrol Service Day" },
        { ru: "Годовщина подписания акта о капитуляции Японии", en: "Anniversary of the Japanese Instrument of Surrender" },
        { ru: "Всемирный день кокоса", en: "World Coconut Day" },
        { ru: "День окончания Второй мировой войны по международной датировке", en: "Anniversary of the End of World War II" },
        { ru: "День независимости Вьетнама", en: "Vietnam Independence Day" },
        { ru: "День демократии в Тибете", en: "Tibetan Democracy Day" },
        { ru: "День черничного мороженого на палочке", en: "National Blueberry Popsicle Day" },
        { ru: "День прокалывания ушей", en: "National Pierce Your Ears Day" },
        { ru: "Самойлов день", en: "Samuel's Day" }
    ],
    3: [
        { ru: "День Победы над милитаристской Японией и окончания Второй мировой войны в России", en: "Russian Victory over Japan and End of World War II Day" },
        { ru: "День солидарности в борьбе с терроризмом в России", en: "Day of Solidarity in the Fight Against Terrorism in Russia" },
        { ru: "День памяти жертв Беслана", en: "Beslan Victims Remembrance Day" },
        { ru: "День переворачивания календаря — праздник песни Михаила Шуфутинского", en: "Calendar Flipping Day — Mikhail Shufutinsky Song Celebration" },
        { ru: "День рождения бюстгальтера по популярному календарю", en: "Bra Birthday in Popular Calendars" },
        { ru: "День независимости Сан-Марино", en: "San Marino Foundation Day" },
        { ru: "День торгового флота Великобритании", en: "Merchant Navy Day in the UK" },
        { ru: "День небоскрёбов", en: "National Skyscraper Day" },
        { ru: "День валлийских гренок с сыром", en: "National Welsh Rarebit Day" },
        { ru: "День флага Австралии", en: "Australian National Flag Day" },
        { ru: "Фаддей Проповедник", en: "Thaddeus the Preacher Day" }
    ],
    4: [
        { ru: "День специалиста по ядерному обеспечению России", en: "Russian Nuclear Support Specialist Day" },
        { ru: "Всемирный день бороды", en: "World Beard Day" },
        { ru: "Международный день бекона", en: "International Bacon Day" },
        { ru: "Международный день стервятников", en: "International Vulture Awareness Day" },
        { ru: "Всемирный день сексуального здоровья", en: "World Sexual Health Day" },
        { ru: "День рождения игры Что? Где? Когда?", en: "What? Where? When? Game Show Anniversary" },
        { ru: "День любителей дикой природы", en: "National Wildlife Day" },
        { ru: "День доставки домашних животных", en: "National Pet Rock Day Eve" },
        { ru: "День орехов макадамия", en: "National Macadamia Nut Day" },
        { ru: "День второго завтрака", en: "National Eat an Extra Dessert Day" },
        { ru: "День рождения Бейонсе", en: "Beyonce's Birthday" },
        { ru: "Агафон Огуменник", en: "Agathon's Day" }
    ],
    5: [
        { ru: "День белорусской письменности", en: "Belarusian Written Language Day" },
        { ru: "День работников нефтяной, газовой и топливной промышленности Беларуси", en: "Oil, Gas and Fuel Industry Workers' Day in Belarus" },
        { ru: "День работников нефтяной и газовой промышленности России", en: "Oil and Gas Industry Workers' Day in Russia" },
        { ru: "Международный день благотворительности", en: "International Day of Charity" },
        { ru: "День опозданий", en: "Be Late for Something Day" },
        { ru: "День домашнего камня-питомца", en: "National Pet Rock Day" },
        { ru: "День сырной пиццы", en: "National Cheese Pizza Day" },
        { ru: "День учителя в Индии", en: "Teachers' Day in India" },
        { ru: "День отца в Австралии", en: "Father's Day in Australia" },
        { ru: "День отца в Новой Зеландии", en: "Father's Day in New Zealand" },
        { ru: "День рождения Фредди Меркьюри", en: "Freddie Mercury's Birthday" },
        { ru: "Луп Брусничник", en: "Lupus the Lingonberry Gatherer Day" }
    ],
    6: [
        { ru: "День возвращения Санкт-Петербургу исторического названия", en: "Saint Petersburg Historical Name Restoration Day" },
        { ru: "День чтения книг", en: "National Read a Book Day" },
        { ru: "День борьбы с прокрастинацией", en: "Fight Procrastination Day" },
        { ru: "День кофейного мороженого", en: "National Coffee Ice Cream Day" },
        { ru: "День труда в США", en: "Labor Day in the USA" },
        { ru: "День труда в Канаде", en: "Labour Day in Canada" },
        { ru: "День независимости Эсватини", en: "Eswatini Independence Day" },
        { ru: "День объединения Болгарии", en: "Unification Day in Bulgaria" },
        { ru: "День обороны Пакистана", en: "Defence Day in Pakistan" },
        { ru: "День рождения писателя Юрия Олеши по отдельным календарям", en: "Yuri Olesha Commemoration in Selected Calendars" },
        { ru: "Евтихий Тихий", en: "Eutychius the Quiet Day" }
    ],
    7: [
        { ru: "Международный день чистого воздуха для голубого неба", en: "International Day of Clean Air for Blue Skies" },
        { ru: "Международный день полицейского сотрудничества", en: "International Day of Police Cooperation" },
        { ru: "Всемирный день распространения информации о мышечной дистрофии Дюшенна", en: "World Duchenne Awareness Day" },
        { ru: "День военной разведки Украины", en: "Military Intelligence Day in Ukraine" },
        { ru: "День независимости Бразилии", en: "Brazil Independence Day" },
        { ru: "День победы на Мальте — канун праздника", en: "Victory Day Eve in Malta" },
        { ru: "День любителей пива", en: "National Beer Lover's Day" },
        { ru: "День благодарности почтальонам", en: "National Neither Snow Nor Rain Day" },
        { ru: "День салями", en: "National Salami Day" },
        { ru: "День покупки книги", en: "National Buy a Book Day" },
        { ru: "Тит Листопадник", en: "Titus the Leaf Fall Day" }
    ],
    8: [
        { ru: "День финансиста в России", en: "Finance Workers' Day in Russia" },
        { ru: "День воинской славы России — Бородинское сражение", en: "Russian Military Glory Day — Battle of Borodino" },
        { ru: "День памяти жертв блокады Ленинграда", en: "Memorial Day for the Victims of the Siege of Leningrad" },
        { ru: "Международный день грамотности", en: "International Literacy Day" },
        { ru: "Международный день солидарности журналистов", en: "International Journalists' Solidarity Day" },
        { ru: "Всемирный день физиотерапии", en: "World Physiotherapy Day" },
        { ru: "Рождество Девы Марии у католиков", en: "Nativity of the Blessed Virgin Mary" },
        { ru: "День независимости Северной Македонии", en: "North Macedonia Independence Day" },
        { ru: "День победы на Мальте", en: "Victory Day in Malta" },
        { ru: "День сериала Звёздный путь", en: "Star Trek Day" },
        { ru: "День прощения", en: "Pardon Day" },
        { ru: "День финикового хлеба с орехами", en: "National Date Nut Bread Day" },
        { ru: "Наталья Овсяница", en: "Natalia the Oat Gatherer Day" }
    ],
    9: [
        { ru: "День тестировщика программного обеспечения", en: "Software Tester's Day" },
        { ru: "Международный день красоты", en: "International Beauty Day" },
        { ru: "День дизайнера-графика в России", en: "Graphic Designer's Day in Russia" },
        { ru: "Международный день защиты образования от нападений", en: "International Day to Protect Education from Attack" },
        { ru: "День независимости Таджикистана", en: "Tajikistan Independence Day" },
        { ru: "День основания КНДР", en: "Day of the Foundation of North Korea" },
        { ru: "День прекрасных чудаков", en: "Wonderful Weirdos Day" },
        { ru: "День плюшевого мишки", en: "National Teddy Bear Day" },
        { ru: "День шницеля по-венски", en: "National Wiener Schnitzel Day" },
        { ru: "День рождения Льва Толстого", en: "Leo Tolstoy's Birthday" },
        { ru: "День рождения художника Бориса Заходера", en: "Boris Zakhoder's Birthday" },
        { ru: "Два Пимена", en: "Two Pimens Day" }
    ],
    10: [
        { ru: "Всемирный день предотвращения самоубийств", en: "World Suicide Prevention Day" },
        { ru: "Международный день гинекологического здоровья", en: "International Gynaecological Health Day" },
        { ru: "День обмена идеями", en: "National Swap Ideas Day" },
        { ru: "День телевизионного ужина", en: "National TV Dinner Day" },
        { ru: "День альпийского сырного пирога", en: "National Cheese Pizza Appreciation Day" },
        { ru: "День учителя в Китае", en: "Teachers' Day in China" },
        { ru: "Национальный день Гибралтара", en: "Gibraltar National Day" },
        { ru: "День битвы при Сент-Джорджес-Кей в Белизе", en: "Battle of St. George's Caye Day" },
        { ru: "День рождения российского актёра Игоря Костолевского", en: "Igor Kostolevsky's Birthday" },
        { ru: "День рождения дизайнера Карла Лагерфельда", en: "Karl Lagerfeld's Birthday" },
        { ru: "Анна и Савва Скирдники", en: "Anna and Savva Haystack Day" }
    ],
    11: [
        { ru: "День города Минска", en: "Minsk City Day" },
        { ru: "День города Москвы", en: "Moscow City Day" },
        { ru: "День гранёного стакана", en: "Faceted Glass Day" },
        { ru: "Всероссийский день трезвости", en: "Russian Sobriety Day" },
        { ru: "День специалиста органов воспитательной работы Вооружённых сил России", en: "Russian Armed Forces Educational Officers' Day" },
        { ru: "День воинской славы России — победа у мыса Тендра", en: "Russian Military Glory Day — Battle of Cape Tendra" },
        { ru: "Всемирный день оказания первой помощи", en: "World First Aid Day" },
        { ru: "День памяти жертв террористических атак 11 сентября", en: "September 11 Remembrance Day" },
        { ru: "Усекновение главы Иоанна Предтечи", en: "Beheading of Saint John the Baptist" },
        { ru: "День любителей домашней выпечки", en: "National Hot Cross Bun Day" },
        { ru: "День застилания кровати", en: "National Make Your Bed Day" },
        { ru: "День рождения Феликса Дзержинского", en: "Felix Dzerzhinsky's Birthday" },
        { ru: "Иван Постный", en: "Ivan the Fasting Day" }
    ],
    12: [
        { ru: "День танкиста в Беларуси", en: "Tank Crew Day in Belarus" },
        { ru: "День танкиста в России", en: "Tank Crew Day in Russia" },
        { ru: "День Байкала", en: "Lake Baikal Day" },
        { ru: "Международный день памяти жертв фашизма", en: "International Day of Remembrance for the Victims of Fascism" },
        { ru: "Международный день сотрудничества Юг — Юг", en: "United Nations Day for South-South Cooperation" },
        { ru: "День видеоигр", en: "National Video Games Day" },
        { ru: "День шоколадного молочного коктейля", en: "National Chocolate Milkshake Day" },
        { ru: "День обмена ободряющими словами", en: "National Day of Encouragement" },
        { ru: "День бабушек и дедушек в США", en: "National Grandparents Day in the USA" },
        { ru: "День бабушек и дедушек в Канаде", en: "National Grandparents Day in Canada" },
        { ru: "День перенесения мощей Александра Невского", en: "Translation of the Relics of Alexander Nevsky" },
        { ru: "Александр Сытник", en: "Alexander the Well-Fed Day" }
    ],
    13: [
        { ru: "День программиста в России", en: "Programmer's Day in Russia" },
        { ru: "Международный день программистов", en: "International Programmers' Day" },
        { ru: "День парикмахера в России", en: "Hairdresser's Day in Russia" },
        { ru: "Всемирный день борьбы с сепсисом", en: "World Sepsis Day" },
        { ru: "День рождения пенициллина по популярному календарю", en: "Penicillin Discovery Commemoration" },
        { ru: "День шарлотки", en: "Apple Charlotte Day" },
        { ru: "День позитивного мышления", en: "Positive Thinking Day" },
        { ru: "День арахиса", en: "National Peanut Day" },
        { ru: "День десерта из шоколада", en: "International Chocolate Day" },
        { ru: "День лысых людей", en: "Bald Is Beautiful Day" },
        { ru: "День извинений за то, что выводишь других из себя", en: "National Defy Superstition Day" },
        { ru: "День Роальда Даля", en: "Roald Dahl Day" },
        { ru: "Куприянов день", en: "Cyprian's Day" }
    ],
    14: [
        { ru: "Церковное новолетие", en: "Orthodox Ecclesiastical New Year" },
        { ru: "Славянский Новый год по церковной традиции", en: "Traditional Slavic Ecclesiastical New Year" },
        { ru: "День слушания шорохов", en: "Listening to Rustling Sounds Day" },
        { ru: "День раскрашивания", en: "National Coloring Day" },
        { ru: "День пончика с кремом", en: "National Cream-Filled Doughnut Day" },
        { ru: "День поедания сэндвича с огромной начинкой", en: "National Eat a Hoagie Day" },
        { ru: "День защиты слуха от шума", en: "National Protect Your Hearing Day" },
        { ru: "День хинди в Индии", en: "Hindi Day in India" },
        { ru: "Воздвижение Святого Креста у католиков", en: "Feast of the Exaltation of the Holy Cross" },
        { ru: "День рождения Александра фон Гумбольдта", en: "Alexander von Humboldt's Birthday" },
        { ru: "Семён Летопроводец", en: "Simeon the Summer Farewell Day" }
    ],
    15: [
        { ru: "День библиотек Беларуси", en: "Libraries Day in Belarus" },
        { ru: "Международный день демократии", en: "International Day of Democracy" },
        { ru: "Всемирный день борьбы с лимфомами", en: "World Lymphoma Awareness Day" },
        { ru: "Международный день точки", en: "International Dot Day" },
        { ru: "Всемирный день афропричёски", en: "World Afro Day" },
        { ru: "День рождения международной организации Greenpeace", en: "Greenpeace Foundation Day" },
        { ru: "День двойного чизбургера", en: "National Double Cheeseburger Day" },
        { ru: "День шляпы из фетра", en: "National Felt Hat Day" },
        { ru: "День сырных тостов", en: "National Cheese Toast Day" },
        { ru: "День независимости Коста-Рики", en: "Costa Rica Independence Day" },
        { ru: "День независимости Гватемалы", en: "Guatemala Independence Day" },
        { ru: "День независимости Гондураса", en: "Honduras Independence Day" },
        { ru: "День независимости Никарагуа", en: "Nicaragua Independence Day" },
        { ru: "День независимости Сальвадора", en: "El Salvador Independence Day" },
        { ru: "День рождения Агаты Кристи", en: "Agatha Christie's Birthday" },
        { ru: "Мамонт Овчарник", en: "Mamas the Shepherd Day" }
    ],
    16: [
        { ru: "Международный день охраны озонового слоя", en: "International Day for the Preservation of the Ozone Layer" },
        { ru: "День HR-менеджера в России", en: "HR Manager's Day in Russia" },
        { ru: "День рождения Джульетты", en: "Juliet's Birthday" },
        { ru: "День пластилина", en: "National Play-Doh Day" },
        { ru: "День авокадо в соусе гуакамоле", en: "National Guacamole Day" },
        { ru: "День коллекционирования камней", en: "Collect Rocks Day" },
        { ru: "День коричных булочек с изюмом", en: "National Cinnamon Raisin Bread Day" },
        { ru: "День ступенчатых семей", en: "National Stepfamily Day" },
        { ru: "День независимости Мексики", en: "Mexico Independence Day" },
        { ru: "День независимости Папуа — Новой Гвинеи", en: "Papua New Guinea Independence Day" },
        { ru: "День Малайзии", en: "Malaysia Day" },
        { ru: "Домна Доброродная", en: "Domna the Kind Day" }
    ],
    17: [
        { ru: "День народного единства в Беларуси", en: "National Unity Day in Belarus" },
        { ru: "День освобождения Брянска", en: "Bryansk Liberation Day" },
        { ru: "День города Брянска", en: "Bryansk City Day" },
        { ru: "День секретаря в России", en: "Secretary's Day in Russia" },
        { ru: "Всемирный день безопасности пациентов", en: "World Patient Safety Day" },
        { ru: "Международный день музыки кантри", en: "International Country Music Day" },
        { ru: "День разговоров по телефону с незнакомцами", en: "National Talk Like a Pirate Weekend Eve" },
        { ru: "День сэндвича Монте-Кристо", en: "National Monte Cristo Day" },
        { ru: "День яблочных клёцек", en: "National Apple Dumpling Day" },
        { ru: "День Конституции США", en: "Constitution Day in the USA" },
        { ru: "День рождения белорусского поэта Максима Танка", en: "Belarusian Poet Maksim Tank's Birthday" },
        { ru: "День рождения Константина Циолковского", en: "Konstantin Tsiolkovsky's Birthday" },
        { ru: "Неопалимая Купина", en: "Burning Bush Icon Day" }
    ],
    18: [
        { ru: "День города Гродно при традиционном праздновании в сентябре", en: "Traditional September Grodno City Celebration" },
        { ru: "День города Гомеля при сентябрьском праздновании", en: "Traditional September Gomel City Celebration" },
        { ru: "Всемирный день мониторинга качества воды", en: "World Water Monitoring Day" },
        { ru: "Международный день равной оплаты труда", en: "International Equal Pay Day" },
        { ru: "Всемирный день донора костного мозга", en: "World Marrow Donor Day" },
        { ru: "Международный день красной панды", en: "International Red Panda Day" },
        { ru: "Всемирный день уборки прибрежных территорий", en: "International Coastal Cleanup Day" },
        { ru: "День Бэтмена", en: "Batman Day" },
        { ru: "День свободы программного обеспечения", en: "Software Freedom Day" },
        { ru: "День чизбургера", en: "National Cheeseburger Day" },
        { ru: "День уважения к людям с ВИЧ старшего возраста", en: "National HIV/AIDS and Aging Awareness Day" },
        { ru: "День независимости Чили", en: "Chile Independence Day" },
        { ru: "Захарий и Елизавета", en: "Zechariah and Elizabeth Day" }
    ],
    19: [
        { ru: "День работников леса в Беларуси", en: "Forest Workers' Day in Belarus" },
        { ru: "День работников леса в России", en: "Forest Workers' Day in Russia" },
        { ru: "День оружейника в России", en: "Gunsmith's Day in Russia" },
        { ru: "День рождения смайлика", en: "Emoticon Birthday" },
        { ru: "Международный день подражания пиратам", en: "International Talk Like a Pirate Day" },
        { ru: "День выгула домашних растений", en: "Indoor Plant Appreciation Day" },
        { ru: "День ирискового пудинга", en: "National Butterscotch Pudding Day" },
        { ru: "День женского равноправия в Новой Зеландии", en: "Women's Suffrage Day in New Zealand" },
        { ru: "День независимости Сент-Китса и Невиса", en: "Saint Kitts and Nevis Independence Day" },
        { ru: "День чилийской армии", en: "Chilean Army Day" },
        { ru: "Михайлово чудо", en: "Miracle of Archangel Michael Day" }
    ],
    20: [
        { ru: "День таможенника в Беларуси", en: "Customs Officers' Day in Belarus" },
        { ru: "Всемирный день чистоты", en: "World Cleanup Day" },
        { ru: "Международный день университетского спорта", en: "International Day of University Sport" },
        { ru: "День пиццы Пепперони", en: "National Pepperoni Pizza Day" },
        { ru: "День жареного риса", en: "National Fried Rice Day" },
        { ru: "День фруктового пунша", en: "National Punch Day" },
        { ru: "День уважения к пожилым людям в Японии", en: "Respect for the Aged Day in Japan" },
        { ru: "День Конституции Непала", en: "Constitution Day in Nepal" },
        { ru: "День нефтяников Азербайджана", en: "Oil Workers' Day in Azerbaijan" },
        { ru: "День рождения Софи Лорен", en: "Sophia Loren's Birthday" },
        { ru: "Луков день", en: "Onion Day" }
    ],
    21: [
        { ru: "Международный день мира", en: "International Day of Peace" },
        { ru: "День воинской славы России — Куликовская битва", en: "Russian Military Glory Day — Battle of Kulikovo" },
        { ru: "День зарождения российской государственности", en: "Russian Statehood Origins Day" },
        { ru: "Рождество Пресвятой Богородицы", en: "Orthodox Nativity of the Mother of God" },
        { ru: "Всемирный день борьбы с болезнью Альцгеймера", en: "World Alzheimer's Day" },
        { ru: "Всемирный день благодарности", en: "World Gratitude Day" },
        { ru: "Всемирный день русского единения", en: "World Russian Unity Day" },
        { ru: "День мини-гольфа", en: "National Miniature Golf Day" },
        { ru: "День орехового печенья с пеканом", en: "National Pecan Cookie Day" },
        { ru: "День независимости Армении", en: "Armenia Independence Day" },
        { ru: "День независимости Мальты", en: "Malta Independence Day" },
        { ru: "День независимости Белиза", en: "Belize Independence Day" },
        { ru: "День рождения Стивена Кинга", en: "Stephen King's Birthday" },
        { ru: "Осенины", en: "Traditional Autumn Harvest Festival" }
    ],
    22: [
        { ru: "Всемирный день без автомобиля", en: "World Car-Free Day" },
        { ru: "Всемирный день защиты слонов", en: "Elephant Appreciation Day" },
        { ru: "Всемирный день носорога", en: "World Rhino Day" },
        { ru: "День Хоббита", en: "Hobbit Day" },
        { ru: "День рождения Бильбо и Фродо Бэггинсов", en: "Bilbo and Frodo Baggins' Birthday" },
        { ru: "День деловых женщин", en: "American Business Women's Day" },
        { ru: "День белого шоколада", en: "National White Chocolate Day" },
        { ru: "День мороженого в рожке", en: "National Ice Cream Cone Day" },
        { ru: "День независимости Болгарии", en: "Bulgaria Independence Day" },
        { ru: "День независимости Мали", en: "Mali Independence Day" },
        { ru: "Всемирный день осведомлённости о хроническом миелоидном лейкозе", en: "World Chronic Myeloid Leukemia Day" },
        { ru: "Аким и Анна", en: "Joachim and Anna Day" }
    ],
    23: [
        { ru: "День осеннего равноденствия", en: "Autumnal Equinox" },
        { ru: "Международный день жестовых языков", en: "International Day of Sign Languages" },
        { ru: "День рождения поисковой системы Яндекс", en: "Yandex Search Engine Birthday" },
        { ru: "День рождения жевательной резинки по популярному календарю", en: "Chewing Gum Birthday in Popular Calendars" },
        { ru: "День признания бисексуальности", en: "Celebrate Bisexuality Day" },
        { ru: "День собак в политике", en: "Dogs in Politics Day" },
        { ru: "День пирога с ревенем и другими начинками", en: "National Great American Pot Pie Day" },
        { ru: "День игры в шашки", en: "National Checkers Day" },
        { ru: "День образования Саудовской Аравии", en: "Saudi National Day" },
        { ru: "День осеннего равноденствия в Японии", en: "Autumnal Equinox Day in Japan" },
        { ru: "Годовщина открытия планеты Нептун", en: "Neptune Discovery Anniversary" },
        { ru: "Пётр и Павел Рябинники", en: "Peter and Paul Rowan Gatherers Day" }
    ],
    24: [
        { ru: "Всемирный день исследований рака", en: "World Cancer Research Day" },
        { ru: "Международный день караванщика", en: "International Caravan Workers' Day" },
        { ru: "Всемирный день гориллы", en: "World Gorilla Day" },
        { ru: "День незапланированной встречи", en: "Unexpected Meeting Day" },
        { ru: "День вишнёвого юбилея — десерта из вишни", en: "National Cherries Jubilee Day" },
        { ru: "День пунктуации в США", en: "National Punctuation Day" },
        { ru: "День сохранения коал", en: "Save the Koala Day" },
        { ru: "День наследия в Южной Африке", en: "Heritage Day in South Africa" },
        { ru: "День независимости Гвинеи-Бисау", en: "Guinea-Bissau Independence Day" },
        { ru: "День Республики в Тринидаде и Тобаго", en: "Republic Day in Trinidad and Tobago" },
        { ru: "День рождения российского авиаконструктора Павла Сухого по памятному календарю", en: "Pavel Sukhoi Commemoration" },
        { ru: "Федорины вечерки", en: "Theodora's Evening Gatherings" }
    ],
    25: [
        { ru: "День города Смоленска", en: "Smolensk City Day" },
        { ru: "День освобождения Смоленска", en: "Smolensk Liberation Day" },
        { ru: "Всемирный день фармацевта", en: "World Pharmacists Day" },
        { ru: "Всемирный день мечты", en: "World Dream Day" },
        { ru: "Международный день кролика", en: "International Rabbit Day" },
        { ru: "Всемирный день бестраншейных технологий", en: "World Trenchless Day" },
        { ru: "День похода в магазин комиксов", en: "National Comic Book Day" },
        { ru: "День дочерей в США", en: "National Daughters Day" },
        { ru: "День лобстера", en: "National Lobster Day" },
        { ru: "День приготовления еды", en: "National Cooking Day" },
        { ru: "День булочки с маслом", en: "National Butterbrot Day" },
        { ru: "День вооружённых сил Мозамбика", en: "Armed Forces Day in Mozambique" },
        { ru: "День рождения Дмитрия Шостаковича", en: "Dmitri Shostakovich's Birthday" },
        { ru: "Артамон Змеевик", en: "Artamon the Snake Day" }
    ],
    26: [
        { ru: "День машиностроителя в Беларуси", en: "Machine Builders' Day in Belarus" },
        { ru: "День машиностроителя в России", en: "Machine Builders' Day in Russia" },
        { ru: "Международный день глухих", en: "International Day of the Deaf" },
        { ru: "Всемирный день рек", en: "World Rivers Day" },
        { ru: "Европейский день языков", en: "European Day of Languages" },
        { ru: "Всемирный день контрацепции", en: "World Contraception Day" },
        { ru: "Международный день борьбы за полную ликвидацию ядерного оружия", en: "International Day for the Total Elimination of Nuclear Weapons" },
        { ru: "Всемирный день здоровья окружающей среды", en: "World Environmental Health Day" },
        { ru: "День рождения граммофона", en: "Gramophone Patent Anniversary" },
        { ru: "День пельменей и клёцек", en: "National Dumpling Day" },
        { ru: "День блинов в США", en: "National Pancake Day in the USA" },
        { ru: "День деревянного ножа и вилки", en: "National Better Breakfast Day" },
        { ru: "День Джонни Яблочного Зёрнышка", en: "Johnny Appleseed Day" },
        { ru: "Корнилье", en: "Cornelius Day" }
    ],
    27: [
        { ru: "Всемирный день туризма", en: "World Tourism Day" },
        { ru: "День воспитателя и всех дошкольных работников в России", en: "Preschool Teachers and Workers' Day in Russia" },
        { ru: "Воздвижение Креста Господня", en: "Orthodox Feast of the Exaltation of the Holy Cross" },
        { ru: "День рождения поисковой системы Google", en: "Google Birthday" },
        { ru: "День без оправданий", en: "National No Excuses Day" },
        { ru: "День шоколадного молока", en: "National Chocolate Milk Day" },
        { ru: "День солонины с картофелем", en: "National Corned Beef Hash Day" },
        { ru: "День влюблённости в себя", en: "National Crush a Can Day" },
        { ru: "День сминания алюминиевых банок", en: "National Crush a Can Day" },
        { ru: "День независимости Туркменистана", en: "Turkmenistan Independence Day" },
        { ru: "День французского сообщества в Бельгии", en: "French Community Holiday in Belgium" },
        { ru: "День рождения певца Аврил Лавин", en: "Avril Lavigne's Birthday" },
        { ru: "Капустник", en: "Traditional Cabbage Harvest Day" }
    ],
    28: [
        { ru: "День работника атомной промышленности России", en: "Nuclear Industry Workers' Day in Russia" },
        { ru: "День генерального директора в России", en: "CEO Day in Russia" },
        { ru: "Международный день всеобщего доступа к информации", en: "International Day for Universal Access to Information" },
        { ru: "Всемирный день борьбы с бешенством", en: "World Rabies Day" },
        { ru: "Международный день безопасного аборта", en: "International Safe Abortion Day" },
        { ru: "День глупых вопросов", en: "Ask a Stupid Question Day" },
        { ru: "День добрососедства", en: "National Good Neighbor Day" },
        { ru: "День клубничного пирога со сливками", en: "National Strawberry Cream Pie Day" },
        { ru: "День пива", en: "National Drink Beer Day" },
        { ru: "День чешской государственности", en: "Czech Statehood Day" },
        { ru: "День рождения Конфуция", en: "Confucius' Birthday" },
        { ru: "День рождения французской актрисы Брижит Бардо", en: "Brigitte Bardot's Birthday" },
        { ru: "Никита Гусятник", en: "Nikita the Goose Keeper Day" }
    ],
    29: [
        { ru: "Всемирный день сердца", en: "World Heart Day" },
        { ru: "Международный день распространения информации о продовольственных потерях и пищевых отходах", en: "International Day of Awareness of Food Loss and Waste" },
        { ru: "День отоларинголога", en: "Otolaryngologist's Day" },
        { ru: "День кофе в США", en: "National Coffee Day in the USA" },
        { ru: "День кофе в Канаде", en: "National Coffee Day in Canada" },
        { ru: "День бискотти", en: "National Biscotti Day" },
        { ru: "День отравленных ежевичных ягод по британскому поверью", en: "Traditional Michaelmas Blackberry Folklore Day" },
        { ru: "День архангелов Михаила, Гавриила и Рафаила у католиков", en: "Feast of Saints Michael, Gabriel and Raphael" },
        { ru: "День рождения европейской организации ядерных исследований CERN", en: "CERN Foundation Anniversary" },
        { ru: "День рождения писателя Мигеля де Сервантеса", en: "Traditional Birthday of Miguel de Cervantes" },
        { ru: "Ефимия Всехвальная", en: "Saint Euphemia's Day" }
    ],
    30: [
        { ru: "Международный день переводчика", en: "International Translation Day" },
        { ru: "День интернета в России", en: "Internet Day in Russia" },
        { ru: "День воссоединения новых регионов с Россией по российскому календарю", en: "Russian Official Commemoration of the Annexation of Four Ukrainian Regions" },
        { ru: "Всемирный день моря", en: "World Maritime Day" },
        { ru: "Международный день подкастов", en: "International Podcast Day" },
        { ru: "День святых Веры, Надежды, Любови и матери их Софии", en: "Saints Faith, Hope, Love and Sophia Day" },
        { ru: "День горячего глинтвейна с яблочным сидром", en: "National Hot Mulled Cider Day" },
        { ru: "День жевательной резинки", en: "National Chewing Gum Day" },
        { ru: "День грязевых масок", en: "National Mud Pack Day" },
        { ru: "День любителей дополнительной девичьей ночи", en: "National Love People Day" },
        { ru: "День независимости Ботсваны", en: "Botswana Independence Day" },
        { ru: "Национальный день правды и примирения в Канаде", en: "National Day for Truth and Reconciliation in Canada" },
        { ru: "День рождения французской актрисы Марион Котийяр", en: "Marion Cotillard's Birthday" },
        { ru: "Вселенские бабьи именины", en: "Traditional Women's Name Day" }
    ]
},

    // 9: Октябрь
    9: { // Октябрь
    1: [
        { ru: "Международный день пожилых людей", en: "International Day of Older Persons" },
        { ru: "Международный день музыки", en: "International Music Day" },
        { ru: "Международный день кофе", en: "International Coffee Day" },
        { ru: "Всемирный день улыбки", en: "World Smile Day" },
        { ru: "Всемирный день вегетарианства", en: "World Vegetarian Day" },
        { ru: "День Сухопутных войск России", en: "Russian Ground Forces Day" },
        { ru: "День рождения почтовой открытки", en: "World Postcard Day" },
        { ru: "День саке в Японии", en: "Sake Day in Japan" },
        { ru: "День образования Китайской Народной Республики", en: "National Day of China" },
        { ru: "День независимости Нигерии", en: "Nigeria Independence Day" },
        { ru: "День независимости Кипра", en: "Cyprus Independence Day" },
        { ru: "День домашних печений", en: "National Homemade Cookies Day" },
        { ru: "День чёрной собаки", en: "National Black Dog Day" },
        { ru: "Арина Шиповница", en: "Arina the Rosehip Gatherer Day" }
    ],
    2: [
        { ru: "Международный день ненасилия", en: "International Day of Non-Violence" },
        { ru: "День среднего профессионального образования в России", en: "Secondary Vocational Education Day in Russia" },
        { ru: "Всемирный день сельскохозяйственных животных", en: "World Farmed Animals Day" },
        { ru: "Международный день социального педагога", en: "International Social Educator Day" },
        { ru: "День рождения электронной почты по популярному календарю", en: "Email Birthday in Popular Calendars" },
        { ru: "День воздушных шаров", en: "Balloons Around the World Day" },
        { ru: "День присвоения имени своему автомобилю", en: "National Name Your Car Day" },
        { ru: "День смотрителей и уборщиков зданий", en: "National Custodial Worker Recognition Day" },
        { ru: "День жареных гребешков", en: "National Fried Scallops Day" },
        { ru: "День независимости Гвинеи", en: "Guinea Independence Day" },
        { ru: "День рождения Махатмы Ганди", en: "Gandhi Jayanti" },
        { ru: "День рождения белорусского учёного и конструктора Бориса Кита по памятным календарям", en: "Boris Kit Commemoration in Belarusian Calendars" },
        { ru: "Трофим и Зосима", en: "Trofim and Zosima Day" }
    ],
    3: [
        { ru: "День учителя в Беларуси", en: "Teachers' Day in Belarus" },
        { ru: "День ОМОНа в России", en: "OMON Day in Russia" },
        { ru: "Всемирный день трезвости и борьбы с алкоголизмом", en: "World Temperance Day" },
        { ru: "День германского единства", en: "German Unity Day" },
        { ru: "День основания государства в Южной Корее", en: "National Foundation Day in South Korea" },
        { ru: "День независимости Ирака", en: "Iraq Independence Day" },
        { ru: "День парня", en: "National Boyfriend Day" },
        { ru: "День технарей", en: "National Techies Day" },
        { ru: "День фильма Дрянные девчонки", en: "Mean Girls Day" },
        { ru: "День карамельного заварного крема", en: "National Carmel Custard Day" },
        { ru: "День рождения Сергея Есенина", en: "Sergei Yesenin's Birthday" },
        { ru: "Астафий Ветряк", en: "Astafiy the Windmill Day" }
    ],
    4: [
        { ru: "Всемирный день защиты животных", en: "World Animal Day" },
        { ru: "День Космических войск России", en: "Russian Space Forces Day" },
        { ru: "День гражданской обороны России", en: "Civil Defence Day in Russia" },
        { ru: "Годовщина запуска первого искусственного спутника Земли", en: "First Artificial Earth Satellite Launch Anniversary" },
        { ru: "Начало Всемирной недели космоса", en: "Beginning of World Space Week" },
        { ru: "Всемирный день архитектуры", en: "World Architecture Day" },
        { ru: "Всемирный день Хабитат", en: "World Habitat Day" },
        { ru: "Международный день врача", en: "International Doctors' Day" },
        { ru: "День улучшения рабочего места", en: "Improve Your Office Day" },
        { ru: "День водки в США", en: "National Vodka Day" },
        { ru: "День булочек с корицей в Швеции", en: "Cinnamon Bun Day in Sweden" },
        { ru: "День независимости Лесото", en: "Lesotho Independence Day" },
        { ru: "День святого Франциска Ассизского", en: "Feast of Saint Francis of Assisi" },
        { ru: "Кондрат да Ипат", en: "Kondrat and Ipat Day" }
    ],
    5: [
        { ru: "Всемирный день учителей", en: "World Teachers' Day" },
        { ru: "День учителя в России", en: "Teachers' Day in Russia" },
        { ru: "День работников уголовного розыска России", en: "Criminal Investigation Officers' Day in Russia" },
        { ru: "День образования уголовного розыска Беларуси", en: "Criminal Investigation Service Anniversary in Belarus" },
        { ru: "Международный день Джеймса Бонда", en: "Global James Bond Day" },
        { ru: "День выполнения неприятных дел сегодня", en: "National Do Something Nice Day" },
        { ru: "День добрых поступков", en: "Do Something Nice Day" },
        { ru: "День яблочного десерта Бетти", en: "National Apple Betty Day" },
        { ru: "День воздушных шариков", en: "Balloon Day" },
        { ru: "День Республики в Португалии", en: "Republic Day in Portugal" },
        { ru: "День Вооружённых сил Индонезии", en: "Indonesian National Armed Forces Day" },
        { ru: "Иона и Фока", en: "Jonah and Phocas Day" }
    ],
    6: [
        { ru: "День архивиста в Беларуси", en: "Archivist's Day in Belarus" },
        { ru: "День российского страховщика", en: "Insurance Workers' Day in Russia" },
        { ru: "День штабных подразделений МВД России", en: "Russian Interior Ministry Headquarters Units Day" },
        { ru: "Всемирный день охраны мест обитаний", en: "World Habitat Protection Day" },
        { ru: "Всемирный день церебрального паралича", en: "World Cerebral Palsy Day" },
        { ru: "День Безумного Шляпника", en: "Mad Hatter Day" },
        { ru: "День лапши", en: "National Noodle Day" },
        { ru: "День любителей барсуков в Великобритании", en: "National Badger Day in the UK" },
        { ru: "День помощника врача в США", en: "National Physician Assistant Day" },
        { ru: "День немецко-американской дружбы", en: "German-American Day" },
        { ru: "День Вооружённых сил Египта", en: "Armed Forces Day in Egypt" },
        { ru: "День рождения социальной сети Instagram", en: "Instagram Launch Anniversary" },
        { ru: "Ираида Спорная", en: "Iraida's Day" }
    ],
    7: [
        { ru: "Всемирный день достойного труда", en: "World Day for Decent Work" },
        { ru: "День образования штабных подразделений МВД России по историческому календарю", en: "Russian Interior Ministry Staff Service Historical Anniversary" },
        { ru: "День Конституции СССР 1977 года", en: "1977 Soviet Constitution Anniversary" },
        { ru: "Международный день распространения информации о невралгии тройничного нерва", en: "International Trigeminal Neuralgia Awareness Day" },
        { ru: "День ванны", en: "National Bathtub Day" },
        { ru: "День шоколадных крендельков", en: "National Chocolate Covered Pretzel Day" },
        { ru: "День кофе фраппе", en: "National Frappe Day" },
        { ru: "День светодиодного освещения", en: "National LED Light Day" },
        { ru: "День внутренней красоты", en: "National Inner Beauty Day" },
        { ru: "День рождения Владимира Путина", en: "Vladimir Putin's Birthday" },
        { ru: "День рождения датского физика Нильса Бора", en: "Niels Bohr's Birthday" },
        { ru: "Фёкла Заревница", en: "Thecla the Fire Keeper Day" }
    ],
    8: [
        { ru: "День командира надводного, подводного и воздушного корабля ВМФ России", en: "Russian Navy Commanding Officers' Day" },
        { ru: "Всемирный день яйца", en: "World Egg Day" },
        { ru: "Всемирный день осьминога", en: "World Octopus Day" },
        { ru: "Международный день подиатрии", en: "International Podiatry Day" },
        { ru: "День вареников в США", en: "National Pierogi Day" },
        { ru: "День пушистиков", en: "National Fluffernutter Day" },
        { ru: "День бутерброда с арахисовой пастой и зефиром", en: "Fluffernutter Day" },
        { ru: "День бездорожья", en: "National Off-Road Day" },
        { ru: "День Военно-воздушных сил Индии", en: "Indian Air Force Day" },
        { ru: "День независимости Хорватии по историческому календарю", en: "Historical Croatian Independence Day" },
        { ru: "День рождения Марины Цветаевой", en: "Marina Tsvetaeva's Birthday" },
        { ru: "День памяти Сергия Радонежского", en: "Saint Sergius of Radonezh Day" },
        { ru: "Сергей Капустник", en: "Sergey the Cabbage Keeper Day" }
    ],
    9: [
        { ru: "Всемирный день почты", en: "World Post Day" },
        { ru: "Всемирный день мигрирующих птиц", en: "World Migratory Bird Day" },
        { ru: "Всемирный день хосписной и паллиативной помощи", en: "World Hospice and Palliative Care Day" },
        { ru: "День астрономии", en: "Astronomy Day" },
        { ru: "Международный день любителей пиццы и пива", en: "International Beer and Pizza Day" },
        { ru: "День любопытных событий", en: "Curious Events Day" },
        { ru: "День шахматных фигур, откладывающих дела", en: "National Chess Day" },
        { ru: "День шахмат в США", en: "National Chess Day in the USA" },
        { ru: "День заплесневелого сыра", en: "National Moldy Cheese Day" },
        { ru: "День корейского алфавита", en: "Hangul Day" },
        { ru: "День независимости Уганды", en: "Uganda Independence Day" },
        { ru: "День Лейфа Эрикссона", en: "Leif Erikson Day" },
        { ru: "День рождения Джона Леннона", en: "John Lennon's Birthday" },
        { ru: "Иван Богослов", en: "Saint John the Theologian Day" }
    ],
    10: [
        { ru: "День работников культуры в Беларуси", en: "Cultural Workers' Day in Belarus" },
        { ru: "День работника сельского хозяйства и перерабатывающей промышленности России", en: "Agriculture and Processing Industry Workers' Day in Russia" },
        { ru: "Всемирный день психического здоровья", en: "World Mental Health Day" },
        { ru: "Всемирный день борьбы со смертной казнью", en: "World Day Against the Death Penalty" },
        { ru: "Всемирный день бездомных", en: "World Homeless Day" },
        { ru: "Международный день каши", en: "World Porridge Day" },
        { ru: "День шуршания листьями", en: "Rustling Leaves Day" },
        { ru: "День сумочек", en: "National Handbag Day" },
        { ru: "День украшения тортов", en: "National Cake Decorating Day" },
        { ru: "День торта Ангельская еда", en: "National Angel Food Cake Day" },
        { ru: "День независимости Фиджи", en: "Fiji Day" },
        { ru: "Национальный день Тайваня", en: "Double Ten Day in Taiwan" },
        { ru: "День рождения социальной сети ВКонтакте", en: "VK Social Network Birthday" },
        { ru: "Савватий Пчельник", en: "Savvaty the Beekeeper Day" }
    ],
    11: [
        { ru: "Международный день девочек", en: "International Day of the Girl Child" },
        { ru: "День Республики Башкортостан", en: "Republic of Bashkortostan Day" },
        { ru: "Всемирный день борьбы с ожирением по историческому календарю", en: "Former World Obesity Day" },
        { ru: "День благодарения в Канаде", en: "Thanksgiving Day in Canada" },
        { ru: "День Колумба в США", en: "Columbus Day" },
        { ru: "День коренных народов в США", en: "Indigenous Peoples' Day in the USA" },
        { ru: "День спорта в Японии", en: "Sports Day in Japan" },
        { ru: "День каминг-аута", en: "National Coming Out Day" },
        { ru: "День еды на колёсах", en: "National Food Truck Day" },
        { ru: "День пиццы с сосисками", en: "National Sausage Pizza Day" },
        { ru: "День перепрыгивания через лужи", en: "Puddle Jumping Day" },
        { ru: "День рождения Элеоноры Рузвельт", en: "Eleanor Roosevelt's Birthday" },
        { ru: "Харитонов день", en: "Chariton's Day" }
    ],
    12: [
        { ru: "День кадрового работника МВД России", en: "Russian Interior Ministry Personnel Officers' Day" },
        { ru: "Всемирный день борьбы с артритом", en: "World Arthritis Day" },
        { ru: "Всемирный день перелётных птиц по отдельным календарям", en: "Migratory Birds Day in Selected Calendars" },
        { ru: "Годовщина битвы под Ленино в Беларуси", en: "Battle of Lenino Anniversary in Belarus" },
        { ru: "День открытия Америки Христофором Колумбом", en: "Columbus Arrival in the Americas Anniversary" },
        { ru: "Национальный день Испании", en: "National Day of Spain" },
        { ru: "День независимости Экваториальной Гвинеи", en: "Equatorial Guinea Independence Day" },
        { ru: "День детей в Бразилии", en: "Children's Day in Brazil" },
        { ru: "День фермеров в США", en: "National Farmers Day" },
        { ru: "День тушёной свинины", en: "National Pulled Pork Day" },
        { ru: "День тыквенного пирога", en: "National Pumpkin Pie Day" },
        { ru: "День любителей сбережений", en: "National Savings Day" },
        { ru: "Феофан Милостивый", en: "Theophanes the Merciful Day" }
    ],
    13: [
        { ru: "Международный день снижения риска бедствий", en: "International Day for Disaster Risk Reduction" },
        { ru: "Всемирный день борьбы с тромбозом", en: "World Thrombosis Day" },
        { ru: "Международный день костюма", en: "International Suit Up Day" },
        { ru: "День без бюстгальтера", en: "No Bra Day" },
        { ru: "День тренировки мозга", en: "National Train Your Brain Day" },
        { ru: "День английского языка в простых выражениях", en: "International Plain Language Day" },
        { ru: "День сладких конфет M&M's", en: "National M&M's Day" },
        { ru: "День йоркширского пудинга в США", en: "National Yorkshire Pudding Day" },
        { ru: "День рождения Военно-морских сил США", en: "United States Navy Birthday" },
        { ru: "День рождения британского актёра Саши Барона Коэна", en: "Sacha Baron Cohen's Birthday" },
        { ru: "День памяти короля Таиланда Пхумипона Адульядета", en: "King Bhumibol Memorial Day" },
        { ru: "Михаил Соломенный", en: "Michael the Straw Keeper Day" }
    ],
    14: [
        { ru: "День матери в Беларуси", en: "Mother's Day in Belarus" },
        { ru: "Покров Пресвятой Богородицы", en: "Protection of the Mother of God" },
        { ru: "Всемирный день стандартов", en: "World Standards Day" },
        { ru: "Всемирный день зрения", en: "World Sight Day" },
        { ru: "Международный день электронных отходов", en: "International E-Waste Day" },
        { ru: "День рождения Винни-Пуха", en: "Winnie-the-Pooh Publication Anniversary" },
        { ru: "День десерта", en: "National Dessert Day" },
        { ru: "День разукрашивания волос в необычные цвета", en: "National Be Bald and Be Free Day" },
        { ru: "День свободы от волос на голове", en: "Be Bald and Be Free Day" },
        { ru: "День окаменелостей по популярному календарю", en: "Fossil Appreciation Day" },
        { ru: "День Джулиуса Ньерере в Танзании", en: "Nyerere Day in Tanzania" },
        { ru: "День рождения модельера Ральфа Лорена", en: "Ralph Lauren's Birthday" },
        { ru: "Покров день", en: "Traditional Pokrov Day" }
    ],
    15: [
        { ru: "День работников фармацевтической и микробиологической промышленности Беларуси", en: "Pharmaceutical and Microbiological Industry Workers' Day in Belarus" },
        { ru: "Международный день сельских женщин", en: "International Day of Rural Women" },
        { ru: "Всемирный день мытья рук", en: "Global Handwashing Day" },
        { ru: "Международный день белой трости", en: "International White Cane Day" },
        { ru: "Всемирный день студента в честь Абдула Калама", en: "World Students' Day in Honor of Abdul Kalam" },
        { ru: "Международный день памяти погибших детей во время беременности и младенчества", en: "Pregnancy and Infant Loss Remembrance Day" },
        { ru: "День ворчливых людей", en: "National Grouch Day" },
        { ru: "День грибов", en: "National Mushroom Day" },
        { ru: "День сырного творога", en: "National Cheese Curd Day" },
        { ru: "День шаурмы", en: "National Shawarma Day" },
        { ru: "День учителя в Бразилии", en: "Teachers' Day in Brazil" },
        { ru: "День рождения Михаила Лермонтова", en: "Mikhail Lermontov's Birthday" },
        { ru: "День рождения Фридриха Ницше", en: "Friedrich Nietzsche's Birthday" },
        { ru: "Куприян и Устинья", en: "Cyprian and Justina Day" }
    ],
    16: [
        { ru: "Всемирный день продовольствия", en: "World Food Day" },
        { ru: "Всемирный день хлеба", en: "World Bread Day" },
        { ru: "Всемирный день анестезии", en: "World Anaesthesia Day" },
        { ru: "Всемирный день позвоночника", en: "World Spine Day" },
        { ru: "Всемирный день перезапуска сердца", en: "World Restart a Heart Day" },
        { ru: "День начальника", en: "National Boss's Day" },
        { ru: "Самый сладкий день", en: "Sweetest Day" },
        { ru: "День словаря", en: "National Dictionary Day" },
        { ru: "День ликёра", en: "National Liqueur Day" },
        { ru: "День бездомных кошек в США", en: "Global Cat Day" },
        { ru: "День учителя в Чили", en: "Teachers' Day in Chile" },
        { ru: "День рождения Оскара Уайльда", en: "Oscar Wilde's Birthday" },
        { ru: "День рождения киностудии Уолта Диснея", en: "Walt Disney Company Anniversary" },
        { ru: "Денис Позимний", en: "Denis the Winter Herald Day" }
    ],
    17: [
        { ru: "День отца в России", en: "Father's Day in Russia" },
        { ru: "День работников дорожного хозяйства России", en: "Road Industry Workers' Day in Russia" },
        { ru: "День работников пищевой промышленности России", en: "Food Industry Workers' Day in Russia" },
        { ru: "Международный день борьбы за ликвидацию нищеты", en: "International Day for the Eradication of Poverty" },
        { ru: "Всемирный день травм", en: "World Trauma Day" },
        { ru: "День электронных таблиц", en: "Spreadsheet Day" },
        { ru: "День макарон", en: "National Pasta Day" },
        { ru: "День кредитных карт по популярному календарю", en: "Credit Card Appreciation Day" },
        { ru: "День громкой одежды", en: "Wear Something Gaudy Day" },
        { ru: "День носков с ярким рисунком", en: "National Wear Something Gaudy Day" },
        { ru: "День матери в Аргентине", en: "Mother's Day in Argentina" },
        { ru: "День рождения рэпера Эминема", en: "Eminem's Birthday" },
        { ru: "Ерофеев день", en: "Yerofey's Day" }
    ],
    18: [
        { ru: "День памяти войсковой казачьей славы по отдельным календарям", en: "Cossack Military Glory Commemoration" },
        { ru: "Всемирный день менопаузы", en: "World Menopause Day" },
        { ru: "Европейский день борьбы с торговлей людьми", en: "EU Anti-Trafficking Day" },
        { ru: "Всемирный день галстука", en: "World Cravat Day" },
        { ru: "День сладкого рулета", en: "National Chocolate Cupcake Day" },
        { ru: "День шоколадного кекса", en: "Chocolate Cupcake Day" },
        { ru: "День без бороды", en: "No Beard Day" },
        { ru: "День Аляски", en: "Alaska Day" },
        { ru: "День восстановления независимости Азербайджана", en: "Restoration of Independence Day in Azerbaijan" },
        { ru: "День людей в Канаде", en: "Persons Day in Canada" },
        { ru: "День рождения Жан-Клода Ван Дамма", en: "Jean-Claude Van Damme's Birthday" },
        { ru: "День рождения актёра Зака Эфрона", en: "Zac Efron's Birthday" },
        { ru: "Харитины — первые холстины", en: "Charitina's Linen Day" }
    ],
    19: [
        { ru: "Всероссийский день лицеиста", en: "Russian Lyceum Students' Day" },
        { ru: "День образования Царскосельского лицея", en: "Tsarskoye Selo Lyceum Foundation Day" },
        { ru: "День написания письма в будущее", en: "Write a Letter to the Future Day" },
        { ru: "День оценки своей жизни", en: "Evaluate Your Life Day" },
        { ru: "День новых друзей", en: "National New Friends Day" },
        { ru: "День морепродуктов в густом супе", en: "National Seafood Bisque Day" },
        { ru: "День джина с тоником", en: "International Gin and Tonic Day" },
        { ru: "День женского счастья", en: "Women's Happiness Day" },
        { ru: "День Конституции Ниуэ", en: "Niue Constitution Day" },
        { ru: "День рождения анимационной студии по созданию короткометражных мультфильмов по отдельным календарям", en: "Animation Studio Commemoration" },
        { ru: "День рождения американского актёра Джона Литгоу", en: "John Lithgow's Birthday" },
        { ru: "Фомин день", en: "Thomas the Apostle Day" }
    ],
    20: [
        { ru: "Международный день повара", en: "International Chefs Day" },
        { ru: "Международный день авиадиспетчера", en: "International Day of the Air Traffic Controller" },
        { ru: "День военного связиста в России", en: "Russian Military Signal Corps Day" },
        { ru: "Всемирный день борьбы с остеопорозом", en: "World Osteoporosis Day" },
        { ru: "Международный день ленивца", en: "International Sloth Day" },
        { ru: "Международный день местоимений", en: "International Pronouns Day" },
        { ru: "День перегрузки информацией", en: "Information Overload Day" },
        { ru: "День фруктов в ликёре", en: "National Brandied Fruit Day" },
        { ru: "День офисного шоколада", en: "National Office Chocolate Day" },
        { ru: "День героев Кении", en: "Mashujaa Day in Kenya" },
        { ru: "День революции в Гватемале", en: "Revolution Day in Guatemala" },
        { ru: "День вьетнамских женщин", en: "Vietnamese Women's Day" },
        { ru: "День рождения американского музыканта Снуп Догга", en: "Snoop Dogg's Birthday" },
        { ru: "Сергий Зимний", en: "Sergius the Winter Herald Day" }
    ],
    21: [
        { ru: "День отца в Беларуси", en: "Father's Day in Belarus" },
        { ru: "Международный день кредитных союзов", en: "International Credit Union Day" },
        { ru: "День знакомства со своими клиентами", en: "Get to Know Your Customers Day" },
        { ru: "День лабиринта", en: "National Reptile Awareness Day" },
        { ru: "День осведомлённости о рептилиях", en: "Reptile Awareness Day" },
        { ru: "День возвращения в будущее", en: "Back to the Future Day" },
        { ru: "День яблока в Великобритании", en: "Apple Day in the United Kingdom" },
        { ru: "День начоса", en: "International Nacho Day" },
        { ru: "День тыквенного чизкейка", en: "National Pumpkin Cheesecake Day" },
        { ru: "День преимущественно фиолетовой одежды", en: "Spirit Day" },
        { ru: "День Трафальгарского сражения", en: "Trafalgar Day" },
        { ru: "День рождения Альфреда Нобеля", en: "Alfred Nobel's Birthday" },
        { ru: "Трифон и Пелагея", en: "Tryphon and Pelagia Day" }
    ],
    22: [
        { ru: "День финансово-экономической службы Вооружённых сил России", en: "Russian Armed Forces Financial and Economic Service Day" },
        { ru: "Праздник Белых журавлей", en: "White Cranes Memorial Day" },
        { ru: "Международный день заикающихся людей", en: "International Stuttering Awareness Day" },
        { ru: "Международный день защиты мужской нервной системы от насильственных действий со стороны женщины по шуточному календарю", en: "Men's Nervous System Protection Day in Humorous Calendars" },
        { ru: "День клавиши Caps Lock", en: "International Caps Lock Day" },
        { ru: "День орехов", en: "National Nut Day" },
        { ru: "День любителей цвета", en: "National Color Day" },
        { ru: "День собаки, которая забежала в офис", en: "National Make a Dog's Day" },
        { ru: "День исполнения собачьих желаний", en: "Make a Dog's Day" },
        { ru: "День австрийского игристого вина", en: "Austrian Sparkling Wine Day" },
        { ru: "День рождения композитора Ференца Листа", en: "Franz Liszt's Birthday" },
        { ru: "Яков Дровопилец", en: "Jacob the Woodcutter Day" }
    ],
    23: [
        { ru: "Международный день снежного барса", en: "International Snow Leopard Day" },
        { ru: "День моля в химии", en: "Mole Day" },
        { ru: "День работников рекламы в России", en: "Advertising Workers' Day in Russia" },
        { ru: "День осведомлённости о синдроме Кабуки", en: "Kabuki Syndrome Awareness Day" },
        { ru: "День консервирования", en: "National Canning Day" },
        { ru: "День бостонского кремового пирога", en: "National Boston Cream Pie Day" },
        { ru: "День крокодиловых резиновых тапочек", en: "National Croc Day" },
        { ru: "День ведущих телевизионных ток-шоу", en: "National TV Talk Show Host Day" },
        { ru: "День венгерской революции 1956 года", en: "Hungarian Revolution Memorial Day" },
        { ru: "День Чулалонгкорна в Таиланде", en: "Chulalongkorn Day in Thailand" },
        { ru: "День рождения канадского актёра Райана Рейнольдса", en: "Ryan Reynolds' Birthday" },
        { ru: "Евлампий Зимоуказатель", en: "Eulampius the Winter Forecaster Day" }
    ],
    24: [
        { ru: "День Организации Объединённых Наций", en: "United Nations Day" },
        { ru: "Всемирный день информации о развитии", en: "World Development Information Day" },
        { ru: "День подразделений специального назначения Вооружённых сил России", en: "Russian Armed Forces Special Forces Day" },
        { ru: "Всемирный день борьбы с полиомиелитом", en: "World Polio Day" },
        { ru: "Международный день школьных библиотек по отдельным календарям", en: "School Library Appreciation Day" },
        { ru: "Международный день борьбы с изменением климата по инициативе активистов", en: "International Day of Climate Action" },
        { ru: "День любви к тёплым носкам", en: "Warm Socks Appreciation Day" },
        { ru: "День еды в США", en: "Food Day in the USA" },
        { ru: "День болонской колбасы", en: "National Bologna Day" },
        { ru: "День независимости Замбии", en: "Zambia Independence Day" },
        { ru: "День труда в Новой Зеландии — канун праздника", en: "Labour Day Eve in New Zealand" },
        { ru: "День рождения основателя микроскопии Антони ван Левенгука", en: "Antonie van Leeuwenhoek's Birthday" },
        { ru: "Филиппова канитель", en: "Philip's Day" }
    ],
    25: [
        { ru: "День таможенника Российской Федерации", en: "Customs Officers' Day in Russia" },
        { ru: "День работника кабельной промышленности России", en: "Cable Industry Workers' Day in Russia" },
        { ru: "Международный день школьных библиотек", en: "International School Library Day" },
        { ru: "Всемирный день макарон", en: "World Pasta Day" },
        { ru: "Международный день художника", en: "International Artist Day" },
        { ru: "Всемирный день оперы", en: "World Opera Day" },
        { ru: "Всемирный день карате", en: "World Karate Day" },
        { ru: "День кислых конфет", en: "National I Care About You Day" },
        { ru: "День проявления заботы", en: "I Care About You Day" },
        { ru: "День жирной пищи", en: "National Greasy Foods Day" },
        { ru: "День Республики Казахстан", en: "Republic Day in Kazakhstan" },
        { ru: "День труда в Новой Зеландии", en: "Labour Day in New Zealand" },
        { ru: "День рождения Пабло Пикассо", en: "Pablo Picasso's Birthday" },
        { ru: "Андрон Звездочёт", en: "Andron the Stargazer Day" }
    ],
    26: [
        { ru: "Международный день школьных библиотек по отдельным историческим календарям", en: "Historical School Library Celebration" },
        { ru: "День приятных неожиданностей", en: "Pleasant Surprises Day" },
        { ru: "День пирожков с малиной", en: "Raspberry Pastry Day" },
        { ru: "День тыквы", en: "National Pumpkin Day" },
        { ru: "День тёщи в отдельных шуточных календарях", en: "Mother-in-Law Appreciation Day" },
        { ru: "День мясного фарша с фруктами и специями", en: "National Mincemeat Day" },
        { ru: "День финансовых преступлений — профилактическая дата", en: "National Financial Crime Fighter Day" },
        { ru: "День людей, работающих с мулами", en: "National Mule Day" },
        { ru: "День независимости Австрии", en: "Austrian National Day" },
        { ru: "День интерсекс-людей", en: "Intersex Awareness Day" },
        { ru: "День рождения государственного деятеля Хиллари Клинтон", en: "Hillary Clinton's Birthday" },
        { ru: "День рождения белорусского скульптора Заира Азгура по отдельным календарям", en: "Zair Azgur Commemoration" },
        { ru: "Иверская икона Божией Матери", en: "Iveron Icon of the Mother of God Day" }
    ],
    27: [
        { ru: "Всемирный день аудиовизуального наследия", en: "World Day for Audiovisual Heritage" },
        { ru: "Всемирный день трудотерапии", en: "World Occupational Therapy Day" },
        { ru: "День чёрной кошки в Великобритании", en: "National Black Cat Day in the UK" },
        { ru: "День наставника по популярному календарю", en: "Mentor Appreciation Day" },
        { ru: "День американского пива", en: "National American Beer Day" },
        { ru: "День военно-морского флота США по историческому календарю", en: "Navy Day in the USA" },
        { ru: "День независимости Сент-Винсента и Гренадин", en: "Saint Vincent and the Grenadines Independence Day" },
        { ru: "День независимости Туркменистана по историческому календарю", en: "Former Turkmenistan Independence Day" },
        { ru: "День рождения Теодора Рузвельта", en: "Theodore Roosevelt's Birthday" },
        { ru: "День рождения скрипача Никколо Паганини", en: "Niccolo Paganini's Birthday" },
        { ru: "День рождения Джеймса Кука", en: "James Cook's Birthday" },
        { ru: "Параскева Грязниха", en: "Paraskeva the Muddy Day" }
    ],
    28: [
        { ru: "День бабушек и дедушек в России", en: "Grandparents' Day in Russia" },
        { ru: "Международный день анимации", en: "International Animation Day" },
        { ru: "День создания армейской авиации России", en: "Russian Army Aviation Day" },
        { ru: "День любителей плюшевых животных", en: "Plush Animal Lover's Day" },
        { ru: "День шоколада в США", en: "National Chocolate Day in the USA" },
        { ru: "День первых спасателей в США", en: "National First Responders Day" },
        { ru: "День дикого блюда", en: "National Wild Foods Day" },
        { ru: "День образования независимой Чехословакии", en: "Independent Czechoslovak State Day" },
        { ru: "День Охи в Греции", en: "Ohi Day in Greece" },
        { ru: "День освобождения Украины от нацистских оккупантов", en: "Day of Liberation of Ukraine from Nazi Invaders" },
        { ru: "День рождения Билла Гейтса", en: "Bill Gates' Birthday" },
        { ru: "День рождения Джулии Робертс", en: "Julia Roberts' Birthday" },
        { ru: "Ефимий Осенний", en: "Euthymius the Autumn Day" }
    ],
    29: [
        { ru: "День рождения Комсомола", en: "Komsomol Foundation Anniversary" },
        { ru: "День работников вневедомственной охраны Росгвардии", en: "Russian National Guard Security Service Day" },
        { ru: "Всемирный день борьбы с инсультом", en: "World Stroke Day" },
        { ru: "Всемирный день борьбы с псориазом", en: "World Psoriasis Day" },
        { ru: "Международный день заботы и поддержки", en: "International Day of Care and Support" },
        { ru: "День рождения интернета — первая передача данных ARPANET", en: "Internet Day — First ARPANET Message Anniversary" },
        { ru: "День кошки в США", en: "National Cat Day in the USA" },
        { ru: "День овсянки", en: "National Oatmeal Day" },
        { ru: "День отшельника", en: "National Hermit Day" },
        { ru: "День Франкенштейна", en: "Frankenstein Friday" },
        { ru: "День Республики Турция", en: "Republic Day in Turkey" },
        { ru: "Ночь расстрелянных поэтов — день памяти жертв репрессий в Беларуси", en: "Night of the Executed Poets in Belarus" },
        { ru: "День рождения художника Боба Росса", en: "Bob Ross's Birthday" },
        { ru: "Лонгин Сотник", en: "Longinus the Centurion Day" }
    ],
    30: [
        { ru: "День памяти жертв политических репрессий в России", en: "Day of Remembrance of the Victims of Political Repression in Russia" },
        { ru: "День тренера в России", en: "Coach's Day in Russia" },
        { ru: "День инженера-механика в России", en: "Mechanical Engineer's Day in Russia" },
        { ru: "День основания Российского военно-морского флота", en: "Russian Navy Foundation Anniversary" },
        { ru: "День рождения шариковой ручки в массовой продаже", en: "Ballpoint Pen Commercial Release Anniversary" },
        { ru: "День проверки запасов сладостей перед Хэллоуином", en: "National Candy Corn Day" },
        { ru: "День конфет Кэнди Корн", en: "Candy Corn Day" },
        { ru: "День списков дел", en: "Checklist Day" },
        { ru: "Ночь шалостей", en: "Mischief Night" },
        { ru: "День сладкого хлеба", en: "National Breadstick Day" },
        { ru: "День рождения аргентинского футболиста Диего Марадоны", en: "Diego Maradona's Birthday" },
        { ru: "День рождения писателя Фёдора Достоевского по старому стилю", en: "Fyodor Dostoevsky's Birthday in the Old Style Calendar" },
        { ru: "Осия Колесник", en: "Hosea the Wheelwright Day" }
    ],
    31: [
        { ru: "День автомобилиста и дорожника в Беларуси", en: "Motorists and Road Workers' Day in Belarus" },
        { ru: "День работника автомобильного и городского пассажирского транспорта России", en: "Motor Transport Workers' Day in Russia" },
        { ru: "Хэллоуин", en: "Halloween" },
        { ru: "Канун Дня всех святых", en: "All Hallows' Eve" },
        { ru: "Всемирный день городов", en: "World Cities Day" },
        { ru: "Международный день Чёрного моря", en: "International Black Sea Day" },
        { ru: "Всемирный день сбережений", en: "World Savings Day" },
        { ru: "День сурдопереводчика в России", en: "Sign Language Interpreter Day in Russia" },
        { ru: "День работников СИЗО и тюрем России", en: "Detention Centre and Prison Workers' Day in Russia" },
        { ru: "День Реформации", en: "Reformation Day" },
        { ru: "Самайн — традиционный кельтский праздник", en: "Samhain" },
        { ru: "День магии", en: "National Magic Day" },
        { ru: "День карамельных яблок", en: "National Caramel Apple Day" },
        { ru: "День розыгрышей с дверными звонками", en: "National Knock Knock Joke Day" },
        { ru: "День шуток Тук-тук, кто там?", en: "Knock Knock Joke Day" },
        { ru: "День единства в Индии", en: "National Unity Day in India" },
        { ru: "День рождения итальянского актёра Бада Спенсера", en: "Bud Spencer's Birthday" },
        { ru: "Лука Голодный", en: "Luke the Hungry Day" }
    ]
},

    // 10: Ноябрь
    10: { // Ноябрь
    1: [
        { ru: "День всех святых", en: "All Saints' Day" },
        { ru: "День судебного пристава в России", en: "Bailiff's Day in Russia" },
        { ru: "Всемирный день вегана", en: "World Vegan Day" },
        { ru: "Международный день информированности о стрессе — начало тематического месяца", en: "Beginning of Stress Awareness Month" },
        { ru: "Международный день анимационных персонажей по неофициальному календарю", en: "Unofficial Animated Characters Day" },
        { ru: "День приготовления еды для домашних животных", en: "National Cook for Your Pets Day" },
        { ru: "День прощения своих бывших", en: "National Forgiveness and Happiness Day" },
        { ru: "День ароматических свечей", en: "International Scented Candle Day" },
        { ru: "День чистки зубов", en: "National Brush Day" },
        { ru: "День жареных моллюсков", en: "National Deep Fried Clams Day" },
        { ru: "День кальцоне", en: "National Calzone Day" },
        { ru: "День независимости Антигуа и Барбуды", en: "Antigua and Barbuda Independence Day" },
        { ru: "День мёртвых в Мексике", en: "Day of the Dead in Mexico" },
        { ru: "День рождения актрисы Айшварии Рай", en: "Aishwarya Rai's Birthday" },
        { ru: "Иванов день — Проводы осени", en: "Ivan's Day — Farewell to Autumn" }
    ],
    2: [
        { ru: "День памяти в Беларуси — Дзяды", en: "Dziady Remembrance Day in Belarus" },
        { ru: "День поминовения всех усопших у католиков", en: "All Souls' Day" },
        { ru: "Международный день прекращения безнаказанности за преступления против журналистов", en: "International Day to End Impunity for Crimes Against Journalists" },
        { ru: "День мёртвых в Мексике", en: "Day of the Dead in Mexico" },
        { ru: "День провозглашения Российской империи", en: "Anniversary of the Proclamation of the Russian Empire" },
        { ru: "День рождения телевидения высокой чёткости по историческому календарю", en: "Anniversary of the BBC Television Service" },
        { ru: "День поиска кругов на воде", en: "Look for Circles Day" },
        { ru: "День фаршированных яиц", en: "National Deviled Egg Day" },
        { ru: "День дорожного движения в США", en: "National Traffic Directors Day" },
        { ru: "День международного признания и благодарности работникам радиоэфира", en: "International Traffic Directors Day" },
        { ru: "День рождения королевы Марии-Антуанетты", en: "Marie Antoinette's Birthday" },
        { ru: "День рождения индийского актёра Шахрукха Кхана", en: "Shah Rukh Khan's Birthday" },
        { ru: "Артемьев день", en: "Artemius Day" }
    ],
    3: [
        { ru: "День рождения белорусского писателя Якуба Коласа", en: "Belarusian Writer Yakub Kolas's Birthday" },
        { ru: "День рождения белорусского поэта и драматурга Андрея Макаёнка по памятным календарям", en: "Belarusian Playwright Andrei Makayonak Commemoration" },
        { ru: "День рождения собаки-космонавта Лайки — годовщина полёта", en: "Laika's Spaceflight Anniversary" },
        { ru: "Всемирный день медузы", en: "World Jellyfish Day" },
        { ru: "Международный день осведомлённости о стрессе", en: "International Stress Awareness Day" },
        { ru: "Международный день единого здоровья", en: "One Health Day" },
        { ru: "День сэндвича", en: "National Sandwich Day" },
        { ru: "День домохозяйки", en: "National Housewife Day" },
        { ru: "День клише", en: "Cliche Day" },
        { ru: "День японской культуры", en: "Culture Day in Japan" },
        { ru: "День независимости Доминики", en: "Dominica Independence Day" },
        { ru: "День независимости Панамы от Колумбии", en: "Separation Day in Panama" },
        { ru: "День рождения композитора Винченцо Беллини", en: "Vincenzo Bellini's Birthday" },
        { ru: "Иларионов день", en: "Hilarion's Day" }
    ],
    4: [
        { ru: "День народного единства в России", en: "National Unity Day in Russia" },
        { ru: "День Казанской иконы Божией Матери", en: "Feast of Our Lady of Kazan" },
        { ru: "Международный день борьбы с насилием и травлей в школе", en: "International Day against Violence and Bullying at School" },
        { ru: "Международный день управления проектами", en: "International Project Management Day" },
        { ru: "День качества обслуживания клиентов по неофициальному календарю", en: "Customer Service Appreciation Day" },
        { ru: "День здравого смысла", en: "Use Your Common Sense Day" },
        { ru: "День конфет", en: "National Candy Day" },
        { ru: "День курицы в карамельной глазури", en: "National Chicken Lady Day" },
        { ru: "День любителей куриного мяса", en: "Chicken Appreciation Day" },
        { ru: "День флага Панамы", en: "Flag Day in Panama" },
        { ru: "День национального единства и Вооружённых сил Италии", en: "National Unity and Armed Forces Day in Italy" },
        { ru: "Годовщина открытия гробницы Тутанхамона", en: "Tutankhamun Tomb Discovery Anniversary" },
        { ru: "День рождения актёра Мэттью Макконахи", en: "Matthew McConaughey's Birthday" },
        { ru: "Казанская Осенняя", en: "Autumn Feast of Our Lady of Kazan" }
    ],
    5: [
        { ru: "День военного разведчика в России", en: "Military Intelligence Day in Russia" },
        { ru: "День военной разведки Беларуси", en: "Military Intelligence Day in Belarus" },
        { ru: "Всемирный день распространения информации о проблеме цунами", en: "World Tsunami Awareness Day" },
        { ru: "Международный день менеджеров волонтёрских организаций", en: "International Volunteer Managers Day" },
        { ru: "Всемирный день языка романи", en: "World Day of Romani Language" },
        { ru: "Ночь Гая Фокса в Великобритании", en: "Guy Fawkes Night" },
        { ru: "День рыжеволосых в США", en: "National Love Your Red Hair Day" },
        { ru: "День пончиков", en: "National Doughnut Day" },
        { ru: "День просмотра американского футбола", en: "American Football Day" },
        { ru: "День китайской еды навынос", en: "National Chinese Takeout Day" },
        { ru: "День рождения Ксении Собчак", en: "Ksenia Sobchak's Birthday" },
        { ru: "День рождения актрисы Тильды Суинтон", en: "Tilda Swinton's Birthday" },
        { ru: "Яков Гужник", en: "Jacob the Harness Maker Day" }
    ],
    6: [
        { ru: "Дмитриевская родительская суббота", en: "Demetrius Memorial Saturday" },
        { ru: "Международный день предотвращения эксплуатации окружающей среды во время войны и вооружённых конфликтов", en: "International Day for Preventing the Exploitation of the Environment in War and Armed Conflict" },
        { ru: "День рождения русского писателя Дмитрия Мамина-Сибиряка", en: "Dmitry Mamin-Sibiryak's Birthday" },
        { ru: "День саксофона", en: "National Saxophone Day" },
        { ru: "День баскетбола", en: "Basketball Day" },
        { ru: "День поиска центра города", en: "National Nachos Day" },
        { ru: "День начос", en: "National Nachos Day" },
        { ru: "День игры на улице", en: "National Play Outside Day" },
        { ru: "День болтовни", en: "National Talk Money Day" },
        { ru: "День шведской культуры в Финляндии", en: "Swedish Heritage Day in Finland" },
        { ru: "День Конституции Таджикистана", en: "Constitution Day in Tajikistan" },
        { ru: "День Конституции Доминиканской Республики", en: "Constitution Day in the Dominican Republic" },
        { ru: "День рождения изобретателя саксофона Адольфа Сакса", en: "Adolphe Sax's Birthday" },
        { ru: "Светец — Скорбящая Божья Мать", en: "Traditional Svetets Day" }
    ],
    7: [
        { ru: "День Октябрьской революции в Беларуси", en: "October Revolution Day in Belarus" },
        { ru: "День работников гражданской авиации Беларуси", en: "Civil Aviation Workers' Day in Belarus" },
        { ru: "День Октябрьской революции 1917 года в России", en: "October Revolution Anniversary in Russia" },
        { ru: "День воинской славы России — парад на Красной площади 1941 года", en: "Russian Military Glory Day — 1941 Red Square Parade" },
        { ru: "Международный день инуитов", en: "International Inuit Day" },
        { ru: "Международный день медицинской физики", en: "International Day of Medical Physics" },
        { ru: "День рождения третьей линии Минского метрополитена", en: "Minsk Metro Third Line Opening Anniversary" },
        { ru: "День мужчин, готовящих ужин по неофициальному календарю", en: "Men Make Dinner Appreciation Day" },
        { ru: "День горького шоколада с миндалём", en: "National Bittersweet Chocolate with Almonds Day" },
        { ru: "День объятий с медведем", en: "Hug a Bear Day" },
        { ru: "День нотариуса в США", en: "National Notary Public Day" },
        { ru: "День рождения учёной Марии Склодовской-Кюри", en: "Marie Curie's Birthday" },
        { ru: "День рождения диджея Дэвида Гетты", en: "David Guetta's Birthday" },
        { ru: "Дедовские плачи", en: "Traditional Ancestors' Remembrance Day" }
    ],
    8: [
        { ru: "Международный день КВН", en: "International KVN Day" },
        { ru: "Международный день радиологии", en: "International Day of Radiology" },
        { ru: "Всемирный день рентгенографии", en: "World Radiography Day" },
        { ru: "День Сибири", en: "Siberia Day" },
        { ru: "День памяти великомученика Димитрия Солунского", en: "Saint Demetrius of Thessaloniki Day" },
        { ru: "День науки, технологий, инженерии и математики", en: "National STEM Day" },
        { ru: "День приготовления необычных блюд", en: "Cook Something Bold and Pungent Day" },
        { ru: "День капучино", en: "National Cappuccino Day" },
        { ru: "День коктейля Харви Волбенгер", en: "National Harvey Wallbanger Day" },
        { ru: "День родителей как учителей", en: "National Parents as Teachers Day" },
        { ru: "Годовщина открытия рентгеновских лучей", en: "Discovery of X-rays Anniversary" },
        { ru: "День рождения писателя Брэма Стокера", en: "Bram Stoker's Birthday" },
        { ru: "День рождения актёра Алена Делона", en: "Alain Delon's Birthday" },
        { ru: "Дмитриев день", en: "Dmitry's Day" }
    ],
    9: [
        { ru: "Международный день против фашизма, расизма и антисемитизма", en: "International Day Against Fascism and Antisemitism" },
        { ru: "Годовщина падения Берлинской стены", en: "Berlin Wall Fall Anniversary" },
        { ru: "Всемирный день свободы в США", en: "World Freedom Day in the USA" },
        { ru: "День изобретателя в Германии, Австрии и Швейцарии", en: "Inventors' Day in German-Speaking Countries" },
        { ru: "День Книги рекордов Гиннесса по историческому календарю", en: "Guinness World Records Historical Commemoration" },
        { ru: "День вечной молодости", en: "Young Readers Day" },
        { ru: "День юных читателей", en: "National Young Readers Day" },
        { ru: "День посещения художественного музея", en: "Go to an Art Museum Day" },
        { ru: "День сэндвича с жареным цыплёнком", en: "National Fried Chicken Sandwich Day" },
        { ru: "День греческого йогурта", en: "National Greek Yogurt Day" },
        { ru: "День пудинга из кукурузной муки", en: "National Scrapple Day" },
        { ru: "День независимости Камбоджи", en: "Cambodia Independence Day" },
        { ru: "День рождения актрисы и изобретательницы Хеди Ламарр", en: "Hedy Lamarr's Birthday" },
        { ru: "День рождения астронома Карла Сагана", en: "Carl Sagan's Birthday" },
        { ru: "Зарок на Параскеву", en: "Traditional Paraskeva's Eve" }
    ],
    10: [
        { ru: "День сотрудника органов внутренних дел России", en: "Police and Internal Affairs Officers' Day in Russia" },
        { ru: "Всемирный день науки за мир и развитие", en: "World Science Day for Peace and Development" },
        { ru: "Международный день бухгалтерии", en: "International Accounting Day" },
        { ru: "Всемирный день кератоконуса", en: "World Keratoconus Day" },
        { ru: "Международный день вишнёвого торта по шуточному календарю", en: "Unofficial Cherry Cake Day" },
        { ru: "День забытых вещей", en: "National Forget-Me-Not Day" },
        { ru: "День незабудки", en: "Forget-Me-Not Day" },
        { ru: "День ванильных кексов", en: "National Vanilla Cupcake Day" },
        { ru: "День рождения Корпуса морской пехоты США", en: "United States Marine Corps Birthday" },
        { ru: "День героев Индонезии", en: "Heroes' Day in Indonesia" },
        { ru: "День памяти Мустафы Кемаля Ататюрка в Турции", en: "Ataturk Memorial Day in Turkey" },
        { ru: "День рождения конструктора Михаила Калашникова", en: "Mikhail Kalashnikov's Birthday" },
        { ru: "День рождения композитора Эннио Морриконе", en: "Ennio Morricone's Birthday" },
        { ru: "Параскева Пятница", en: "Paraskeva Friday" }
    ],
    11: [
        { ru: "День окончания Первой мировой войны", en: "Armistice Day" },
        { ru: "Всемирный день качества", en: "World Quality Day" },
        { ru: "Всемирный день шопинга", en: "Global Shopping Festival" },
        { ru: "Всемирный день холостяка", en: "Singles' Day" },
        { ru: "День Святого Мартина", en: "Saint Martin's Day" },
        { ru: "День экономиста в России", en: "Economist's Day in Russia" },
        { ru: "Международный день офтальмолога по популярному календарю", en: "Ophthalmologist Appreciation Day" },
        { ru: "День загадывания желаний в 11:11", en: "11:11 Make a Wish Day" },
        { ru: "День оригами в Японии", en: "Origami Day in Japan" },
        { ru: "День шоколадных палочек Покки", en: "Pocky Day" },
        { ru: "День печенья Пеперо в Южной Корее", en: "Pepero Day in South Korea" },
        { ru: "День мороженого с сиропом", en: "National Sundae Day" },
        { ru: "День независимости Польши", en: "Polish Independence Day" },
        { ru: "День независимости Анголы", en: "Angola Independence Day" },
        { ru: "День ветеранов в США", en: "Veterans Day in the USA" },
        { ru: "День рождения Фёдора Достоевского", en: "Fyodor Dostoevsky's Birthday" },
        { ru: "День рождения Леонардо Ди Каприо", en: "Leonardo DiCaprio's Birthday" },
        { ru: "Аврамий Овчар и Анастасия Овечница", en: "Abraham and Anastasia Shepherds' Day" }
    ],
    12: [
        { ru: "Синичкин день", en: "Titmouse Day" },
        { ru: "День специалиста по безопасности в России", en: "Security Specialist Day in Russia" },
        { ru: "День работников Сбербанка России", en: "Sberbank Employees' Day" },
        { ru: "Всемирный день борьбы с пневмонией", en: "World Pneumonia Day" },
        { ru: "Международный день эргономики", en: "World Usability Day" },
        { ru: "День счастливого часа", en: "National Happy Hour Day" },
        { ru: "День французского дип-сэндвича", en: "National French Dip Day" },
        { ru: "День куриного супа для души", en: "Chicken Soup for the Soul Day" },
        { ru: "День пиццы со всем подряд, кроме анчоусов", en: "National Pizza with the Works Except Anchovies Day" },
        { ru: "День Конституции Азербайджана", en: "Constitution Day in Azerbaijan" },
        { ru: "День отца в Индонезии", en: "Father's Day in Indonesia" },
        { ru: "День рождения актрисы Энн Хэтэуэй", en: "Anne Hathaway's Birthday" },
        { ru: "День рождения актёра Райана Гослинга", en: "Ryan Gosling's Birthday" },
        { ru: "Зиновий и Зиновия", en: "Zenobius and Zenobia Day" }
    ],
    13: [
        { ru: "Всемирный день доброты", en: "World Kindness Day" },
        { ru: "Международный день слепых", en: "International Day of the Blind" },
        { ru: "День войск радиационной, химической и биологической защиты России", en: "Russian NBC Protection Troops Day" },
        { ru: "День войск радиационной, химической и биологической защиты Беларуси", en: "Belarusian NBC Protection Troops Day" },
        { ru: "День службы защиты государственной тайны России", en: "Russian State Secrets Protection Service Day" },
        { ru: "День распускания слухов по шуточному календарю", en: "Unofficial Gossip Day" },
        { ru: "День симфонического металла", en: "Symphonic Metal Appreciation Day" },
        { ru: "День индийского пудинга", en: "National Indian Pudding Day" },
        { ru: "День объятий с музыкантом", en: "National Hug a Musician Day" },
        { ru: "День работников похоронной отрасли по отдельным календарям", en: "Funeral Workers Appreciation Day" },
        { ru: "День рождения российского энциклопедиста Александра Блока по памятным календарям", en: "Alexander Blok Commemoration" },
        { ru: "День рождения актрисы Вупи Голдберг", en: "Whoopi Goldberg's Birthday" },
        { ru: "День рождения писателя Роберта Льюиса Стивенсона", en: "Robert Louis Stevenson's Birthday" },
        { ru: "Спиридон и Никодим", en: "Spyridon and Nicodemus Day" }
    ],
    14: [
        { ru: "Всемирный день борьбы с сахарным диабетом", en: "World Diabetes Day" },
        { ru: "Международный день логопеда", en: "International Speech Therapist Day" },
        { ru: "День социолога в России", en: "Sociologist's Day in Russia" },
        { ru: "День отца в Финляндии", en: "Father's Day in Finland" },
        { ru: "День отца в Швеции", en: "Father's Day in Sweden" },
        { ru: "День отца в Норвегии", en: "Father's Day in Norway" },
        { ru: "День отца в Эстонии", en: "Father's Day in Estonia" },
        { ru: "День памяти павших в Великобритании", en: "Remembrance Sunday" },
        { ru: "День операционной медсестры", en: "Operating Room Nurse Day" },
        { ru: "День маринованных огурцов", en: "National Pickle Day" },
        { ru: "День острой гуакамоле", en: "National Spicy Guacamole Day" },
        { ru: "День детей в Индии", en: "Children's Day in India" },
        { ru: "День рождения художника Клода Моне", en: "Claude Monet's Birthday" },
        { ru: "День рождения писательницы Астрид Линдгрен", en: "Astrid Lindgren's Birthday" },
        { ru: "Кузьминки Осенние", en: "Autumn Kuzminki Festival" }
    ],
    15: [
        { ru: "Всероссийский день призывника", en: "Russian Conscripts' Day" },
        { ru: "День создания подразделений по борьбе с организованной преступностью в России", en: "Russian Organized Crime Control Units Foundation Day" },
        { ru: "День работников государственных органов статистики по историческому календарю", en: "Historical Statistics Workers' Day" },
        { ru: "День писателей, находящихся в заключении", en: "Day of the Imprisoned Writer" },
        { ru: "День вторичной переработки", en: "America Recycles Day" },
        { ru: "День чистки холодильника", en: "National Clean Out Your Refrigerator Day" },
        { ru: "День любителей острой еды", en: "National Spicy Food Day" },
        { ru: "День кексов с отрубями и изюмом", en: "National Raisin Bran Cereal Day" },
        { ru: "День острого имбирного печенья", en: "National Spicy Hermit Cookie Day" },
        { ru: "День благотворительности в США и Канаде", en: "National Philanthropy Day" },
        { ru: "Праздник детей Сити-го-сан в Японии", en: "Shichi-Go-San Festival in Japan" },
        { ru: "День провозглашения Республики Бразилия", en: "Republic Proclamation Day in Brazil" },
        { ru: "День национальной валюты Казахстана", en: "National Currency Day in Kazakhstan" },
        { ru: "День рождения актёра Игоря Петренко по отдельным календарям", en: "Igor Petrenko Commemoration" },
        { ru: "Акиндин и Пигасий", en: "Akindynos and Pegasios Day" }
    ],
    16: [
        { ru: "Международный день толерантности", en: "International Day for Tolerance" },
        { ru: "Всероссийский день самбо", en: "Russian Sambo Day" },
        { ru: "День проектировщика в России", en: "Design Engineer's Day in Russia" },
        { ru: "День работников радио, телевидения и связи Украины", en: "Radio, Television and Communications Workers' Day in Ukraine" },
        { ru: "День образования ЮНЕСКО", en: "UNESCO Foundation Day" },
        { ru: "Международный день борьбы с анорексией по общественной инициативе", en: "International Anorexia Awareness Day" },
        { ru: "День пуговиц", en: "National Button Day" },
        { ru: "День быстрой еды", en: "National Fast Food Day" },
        { ru: "День вечеринки с любимым плюшевым медведем", en: "Have a Party with Your Bear Day" },
        { ru: "День предпринимателя в США", en: "National Entrepreneurs' Day" },
        { ru: "День нанизывания бусин", en: "National Hobby Appreciation Day" },
        { ru: "День рождения писателя Жозе Сарамаго", en: "Jose Saramago's Birthday" },
        { ru: "День рождения Александра Меншикова", en: "Alexander Menshikov's Birthday" },
        { ru: "Анна Холодная", en: "Anna the Cold Day" }
    ],
    17: [
        { ru: "Международный день студентов", en: "International Students' Day" },
        { ru: "День участковых уполномоченных полиции России", en: "District Police Officers' Day in Russia" },
        { ru: "Всемирный день недоношенных детей", en: "World Prematurity Day" },
        { ru: "Всемирный день борьбы с хронической обструктивной болезнью лёгких", en: "World COPD Day" },
        { ru: "День чёрных кошек в Италии", en: "Black Cat Day in Italy" },
        { ru: "День знакомства с новыми местами", en: "National Take a Hike Day" },
        { ru: "День пеших прогулок", en: "Take a Hike Day" },
        { ru: "День домашнего хлеба", en: "National Homemade Bread Day" },
        { ru: "День пахлавы", en: "National Baklava Day" },
        { ru: "День просмотра сериалов без остановки по шуточному календарю", en: "Unofficial Binge-Watching Day" },
        { ru: "День борьбы за свободу и демократию в Чехии и Словакии", en: "Struggle for Freedom and Democracy Day" },
        { ru: "День рождения французского модельера Кристиана Диора по памятным календарям", en: "Christian Dior Commemoration" },
        { ru: "День рождения режиссёра Мартина Скорсезе", en: "Martin Scorsese's Birthday" },
        { ru: "Ерёма — сиди дома", en: "Yerema Stay-at-Home Day" }
    ],
    18: [
        { ru: "День рождения Деда Мороза в России", en: "Father Frost's Birthday in Russia" },
        { ru: "Всемирный день философии", en: "World Philosophy Day" },
        { ru: "Международный день отказа от курения", en: "Great American Smokeout" },
        { ru: "Всемирный день борьбы против рака поджелудочной железы", en: "World Pancreatic Cancer Day" },
        { ru: "Всемирный день предотвращения сексуальной эксплуатации и насилия в отношении детей", en: "World Day for the Prevention of and Healing from Child Sexual Exploitation, Abuse and Violence" },
        { ru: "Европейский день осведомлённости об антибиотиках", en: "European Antibiotic Awareness Day" },
        { ru: "Международный день социального предпринимательства", en: "Social Enterprise Day" },
        { ru: "День рождения Микки Мауса", en: "Mickey Mouse's Birthday" },
        { ru: "День рождения Минни Маус", en: "Minnie Mouse's Birthday" },
        { ru: "День кнопочного телефона", en: "Push-Button Phone Day" },
        { ru: "День яблочного сидра", en: "National Apple Cider Day" },
        { ru: "День лукового супа вишисуаз", en: "National Vichyssoise Day" },
        { ru: "День независимости Латвии", en: "Latvia Independence Day" },
        { ru: "День независимости Марокко", en: "Morocco Independence Day" },
        { ru: "День рождения белорусского драматурга Андрея Макаёнка", en: "Belarusian Playwright Andrei Makayonak's Birthday" },
        { ru: "Иона Новгородский", en: "Jonah of Novgorod Day" }
    ],
    19: [
        { ru: "День ракетных войск и артиллерии Беларуси", en: "Missile Forces and Artillery Day in Belarus" },
        { ru: "День ракетных войск и артиллерии России", en: "Missile Forces and Artillery Day in Russia" },
        { ru: "День преподавателя высшей школы в России", en: "Higher Education Teachers' Day in Russia" },
        { ru: "День работника стекольной промышленности России", en: "Glass Industry Workers' Day in Russia" },
        { ru: "Международный мужской день", en: "International Men's Day" },
        { ru: "Всемирный день туалета", en: "World Toilet Day" },
        { ru: "Всемирный день женского предпринимательства", en: "Women's Entrepreneurship Day" },
        { ru: "Всемирный день предотвращения жестокого обращения с детьми", en: "World Day for Prevention of Child Abuse" },
        { ru: "День газированных напитков с кофеином", en: "National Carbonated Beverage with Caffeine Day" },
        { ru: "День игры в Монополию", en: "National Play Monopoly Day" },
        { ru: "День плохого дня", en: "Have a Bad Day Day" },
        { ru: "Национальный день Монако", en: "Monaco National Day" },
        { ru: "День флага Бразилии", en: "Flag Day in Brazil" },
        { ru: "День рождения Михаила Ломоносова", en: "Mikhail Lomonosov's Birthday" },
        { ru: "День рождения модельера Кельвина Кляйна", en: "Calvin Klein's Birthday" },
        { ru: "Павел Ледостав", en: "Paul the Ice Maker Day" }
    ],
    20: [
        { ru: "Всемирный день ребёнка", en: "World Children's Day" },
        { ru: "День индустриализации Африки", en: "Africa Industrialization Day" },
        { ru: "День работника транспорта России", en: "Transport Workers' Day in Russia" },
        { ru: "День памяти жертв трансфобии", en: "Transgender Day of Remembrance" },
        { ru: "День абсурда", en: "National Absurdity Day" },
        { ru: "День знакомства со своим будущим", en: "Future Teachers of America Day" },
        { ru: "День арахисовой помадки", en: "National Peanut Butter Fudge Day" },
        { ru: "День красивых детей", en: "Beautiful Day" },
        { ru: "День защиты прав детей", en: "Children's Rights Day" },
        { ru: "День мексиканской революции", en: "Mexican Revolution Day" },
        { ru: "День чернокожего самосознания в Бразилии", en: "Black Awareness Day in Brazil" },
        { ru: "Годовщина принятия Конвенции ООН о правах ребёнка", en: "Convention on the Rights of the Child Anniversary" },
        { ru: "День рождения писательницы Зинаиды Гиппиус", en: "Zinaida Gippius' Birthday" },
        { ru: "День рождения президента США Джо Байдена", en: "Joe Biden's Birthday" },
        { ru: "Федот Ледостав", en: "Fedot the Ice Maker Day" }
    ],
    21: [
        { ru: "День работников сельского хозяйства и перерабатывающей промышленности Беларуси", en: "Agriculture and Processing Industry Workers' Day in Belarus" },
        { ru: "День работника налоговых органов России", en: "Tax Authorities Workers' Day in Russia" },
        { ru: "День бухгалтера в России", en: "Accountant's Day in Russia" },
        { ru: "Всемирный день телевидения", en: "World Television Day" },
        { ru: "Всемирный день приветствий", en: "World Hello Day" },
        { ru: "Всемирный день рыболовства", en: "World Fisheries Day" },
        { ru: "Всемирный день памяти жертв дорожно-транспортных происшествий", en: "World Day of Remembrance for Road Traffic Victims" },
        { ru: "Собор Архистратига Михаила и прочих Небесных Сил", en: "Synaxis of the Archangel Michael" },
        { ru: "День начинения фаршем", en: "National Stuffing Day" },
        { ru: "День имбирного печенья", en: "National Gingerbread Cookie Day" },
        { ru: "День красных варежек по шуточному календарю", en: "Unofficial Red Mittens Day" },
        { ru: "Всемирный день философии в исторических календарях", en: "Historical Philosophy Day Commemoration" },
        { ru: "День рождения певицы Бьорк", en: "Bjork's Birthday" },
        { ru: "День рождения актрисы Голди Хоун", en: "Goldie Hawn's Birthday" },
        { ru: "Михайлов день", en: "Michaelmas in the Orthodox Folk Calendar" }
    ],
    22: [
        { ru: "День психолога в России", en: "Psychologist's Day in Russia" },
        { ru: "День словарей и энциклопедий в России", en: "Dictionaries and Encyclopedias Day in Russia" },
        { ru: "День рождения составителя словаря Владимира Даля", en: "Vladimir Dahl's Birthday" },
        { ru: "День сыновей", en: "Sons' Day" },
        { ru: "День отогревания в кофейнях по шуточному календарю", en: "Unofficial Warming Up in Coffee Shops Day" },
        { ru: "День отправления письма другу", en: "National Start Your Own Country Day" },
        { ru: "День основания собственного государства", en: "Start Your Own Country Day" },
        { ru: "День поездки за город", en: "National Go for a Ride Day" },
        { ru: "День соуса из клюквы с апельсином", en: "National Cranberry Relish Day" },
        { ru: "День святой Цецилии — покровительницы музыкантов", en: "Saint Cecilia's Day" },
        { ru: "День независимости Ливана", en: "Lebanon Independence Day" },
        { ru: "День рождения актрисы Скарлетт Йоханссон", en: "Scarlett Johansson's Birthday" },
        { ru: "День рождения актёра Мадса Миккельсена", en: "Mads Mikkelsen's Birthday" },
        { ru: "Матрёна Зимняя", en: "Matryona the Winter Herald Day" }
    ],
    23: [
        { ru: "Международный день акварели", en: "World Watercolor Day" },
        { ru: "День борьбы с безнаказанностью по инициативе правозащитных организаций", en: "International Day to End Impunity" },
        { ru: "День рождения жевательной резинки по отдельным календарям", en: "Chewing Gum Appreciation Day" },
        { ru: "День Фибоначчи", en: "Fibonacci Day" },
        { ru: "День Доктора Кто", en: "Doctor Who Day" },
        { ru: "День эспрессо", en: "National Espresso Day" },
        { ru: "День орехов кешью", en: "National Cashew Day" },
        { ru: "День съедания клюквы", en: "National Eat a Cranberry Day" },
        { ru: "День музыкальных автоматов", en: "National Jukebox Day Eve" },
        { ru: "День благодарности труду в Японии", en: "Labour Thanksgiving Day in Japan" },
        { ru: "День святого Георгия в Грузии", en: "Saint George's Day in Georgia" },
        { ru: "День вооружённых сил Литвы", en: "Lithuanian Armed Forces Day" },
        { ru: "День рождения певицы Майли Сайрус", en: "Miley Cyrus' Birthday" },
        { ru: "День рождения советского писателя Николая Носова", en: "Nikolai Nosov's Birthday" },
        { ru: "Родион и Ераст", en: "Rodion and Erastus Day" }
    ],
    24: [
        { ru: "День моржа в России", en: "Walrus Day in Russia" },
        { ru: "День эволюции", en: "Evolution Day" },
        { ru: "Всемирный день близнецов по отдельным неофициальным календарям", en: "Unofficial Twins Appreciation Day" },
        { ru: "День рождения Дарвиновской теории эволюции — публикация Происхождения видов", en: "On the Origin of Species Publication Anniversary" },
        { ru: "День уникального таланта", en: "Celebrate Your Unique Talent Day" },
        { ru: "День музыкального автомата", en: "National Jukebox Day" },
        { ru: "День сардин", en: "National Sardines Day" },
        { ru: "День воспоминаний о школьных неприятностях по шуточному календарю", en: "Unofficial School Troubles Remembrance Day" },
        { ru: "День подготовки к празднику Благодарения в США", en: "Thanksgiving Eve" },
        { ru: "День учителя в Турции", en: "Teachers' Day in Turkey" },
        { ru: "День мучеников Сикхизма", en: "Guru Tegh Bahadur Martyrdom Day" },
        { ru: "День рождения русского полководца Александра Суворова", en: "Alexander Suvorov's Birthday" },
        { ru: "День рождения писателя Дейла Карнеги", en: "Dale Carnegie's Birthday" },
        { ru: "День памяти Фредди Меркьюри", en: "Freddie Mercury Remembrance Day" },
        { ru: "Фёдор Студит", en: "Theodore the Studite Day" }
    ],
    25: [
        { ru: "Международный день борьбы за ликвидацию насилия в отношении женщин", en: "International Day for the Elimination of Violence against Women" },
        { ru: "День благодарения в США", en: "Thanksgiving Day in the USA" },
        { ru: "Всемирный день отказа от покупок — канун акции", en: "Buy Nothing Day Eve" },
        { ru: "День семейной истории здоровья в США", en: "National Family Health History Day" },
        { ru: "День напоминаний о покупках", en: "Shopping Reminder Day" },
        { ru: "День парфе", en: "National Parfait Day" },
        { ru: "День шляпы в честь святой Екатерины во Франции", en: "Saint Catherine's Hat Day in France" },
        { ru: "День святой Екатерины Александрийской у католиков", en: "Feast of Saint Catherine of Alexandria" },
        { ru: "День независимости Суринама", en: "Suriname Independence Day" },
        { ru: "День государственности Боснии и Герцеговины", en: "Statehood Day in Bosnia and Herzegovina" },
        { ru: "День национальной конституции Самоа по памятным календарям", en: "Samoan Constitutional Commemoration" },
        { ru: "День рождения российского хирурга Николая Пирогова", en: "Nikolai Pirogov's Birthday" },
        { ru: "День рождения американского инженера Карла Бенца по памятным календарям", en: "Karl Benz's Birthday" },
        { ru: "Иван Милостивый", en: "John the Merciful Day" }
    ],
    26: [
        { ru: "День рождения белорусского писателя Владимира Короткевича", en: "Belarusian Writer Uladzimir Karatkevich's Birthday" },
        { ru: "Всемирный день устойчивого транспорта", en: "World Sustainable Transport Day" },
        { ru: "Всемирный день информации", en: "World Information Day" },
        { ru: "День Георгиевского креста в России по историческому календарю", en: "Historical Cross of Saint George Commemoration" },
        { ru: "Чёрная пятница", en: "Black Friday" },
        { ru: "Международный день отказа от покупок", en: "Buy Nothing Day" },
        { ru: "День зубной нити", en: "National Flossing Day" },
        { ru: "День отказа от магазинной суеты ради прогулки", en: "Opt Outside Day" },
        { ru: "День коричневого цвета", en: "Brownielocks Day" },
        { ru: "День торта", en: "National Cake Day" },
        { ru: "День слушания семейных историй", en: "National Day of Listening" },
        { ru: "День наследия коренных американцев", en: "Native American Heritage Day" },
        { ru: "День Конституции Индии", en: "Constitution Day in India" },
        { ru: "День Республики Монголия", en: "Republic Day in Mongolia" },
        { ru: "День рождения певицы Тины Тёрнер", en: "Tina Turner's Birthday" },
        { ru: "Златоуст", en: "Saint John Chrysostom Day" }
    ],
    27: [
        { ru: "День морской пехоты России", en: "Russian Naval Infantry Day" },
        { ru: "День оценщика в России", en: "Property Valuer's Day in Russia" },
        { ru: "Годовщина начала Слуцкого вооружённого выступления в Беларуси", en: "Slutsk Uprising Anniversary in Belarus" },
        { ru: "День без покупок в ряде европейских стран", en: "Buy Nothing Day in Europe" },
        { ru: "Международный день авторов", en: "National Author's Day Appreciation" },
        { ru: "День малого бизнеса в США", en: "Small Business Saturday" },
        { ru: "День поддержки местных книжных магазинов", en: "Indies First Day" },
        { ru: "День индейки без индейки по шуточному календарю", en: "Unofficial Turkey-Free Turkey Day" },
        { ru: "День вяленого мяса", en: "National Craft Jerky Day" },
        { ru: "День баварского кремового пирога", en: "National Bavarian Cream Pie Day" },
        { ru: "День памятных иголок и булавок", en: "Pins and Needles Day" },
        { ru: "День основания Академии художеств России по историческому календарю", en: "Imperial Academy of Arts Foundation Anniversary" },
        { ru: "День рождения Брюса Ли", en: "Bruce Lee's Birthday" },
        { ru: "День рождения музыканта Джими Хендрикса", en: "Jimi Hendrix's Birthday" },
        { ru: "Филиппово заговенье", en: "Philip's Eve Before the Nativity Fast" }
    ],
    28: [
        { ru: "День матери в России", en: "Mother's Day in Russia" },
        { ru: "Начало Рождественского поста", en: "Beginning of the Orthodox Nativity Fast" },
        { ru: "Первое воскресенье Адвента", en: "First Sunday of Advent" },
        { ru: "Всемирный день сострадания", en: "World Compassion Day" },
        { ru: "Международный день средиземноморья", en: "International Day of the Mediterranean" },
        { ru: "День поздравлений рыжих котов по шуточному календарю", en: "Unofficial Ginger Cat Appreciation Day" },
        { ru: "День французских тостов", en: "National French Toast Day" },
        { ru: "День Красной планеты — Марса", en: "Red Planet Day" },
        { ru: "День письма Деду Морозу по зарубежному календарю", en: "Make Your Own Head Day" },
        { ru: "День создания автопортрета", en: "Make Your Own Head Day" },
        { ru: "День независимости Албании", en: "Albania Independence Day" },
        { ru: "День независимости Мавритании", en: "Mauritania Independence Day" },
        { ru: "День независимости Панамы от Испании", en: "Panama Independence Day from Spain" },
        { ru: "День рождения поэта Александра Блока", en: "Alexander Blok's Birthday" },
        { ru: "День рождения композитора Антона Рубинштейна", en: "Anton Rubinstein's Birthday" },
        { ru: "Гурьев день", en: "Gurias Day" }
    ],
    29: [
        { ru: "Международный день солидарности с палестинским народом", en: "International Day of Solidarity with the Palestinian People" },
        { ru: "День буквы Ё в России", en: "Russian Letter Yo Day" },
        { ru: "День образования Ульяновского автомобильного завода по памятным календарям", en: "Ulyanovsk Automobile Plant Commemoration" },
        { ru: "Киберпонедельник", en: "Cyber Monday" },
        { ru: "Международный день женщин-правозащитниц", en: "International Women Human Rights Defenders Day" },
        { ru: "День квадратного танца", en: "National Square Dance Day" },
        { ru: "День шоколада", en: "National Chocolates Day" },
        { ru: "День пирога с лимонным кремом", en: "National Lemon Cream Pie Day" },
        { ru: "День выбрасывания остатков еды", en: "Throw Out Your Leftovers Day" },
        { ru: "День освобождения Албании", en: "Liberation Day in Albania" },
        { ru: "День единства Вануату", en: "Unity Day in Vanuatu" },
        { ru: "День рождения французского писателя Клайва Стейплза Льюиса", en: "C. S. Lewis' Birthday" },
        { ru: "День рождения актрисы Анны Фэрис", en: "Anna Faris' Birthday" },
        { ru: "День рождения актёра Чедвика Боузмана", en: "Chadwick Boseman's Birthday" },
        { ru: "Матвеев день", en: "Matthew's Day" }
    ],
    30: [
        { ru: "Всемирный день домашних животных", en: "World Pet Day" },
        { ru: "Международный день защиты информации", en: "Computer Security Day" },
        { ru: "Международный день юбки", en: "International Skirt Day" },
        { ru: "День Государственного герба Российской Федерации", en: "Russian State Emblem Anniversary" },
        { ru: "Щедрый вторник", en: "Giving Tuesday" },
        { ru: "Международный день памяти всех жертв химической войны", en: "Day of Remembrance for All Victims of Chemical Warfare" },
        { ru: "День святого Андрея в Шотландии", en: "Saint Andrew's Day in Scotland" },
        { ru: "День вечных оптимистов", en: "Stay Home Because You're Well Day" },
        { ru: "День остаться дома, потому что ты здоров", en: "Stay Home Because You're Well Day" },
        { ru: "День банки Мейсона", en: "National Mason Jar Day" },
        { ru: "День мусса", en: "National Mousse Day" },
        { ru: "День независимости Барбадоса", en: "Barbados Independence Day" },
        { ru: "День Бонифасио на Филиппинах", en: "Bonifacio Day in the Philippines" },
        { ru: "День рождения Марка Твена", en: "Mark Twain's Birthday" },
        { ru: "День рождения Уинстона Черчилля", en: "Winston Churchill's Birthday" },
        { ru: "День рождения писателя Виктора Драгунского", en: "Viktor Dragunsky's Birthday" },
        { ru: "Григорий Зимоуказатель", en: "Gregory the Winter Forecaster Day" }
    ]
},

    // 11: Декабрь
    11: { // Декабрь
    1: [
        { ru: "Первый день календарной зимы", en: "First Day of Meteorological Winter" },
        { ru: "Всемирный день борьбы со СПИДом", en: "World AIDS Day" },
        { ru: "День хоккея в России", en: "Russian Hockey Day" },
        { ru: "День воинской славы России — победа в Синопском сражении", en: "Russian Military Glory Day — Battle of Sinop" },
        { ru: "День рождения Казанского федерального университета по новому стилю", en: "Kazan Federal University Foundation Anniversary" },
        { ru: "Международный день Антарктиды", en: "Antarctica Day" },
        { ru: "День невролога", en: "Neurologist's Day" },
        { ru: "День поедания красных яблок", en: "National Eat a Red Apple Day" },
        { ru: "День рождественских гирлянд", en: "National Christmas Lights Day" },
        { ru: "День независимости Португалии", en: "Restoration of Independence Day in Portugal" },
        { ru: "Национальный день Румынии", en: "Romanian National Day" },
        { ru: "День отмены рабства в Коста-Рике — упразднение армии", en: "Abolition of the Army Day in Costa Rica" },
        { ru: "Платон и Роман Зимоуказатели", en: "Plato and Roman Winter Forecasters Day" }
    ],
    2: [
        { ru: "День банковского работника в России", en: "Bank Workers' Day in Russia" },
        { ru: "Международный день борьбы за отмену рабства", en: "International Day for the Abolition of Slavery" },
        { ru: "Всемирный день компьютерной грамотности", en: "World Computer Literacy Day" },
        { ru: "День двумерных художников — День 2D-художника", en: "2D Artist Day" },
        { ru: "День пушистых дворняг", en: "National Mutt Day" },
        { ru: "День оладий", en: "National Fritters Day" },
        { ru: "День безопасных бритв", en: "Safety Razor Day" },
        { ru: "День праздничного освещения особых зданий — памятная дата", en: "Special Education Day in the USA" },
        { ru: "Национальный день Объединённых Арабских Эмиратов", en: "United Arab Emirates National Day" },
        { ru: "Национальный день Лаоса", en: "Lao National Day" },
        { ru: "День рождения певицы Бритни Спирс", en: "Britney Spears' Birthday" },
        { ru: "День рождения итальянского модельера Джанни Версаче", en: "Gianni Versace's Birthday" },
        { ru: "Авдей Радетель", en: "Obadiah the Protector Day" }
    ],
    3: [
        { ru: "День инвалидов Республики Беларусь", en: "Day of Persons with Disabilities in Belarus" },
        { ru: "Международный день инвалидов", en: "International Day of Persons with Disabilities" },
        { ru: "День Неизвестного Солдата в России", en: "Unknown Soldier Day in Russia" },
        { ru: "День юриста в России", en: "Lawyer's Day in Russia" },
        { ru: "Всемирный день компьютерной графики — День 3D-художника", en: "World Computer Graphics Day — 3D Artist Day" },
        { ru: "Международный день борьбы с пестицидами", en: "International No Pesticide Use Day" },
        { ru: "День подарков, сделанных своими руками", en: "Make a Gift Day" },
        { ru: "День кровли над головой", en: "National Roof Over Your Head Day" },
        { ru: "День зелёной фасоли в запеканке", en: "National Green Bean Casserole Day" },
        { ru: "День врачей на Кубе", en: "Doctors' Day in Cuba" },
        { ru: "День рождения актрисы Джулианны Мур", en: "Julianne Moore's Birthday" },
        { ru: "День рождения рок-музыканта Оззи Осборна", en: "Ozzy Osbourne's Birthday" },
        { ru: "Проклов день", en: "Proclus Day" }
    ],
    4: [
        { ru: "День страховых работников Беларуси", en: "Insurance Workers' Day in Belarus" },
        { ru: "День информатики в России", en: "Computer Science Day in Russia" },
        { ru: "Введение во храм Пресвятой Богородицы", en: "Orthodox Presentation of the Mother of God" },
        { ru: "День заказов подарков и написания писем Деду Морозу", en: "Father Frost Letter Writing Day" },
        { ru: "Международный день банков", en: "International Day of Banks" },
        { ru: "Международный день гепарда", en: "International Cheetah Day" },
        { ru: "Всемирный день охраны дикой природы", en: "Wildlife Conservation Day" },
        { ru: "День печенья", en: "National Cookie Day" },
        { ru: "День коричневых туфель", en: "Wear Brown Shoes Day" },
        { ru: "День игры на улице", en: "National Play Outside Day" },
        { ru: "День шахтёра в Польше — Барбурка", en: "Barborka — Miners' Day in Poland" },
        { ru: "День Военно-морского флота Индии", en: "Indian Navy Day" },
        { ru: "День рождения рэпера Jay-Z", en: "Jay-Z's Birthday" },
        { ru: "Введенье — народный праздник встречи зимы", en: "Traditional Winter Welcome Festival" }
    ],
    5: [
        { ru: "День юриста в Беларуси", en: "Lawyer's Day in Belarus" },
        { ru: "День добровольца в России", en: "Volunteer Day in Russia" },
        { ru: "Международный день добровольцев", en: "International Volunteer Day" },
        { ru: "День воинской славы России — начало контрнаступления под Москвой", en: "Russian Military Glory Day — Moscow Counteroffensive" },
        { ru: "Всемирный день почв", en: "World Soil Day" },
        { ru: "Международный день ниндзя", en: "International Ninja Day" },
        { ru: "Второе воскресенье Адвента", en: "Second Sunday of Advent" },
        { ru: "Ночь Крампуса", en: "Krampusnacht" },
        { ru: "День ванны с пеной по зимнему настроению — шуточный праздник", en: "Just for Fun: Winter Bubble Bath Day" },
        { ru: "День шоколадного торта Захер", en: "National Sacher Torte Day" },
        { ru: "День отмены сухого закона в США", en: "Repeal Day in the USA" },
        { ru: "День отца в Таиланде", en: "Father's Day in Thailand" },
        { ru: "День рождения Уолта Диснея", en: "Walt Disney's Birthday" },
        { ru: "День рождения поэта Фёдора Тютчева", en: "Fyodor Tyutchev's Birthday" },
        { ru: "Прокопьев день", en: "Procopius Day" }
    ],
    6: [
        { ru: "День памяти Александра Невского", en: "Saint Alexander Nevsky Memorial Day" },
        { ru: "День образования подразделений по контролю за оборотом наркотиков МВД России", en: "Russian Police Drug Control Units Foundation Day" },
        { ru: "День святого Николая у западных христиан", en: "Saint Nicholas Day" },
        { ru: "День независимости Финляндии", en: "Finland Independence Day" },
        { ru: "День Конституции Испании", en: "Spanish Constitution Day" },
        { ru: "День Вооружённых сил Украины", en: "Armed Forces Day of Ukraine" },
        { ru: "День шахтёров в США", en: "National Miners Day in the USA" },
        { ru: "День ломбарда", en: "National Pawnbrokers Day" },
        { ru: "День микроволновой печи", en: "National Microwave Oven Day" },
        { ru: "День гаспачо", en: "National Gazpacho Day" },
        { ru: "День надевания собственных ботинок", en: "Put on Your Own Shoes Day" },
        { ru: "День рождения художника-импрессиониста Фредерика Базиля", en: "Frederic Bazille's Birthday" },
        { ru: "Митрофанов день", en: "Mitrophan Day" }
    ],
    7: [
        { ru: "Международный день гражданской авиации", en: "International Civil Aviation Day" },
        { ru: "День инженерно-авиационной службы ВКС России", en: "Russian Aerospace Forces Aviation Engineering Service Day" },
        { ru: "День образования российского казачества по отдельным региональным традициям", en: "Regional Cossack Heritage Commemoration" },
        { ru: "День святой великомученицы Екатерины", en: "Orthodox Saint Catherine's Day" },
        { ru: "День написания писем", en: "National Letter Writing Day" },
        { ru: "День сахарной ваты", en: "National Cotton Candy Day" },
        { ru: "День любителей пирогов и пирожных — шуточный праздник", en: "Just for Fun: Pastry Lovers Day" },
        { ru: "День памяти Перл-Харбора в США", en: "Pearl Harbor Remembrance Day" },
        { ru: "День флага Вооружённых сил Индии", en: "Armed Forces Flag Day in India" },
        { ru: "День зажигания свечей в Колумбии", en: "Day of the Little Candles in Colombia" },
        { ru: "День рождения скульптора Джованни Бернини", en: "Gian Lorenzo Bernini's Birthday" },
        { ru: "День рождения актёра Николаса Холта", en: "Nicholas Hoult's Birthday" },
        { ru: "Катерина Санница", en: "Catherine the Sleigh Rider Day" }
    ],
    8: [
        { ru: "Годовщина подписания Беловежских соглашений", en: "Belovezha Accords Anniversary" },
        { ru: "День российского казначейства", en: "Russian Treasury Day" },
        { ru: "Международный день художника", en: "International Artist Day" },
        { ru: "День путешественника во времени", en: "Pretend to Be a Time Traveler Day" },
        { ru: "День рождения боковых автомобильных зеркал по шуточному календарю", en: "Just for Fun: Car Mirror Appreciation Day" },
        { ru: "День сладкого пирожного брауни", en: "National Brownie Day" },
        { ru: "День Непорочного зачатия Девы Марии", en: "Feast of the Immaculate Conception" },
        { ru: "День просветления Будды в японской традиции", en: "Bodhi Day" },
        { ru: "День Конституции Узбекистана", en: "Constitution Day in Uzbekistan" },
        { ru: "День независимости Панамы — День матери", en: "Mother's Day in Panama" },
        { ru: "День памяти Джона Леннона", en: "John Lennon Remembrance Day" },
        { ru: "День рождения музыканта Джима Моррисона", en: "Jim Morrison's Birthday" },
        { ru: "День рождения певицы Ники Минаж", en: "Nicki Minaj's Birthday" },
        { ru: "Клим Холодный", en: "Clement the Cold Day" }
    ],
    9: [
        { ru: "День рождения белорусского поэта Максима Богдановича", en: "Belarusian Poet Maksim Bahdanovich's Birthday" },
        { ru: "День Героев Отечества в России", en: "Heroes of the Fatherland Day in Russia" },
        { ru: "День ведомственной охраны железнодорожного транспорта России", en: "Russian Railway Security Service Day" },
        { ru: "Международный день борьбы с коррупцией", en: "International Anti-Corruption Day" },
        { ru: "Международный день памяти жертв преступления геноцида", en: "International Day of Commemoration of the Victims of Genocide" },
        { ru: "Всемирный день техно", en: "World Techno Day" },
        { ru: "День рождественской открытки", en: "Christmas Card Day" },
        { ru: "День кондитерских изделий", en: "National Pastry Day" },
        { ru: "День ламы", en: "National Llama Day" },
        { ru: "День независимости Танзании", en: "Tanzania Independence Day" },
        { ru: "Годовщина появления компьютерной мыши на публичной демонстрации", en: "Computer Mouse Public Demonstration Anniversary" },
        { ru: "День рождения актёра Кёрка Дугласа", en: "Kirk Douglas' Birthday" },
        { ru: "День рождения Джуди Денч", en: "Judi Dench's Birthday" },
        { ru: "Юрьев день Осенний", en: "Autumn Saint George's Day" }
    ],
    10: [
        { ru: "День прав человека", en: "Human Rights Day" },
        { ru: "Всемирный день футбола по популярному календарю", en: "Unofficial World Football Day" },
        { ru: "Международный день прав животных", en: "International Animal Rights Day" },
        { ru: "День вручения Нобелевских премий", en: "Nobel Prize Day" },
        { ru: "День создания службы связи МВД России", en: "Russian Interior Ministry Communications Service Day" },
        { ru: "День образования Ханты-Мансийского автономного округа", en: "Khanty-Mansi Autonomous Okrug Foundation Day" },
        { ru: "День образования Ямало-Ненецкого автономного округа", en: "Yamalo-Nenets Autonomous Okrug Foundation Day" },
        { ru: "День образования Чукотского автономного округа", en: "Chukotka Autonomous Okrug Foundation Day" },
        { ru: "День пива лагер", en: "National Lager Day" },
        { ru: "День продавца недвижимости в США", en: "National Salesperson Day" },
        { ru: "День Конституции Таиланда", en: "Constitution Day in Thailand" },
        { ru: "День рождения первой женщины-программиста Ады Лавлейс", en: "Ada Lovelace's Birthday" },
        { ru: "День рождения поэтессы Эмили Дикинсон", en: "Emily Dickinson's Birthday" },
        { ru: "День рождения актёра Майкла Кларка Дункана", en: "Michael Clarke Duncan's Birthday" },
        { ru: "Роман Зимний", en: "Roman the Winter Day" }
    ],
    11: [
        { ru: "Международный день гор", en: "International Mountain Day" },
        { ru: "День памяти погибших в Чечне российских военнослужащих", en: "Remembrance Day for Russian Servicemen Killed in Chechnya" },
        { ru: "День основания ЮНИСЕФ", en: "UNICEF Foundation Day" },
        { ru: "Всемирный день танго", en: "International Tango Day" },
        { ru: "День растягивания любимого одеяла — шуточный праздник", en: "Just for Fun: Stretch Your Favorite Blanket Day" },
        { ru: "День приложений для смартфонов", en: "National App Day" },
        { ru: "День лапши быстрого приготовления с необычным вкусом — шуточный праздник", en: "Just for Fun: Weird Instant Noodle Flavor Day" },
        { ru: "День колечек из жареного теста", en: "National Noodle Ring Day" },
        { ru: "День Республики Буркина-Фасо", en: "Burkina Faso Republic Day" },
        { ru: "День рождения российского писателя Александра Солженицына", en: "Alexander Solzhenitsyn's Birthday" },
        { ru: "День рождения композитора Гектора Берлиоза", en: "Hector Berlioz's Birthday" },
        { ru: "День рождения аргентинского певца Карлоса Гарделя", en: "Carlos Gardel's Birthday" },
        { ru: "Сойкин день", en: "Jay Bird Day" }
    ],
    12: [
        { ru: "День Конституции Российской Федерации", en: "Constitution Day of the Russian Federation" },
        { ru: "Международный день нейтралитета", en: "International Day of Neutrality" },
        { ru: "Международный день всеобщего охвата услугами здравоохранения", en: "International Universal Health Coverage Day" },
        { ru: "Третье воскресенье Адвента", en: "Third Sunday of Advent" },
        { ru: "Всемирный день зажигания свечей в память об умерших детях", en: "Worldwide Candle Lighting Day" },
        { ru: "День пряничного домика", en: "Gingerbread House Day" },
        { ru: "День пуансеттии — рождественской звезды", en: "National Poinsettia Day" },
        { ru: "День фруктового салата Амброзия", en: "National Ambrosia Day" },
        { ru: "День загадывания желаний в 12:12 — шуточный праздник", en: "Just for Fun: Make a Wish at 12:12 Day" },
        { ru: "День независимости Кении", en: "Jamhuri Day in Kenya" },
        { ru: "День Девы Марии Гваделупской в Мексике", en: "Our Lady of Guadalupe Day in Mexico" },
        { ru: "День рождения Фрэнка Синатры", en: "Frank Sinatra's Birthday" },
        { ru: "День рождения актрисы Дженнифер Коннелли", en: "Jennifer Connelly's Birthday" },
        { ru: "Парамон Зимоуказатель", en: "Paramon the Winter Forecaster Day" }
    ],
    13: [
        { ru: "День святого апостола Андрея Первозванного", en: "Orthodox Saint Andrew's Day" },
        { ru: "День святой Люсии", en: "Saint Lucia's Day" },
        { ru: "День российского медведя", en: "Russian Bear Day" },
        { ru: "День скрипки", en: "National Violin Day" },
        { ru: "День горячего какао", en: "National Cocoa Day" },
        { ru: "День мороженого в декабре", en: "National Ice Cream Day in December" },
        { ru: "День рождения последнего человека, ступившего на Луну — годовщина выхода на поверхность", en: "Apollo 17 Lunar Surface Mission Anniversary" },
        { ru: "День чистки рабочего стола компьютера — шуточный праздник", en: "Just for Fun: Clean Your Computer Desktop Day" },
        { ru: "День американской Национальной гвардии", en: "United States National Guard Birthday" },
        { ru: "День Республики Мальта", en: "Republic Day in Malta" },
        { ru: "День рождения певицы Тейлор Свифт", en: "Taylor Swift's Birthday" },
        { ru: "День рождения актёра Стива Бушеми", en: "Steve Buscemi's Birthday" },
        { ru: "Андреев день", en: "Andrew's Day in the Folk Calendar" }
    ],
    14: [
        { ru: "День чествования участников ликвидации последствий аварии на Чернобыльской АЭС в Украине", en: "Chornobyl Cleanup Workers Remembrance Day in Ukraine" },
        { ru: "Всемирный день обезьян", en: "Monkey Day" },
        { ru: "День бесплатной доставки по международной торговой традиции", en: "Free Shipping Day" },
        { ru: "День жареных каштанов", en: "Roast Chestnuts Day" },
        { ru: "День буйабеса — французского рыбного супа", en: "National Bouillabaisse Day" },
        { ru: "День покупки подарков самому себе — шуточный праздник", en: "Just for Fun: Buy Yourself a Present Day" },
        { ru: "День мандариновой кожуры на батарее — шуточный праздник", en: "Just for Fun: Tangerine Peels on the Radiator Day" },
        { ru: "Годовщина достижения Южного полюса экспедицией Амундсена", en: "Amundsen South Pole Expedition Anniversary" },
        { ru: "Годовщина запуска последнего пилотируемого этапа программы Аполлон — памятная дата", en: "Apollo 17 Lunar Departure Anniversary" },
        { ru: "День рождения Нострадамуса", en: "Nostradamus' Birthday" },
        { ru: "День рождения британского короля Георга VI", en: "King George VI's Birthday" },
        { ru: "День рождения певицы Ванессы Хадженс", en: "Vanessa Hudgens' Birthday" },
        { ru: "Наум Грамотник", en: "Nahum the Scholar Day" }
    ],
    15: [
        { ru: "День памяти журналистов, погибших при исполнении профессиональных обязанностей в России", en: "Remembrance Day for Journalists Killed in the Line of Duty in Russia" },
        { ru: "День образования Радиотехнических войск ВКС России", en: "Russian Aerospace Forces Radio Engineering Troops Day" },
        { ru: "Международный день чая по историческому календарю", en: "Traditional International Tea Day" },
        { ru: "День Заменгофа — праздник эсперантистов", en: "Zamenhof Day" },
        { ru: "День распространения информации о безопасности кошек", en: "National Cat Herders Day" },
        { ru: "День пастухов кошек — праздник тех, кто справляется с хаосом", en: "Cat Herders Day" },
        { ru: "День лимонного кекса", en: "National Lemon Cupcake Day" },
        { ru: "День Билля о правах в США", en: "Bill of Rights Day in the USA" },
        { ru: "День королевства в Нидерландах", en: "Kingdom Day in the Netherlands" },
        { ru: "День рождения создателя эсперанто Людвика Заменгофа", en: "Ludwik Zamenhof's Birthday" },
        { ru: "День рождения архитектора Густава Эйфеля", en: "Gustave Eiffel's Birthday" },
        { ru: "День рождения актрисы Миллы Йовович — предновогоднее кинопоздравление", en: "Milla Jovovich Film Appreciation Day" },
        { ru: "День рождения российского художника Василия Кандинского — канун годовщины", en: "Wassily Kandinsky Birthday Eve" },
        { ru: "Аввакум", en: "Habakkuk Day" }
    ],
    16: [
        { ru: "День покорения вершин", en: "Peak Conquering Day" },
        { ru: "День рождения художника Василия Кандинского", en: "Wassily Kandinsky's Birthday" },
        { ru: "День рождения композитора Людвига ван Бетховена по традиционной датировке", en: "Traditional Birthday of Ludwig van Beethoven" },
        { ru: "День мировой тишины и немоты — шуточный праздник", en: "Just for Fun: World Silence Day" },
        { ru: "День всего, что покрыто шоколадом", en: "National Chocolate Covered Anything Day" },
        { ru: "День глупых игрушек", en: "Barbie and Barney Backlash Day" },
        { ru: "День независимости Казахстана", en: "Kazakhstan Independence Day" },
        { ru: "День Победы в Бангладеш", en: "Victory Day in Bangladesh" },
        { ru: "День примирения в Южно-Африканской Республике", en: "Day of Reconciliation in South Africa" },
        { ru: "Национальный день Бахрейна", en: "Bahrain National Day" },
        { ru: "Начало рождественского праздника Лас-Посадас", en: "Beginning of Las Posadas" },
        { ru: "День рождения писательницы Джейн Остин", en: "Jane Austen's Birthday" },
        { ru: "День рождения писателя-фантаста Артура Кларка", en: "Arthur C. Clarke's Birthday" },
        { ru: "Иван Молчальник", en: "John the Silent Day" }
    ],
    17: [
        { ru: "День белорусского кино", en: "Belarusian Cinema Day" },
        { ru: "День Ракетных войск стратегического назначения России", en: "Russian Strategic Missile Forces Day" },
        { ru: "День сотрудников Государственной фельдъегерской службы России", en: "Russian State Courier Service Day" },
        { ru: "День риелтора в России по профессиональной традиции", en: "Realtor Appreciation Day in Russia" },
        { ru: "День святой великомученицы Варвары", en: "Orthodox Saint Barbara's Day" },
        { ru: "День уродливого рождественского свитера", en: "National Ugly Christmas Sweater Day" },
        { ru: "День братьев Райт", en: "Wright Brothers Day" },
        { ru: "Годовщина первого управляемого полёта самолёта с двигателем", en: "First Powered Airplane Flight Anniversary" },
        { ru: "День кленового сиропа", en: "National Maple Syrup Day" },
        { ru: "День рождения мультсериала Симпсоны", en: "The Simpsons Television Series Anniversary" },
        { ru: "Национальный день Бутана", en: "Bhutan National Day" },
        { ru: "День рождения актрисы Миллы Йовович", en: "Milla Jovovich's Birthday" },
        { ru: "День рождения Папы Римского Франциска", en: "Pope Francis' Birthday" },
        { ru: "Варварины морозы", en: "Barbara's Frost Day" }
    ],
    18: [
        { ru: "День работников органов ЗАГС России", en: "Civil Registry Office Workers' Day in Russia" },
        { ru: "День подразделений собственной безопасности МВД России", en: "Russian Interior Ministry Internal Security Day" },
        { ru: "Международный день мигранта", en: "International Migrants Day" },
        { ru: "Международный день арабского языка", en: "World Arabic Language Day" },
        { ru: "День выпечки печенья", en: "Bake Cookies Day" },
        { ru: "День близнецов в США", en: "National Twin Day" },
        { ru: "День жареного молочного поросёнка", en: "National Roast Suckling Pig Day" },
        { ru: "Суперсуббота — последняя суббота перед Рождеством", en: "Super Saturday" },
        { ru: "День венков на могилах американских ветеранов", en: "National Wreaths Across America Day" },
        { ru: "Национальный день Катара", en: "Qatar National Day" },
        { ru: "День Республики Нигер", en: "Niger Republic Day" },
        { ru: "День рождения Стивена Спилберга", en: "Steven Spielberg's Birthday" },
        { ru: "День рождения Брэда Питта", en: "Brad Pitt's Birthday" },
        { ru: "День рождения Кристины Агилеры", en: "Christina Aguilera's Birthday" },
        { ru: "Саввин день", en: "Saint Sabbas Day" }
    ],
    19: [
        { ru: "День святителя Николая Чудотворца", en: "Orthodox Saint Nicholas Day" },
        { ru: "День снабженца в России", en: "Procurement Specialist Day in Russia" },
        { ru: "День работника военной контрразведки России", en: "Military Counterintelligence Day in Russia" },
        { ru: "Международный день помощи бедным по популярному календарю", en: "Unofficial International Help the Poor Day" },
        { ru: "Четвёртое воскресенье Адвента", en: "Fourth Sunday of Advent" },
        { ru: "День поиска подарков под подушкой — шуточный праздник", en: "Just for Fun: Look for Gifts Under Your Pillow Day" },
        { ru: "День леденцов", en: "National Hard Candy Day" },
        { ru: "День овсяных кексов", en: "National Oatmeal Muffin Day" },
        { ru: "День вечнозелёных деревьев", en: "Look for an Evergreen Day" },
        { ru: "День независимости Гоа от Португалии", en: "Goa Liberation Day" },
        { ru: "День рождения актёра Владимира Машкова по кинематографическому календарю", en: "Russian Cinema Appreciation Day" },
        { ru: "День рождения Эдит Пиаф", en: "Edith Piaf's Birthday" },
        { ru: "День рождения актёра Джейка Джилленхола", en: "Jake Gyllenhaal's Birthday" },
        { ru: "Никола Зимний", en: "Winter Saint Nicholas Day" }
    ],
    20: [
        { ru: "День сотрудника органов государственной безопасности Беларуси", en: "State Security Officers' Day in Belarus" },
        { ru: "День работника органов безопасности России", en: "Security Services Workers' Day in Russia" },
        { ru: "Международный день солидарности людей", en: "International Human Solidarity Day" },
        { ru: "День рождения российской внешней разведки", en: "Russian Foreign Intelligence Service Anniversary" },
        { ru: "День новогодней ёлки по популярному календарю", en: "Christmas Tree Day" },
        { ru: "День некрасивых свитеров, которые всё равно тёплые — шуточный праздник", en: "Just for Fun: Ugly but Warm Sweaters Day" },
        { ru: "День колядования", en: "Go Caroling Day" },
        { ru: "День сангрии", en: "National Sangria Day" },
        { ru: "День игр", en: "Games Day" },
        { ru: "День возвращения Макао под управление Китая", en: "Macau SAR Establishment Day" },
        { ru: "День отмены рабства на острове Реюньон", en: "Abolition of Slavery Day in Reunion" },
        { ru: "День рождения певицы Джоджо", en: "JoJo's Birthday" },
        { ru: "День рождения актёра Джоны Хилла", en: "Jonah Hill's Birthday" },
        { ru: "Абросимов день", en: "Ambrose Day" }
    ],
    21: [
        { ru: "Всемирный день баскетбола", en: "World Basketball Day" },
        { ru: "Всемирный день медитации", en: "World Meditation Day" },
        { ru: "День рождения кроссворда", en: "Crossword Puzzle Day" },
        { ru: "День рождения игры в баскетбол", en: "Basketball Game Anniversary" },
        { ru: "День любителей коротких рассказов", en: "Short Story Day" },
        { ru: "День признательности невысоким девушкам", en: "National Short Girl Appreciation Day" },
        { ru: "День пожимания рук и поздравлений — шуточный праздник", en: "Just for Fun: Handshakes and Greetings Day" },
        { ru: "День жареных креветок в панировке", en: "National French Fried Shrimp Day" },
        { ru: "День необычных воспоминаний — День чуши", en: "Humbug Day" },
        { ru: "День рождения баскетбольного клуба по зимнему календарю — шуточный праздник", en: "Just for Fun: Winter Basketball Club Day" },
        { ru: "День святого Фомы в ряде западных традиций", en: "Traditional Saint Thomas Day" },
        { ru: "День рождения Джейн Фонды", en: "Jane Fonda's Birthday" },
        { ru: "День рождения актёра Сэмюэля Лероя Джексона", en: "Samuel L. Jackson's Birthday" },
        { ru: "Анфиса Рукодельница", en: "Anfisa the Needlewoman Day" }
    ],
    22: [
        { ru: "День энергетика в Беларуси", en: "Power Engineers' Day in Belarus" },
        { ru: "День энергетика в России", en: "Power Engineers' Day in Russia" },
        { ru: "День зимнего солнцестояния", en: "Winter Solstice" },
        { ru: "Самый короткий день года в Северном полушарии", en: "Shortest Day of the Year in the Northern Hemisphere" },
        { ru: "Начало астрономической зимы", en: "Beginning of Astronomical Winter" },
        { ru: "День образования Пенсионного фонда России — историческая дата", en: "Russian Pension Fund Foundation Anniversary" },
        { ru: "День коротышек", en: "National Short Person Day" },
        { ru: "День обмена печеньем", en: "National Cookie Exchange Day" },
        { ru: "День хлеба с финиками и орехами", en: "National Date Nut Bread Day" },
        { ru: "Праздник Дунчжи в Китае", en: "Dongzhi Festival" },
        { ru: "День математики в Индии", en: "National Mathematics Day in India" },
        { ru: "День единства в Зимбабве", en: "Unity Day in Zimbabwe" },
        { ru: "День рождения математика Сринивасы Рамануджана", en: "Srinivasa Ramanujan's Birthday" },
        { ru: "День рождения композитора Джакомо Пуччини", en: "Giacomo Puccini's Birthday" },
        { ru: "Анна Тёмная", en: "Anna the Dark Day" }
    ],
    23: [
        { ru: "День дальней авиации ВКС России", en: "Russian Long-Range Aviation Day" },
        { ru: "День рождения белорусского поэта Максима Богдановича по старому стилю — литературная памятная дата", en: "Belarusian Literature Appreciation Day" },
        { ru: "День снежных ангелов", en: "Snow Angel Day" },
        { ru: "Фестивус — праздник для тех, кому надоела праздничная суета", en: "Festivus" },
        { ru: "День корней и семейной истории", en: "National Roots Day" },
        { ru: "День пряного орехового печенья Пфеффернюссе", en: "National Pfeffernusse Day" },
        { ru: "День рождественских киномарафонов", en: "National Christmas Movie Marathon Day" },
        { ru: "День предпоследней попытки купить подарки — шуточный праздник", en: "Just for Fun: Second-to-Last Attempt to Buy Gifts Day" },
        { ru: "Ночь редиса в Мексике", en: "Night of the Radishes in Mexico" },
        { ru: "День фермера в Индии", en: "National Farmers' Day in India" },
        { ru: "День святого Торлака в Исландии", en: "Saint Thorlak's Day in Iceland" },
        { ru: "День рождения императора Японии Акихито", en: "Emperor Emeritus Akihito's Birthday" },
        { ru: "День рождения певца Эдди Веддера", en: "Eddie Vedder's Birthday" },
        { ru: "Мина Красноречивый", en: "Menas the Eloquent Day" }
    ],
    24: [
        { ru: "Католический Рождественский сочельник в Беларуси", en: "Christmas Eve in Belarus" },
        { ru: "Канун Рождества у западных христиан", en: "Christmas Eve" },
        { ru: "День воинской славы России — взятие крепости Измаил", en: "Russian Military Glory Day — Capture of Izmail" },
        { ru: "День работников архивных учреждений Украины", en: "Archives Workers' Day in Ukraine" },
        { ru: "Начало Хануки с заходом солнца", en: "Hanukkah Begins at Sunset" },
        { ru: "День украшения рождественской ёлки", en: "Christmas Tree Decorating Day" },
        { ru: "День рождественского эгг-нога", en: "National Eggnog Day" },
        { ru: "День последней возможности купить рождественский подарок", en: "Last-Minute Shopper's Day" },
        { ru: "День слежения за путешествием Санта-Клауса", en: "NORAD Tracks Santa Day" },
        { ru: "День независимости Ливии", en: "Libya Independence Day" },
        { ru: "День Конституции Микронезии по региональной традиции", en: "Regional Micronesian Heritage Day" },
        { ru: "День рождения белорусско-польского поэта Адама Мицкевича", en: "Adam Mickiewicz's Birthday" },
        { ru: "День рождения певца Димы Билана", en: "Dima Bilan's Birthday" },
        { ru: "День рождения певца Луи Томлинсона", en: "Louis Tomlinson's Birthday" },
        { ru: "Никон Сухой", en: "Nikon's Day" }
    ],
    25: [
        { ru: "Рождество Христово по григорианскому календарю в Беларуси", en: "Christmas Day in Belarus" },
        { ru: "Рождество Христово у западных христиан", en: "Christmas Day" },
        { ru: "Рождество у православных церквей, использующих новоюлианский календарь", en: "Christmas in Revised Julian Calendar Churches" },
        { ru: "Первый день Хануки", en: "First Day of Hanukkah" },
        { ru: "Начало традиционных рождественских колядок", en: "Beginning of Traditional Christmas Caroling" },
        { ru: "День вручения и распаковки подарков", en: "Christmas Gift Giving Day" },
        { ru: "День тыквенного пирога", en: "National Pumpkin Pie Day" },
        { ru: "День алфавита в азбуке Морзе — шуточный праздник", en: "Just for Fun: Morse Code Alphabet Day" },
        { ru: "День отсутствия буквы L — игра слов Noel", en: "National No L Day" },
        { ru: "День рождения Исаака Ньютона по старому стилю", en: "Isaac Newton's Birthday in the Old Style Calendar" },
        { ru: "День рождения белорусского художника Леона Бакста по памятной традиции", en: "Belarusian Art Appreciation Day" },
        { ru: "День рождения основателя Пакистана Мухаммада Али Джинны", en: "Quaid-e-Azam Day in Pakistan" },
        { ru: "День Конституции Тайваня", en: "Constitution Day in Taiwan" },
        { ru: "День рождения певицы Энни Леннокс", en: "Annie Lennox's Birthday" },
        { ru: "Спиридон Солнцеворот", en: "Spyridon the Sun Turner Day" }
    ],
    26: [
        { ru: "День войсковой противовоздушной обороны России", en: "Russian Army Air Defence Day" },
        { ru: "День подарков", en: "Boxing Day" },
        { ru: "Второй день Рождества", en: "Second Day of Christmas" },
        { ru: "День святого Стефана у западных христиан", en: "Saint Stephen's Day" },
        { ru: "Второй день Хануки", en: "Second Day of Hanukkah" },
        { ru: "Начало афроамериканского праздника Кванза", en: "Beginning of Kwanzaa" },
        { ru: "День благодарственных записок", en: "National Thank You Note Day" },
        { ru: "День карамельной трости", en: "National Candy Cane Day" },
        { ru: "День жалобщика", en: "National Whiners Day" },
        { ru: "День избавления от ненужных коробок — шуточный праздник", en: "Just for Fun: Get Rid of Empty Gift Boxes Day" },
        { ru: "День независимости и единства Словении", en: "Independence and Unity Day in Slovenia" },
        { ru: "День доброй воли в ЮАР", en: "Day of Goodwill in South Africa" },
        { ru: "Годовщина официального прекращения существования СССР", en: "Dissolution of the Soviet Union Anniversary" },
        { ru: "День рождения Мао Цзэдуна", en: "Mao Zedong's Birthday" },
        { ru: "День рождения математика Чарльза Бэббиджа", en: "Charles Babbage's Birthday" },
        { ru: "Евстратиев день", en: "Eustratius Day" }
    ],
    27: [
        { ru: "День спасателя Российской Федерации", en: "Rescuer's Day in Russia" },
        { ru: "Международный день противоэпидемической готовности", en: "International Day of Epidemic Preparedness" },
        { ru: "Третий день Хануки", en: "Third Day of Hanukkah" },
        { ru: "День святого Иоанна Богослова у западных христиан", en: "Feast of Saint John the Evangelist" },
        { ru: "День фруктового кекса", en: "National Fruitcake Day" },
        { ru: "День зоопарка", en: "Visit the Zoo Day" },
        { ru: "День вырезания бумажных снежинок", en: "Make Cut-Out Snowflakes Day" },
        { ru: "День подготовки новогодних обещаний — шуточный праздник", en: "Just for Fun: Prepare Your New Year's Resolutions Day" },
        { ru: "День последней рабочей недели года — шуточный праздник", en: "Just for Fun: Final Working Week of the Year Day" },
        { ru: "Годовщина основания Международного валютного фонда", en: "International Monetary Fund Foundation Anniversary" },
        { ru: "Годовщина основания Международного банка реконструкции и развития", en: "International Bank for Reconstruction and Development Anniversary" },
        { ru: "День рождения учёного Луи Пастера", en: "Louis Pasteur's Birthday" },
        { ru: "День рождения астронома Иоганна Кеплера", en: "Johannes Kepler's Birthday" },
        { ru: "День рождения актёра Жерара Депардье", en: "Gerard Depardieu's Birthday" },
        { ru: "Филимонов день", en: "Philemon Day" }
    ],
    28: [
        { ru: "Международный день кино", en: "International Cinema Day" },
        { ru: "Годовщина первого коммерческого киносеанса братьев Люмьер", en: "Lumiere Brothers' First Commercial Film Screening Anniversary" },
        { ru: "Четвёртый день Хануки", en: "Fourth Day of Hanukkah" },
        { ru: "День невинных младенцев у западных христиан", en: "Holy Innocents' Day" },
        { ru: "День розыгрышей в Испании и Латинской Америке", en: "Dia de los Santos Inocentes Prank Day" },
        { ru: "День возвращения подарков по шуточной традиции", en: "Just for Fun: Return Unwanted Gifts Day" },
        { ru: "День карточных игр", en: "National Card Playing Day" },
        { ru: "День шоколадных конфет", en: "National Chocolate Candy Day" },
        { ru: "День отказа от плохого настроения", en: "National Call a Friend Day" },
        { ru: "День звонка другу", en: "Call a Friend Day" },
        { ru: "День принесения клятвы верности флагу в США", en: "Pledge of Allegiance Day" },
        { ru: "День рождения создателя комиксов Стэна Ли", en: "Stan Lee's Birthday" },
        { ru: "День рождения актёра Дензела Вашингтона", en: "Denzel Washington's Birthday" },
        { ru: "День рождения певца Джона Ледженда", en: "John Legend's Birthday" },
        { ru: "Трифонов день", en: "Tryphon Day" }
    ],
    29: [
        { ru: "День Конституции Республики Беларусь — историческая памятная дата принятия Конституции БССР 1927 года не относится к этому дню", en: "Belarusian Constitutional History Appreciation Day" },
        { ru: "Международный день виолончели", en: "International Cello Day" },
        { ru: "День рождения видеомагнитофона по популярному календарю", en: "Unofficial Video Recorder Appreciation Day" },
        { ru: "Пятый день Хануки", en: "Fifth Day of Hanukkah" },
        { ru: "День часов и времени", en: "National Tick Tock Day" },
        { ru: "День незаконченных дел", en: "Tick Tock Day — Finish Unfinished Business" },
        { ru: "День мяса в горшочке с перцем", en: "National Pepper Pot Day" },
        { ru: "День покупки последней пачки майонеза — шуточный праздник", en: "Just for Fun: Buy the Last Jar of Mayonnaise Day" },
        { ru: "День проверки запасов мандаринов — шуточный праздник", en: "Just for Fun: Check Your Tangerine Supplies Day" },
        { ru: "День независимости Монголии", en: "Mongolian Independence Day" },
        { ru: "День Конституции Ирландии — годовщина вступления в силу", en: "Irish Constitution Anniversary" },
        { ru: "День рождения виолончелиста Пабло Казальса", en: "Pablo Casals' Birthday" },
        { ru: "День рождения актёра Джуда Лоу", en: "Jude Law's Birthday" },
        { ru: "День рождения певицы Марианны Фейтфулл", en: "Marianne Faithfull's Birthday" },
        { ru: "Агеев день", en: "Haggai Day" }
    ],
    30: [
        { ru: "День образования СССР", en: "Soviet Union Foundation Anniversary" },
        { ru: "Годовщина подписания договора об образовании СССР с участием БССР и РСФСР", en: "Treaty on the Creation of the USSR Anniversary" },
        { ru: "Шестой день Хануки", en: "Sixth Day of Hanukkah" },
        { ru: "День заворачивания подарков в последний момент — шуточный праздник", en: "Just for Fun: Last-Minute Gift Wrapping Day" },
        { ru: "День генеральной уборки перед Новым годом — шуточный праздник", en: "Just for Fun: New Year's Cleaning Day" },
        { ru: "День поиска новогодней гирлянды — шуточный праздник", en: "Just for Fun: Find the Christmas Lights Day" },
        { ru: "День распутывания гирлянд — шуточный праздник", en: "Just for Fun: Untangle the Christmas Lights Day" },
        { ru: "День пищевой соды", en: "National Bicarbonate of Soda Day" },
        { ru: "День бекона", en: "Bacon Day" },
        { ru: "День планирования будущего", en: "National Resolution Planning Day" },
        { ru: "День памяти Хосе Рисаля на Филиппинах", en: "Rizal Day in the Philippines" },
        { ru: "День рождения писателя Редьярда Киплинга", en: "Rudyard Kipling's Birthday" },
        { ru: "День рождения баскетболиста Леброна Джеймса", en: "LeBron James' Birthday" },
        { ru: "День рождения гольфиста Тайгера Вудса", en: "Tiger Woods' Birthday" },
        { ru: "Данилов день", en: "Daniel's Day" }
    ],
    31: [
        { ru: "Канун Нового года", en: "New Year's Eve" },
        { ru: "Последний день 2027 года", en: "Last Day of 2027" },
        { ru: "День подведения итогов года", en: "Year-End Reflection Day" },
        { ru: "Седьмой день Хануки", en: "Seventh Day of Hanukkah" },
        { ru: "День святого Сильвестра", en: "Saint Sylvester's Day" },
        { ru: "Омисока — канун Нового года в Японии", en: "Omisoka in Japan" },
        { ru: "Хогманай — шотландский Новый год", en: "Hogmanay" },
        { ru: "День шампанского", en: "National Champagne Day" },
        { ru: "День принятия решений", en: "Make Up Your Mind Day" },
        { ru: "День отсутствия перерывов в работе — шуточный праздник", en: "No Interruptions Day" },
        { ru: "День просмотра фильма Ирония судьбы — народная новогодняя традиция", en: "Traditional Irony of Fate Movie Day" },
        { ru: "День приготовления салата Оливье — шуточный праздник", en: "Just for Fun: Olivier Salad Day" },
        { ru: "День селёдки под шубой — шуточный праздник", en: "Just for Fun: Dressed Herring Salad Day" },
        { ru: "День поедания мандаринов в промышленных масштабах — шуточный праздник", en: "Just for Fun: Eat a Ridiculous Amount of Tangerines Day" },
        { ru: "День запрета трогать салаты до полуночи — шуточный праздник", en: "Just for Fun: Don't Touch the Salads Until Midnight Day" },
        { ru: "День обещания начать новую жизнь с понедельника — шуточный праздник", en: "Just for Fun: Promise to Start a New Life on Monday Day" },
        { ru: "День поиска свободной розетки для гирлянды — шуточный праздник", en: "Just for Fun: Find a Free Socket for the Christmas Lights Day" },
        { ru: "День отправки одинаковых поздравлений всем контактам — шуточный праздник", en: "Just for Fun: Send the Same Greeting to Everyone Day" },
        { ru: "День рождения актёра Энтони Хопкинса", en: "Anthony Hopkins' Birthday" },
        { ru: "День рождения актёра Бена Кингсли", en: "Ben Kingsley's Birthday" },
        { ru: "День рождения певца Джона Денвера", en: "John Denver's Birthday" },
        { ru: "Модестов день", en: "Modestus Day" }
    ]
}
};

// ================= ДАННЫЕ КАЛЕНДАРЯ (2027) =================
// startDay: 0 - Пн, 1 - Вт, ..., 6 - Вс. 
// days: количество дней в месяце.
// holidays: массив чисел (дней), которые нужно визуально выделить красным.
const monthsData = [
    { days: 31, startDay: 4, holidays: [1, 2, 3, 4, 5, 6, 7] }, // Январь
    { days: 28, startDay: 0, holidays: [23] },                  // Февраль
    { days: 31, startDay: 0, holidays: [8] },                   // Март
    { days: 30, startDay: 3, holidays: [] },                    // Апрель
    { days: 31, startDay: 5, holidays: [1, 9] },                // Май
    { days: 30, startDay: 1, holidays: [12] },                  // Июнь
    { days: 31, startDay: 3, holidays: [] },                    // Июль
    { days: 31, startDay: 6, holidays: [] },                    // Август
    { days: 30, startDay: 2, holidays: [] },                    // Сентябрь
    { days: 31, startDay: 4, holidays: [] },                    // Октябрь
    { days: 30, startDay: 0, holidays: [4] },                   // Ноябрь
    { days: 31, startDay: 2, holidays: [31] }                   // Декабрь
];

let currentMonthIndex = 0;
let currentDay = 1;
let currentLang = localStorage.getItem('lang') || 'ru';

// ================= ФУНКЦИИ =================

// Обновление интерфейса при смене языка или загрузке
function updateUILanguage() {
    const t = translations[currentLang];
    
    // Главный экран
    document.getElementById('main-title').innerText = t.title;
    document.getElementById('lang-btn').innerText = t.langBtn;
    
    const grid = document.getElementById('months-grid');
    grid.innerHTML = '';
    t.months.forEach((month, index) => {
        const card = document.createElement('div');
        card.className = 'month-card';
        card.innerText = month;
        card.onclick = () => openCalendar(index);
        grid.appendChild(card);
    });

    // Кнопки
    document.getElementById('btn-back-main').innerText = t.backToMonths;
    document.getElementById('btn-back-cal').innerText = t.backToCal;
    document.getElementById('holiday-subtitle').innerText = t.holidaySubtitle;

    // Дни недели
    const dayNames = ['day-mon', 'day-tue', 'day-wed', 'day-thu', 'day-fri', 'day-sat', 'day-sun'];
    dayNames.forEach((id, i) => {
        document.getElementById(id).innerText = t.daysOfWeek[i];
    });

    // Если открыт календарь или праздники — обновляем их на лету
    if (!document.getElementById('calendar-screen').classList.contains('hidden')) {
        document.getElementById('calendar-title').innerText = t.months[currentMonthIndex];
    }
    if (!document.getElementById('holidays-screen').classList.contains('hidden')) {
        openHolidays(currentDay, currentMonthIndex);
    }
}

// Переключение языка
function toggleLanguage() {
    currentLang = currentLang === 'ru' ? 'en' : 'ru';
    localStorage.setItem('lang', currentLang);
    updateUILanguage();
}

// Переключение темы
function toggleTheme() {
    const isDark = document.getElementById('theme-checkbox').checked;
    document.body.classList.toggle('dark-theme', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Открытие календаря месяца
function openCalendar(monthIndex) {
    currentMonthIndex = monthIndex;
    document.getElementById('main-screen').classList.add('hidden');
    document.getElementById('calendar-screen').classList.remove('hidden');
    document.getElementById('holidays-screen').classList.add('hidden');
    window.scrollTo(0, 0);

    const t = translations[currentLang];
    document.getElementById('calendar-title').innerText = t.months[monthIndex];

    const data = monthsData[monthIndex];
    const container = document.getElementById('calendar-days-container');
    container.innerHTML = '';

    // 1. Добавляем пустые ячейки для сдвига (если месяц начинается не с Пн)
    for (let i = 0; i < data.startDay; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'calendar-day empty';
        container.appendChild(emptyDiv);
    }

    // 2. Генерируем дни месяца
    for (let day = 1; day <= data.days; day++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day';
        dayDiv.innerText = day;

        // Выходные (Сб = 5, Вс = 6)
        const dayOfWeek = (data.startDay + day - 1) % 7;
        if (dayOfWeek === 5 || dayOfWeek === 6) {
            dayDiv.classList.add('weekend');
        }

        // Визуальное выделение праздников (красным)
        if (data.holidays.includes(day)) {
            dayDiv.classList.add('holiday');
        }

        // ВАЖНО: Делаем кликабельным ЛЮБОЙ день месяца без исключений
        dayDiv.classList.add('clickable');
        dayDiv.onclick = () => openHolidays(day, monthIndex);

        container.appendChild(dayDiv);
    }
}

// Открытие списка праздников на конкретный день
function openHolidays(day, monthIndex) {
    currentDay = day;
    document.getElementById('calendar-screen').classList.add('hidden');
    document.getElementById('holidays-screen').classList.remove('hidden');
    window.scrollTo(0, 0);

    // Устанавливаем заголовок (например, "3 Января")
    const t = translations[currentLang];
    document.getElementById('holiday-date-title').innerText = `${day} ${t.monthsGenitive[monthIndex]}`;

    // Очищаем список
    const listContainer = document.getElementById('holidays-list');
    listContainer.innerHTML = '';

    // Ищем данные в базе
    let dayHolidays = [];
    if (holidaysData[monthIndex] && holidaysData[monthIndex][day]) {
        dayHolidays = holidaysData[monthIndex][day];
    }

    // Если данных нет — выводим заглушку
    if (dayHolidays.length === 0) {
        const li = document.createElement('li');
        li.innerText = t.noHolidays;
        listContainer.appendChild(li);
    } else {
        // Если данные есть — выводим их списком
        dayHolidays.forEach(h => {
            const li = document.createElement('li');
            li.innerText = h[currentLang] || h.ru; 
            listContainer.appendChild(li);
        });
    }
}

// Навигация назад
function goBackToMain() {
    document.getElementById('calendar-screen').classList.add('hidden');
    document.getElementById('main-screen').classList.remove('hidden');
}

function goBackToCalendar() {
    document.getElementById('holidays-screen').classList.add('hidden');
    document.getElementById('calendar-screen').classList.remove('hidden');
}

// ================= ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ =================
window.onload = function() {
    // Восстановление темы
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.getElementById('theme-checkbox').checked = true;
    }
    // Отрисовка UI
    updateUILanguage();
};