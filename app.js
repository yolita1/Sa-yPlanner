(() => {
  'use strict';

  const STORAGE_KEY = 'say-planner-state-v5';
  const TODAY_KEY = new Date().toISOString().slice(0, 10);

  const TYPE_META = {
    deep: { label: 'Travail profond', defaultName: 'Travail profond', duration: 50 },
    light: { label: 'Travail léger', defaultName: 'Travail léger', duration: 30 },
    break: { label: 'Pause', defaultName: 'Pause', duration: 10 },
    free: { label: 'Temps libre', defaultName: 'Temps libre', duration: 30 },
    custom: { label: 'Personnalisé', defaultName: 'Nouveau bloc', duration: 30 }
  };

  const RECITERS = [
    { id: 'husr', name: 'Mahmoud Khalil Al-Hussary', short: 'Al-Hussary', base: 'https://server13.mp3quran.net/husr/' },
    { id: 'basit', name: 'Abdul Basit Abdus-Samad', short: 'Abdul Basit', base: 'https://server7.mp3quran.net/basit/' },
    { id: 'minsh', name: 'Mohamed Siddiq Al-Minshawi', short: 'Al-Minshawi', base: 'https://server10.mp3quran.net/minsh/' }
  ];

  const SURAHS = [
    ['Al-Fatiha','الفاتحة'],['Al-Baqara','البقرة'],['Al Imran','آل عمران'],['An-Nisa','النساء'],['Al-Maida','المائدة'],['Al-Anam','الأنعام'],['Al-Araf','الأعراف'],['Al-Anfal','الأنفال'],['At-Tawba','التوبة'],['Yunus','يونس'],['Hud','هود'],['Yusuf','يوسف'],['Ar-Rad','الرعد'],['Ibrahim','إبراهيم'],['Al-Hijr','الحجر'],['An-Nahl','النحل'],['Al-Isra','الإسراء'],['Al-Kahf','الكهف'],['Maryam','مريم'],['Ta-Ha','طه'],['Al-Anbiya','الأنبياء'],['Al-Hajj','الحج'],['Al-Muminun','المؤمنون'],['An-Nur','النور'],['Al-Furqan','الفرقان'],['Ash-Shuara','الشعراء'],['An-Naml','النمل'],['Al-Qasas','القصص'],['Al-Ankabut','العنكبوت'],['Ar-Rum','الروم'],['Luqman','لقمان'],['As-Sajda','السجدة'],['Al-Ahzab','الأحزاب'],['Saba','سبأ'],['Fatir','فاطر'],['Ya-Sin','يس'],['As-Saffat','الصافات'],['Sad','ص'],['Az-Zumar','الزمر'],['Ghafir','غافر'],['Fussilat','فصلت'],['Ash-Shura','الشورى'],['Az-Zukhruf','الزخرف'],['Ad-Dukhan','الدخان'],['Al-Jathiya','الجاثية'],['Al-Ahqaf','الأحقاف'],['Muhammad','محمد'],['Al-Fath','الفتح'],['Al-Hujurat','الحجرات'],['Qaf','ق'],['Adh-Dhariyat','الذاريات'],['At-Tur','الطور'],['An-Najm','النجم'],['Al-Qamar','القمر'],['Ar-Rahman','الرحمن'],['Al-Waqia','الواقعة'],['Al-Hadid','الحديد'],['Al-Mujadila','المجادلة'],['Al-Hashr','الحشر'],['Al-Mumtahana','الممتحنة'],['As-Saff','الصف'],['Al-Jumua','الجمعة'],['Al-Munafiqun','المنافقون'],['At-Taghabun','التغابن'],['At-Talaq','الطلاق'],['At-Tahrim','التحريم'],['Al-Mulk','الملك'],['Al-Qalam','القلم'],['Al-Haqqa','الحاقة'],['Al-Maarij','المعارج'],['Nuh','نوح'],['Al-Jinn','الجن'],['Al-Muzzammil','المزمل'],['Al-Muddaththir','المدثر'],['Al-Qiyama','القيامة'],['Al-Insan','الإنسان'],['Al-Mursalat','المرسلات'],['An-Naba','النبأ'],['An-Naziat','النازعات'],['Abasa','عبس'],['At-Takwir','التكوير'],['Al-Infitar','الانفطار'],['Al-Mutaffifin','المطففين'],['Al-Inshiqaq','الانشقاق'],['Al-Buruj','البروج'],['At-Tariq','الطارق'],['Al-Ala','الأعلى'],['Al-Ghashiya','الغاشية'],['Al-Fajr','الفجر'],['Al-Balad','البلد'],['Ash-Shams','الشمس'],['Al-Layl','الليل'],['Ad-Duha','الضحى'],['Ash-Sharh','الشرح'],['At-Tin','التين'],['Al-Alaq','العلق'],['Al-Qadr','القدر'],['Al-Bayyina','البينة'],['Az-Zalzala','الزلزلة'],['Al-Adiyat','العاديات'],['Al-Qaria','القارعة'],['At-Takathur','التكاثر'],['Al-Asr','العصر'],['Al-Humaza','الهمزة'],['Al-Fil','الفيل'],['Quraysh','قريش'],['Al-Maun','الماعون'],['Al-Kawthar','الكوثر'],['Al-Kafirun','الكافرون'],['An-Nasr','النصر'],['Al-Masad','المسد'],['Al-Ikhlas','الإخلاص'],['Al-Falaq','الفلق'],['An-Nas','الناس']
  ].map((item, index) => ({ number: index + 1, latin: item[0], arabic: item[1] }));

  const DUA_ENDINGS = [
    {
      title: 'Ouverture et facilité',
      arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي ۝ يَفْقَهُوا قَوْلِي',
      text: 'Seigneur, ouvre-moi la poitrine, facilite ma tâche et dénoue un nœud de ma langue afin qu’ils comprennent mes paroles.',
      source: 'Coran, sourate Tâ-Hâ, 20:25-28'
    },
    {
      title: 'Demande de science',
      arabic: 'رَبِّ زِدْنِي عِلْمًا',
      text: 'Seigneur, augmente-moi en savoir.',
      source: 'Coran, sourate Tâ-Hâ, 20:114'
    },
    {
      title: 'Science bénéfique',
      arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
      text: 'Ô Allah, je Te demande une science bénéfique, une subsistance bonne et une œuvre acceptée.',
      source: 'Dou‘a rapportée dans la Sunna'
    },
    {
      title: 'Profiter de ce que l’on apprend',
      arabic: 'اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا',
      text: 'Ô Allah, fais-moi profiter de ce que Tu m’as appris, enseigne-moi ce qui m’est utile et augmente-moi en savoir.',
      source: 'Dou‘a rapportée dans la Sunna'
    },
    {
      title: 'Clôture',
      arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ',
      text: 'Gloire et louange à Toi, ô Allah. J’atteste qu’il n’y a de divinité que Toi. Je Te demande pardon et je reviens vers Toi.',
      source: 'Invocation de clôture d’une assemblée'
    }
  ];

  const ADHKAR_COLLECTIONS = {
    morning: {
      title: 'Adhkār du matin',
      period: 'À lire après le Fajr et au début de la matinée',
      items: [
        {
          id: 'ayat-kursi', repetitions: 1, source: 'Coran 2:255',
          arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
          translation: 'Allah, nulle divinité en dehors de Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui appartient tout ce qui est dans les cieux et sur la terre.'
        },
        {
          id: 'three-surahs', repetitions: 3, source: 'Al-Ikhlāṣ, Al-Falaq et An-Nās',
          arabic: `قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ

قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ

قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ`,
          translation: 'Réciter les trois dernières sourates du Coran, trois fois chacune.'
        },
        {
          id: 'asbahna', repetitions: 1, source: 'Invocation du matin',
          arabic: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
          translation: 'Nous voici au matin et la royauté appartient à Allah. Louange à Allah. Il n’y a de divinité qu’Allah, Seul et sans associé.'
        },
        {
          id: 'morning-life', repetitions: 1, source: 'Invocation du matin',
          arabic: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
          translation: 'Ô Allah, c’est par Toi que nous atteignons le matin et le soir, par Toi que nous vivons et mourons, et vers Toi sera la résurrection.'
        },
        {
          id: 'sayyid-istighfar', repetitions: 1, source: 'Sayyid al-Istighfār',
          arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
          translation: 'Ô Allah, Tu es mon Seigneur, nul n’est digne d’adoration en dehors de Toi. Tu m’as créé et je suis Ton serviteur. Je reconnais Tes bienfaits et mes fautes : pardonne-moi, car Toi seul pardonnes les péchés.'
        },
        {
          id: 'radiytu', repetitions: 3, source: 'Invocation rapportée dans la Sunna',
          arabic: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
          translation: 'J’agrée Allah comme Seigneur, l’islam comme religion et Muhammad ﷺ comme Prophète.'
        },
        {
          id: 'protection', repetitions: 3, source: 'Invocation de protection',
          arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
          translation: 'Au nom d’Allah, avec le nom duquel rien ne peut nuire sur terre ni dans le ciel. Il est Celui qui entend tout et sait tout.'
        }
      ]
    },
    evening: {
      title: 'Adhkār du soir',
      period: 'À lire après le ʿAsr et au début de la soirée',
      items: [
        {
          id: 'ayat-kursi', repetitions: 1, source: 'Coran 2:255',
          arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
          translation: 'Allah, nulle divinité en dehors de Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui appartient tout ce qui est dans les cieux et sur la terre.'
        },
        {
          id: 'three-surahs', repetitions: 3, source: 'Al-Ikhlāṣ, Al-Falaq et An-Nās',
          arabic: `قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ

قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ

قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ`,
          translation: 'Réciter les trois dernières sourates du Coran, trois fois chacune.'
        },
        {
          id: 'amsayna', repetitions: 1, source: 'Invocation du soir',
          arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
          translation: 'Nous voici au soir et la royauté appartient à Allah. Louange à Allah. Il n’y a de divinité qu’Allah, Seul et sans associé.'
        },
        {
          id: 'evening-life', repetitions: 1, source: 'Invocation du soir',
          arabic: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
          translation: 'Ô Allah, c’est par Toi que nous atteignons le soir et le matin, par Toi que nous vivons et mourons, et vers Toi est le retour.'
        },
        {
          id: 'sayyid-istighfar', repetitions: 1, source: 'Sayyid al-Istighfār',
          arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
          translation: 'Ô Allah, Tu es mon Seigneur, nul n’est digne d’adoration en dehors de Toi. Tu m’as créé et je suis Ton serviteur. Je reconnais Tes bienfaits et mes fautes : pardonne-moi, car Toi seul pardonnes les péchés.'
        },
        {
          id: 'radiytu', repetitions: 3, source: 'Invocation rapportée dans la Sunna',
          arabic: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
          translation: 'J’agrée Allah comme Seigneur, l’islam comme religion et Muhammad ﷺ comme Prophète.'
        },
        {
          id: 'protection', repetitions: 3, source: 'Invocation de protection',
          arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
          translation: 'Au nom d’Allah, avec le nom duquel rien ne peut nuire sur terre ni dans le ciel. Il est Celui qui entend tout et sait tout.'
        }
      ]
    }
  };

  const defaultState = {
    blocks: [
      createBlock('deep', 'Mathématiques', 50),
      createBlock('break', 'Pause', 10),
      createBlock('light', 'Physique : reprise du cours', 35)
    ],
    activeBlockId: null,
    quran: { reciter: 'husr', surah: 1, volume: 70, progress: {} },
    theme: 'dark',
    notes: [],
    dhikr: {
      date: TODAY_KEY,
      index: 0,
      counts: [0, 0, 0],
      morning: false,
      evening: false,
      adhkarProgress: { morning: {}, evening: {} }
    },
    prayer: {
      lat: 48.8566,
      lon: 2.3522,
      city: 'Paris',
      times: {},
      adhan: true,
      triggered: []
    },
    layout: { left: 320, right: 390 },
    ui: { minuteStep: 5 }
  };

  function createBlock(type, name, duration) {
    return {
      id: cryptoRandomId(),
      type,
      name: name || TYPE_META[type].defaultName,
      duration: duration || TYPE_META[type].duration,
      interval: false,
      workMinutes: 25,
      breakMinutes: 5,
      cycles: 2,
      lock: type === 'deep' ? 'protected' : 'free',
      note: '',
      status: 'pending'
    };
  }

  function cryptoRandomId() {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    return `b-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function deepMerge(base, stored) {
    if (!stored || typeof stored !== 'object') return structuredCloneSafe(base);
    const output = structuredCloneSafe(base);
    Object.keys(stored).forEach(key => {
      if (stored[key] && typeof stored[key] === 'object' && !Array.isArray(stored[key]) && output[key] && typeof output[key] === 'object' && !Array.isArray(output[key])) {
        output[key] = deepMerge(output[key], stored[key]);
      } else {
        output[key] = stored[key];
      }
    });
    return output;
  }

  function structuredCloneSafe(value) {
    return window.structuredClone ? structuredClone(value) : JSON.parse(JSON.stringify(value));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const loaded = raw ? JSON.parse(raw) : null;
      const merged = deepMerge(defaultState, loaded);
      if (merged.dhikr.date !== TODAY_KEY) merged.dhikr = { date: TODAY_KEY, index: 0, counts: [0,0,0], morning: false, evening: false, adhkarProgress: { morning: {}, evening: {} } };
      merged.blocks = (merged.blocks || []).map(block => ({ ...createBlock(block.type || 'custom'), ...block, status: block.status === 'done' ? 'done' : 'pending' }));
      merged.activeBlockId = null;
      return merged;
    } catch (error) {
      console.warn('Impossible de lire la sauvegarde locale', error);
      return structuredCloneSafe(defaultState);
    }
  }

  let state = loadState();
  let timer = {
    intervalId: null,
    isRunning: false,
    totalSeconds: 0,
    remainingSeconds: 0,
    phaseIndex: 0,
    phases: [],
    blockId: null,
    quranWasPlaying: false
  };
  let draggedBlockId = null;
  let draggedTemplate = null;
  let activeModal = null;
  let toastTimer = null;
  let escapeHoldStart = 0;
  let escapeFrame = null;
  let prayerCheckTimer = null;
  let prayerFadeToken = 0;
  let adhanFadeFrame = null;
  let audioUserRequested = false;
  let skipCheckpoint = null;
  let timerEditOriginal = null;
  let timerEditActive = false;

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];

  const elements = {
    appShell: $('#appShell'),
    timelineStack: $('#timelineStack'),
    dropZone: $('#dropZone'),
    dayStartTime: $('#dayStartTime'),
    dayEndTime: $('#dayEndTime'),
    plannedDuration: $('#plannedDuration'),
    todayLabel: $('#todayLabel'),
    startDayBtn: $('#startDayBtn'),
    clearBlocksBtn: $('#clearBlocksBtn'),
    themeToggle: $('#themeToggle'),
    focusExpandBtn: $('#focusExpandBtn'),
    focusNotesBtn: $('#focusNotesBtn'),
    addTimeTriggerBtn: $('#addTimeTriggerBtn'),
    undoSkipBtn: $('#undoSkipBtn'),
    activeTypeLabel: $('#activeTypeLabel'),
    activeBlockTitle: $('#activeBlockTitle'),
    statusDot: $('#statusDot'),
    timerKicker: $('#timerKicker'),
    timerDisplay: $('#timerDisplay'),
    timerHoursInput: $('#timerHoursInput'),
    timerHoursColon: $('#timerHoursColon'),
    timerMinutesInput: $('#timerMinutesInput'),
    timerSecondsInput: $('#timerSecondsInput'),
    timerProgress: $('#timerProgress'),
    timerElapsed: $('#timerElapsed'),
    timerEndAt: $('#timerEndAt'),
    playPauseTimerBtn: $('#playPauseTimerBtn'),
    timerPlayIcon: $('#timerPlayIcon'),
    pausedTimeActions: $('#pausedTimeActions'),
    skipBlockBtn: $('#skipBlockBtn'),
    modalBackdrop: $('#modalBackdrop'),
    blockModal: $('#blockModal'),
    blockForm: $('#blockForm'),
    deleteBlockBtn: $('#deleteBlockBtn'),
    quranModal: $('#quranModal'),
    quranSearch: $('#quranSearch'),
    quranFilter: $('#quranFilter'),
    surahGrid: $('#surahGrid'),
    dhikrModal: $('#dhikrModal'),
    notesModal: $('#notesModal'),
    noteTitleInput: $('#noteTitleInput'),
    noteBodyInput: $('#noteBodyInput'),
    notesGrid: $('#notesGrid'),
    quranAudio: $('#quranAudio'),
    adhanAudio: $('#adhanAudio'),
    reciterSelect: $('#reciterSelect'),
    surahSelect: $('#surahSelect'),
    audioPlayBtn: $('#audioPlayBtn'),
    audioPlayIcon: $('#audioPlayIcon'),
    prevSurahBtn: $('#prevSurahBtn'),
    nextSurahBtn: $('#nextSurahBtn'),
    audioSeek: $('#audioSeek'),
    audioCurrent: $('#audioCurrent'),
    audioDuration: $('#audioDuration'),
    volumeRange: $('#volumeRange'),
    cassetteDeck: $('#cassetteDeck'),
    cassetteReciterLabel: $('#cassetteReciterLabel'),
    cassetteSurahLabel: $('#cassetteSurahLabel'),
    nowPlayingTitle: $('#nowPlayingTitle'),
    prayerTimes: $('#prayerTimes'),
    nextPrayerLabel: $('#nextPrayerLabel'),
    locateBtn: $('#locateBtn'),
    adhanToggle: $('#adhanToggle'),
    stopAdhanBtn: $('#stopAdhanBtn'),
    tasbihCount: $('#tasbihCount'),
    tasbihCounter: $('#tasbihCounter'),
    tasbihResetBtn: $('#tasbihResetBtn'),
    tasbihNextBtn: $('#tasbihNextBtn'),
    dhikrCurrentLabel: $('#dhikrCurrentLabel'),
    dhikrList: $('#dhikrList'),
    morningAdhkarProgress: $('#morningAdhkarProgress'),
    eveningAdhkarProgress: $('#eveningAdhkarProgress'),
    adhkarDetail: $('#adhkarDetail'),
    adhkarBackBtn: $('#adhkarBackBtn'),
    adhkarPeriodLabel: $('#adhkarPeriodLabel'),
    adhkarDetailTitle: $('#adhkarDetailTitle'),
    adhkarItems: $('#adhkarItems'),
    completionCard: $('#completionCard'),
    completionTitle: $('#completionTitle'),
    completionArabic: $('#completionArabic'),
    completionText: $('#completionText'),
    completionSource: $('#completionSource'),
    completionContinueBtn: $('#completionContinueBtn'),
    trashDrop: $('#trashDrop'),
    toast: $('#toast')
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn('Sauvegarde locale impossible', error);
    }
  }

  function createEmberField() {
    const field = $('#emberField');
    if (!field || field.childElementCount) return;
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < 28; index += 1) {
      const ember = document.createElement('span');
      ember.className = 'ember';
      ember.style.setProperty('--x', `${Math.round(Math.random() * 100)}vw`);
      ember.style.setProperty('--size', `${(1.5 + Math.random() * 3.2).toFixed(1)}px`);
      ember.style.setProperty('--drift', `${Math.round(-70 + Math.random() * 140)}px`);
      ember.style.setProperty('--duration', `${(10 + Math.random() * 12).toFixed(1)}s`);
      ember.style.setProperty('--delay', `${(-Math.random() * 20).toFixed(1)}s`);
      fragment.appendChild(ember);
    }
    field.appendChild(fragment);
  }

  function init() {
    createEmberField();
    applyTheme();
    applyLayout();
    initDateLabel();
    initSelects();
    bindEvents();
    renderAll();
    updateAudioSource(false);
    loadPrayerTimes();
    prayerCheckTimer = window.setInterval(checkPrayerMoment, 30000);
  }

  function initDateLabel() {
    const formatted = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
    elements.todayLabel.textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }

  function applyTheme() {
    document.body.classList.toggle('light-theme', state.theme === 'light');
    elements.themeToggle.innerHTML = state.theme === 'light' ? '<span>☀</span>' : '<span>☾</span>';
  }

  function applyLayout() {
    document.documentElement.style.setProperty('--left-width', `${state.layout.left}px`);
    document.documentElement.style.setProperty('--right-width', `${state.layout.right}px`);
  }

  function initSelects() {
    elements.reciterSelect.innerHTML = RECITERS.map(r => `<option value="${r.id}">${escapeHtml(r.name)}</option>`).join('');
    elements.surahSelect.innerHTML = SURAHS.map(s => `<option value="${s.number}">${String(s.number).padStart(3,'0')} · ${escapeHtml(s.latin)}</option>`).join('');
    elements.reciterSelect.value = state.quran.reciter;
    elements.surahSelect.value = String(state.quran.surah);
    elements.volumeRange.value = String(state.quran.volume);
    elements.quranAudio.volume = Math.min(1, state.quran.volume / 100);
  }

  function bindEvents() {
    $$('.template-card').forEach(card => {
      card.addEventListener('click', () => openNewBlockModal(card.dataset.template));
      card.addEventListener('dragstart', event => {
        draggedTemplate = card.dataset.template;
        event.dataTransfer.effectAllowed = 'copy';
        event.dataTransfer.setData('text/plain', draggedTemplate);
      });
      card.addEventListener('dragend', () => { draggedTemplate = null; });
    });

    $('#newCustomBlockBtn').addEventListener('click', () => openNewBlockModal('custom'));
    elements.dropZone.addEventListener('click', () => openNewBlockModal('custom'));
    elements.dropZone.addEventListener('dragover', event => { event.preventDefault(); elements.dropZone.classList.add('is-over'); });
    elements.dropZone.addEventListener('dragleave', () => elements.dropZone.classList.remove('is-over'));
    elements.dropZone.addEventListener('drop', event => {
      event.preventDefault();
      elements.dropZone.classList.remove('is-over');
      const template = draggedTemplate || event.dataTransfer.getData('text/plain');
      if (template && TYPE_META[template]) addTemplateBlock(template);
    });

    elements.timelineStack.addEventListener('dragover', event => {
      event.preventDefault();
      elements.timelineStack.classList.add('is-over');
    });
    elements.timelineStack.addEventListener('dragleave', event => {
      if (!elements.timelineStack.contains(event.relatedTarget)) elements.timelineStack.classList.remove('is-over');
    });
    elements.timelineStack.addEventListener('drop', event => {
      event.preventDefault();
      elements.timelineStack.classList.remove('is-over');
      if (event.target.closest('.timeline-card')) return;
      const template = draggedTemplate || event.dataTransfer.getData('text/plain');
      if (template && TYPE_META[template]) addTemplateBlock(template);
      else if (draggedBlockId) moveBlockToEnd(draggedBlockId);
    });

    elements.trashDrop.addEventListener('dragover', event => {
      event.preventDefault();
      elements.trashDrop.classList.add('is-over');
    });
    elements.trashDrop.addEventListener('dragleave', () => elements.trashDrop.classList.remove('is-over'));
    elements.trashDrop.addEventListener('drop', event => {
      event.preventDefault();
      elements.trashDrop.classList.remove('is-over');
      if (!draggedBlockId) return;
      const dragged = draggedBlockId;
      toggleTrashDrop(false);
      deleteBlockById(dragged);
    });

    elements.startDayBtn.addEventListener('click', () => {
      const firstPending = state.blocks.find(block => block.status !== 'done');
      if (!firstPending) return showToast('Ajoute un bloc à ta journée.');
      startBlock(firstPending.id);
    });

    elements.clearBlocksBtn.addEventListener('click', () => {
      if (!state.blocks.length) return;
      if (!confirm('Vider toute la journée ?')) return;
      stopTimer();
      state.blocks = [];
      state.activeBlockId = null;
      saveState();
      renderAll();
    });

    elements.themeToggle.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveState();
    });

    $$('.nav-chip').forEach(btn => btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      openModal($(`#${view}Modal`));
    }));

    elements.playPauseTimerBtn.addEventListener('click', handleTimerPlayPause);
    elements.addTimeTriggerBtn.addEventListener('click', handleAddTimeTrigger);
    [elements.timerHoursInput, elements.timerMinutesInput, elements.timerSecondsInput].forEach(input => {
      input.addEventListener('focus', beginTimerSegmentEdit);
      input.addEventListener('input', handleTimerSegmentInput);
      input.addEventListener('keydown', handleTimerSegmentKeydown);
      input.addEventListener('blur', handleTimerSegmentBlur);
    });
    elements.focusNotesBtn.addEventListener('click', () => openModal(elements.notesModal));
    elements.pausedTimeActions.addEventListener('click', event => {
      const button = event.target.closest('[data-add-minutes]');
      if (!button) return;
      addPausedMinutes(Number(button.dataset.addMinutes));
    });
    elements.skipBlockBtn.addEventListener('click', requestSkipBlock);
    elements.undoSkipBtn.addEventListener('click', undoSkippedBlock);

    elements.focusExpandBtn.addEventListener('click', () => {
      if (!document.body.classList.contains('focus-mode')) enterFocusMode(true);
      else exitFocusMode();
    });

    document.addEventListener('keydown', handleEscapeHoldStart);
    document.addEventListener('keyup', handleEscapeHoldEnd);

    $$('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeModal));
    elements.modalBackdrop.addEventListener('click', closeModal);

    elements.blockForm.addEventListener('submit', saveBlockFromModal);
    elements.deleteBlockBtn.addEventListener('click', deleteEditingBlock);
    $('#intervalModeInput').addEventListener('change', event => {
      $('#intervalFields').classList.toggle('is-enabled', event.target.checked);
    });
    $$('[data-step]').forEach(btn => btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      const min = Number(input.min || 0);
      const max = Number(input.max || Infinity);
      input.value = String(Math.min(max, Math.max(min, Number(input.value) + Number(btn.dataset.step))));
    }));

    elements.reciterSelect.addEventListener('change', () => {
      state.quran.reciter = elements.reciterSelect.value;
      saveState();
      updateAudioSource(elements.quranAudio.paused === false);
    });
    elements.surahSelect.addEventListener('change', () => {
      state.quran.surah = Number(elements.surahSelect.value);
      saveState();
      updateAudioSource(elements.quranAudio.paused === false);
    });
    elements.audioPlayBtn.addEventListener('click', () => { audioUserRequested = true; toggleQuranAudio(); });
    elements.prevSurahBtn.addEventListener('click', () => { audioUserRequested = true; changeSurah(-1, true); });
    elements.nextSurahBtn.addEventListener('click', () => { audioUserRequested = true; changeSurah(1, true); });
    elements.volumeRange.addEventListener('input', () => {
      state.quran.volume = Number(elements.volumeRange.value);
      elements.quranAudio.volume = Math.min(1, state.quran.volume / 100);
      saveState();
    });
    elements.audioSeek.addEventListener('input', () => {
      if (!Number.isFinite(elements.quranAudio.duration)) return;
      elements.quranAudio.currentTime = (Number(elements.audioSeek.value) / 1000) * elements.quranAudio.duration;
    });
    elements.quranAudio.addEventListener('play', handleQuranPlay);
    elements.quranAudio.addEventListener('pause', updateAudioUi);
    elements.quranAudio.addEventListener('timeupdate', updateAudioUi);
    elements.quranAudio.addEventListener('loadedmetadata', updateAudioUi);
    elements.quranAudio.addEventListener('ended', () => {
      setSurahProgress(state.quran.surah, 'listened');
      changeSurah(1, true);
    });
    elements.quranAudio.addEventListener('error', () => { if (audioUserRequested) showToast('La récitation n’a pas pu être chargée. Vérifie la connexion.'); });

    elements.quranSearch.addEventListener('input', renderSurahGrid);
    elements.quranFilter.addEventListener('change', renderSurahGrid);

    elements.locateBtn.addEventListener('click', requestLocation);
    elements.adhanToggle.checked = state.prayer.adhan;
    elements.adhanToggle.addEventListener('change', () => {
      state.prayer.adhan = elements.adhanToggle.checked;
      if (!state.prayer.adhan) stopAdhan(false);
      saveState();
    });
    elements.stopAdhanBtn.addEventListener('click', () => stopAdhan(true));
    elements.adhanAudio.addEventListener('play', () => { elements.stopAdhanBtn.hidden = false; });
    elements.adhanAudio.addEventListener('ended', () => { elements.stopAdhanBtn.hidden = true; });

    elements.tasbihCounter.addEventListener('click', incrementDhikr);
    elements.tasbihResetBtn.addEventListener('click', resetDhikrCurrent);
    elements.tasbihNextBtn.addEventListener('click', nextDhikr);
    $$('[data-open-adhkar]').forEach(button => button.addEventListener('click', () => openAdhkarCollection(button.dataset.openAdhkar)));
    elements.adhkarBackBtn.addEventListener('click', closeAdhkarCollection);
    elements.adhkarItems.addEventListener('click', event => {
      const button = event.target.closest('[data-adhkar-item]');
      if (!button) return;
      toggleAdhkarItem(button.dataset.adhkarPeriod, button.dataset.adhkarItem);
    });

    $('#saveNoteBtn').addEventListener('click', saveNote);

    elements.completionContinueBtn.addEventListener('click', () => {
      elements.completionCard.hidden = true;
      startNextPendingBlock();
    });

    initResizeHandles();
  }

  function renderAll() {
    renderTimeline();
    renderFocusPanel();
    renderSurahGrid();
    renderDhikr();
    renderNotes();
    renderPrayerTimes();
    updateAudioLabels();
  }

  function renderTimeline() {
    const schedule = getSchedule();
    if (!state.blocks.length) {
      elements.timelineStack.innerHTML = '<div class="timeline-empty"><div><span>La journée est vide</span>Ajoute un bloc depuis la colonne de gauche.</div></div>';
    } else {
      elements.timelineStack.innerHTML = state.blocks.map((block, index) => {
        const slot = schedule[index];
        const type = TYPE_META[block.type] || TYPE_META.custom;
        const note = block.note || buildBlockSubtitle(block);
        return `
          <article class="timeline-card ${escapeAttr(block.type)} ${block.id === state.activeBlockId ? 'is-active' : ''} ${block.status === 'done' ? 'is-done' : ''}" draggable="true" data-block-id="${escapeAttr(block.id)}">
            <div class="timeline-time">
              <strong>${formatClock(slot.start)}</strong>
              <span>${formatClock(slot.end)}</span>
            </div>
            <div class="timeline-copy">
              <div class="timeline-copy-top">
                <h3>${escapeHtml(block.name)}</h3>
                <span class="type-badge">${escapeHtml(type.label)}</span>
              </div>
              <p>${escapeHtml(note)}</p>
            </div>
            <div class="timeline-card-actions">
              <button class="card-action" data-action="start" title="Démarrer">▶</button>
              <button class="card-action" data-action="edit" title="Modifier">•••</button>
            </div>
          </article>`;
      }).join('');
      bindTimelineCards();
    }

    if (schedule.length) {
      elements.dayStartTime.textContent = formatClock(schedule[0].start);
      elements.dayEndTime.textContent = formatClock(schedule[schedule.length - 1].end);
      const total = state.blocks.reduce((sum, block) => sum + getBlockDuration(block), 0);
      elements.plannedDuration.textContent = formatDuration(total);
    } else {
      elements.dayStartTime.textContent = '—';
      elements.dayEndTime.textContent = '—';
      elements.plannedDuration.textContent = '0 min';
    }
  }

  function bindTimelineCards() {
    $$('.timeline-card').forEach(card => {
      card.addEventListener('dragstart', event => {
        draggedBlockId = card.dataset.blockId;
        draggedTemplate = null;
        card.classList.add('is-dragging');
        toggleTrashDrop(true);
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', draggedBlockId);
      });
      card.addEventListener('dragend', () => {
        draggedBlockId = null;
        toggleTrashDrop(false);
        card.classList.remove('is-dragging');
        $$('.timeline-card').forEach(item => item.classList.remove('is-drop-target'));
        elements.timelineStack.classList.remove('is-over');
      });
      card.addEventListener('dragover', event => {
        event.preventDefault();
        event.stopPropagation();
        card.classList.add('is-drop-target');
      });
      card.addEventListener('dragleave', event => {
        if (!card.contains(event.relatedTarget)) card.classList.remove('is-drop-target');
      });
      card.addEventListener('drop', event => {
        event.preventDefault();
        event.stopPropagation();
        card.classList.remove('is-drop-target');
        const targetId = card.dataset.blockId;
        const template = draggedTemplate || event.dataTransfer.getData('text/plain');
        if (draggedTemplate && TYPE_META[template]) {
          insertTemplateBefore(template, targetId);
          return;
        }
        if (draggedBlockId && draggedBlockId !== targetId) reorderBefore(draggedBlockId, targetId);
      });
      card.addEventListener('click', event => {
        const action = event.target.closest('[data-action]')?.dataset.action;
        if (action === 'start') startBlock(card.dataset.blockId);
        if (action === 'edit') openEditBlockModal(card.dataset.blockId);
      });
    });
  }

  function getSchedule() {
    const start = new Date();
    start.setSeconds(0, 0);
    let cursor = new Date(start);
    return state.blocks.map(block => {
      const slotStart = new Date(cursor);
      cursor = new Date(cursor.getTime() + getBlockDuration(block) * 60000);
      return { start: slotStart, end: new Date(cursor) };
    });
  }

  function getBlockDuration(block) {
    if (block.interval) return block.cycles * block.workMinutes + Math.max(0, block.cycles - 1) * block.breakMinutes;
    return Number(block.duration) || 0;
  }

  function buildBlockSubtitle(block) {
    if (block.interval) return `${block.cycles} cycles · ${block.workMinutes}/${block.breakMinutes} min`;
    if (block.type === 'break') return `${block.duration} min de récupération`;
    if (block.type === 'free') return `${block.duration} min sans contrainte`;
    const lockLabel = block.lock === 'protected' ? 'sortie protégée' : block.lock === 'confirm' ? 'sortie confirmée' : 'sortie libre';
    return `${block.duration} min · ${lockLabel}`;
  }

  function addTemplateBlock(type) {
    const block = createBlock(type);
    state.blocks.push(block);
    saveState();
    renderTimeline();
    showToast(`${TYPE_META[type].label} ajouté.`);
  }

  function insertTemplateBefore(type, targetId) {
    const targetIndex = state.blocks.findIndex(block => block.id === targetId);
    const block = createBlock(type);
    state.blocks.splice(targetIndex < 0 ? state.blocks.length : targetIndex, 0, block);
    draggedTemplate = null;
    saveState();
    renderTimeline();
    showToast(`${TYPE_META[type].label} inséré.`);
  }

  function moveBlockToEnd(sourceId) {
    const sourceIndex = state.blocks.findIndex(block => block.id === sourceId);
    if (sourceIndex < 0 || sourceIndex === state.blocks.length - 1) return;
    const [moved] = state.blocks.splice(sourceIndex, 1);
    state.blocks.push(moved);
    saveState();
    renderTimeline();
  }

  function reorderBefore(sourceId, targetId) {
    const sourceIndex = state.blocks.findIndex(block => block.id === sourceId);
    const targetIndex = state.blocks.findIndex(block => block.id === targetId);
    if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return;
    const [moved] = state.blocks.splice(sourceIndex, 1);
    const nextTargetIndex = state.blocks.findIndex(block => block.id === targetId);
    state.blocks.splice(nextTargetIndex, 0, moved);
    saveState();
    renderTimeline();
  }

  function openNewBlockModal(type) {
    const meta = TYPE_META[type] || TYPE_META.custom;
    $('#editingBlockId').value = '';
    $('#blockModalTitle').textContent = 'Nouveau bloc';
    $('#blockNameInput').value = meta.defaultName;
    $('#blockTypeInput').value = type;
    $('#blockDurationInput').value = String(meta.duration);
    $('#intervalModeInput').checked = false;
    $('#intervalFields').classList.remove('is-enabled');
    $('#workMinutesInput').value = '25';
    $('#breakMinutesInput').value = '5';
    $('#cyclesInput').value = '2';
    $(`input[name="lockMode"][value="${type === 'deep' ? 'protected' : 'free'}"]`).checked = true;
    $('#blockNoteInput').value = '';
    elements.deleteBlockBtn.hidden = true;
    openModal(elements.blockModal);
    window.setTimeout(() => $('#blockNameInput').select(), 50);
  }

  function openEditBlockModal(id) {
    const block = state.blocks.find(item => item.id === id);
    if (!block) return;
    $('#editingBlockId').value = block.id;
    $('#blockModalTitle').textContent = 'Modifier le bloc';
    $('#blockNameInput').value = block.name;
    $('#blockTypeInput').value = block.type;
    $('#blockDurationInput').value = String(block.duration);
    $('#intervalModeInput').checked = Boolean(block.interval);
    $('#intervalFields').classList.toggle('is-enabled', Boolean(block.interval));
    $('#workMinutesInput').value = String(block.workMinutes);
    $('#breakMinutesInput').value = String(block.breakMinutes);
    $('#cyclesInput').value = String(block.cycles);
    const lockInput = $(`input[name="lockMode"][value="${block.lock}"]`);
    if (lockInput) lockInput.checked = true;
    $('#blockNoteInput').value = block.note || '';
    elements.deleteBlockBtn.hidden = false;
    openModal(elements.blockModal);
  }

  function saveBlockFromModal(event) {
    event.preventDefault();
    const id = $('#editingBlockId').value;
    const type = $('#blockTypeInput').value;
    const interval = $('#intervalModeInput').checked && !['break','free'].includes(type);
    const next = {
      id: id || cryptoRandomId(),
      name: $('#blockNameInput').value.trim() || TYPE_META[type].defaultName,
      type,
      duration: clampNumber($('#blockDurationInput').value, 5, 360),
      interval,
      workMinutes: clampNumber($('#workMinutesInput').value, 10, 180),
      breakMinutes: clampNumber($('#breakMinutesInput').value, 5, 60),
      cycles: clampNumber($('#cyclesInput').value, 1, 8),
      lock: $('input[name="lockMode"]:checked')?.value || 'free',
      note: $('#blockNoteInput').value.trim(),
      status: id ? (state.blocks.find(item => item.id === id)?.status || 'pending') : 'pending'
    };
    if (interval) next.duration = getBlockDuration(next);
    if (id) {
      const index = state.blocks.findIndex(item => item.id === id);
      if (index >= 0) state.blocks[index] = next;
    } else {
      state.blocks.push(next);
    }
    saveState();
    closeModal();
    renderTimeline();
    showToast('Bloc enregistré.');
  }

  function deleteEditingBlock() {
    const id = $('#editingBlockId').value;
    if (!id) return;
    closeModal();
    deleteBlockById(id);
  }

  function startBlock(id, options = {}) {
    const block = state.blocks.find(item => item.id === id);
    if (!options.preserveSkip) skipCheckpoint = null;
    if (!block) return;
    if (timer.blockId && timer.blockId !== id) stopTimer();

    state.blocks.forEach(item => {
      if (item.status === 'active') item.status = 'pending';
    });
    block.status = 'active';
    state.activeBlockId = id;
    timer.blockId = id;
    timer.phaseIndex = 0;
    timer.phases = buildTimerPhases(block);
    loadTimerPhase(0);
    saveState();
    renderTimeline();
    renderFocusPanel();
    if (block.type === 'deep') enterFocusMode(true);
    startTimerInterval();
    showToast('Bismillah. Le bloc commence.');
  }

  function buildTimerPhases(block) {
    if (!block.interval) return [{ kind: block.type === 'break' ? 'break' : block.type === 'free' ? 'free' : 'work', minutes: block.duration }];
    const phases = [];
    for (let i = 0; i < block.cycles; i += 1) {
      phases.push({ kind: 'work', minutes: block.workMinutes, label: `Cycle ${i + 1}/${block.cycles}` });
      if (i < block.cycles - 1) phases.push({ kind: 'break', minutes: block.breakMinutes, label: 'Pause du cycle' });
    }
    return phases;
  }

  function loadTimerPhase(index) {
    const phase = timer.phases[index];
    if (!phase) return finishBlock();
    timer.phaseIndex = index;
    timer.totalSeconds = phase.minutes * 60;
    timer.remainingSeconds = timer.totalSeconds;
    timer.isRunning = false;
    renderFocusPanel();
  }

  function startTimerInterval() {
    if (!timer.blockId || timer.isRunning) return;
    timer.isRunning = true;
    if (timer.intervalId) clearInterval(timer.intervalId);
    timer.intervalId = window.setInterval(timerTick, 1000);
    renderFocusPanel();
  }

  function pauseTimerInterval() {
    timer.isRunning = false;
    if (timer.intervalId) clearInterval(timer.intervalId);
    timer.intervalId = null;
    renderFocusPanel();
  }

  function stopTimer() {
    pauseTimerInterval();
    timer = { intervalId: null, isRunning: false, totalSeconds: 0, remainingSeconds: 0, phaseIndex: 0, phases: [], blockId: null, quranWasPlaying: false };
  }

  function timerTick() {
    if (!timer.isRunning) return;
    timer.remainingSeconds = Math.max(0, timer.remainingSeconds - 1);
    renderTimer();
    if (timer.remainingSeconds <= 0) finishTimerPhase();
  }

  function finishTimerPhase() {
    pauseTimerInterval();
    const current = timer.phases[timer.phaseIndex];
    const next = timer.phases[timer.phaseIndex + 1];
    if (next) {
      if (current.kind === 'work' && next.kind === 'break') {
        timer.quranWasPlaying = !elements.quranAudio.paused;
        fadeQuranTo(0, 2500, true);
      }
      if (current.kind === 'break' && next.kind === 'work' && timer.quranWasPlaying) {
        window.setTimeout(() => {
          elements.quranAudio.play().catch(() => {});
          fadeQuranTo(state.quran.volume / 100, 1500, false);
        }, 300);
      }
      loadTimerPhase(timer.phaseIndex + 1);
      startTimerInterval();
      showToast(next.kind === 'break' ? 'Pause du cycle.' : 'Reprise du travail.');
      return;
    }
    finishBlock();
  }

  function finishBlock() {
    const block = state.blocks.find(item => item.id === timer.blockId);
    if (!block) return;
    skipCheckpoint = null;
    block.status = 'done';
    state.activeBlockId = null;
    fadeQuranTo(0, 2200, true);
    stopTimer();
    saveState();
    renderAll();
    const ending = DUA_ENDINGS[Math.floor(Math.random() * DUA_ENDINGS.length)];
    elements.completionTitle.textContent = ending.title;
    elements.completionArabic.textContent = ending.arabic;
    elements.completionText.textContent = ending.text;
    elements.completionSource.textContent = ending.source;
    elements.completionCard.hidden = false;
    window.setTimeout(() => {
      if (!elements.completionCard.hidden) {
        elements.completionCard.hidden = true;
        startNextPendingBlock();
      }
    }, 7500);
  }

  function startNextPendingBlock() {
    const next = state.blocks.find(block => block.status !== 'done');
    if (next) startBlock(next.id);
    else {
      exitFocusMode();
      showToast('Journée terminée. Alhamdulillah.');
    }
  }

  function handleAddTimeTrigger() {
    if (!timer.blockId) return showToast('Démarre d’abord un bloc.');
    addTimerMinutes(5);
  }

  function addPausedMinutes(minutes) {
    if (!timer.blockId || timer.isRunning) return;
    addTimerMinutes(minutes);
  }

  function addTimerMinutes(minutes) {
    const amount = Math.max(1, Number(minutes) || 0);
    timer.remainingSeconds += amount * 60;
    timer.totalSeconds += amount * 60;
    renderTimer();
    showToast(`+${amount} min ajoutée${amount > 1 ? 's' : ''}.`);
  }

  function beginTimerSegmentEdit(event) {
    if (!timer.blockId) {
      event.currentTarget.blur();
      showToast('Démarre d’abord un bloc.');
      return;
    }
    if (!timerEditActive) timerEditOriginal = timer.remainingSeconds;
    timerEditActive = true;
    elements.timerDisplay.classList.add('is-editing');
    requestAnimationFrame(() => event.currentTarget.select());
  }

  function handleTimerSegmentInput(event) {
    const input = event.currentTarget;
    input.value = input.value.replace(/\D/g, '').slice(0, input === elements.timerHoursInput ? 3 : 4);
    updateTimerSegmentWidth(input);
  }

  function handleTimerSegmentKeydown(event) {
    if (!timerEditActive) return;
    const inputs = visibleTimerInputs();
    const index = inputs.indexOf(event.currentTarget);

    if (event.key === 'Enter') {
      event.preventDefault();
      commitTimerSegmentEdit();
      event.currentTarget.blur();
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      restoreTimerSegmentEdit();
      event.currentTarget.blur();
      return;
    }
    if (event.key === ':') {
      event.preventDefault();
      const next = inputs[index + 1];
      if (next) next.focus();
      return;
    }
    if (event.key === 'ArrowRight' && event.currentTarget.selectionStart === event.currentTarget.value.length) {
      const next = inputs[index + 1];
      if (next) {
        event.preventDefault();
        next.focus();
      }
    }
    if (event.key === 'ArrowLeft' && event.currentTarget.selectionStart === 0) {
      const previous = inputs[index - 1];
      if (previous) {
        event.preventDefault();
        previous.focus();
      }
    }
  }

  function handleTimerSegmentBlur() {
    window.setTimeout(() => {
      if (!timerEditActive || elements.timerDisplay.contains(document.activeElement)) return;
      commitTimerSegmentEdit();
    }, 0);
  }

  function visibleTimerInputs() {
    return [elements.timerHoursInput, elements.timerMinutesInput, elements.timerSecondsInput].filter(input => !input.hidden);
  }

  function commitTimerSegmentEdit() {
    if (!timerEditActive) return;
    const hours = elements.timerHoursInput.hidden ? 0 : Number(elements.timerHoursInput.value || 0);
    const minutes = Number(elements.timerMinutesInput.value || 0);
    const seconds = Number(elements.timerSecondsInput.value || 0);
    const parsed = Math.max(1, hours * 3600 + minutes * 60 + seconds);
    const elapsed = Math.max(0, timer.totalSeconds - timer.remainingSeconds);
    timer.remainingSeconds = parsed;
    timer.totalSeconds = elapsed + parsed;
    timerEditActive = false;
    timerEditOriginal = null;
    elements.timerDisplay.classList.remove('is-editing');
    renderTimer();
    showToast(`Temps restant réglé sur ${formatSeconds(parsed)}.`);
  }

  function restoreTimerSegmentEdit() {
    if (!timerEditActive) return;
    if (timerEditOriginal !== null) timer.remainingSeconds = timerEditOriginal;
    timerEditActive = false;
    timerEditOriginal = null;
    elements.timerDisplay.classList.remove('is-editing');
    renderTimer();
  }

  function closeTimerEdit() {
    timerEditActive = false;
    timerEditOriginal = null;
    elements.timerDisplay.classList.remove('is-editing');
  }

  function renderTimerSegments(totalSeconds) {
    if (timerEditActive) return;
    const remaining = Math.max(0, Math.floor(totalSeconds || 0));
    const hasHours = remaining >= 3600;
    const hours = Math.floor(remaining / 3600);
    const minutes = hasHours ? Math.floor((remaining % 3600) / 60) : Math.floor(remaining / 60);
    const seconds = remaining % 60;

    elements.timerHoursInput.hidden = !hasHours;
    elements.timerHoursColon.hidden = !hasHours;
    elements.timerHoursInput.value = String(hours).padStart(2, '0');
    elements.timerMinutesInput.value = String(minutes).padStart(2, '0');
    elements.timerSecondsInput.value = String(seconds).padStart(2, '0');
    [elements.timerHoursInput, elements.timerMinutesInput, elements.timerSecondsInput].forEach(updateTimerSegmentWidth);
    elements.timerDisplay.classList.toggle('has-hours', hasHours);
  }

  function updateTimerSegmentWidth(input) {
    if (!input) return;
    input.style.setProperty('--digits', String(Math.max(2, input.value.length || 2)));
  }

  function toggleTrashDrop(show) {
    if (!elements.trashDrop) return;
    elements.trashDrop.classList.toggle('is-visible', Boolean(show));
    if (!show) elements.trashDrop.classList.remove('is-over');
  }

  function deleteBlockById(id) {
    const block = state.blocks.find(item => item.id === id);
    if (!block) return;
    if (state.activeBlockId === id) stopTimer();
    state.blocks = state.blocks.filter(item => item.id !== id);
    if (skipCheckpoint?.blockId === id) skipCheckpoint = null;
    if (state.activeBlockId === id) state.activeBlockId = null;
    saveState();
    renderAll();
    showToast(`Bloc « ${block.name} » supprimé.`);
  }

  function handleTimerPlayPause() {
    if (!timer.blockId) {
      const first = state.blocks.find(block => block.status !== 'done');
      if (first) startBlock(first.id);
      else showToast('Ajoute un bloc à ta journée.');
      return;
    }
    const phase = timer.phases[timer.phaseIndex];
    const active = state.blocks.find(block => block.id === timer.blockId);
    const nonPausable = phase?.kind === 'break' || phase?.kind === 'free' || active?.type === 'break' || active?.type === 'free';
    if (nonPausable && timer.isRunning) {
      showToast('Cette phase continue sans mise en pause.');
      return;
    }
    timer.isRunning ? pauseTimerInterval() : startTimerInterval();
  }

  function requestSkipBlock() {
    const block = state.blocks.find(item => item.id === timer.blockId);
    if (!block) return showToast('Aucun bloc en cours.');
    const currentIndex = state.blocks.findIndex(item => item.id === block.id);
    const next = state.blocks.slice(currentIndex + 1).find(item => item.status !== 'done');
    if (!next) return showToast('Il n’y a pas de bloc suivant.');

    skipCheckpoint = {
      blockId: block.id,
      phaseIndex: timer.phaseIndex,
      phases: structuredCloneSafe(timer.phases),
      totalSeconds: timer.totalSeconds,
      remainingSeconds: timer.remainingSeconds,
      wasRunning: timer.isRunning,
      wasFocusMode: document.body.classList.contains('focus-mode'),
      quranWasPlaying: timer.quranWasPlaying
    };

    pauseTimerInterval();
    block.status = 'pending';
    state.activeBlockId = null;
    timer = { intervalId: null, isRunning: false, totalSeconds: 0, remainingSeconds: 0, phaseIndex: 0, phases: [], blockId: null, quranWasPlaying: false };
    saveState();
    renderTimeline();
    startBlock(next.id, { preserveSkip: true });
    showToast('Bloc suivant lancé. Le bouton « Revenir » restaure le chrono précédent.');
  }

  function undoSkippedBlock() {
    if (!skipCheckpoint) return;
    const checkpoint = skipCheckpoint;
    const current = state.blocks.find(item => item.id === timer.blockId);
    const previous = state.blocks.find(item => item.id === checkpoint.blockId);
    if (!previous) {
      skipCheckpoint = null;
      renderFocusPanel();
      return;
    }

    pauseTimerInterval();
    if (current?.status === 'active') current.status = 'pending';
    previous.status = 'active';
    state.activeBlockId = previous.id;
    timer = {
      intervalId: null,
      isRunning: false,
      totalSeconds: checkpoint.totalSeconds,
      remainingSeconds: checkpoint.remainingSeconds,
      phaseIndex: checkpoint.phaseIndex,
      phases: structuredCloneSafe(checkpoint.phases),
      blockId: previous.id,
      quranWasPlaying: checkpoint.quranWasPlaying
    };
    skipCheckpoint = null;
    saveState();
    renderAll();
    if (checkpoint.wasRunning) startTimerInterval();
    if (checkpoint.wasFocusMode || previous.type === 'deep') enterFocusMode(false);
    else exitFocusMode();
    showToast('Retour au bloc précédent, exactement au même moment.');
  }

  function renderFocusPanel() {
    const active = state.blocks.find(block => block.id === state.activeBlockId);
    if (!active) {
      elements.activeTypeLabel.textContent = 'Prêt à commencer';
      elements.activeBlockTitle.textContent = state.blocks.length ? 'Choisis un bloc dans ta journée' : 'Ajoute un premier bloc';
      elements.statusDot.classList.remove('is-active');
      elements.timerKicker.textContent = 'بِسْمِ اللهِ';
      elements.playPauseTimerBtn.hidden = false;
      setControlGlyph(elements.timerPlayIcon, false);
      closeTimerEdit();
      renderTimerSegments(0);
      elements.pausedTimeActions.hidden = true;
      elements.addTimeTriggerBtn.classList.remove('is-ready');
      elements.addTimeTriggerBtn.disabled = false;
      elements.timerProgress.style.width = '0%';
      elements.timerElapsed.textContent = '0 min écoulée';
      elements.timerEndAt.textContent = '—';
      elements.undoSkipBtn.hidden = !skipCheckpoint;
      document.body.classList.remove('deep-focus');
      return;
    }
    const phase = timer.phases[timer.phaseIndex];
    const phaseLabel = phase?.label || (phase?.kind === 'break' ? 'Pause' : TYPE_META[active.type]?.label || 'Bloc');
    elements.activeTypeLabel.textContent = phaseLabel;
    elements.activeBlockTitle.textContent = active.name;
    elements.statusDot.classList.add('is-active');
    elements.timerKicker.textContent = phase?.kind === 'break' ? 'استراحة' : phase?.kind === 'free' ? '' : 'بِسْمِ اللهِ';
    elements.undoSkipBtn.hidden = !skipCheckpoint;
    if (document.body.classList.contains('focus-mode')) document.body.classList.toggle('deep-focus', active.type === 'deep');
    renderTimer();
  }

  function renderTimer() {
    const active = state.blocks.find(block => block.id === timer.blockId);
    const phase = timer.phases[timer.phaseIndex];
    const remaining = Math.max(0, timer.remainingSeconds || 0);
    renderTimerSegments(remaining);
    const progress = timer.totalSeconds ? ((timer.totalSeconds - remaining) / timer.totalSeconds) * 100 : 0;
    elements.timerProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    const elapsedMinutes = Math.floor((timer.totalSeconds - remaining) / 60);
    elements.timerElapsed.textContent = `${elapsedMinutes} min écoulée${elapsedMinutes > 1 ? 's' : ''}`;
    const end = new Date(Date.now() + remaining * 1000);
    elements.timerEndAt.textContent = timer.blockId ? `fin à ${formatClock(end)}` : '—';
    const nonPausable = phase?.kind === 'break' || phase?.kind === 'free' || active?.type === 'break' || active?.type === 'free';
    elements.playPauseTimerBtn.hidden = Boolean(nonPausable && timer.isRunning);
    elements.pausedTimeActions.hidden = Boolean(timer.isRunning || nonPausable || !timer.blockId);
    elements.addTimeTriggerBtn.classList.toggle('is-ready', Boolean(timer.blockId));
    elements.addTimeTriggerBtn.disabled = !timer.blockId;
    setControlGlyph(elements.timerPlayIcon, timer.isRunning);
  }

  function enterFocusMode(requestNative = false) {
    const active = state.blocks.find(block => block.id === state.activeBlockId);
    document.body.classList.add('focus-mode');
    document.body.classList.toggle('deep-focus', active?.type === 'deep');
    elements.focusExpandBtn.textContent = '×';
    elements.focusExpandBtn.title = 'Quitter le plein écran';
    if (requestNative && document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }

  function exitFocusMode() {
    document.body.classList.remove('focus-mode', 'deep-focus', 'escape-holding');
    document.body.style.removeProperty('--escape-progress');
    elements.focusExpandBtn.textContent = '⛶';
    elements.focusExpandBtn.title = 'Agrandir la partie droite';
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  }

  function handleEscapeHoldStart(event) {
    if (timerEditActive || elements.timerDisplay.contains(document.activeElement)) return;
    if (event.key !== 'Escape' || !document.body.classList.contains('focus-mode')) return;
    const active = state.blocks.find(block => block.id === state.activeBlockId);
    if (active?.type !== 'deep') {
      exitFocusMode();
      return;
    }
    if (escapeHoldStart) return;
    escapeHoldStart = performance.now();
    document.body.classList.add('escape-holding');
    const frame = now => {
      if (!escapeHoldStart) return;
      const progress = Math.min(1, (now - escapeHoldStart) / 1500);
      document.body.style.setProperty('--escape-progress', `${progress * 100}%`);
      if (progress >= 1) {
        handleEscapeHoldEnd();
        exitFocusMode();
        return;
      }
      escapeFrame = requestAnimationFrame(frame);
    };
    escapeFrame = requestAnimationFrame(frame);
  }

  function handleEscapeHoldEnd(event) {
    if (event && event.key !== 'Escape') return;
    escapeHoldStart = 0;
    document.body.classList.remove('escape-holding');
    document.body.style.removeProperty('--escape-progress');
    if (escapeFrame) cancelAnimationFrame(escapeFrame);
    escapeFrame = null;
  }

  function setControlGlyph(element, isPausedIcon) {
    if (!element) return;
    element.classList.toggle('is-play', !isPausedIcon);
    element.classList.toggle('is-pause', isPausedIcon);
  }

  function updateAudioSource(autoplay) {
    const reciter = RECITERS.find(item => item.id === state.quran.reciter) || RECITERS[0];
    const currentTime = 0;
    elements.quranAudio.src = `${reciter.base}${String(state.quran.surah).padStart(3, '0')}.mp3`;
    elements.quranAudio.currentTime = currentTime;
    updateAudioLabels();
    updateAudioUi();
    if (autoplay) elements.quranAudio.play().catch(() => showToast('Appuie sur lecture pour reprendre.'));
  }

  function toggleQuranAudio() {
    if (elements.quranAudio.paused) {
      elements.quranAudio.play().catch(() => showToast('Lecture bloquée par le navigateur. Réessaie.'));
    } else {
      elements.quranAudio.pause();
    }
  }

  function handleQuranPlay() {
    const current = state.quran.progress[state.quran.surah];
    if (!current || current === 'none') setSurahProgress(state.quran.surah, 'progress');
    updateAudioUi();
  }

  function updateAudioUi() {
    const audio = elements.quranAudio;
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    const current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    elements.audioCurrent.textContent = formatMediaTime(current);
    elements.audioDuration.textContent = formatMediaTime(duration);
    elements.audioSeek.value = duration ? String(Math.round((current / duration) * 1000)) : '0';
    setControlGlyph(elements.audioPlayIcon, !audio.paused);
    elements.cassetteDeck.classList.toggle('is-playing', !audio.paused);
  }

  function updateAudioLabels() {
    const reciter = RECITERS.find(item => item.id === state.quran.reciter) || RECITERS[0];
    const surah = SURAHS[state.quran.surah - 1] || SURAHS[0];
    elements.cassetteReciterLabel.textContent = reciter.short;
    elements.cassetteSurahLabel.textContent = `سورة ${surah.arabic}`;
    elements.nowPlayingTitle.textContent = surah.latin;
    elements.reciterSelect.value = reciter.id;
    elements.surahSelect.value = String(surah.number);
  }

  function changeSurah(delta, autoplay = false) {
    state.quran.surah = ((state.quran.surah - 1 + delta + 114) % 114) + 1;
    saveState();
    updateAudioSource(autoplay);
    renderSurahGrid();
  }

  function setSurahProgress(number, status) {
    state.quran.progress[number] = status;
    saveState();
    renderSurahGrid();
  }

  function renderSurahGrid() {
    const query = (elements.quranSearch?.value || '').trim().toLowerCase();
    const filter = elements.quranFilter?.value || 'all';
    const statuses = { none: 'Jamais', progress: 'En cours', read: 'Lue', listened: 'Écoutée' };
    const filtered = SURAHS.filter(surah => {
      const status = state.quran.progress[surah.number] || 'none';
      const matchesFilter = filter === 'all' || status === filter;
      const matchesQuery = !query || surah.latin.toLowerCase().includes(query) || surah.arabic.includes(query) || String(surah.number) === query;
      return matchesFilter && matchesQuery;
    });
    elements.surahGrid.innerHTML = filtered.map(surah => {
      const status = state.quran.progress[surah.number] || 'none';
      return `
        <button class="surah-card" data-surah="${surah.number}">
          <span class="surah-number">${String(surah.number).padStart(3,'0')}</span>
          <span class="surah-copy"><strong>${escapeHtml(surah.latin)}</strong><span>${escapeHtml(surah.arabic)}</span></span>
          <span class="surah-status ${status}">${statuses[status]}</span>
        </button>`;
    }).join('') || '<div class="timeline-empty"><div>Aucune sourate trouvée.</div></div>';
    $$('.surah-card').forEach(card => card.addEventListener('click', event => {
      const number = Number(card.dataset.surah);
      const statusButton = event.target.closest('.surah-status');
      if (statusButton) {
        cycleSurahStatus(number);
        return;
      }
      state.quran.surah = number;
      audioUserRequested = true;
      saveState();
      updateAudioSource(true);
      setSurahProgress(number, state.quran.progress[number] || 'progress');
      closeModal();
    }));
  }

  function cycleSurahStatus(number) {
    const order = ['none','progress','read','listened'];
    const current = state.quran.progress[number] || 'none';
    const next = order[(order.indexOf(current) + 1) % order.length];
    setSurahProgress(number, next);
  }

  function fadeQuranTo(target, duration = 1500, pauseAtEnd = false) {
    const audio = elements.quranAudio;
    prayerFadeToken += 1;
    const token = prayerFadeToken;
    const start = audio.volume;
    const started = performance.now();
    const tick = now => {
      if (token !== prayerFadeToken) return;
      const p = Math.min(1, (now - started) / duration);
      audio.volume = Math.max(0, Math.min(1, start + (target - start) * p));
      if (p < 1) requestAnimationFrame(tick);
      else if (pauseAtEnd && target === 0) {
        audio.pause();
        audio.volume = Math.min(1, state.quran.volume / 100);
      }
    };
    requestAnimationFrame(tick);
  }

  async function loadPrayerTimes() {
    try {
      const timestamp = Math.floor(Date.now() / 1000);
      const url = `https://api.aladhan.com/v1/timings/${timestamp}?latitude=${encodeURIComponent(state.prayer.lat)}&longitude=${encodeURIComponent(state.prayer.lon)}&method=3`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Réponse invalide');
      const data = await response.json();
      const timings = data?.data?.timings || {};
      state.prayer.times = {
        Fajr: stripTime(timings.Fajr),
        Dhuhr: stripTime(timings.Dhuhr),
        Asr: stripTime(timings.Asr),
        Maghrib: stripTime(timings.Maghrib),
        Isha: stripTime(timings.Isha)
      };
      saveState();
      renderPrayerTimes();
    } catch (error) {
      console.warn('Horaires distants indisponibles, calcul local utilisé', error);
      state.prayer.times = calculatePrayerTimesLocally(state.prayer.lat, state.prayer.lon, new Date());
      saveState();
      renderPrayerTimes();
    }
  }

  function calculatePrayerTimesLocally(latitude, longitude, date) {
    const radians = degrees => degrees * Math.PI / 180;
    const degrees = radiansValue => radiansValue * 180 / Math.PI;
    const start = Date.UTC(date.getFullYear(), 0, 0);
    const diff = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - start;
    const dayOfYear = Math.floor(diff / 86400000);
    const gamma = (2 * Math.PI / 365) * (dayOfYear - 1 + ((12 - 12) / 24));
    const equationOfTime = 229.18 * (
      0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma)
      - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma)
    );
    const declination = 0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma)
      - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma)
      - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);
    const timezoneMinutes = -date.getTimezoneOffset();
    const solarNoon = 720 - 4 * longitude - equationOfTime + timezoneMinutes;

    const hourAngle = altitude => {
      const lat = radians(latitude);
      const alt = radians(altitude);
      const cosine = (Math.sin(alt) - Math.sin(lat) * Math.sin(declination)) / (Math.cos(lat) * Math.cos(declination));
      return degrees(Math.acos(Math.min(1, Math.max(-1, cosine))));
    };

    const asrAltitude = degrees(Math.atan(1 / (1 + Math.tan(Math.abs(radians(latitude) - declination)))));
    const toClock = minutes => {
      let normalized = Math.round(minutes) % 1440;
      if (normalized < 0) normalized += 1440;
      const hours = Math.floor(normalized / 60);
      const mins = normalized % 60;
      return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
    };

    return {
      Fajr: toClock(solarNoon - hourAngle(-18) * 4),
      Dhuhr: toClock(solarNoon + 2),
      Asr: toClock(solarNoon + hourAngle(asrAltitude) * 4),
      Maghrib: toClock(solarNoon + hourAngle(-0.833) * 4),
      Isha: toClock(solarNoon + hourAngle(-17) * 4)
    };
  }

  function renderPrayerTimes() {
    const names = { Fajr: 'Fajr', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha' };
    const next = getNextPrayer();
    elements.prayerTimes.innerHTML = Object.keys(names).map(key => `
      <div class="prayer-time ${next?.name === key ? 'is-next' : ''}">
        <span>${names[key]}</span>
        <strong>${state.prayer.times[key] || '—'}</strong>
      </div>`).join('');
    if (next) elements.nextPrayerLabel.textContent = `${next.name} à ${next.time}`;
    else elements.nextPrayerLabel.textContent = state.prayer.city ? state.prayer.city : 'Horaires indisponibles';
  }

  function getNextPrayer() {
    const current = new Date();
    const nowMinutes = current.getHours() * 60 + current.getMinutes();
    const entries = Object.entries(state.prayer.times || {}).map(([name,time]) => ({ name, time, minutes: timeToMinutes(time) })).filter(item => Number.isFinite(item.minutes));
    return entries.find(item => item.minutes >= nowMinutes) || entries[0] || null;
  }

  function checkPrayerMoment() {
    if (!state.prayer.adhan) return;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    const prayer = Object.entries(state.prayer.times || {}).find(([,time]) => time === hhmm);
    if (!prayer) return;
    const token = `${TODAY_KEY}-${prayer[0]}`;
    if (state.prayer.triggered.includes(token)) return;
    state.prayer.triggered.push(token);
    state.prayer.triggered = state.prayer.triggered.slice(-10);
    saveState();
    pauseForPrayer(prayer[0]);
  }

  function pauseForPrayer(name) {
    const resumeTimer = timer.isRunning;
    if (resumeTimer) pauseTimerInterval();
    const resumeQuran = !elements.quranAudio.paused;
    fadeQuranTo(0, 3000, true);
    window.setTimeout(() => {
      playAdhan().finally(() => {
        showToast(`${name} · prends le temps de prier.`);
        if (resumeTimer) showToast('Le chrono reste en pause jusqu’à ta reprise.');
        if (resumeQuran) timer.quranWasPlaying = true;
      });
    }, 3200);
  }

  function playAdhan() {
    if (adhanFadeFrame) cancelAnimationFrame(adhanFadeFrame);
    elements.adhanAudio.currentTime = 0;
    elements.adhanAudio.volume = 0;
    elements.stopAdhanBtn.hidden = false;
    return elements.adhanAudio.play().then(() => {
      fadeAdhanIn(0.68, 1800);
      showToast('Adhan du Maghreb.');
    }).catch(() => {
      elements.stopAdhanBtn.hidden = true;
      showToast('L’adhan n’a pas pu être lu. Vérifie la connexion.');
    });
  }

  function fadeAdhanIn(targetVolume, duration) {
    const startedAt = performance.now();
    const animate = now => {
      const progress = Math.min(1, (now - startedAt) / duration);
      elements.adhanAudio.volume = Math.min(1, targetVolume * progress);
      if (progress < 1 && !elements.adhanAudio.paused) adhanFadeFrame = requestAnimationFrame(animate);
      else adhanFadeFrame = null;
    };
    adhanFadeFrame = requestAnimationFrame(animate);
  }

  function stopAdhan(showMessage = true) {
    if (adhanFadeFrame) cancelAnimationFrame(adhanFadeFrame);
    adhanFadeFrame = null;
    elements.adhanAudio.pause();
    elements.adhanAudio.currentTime = 0;
    elements.stopAdhanBtn.hidden = true;
    if (showMessage) showToast('Adhan arrêté.');
  }

  function requestLocation() {
    if (!navigator.geolocation) return showToast('La géolocalisation n’est pas disponible.');
    elements.nextPrayerLabel.textContent = 'Localisation…';
    navigator.geolocation.getCurrentPosition(async position => {
      state.prayer.lat = position.coords.latitude;
      state.prayer.lon = position.coords.longitude;
      state.prayer.city = 'Position actuelle';
      saveState();
      await loadPrayerTimes();
      showToast('Horaires mis à jour.');
    }, () => {
      showToast('Autorisation refusée. Les horaires enregistrés sont conservés.');
      renderPrayerTimes();
    }, { enableHighAccuracy: false, timeout: 10000 });
  }

  function renderDhikr() {
    const labels = [
      { title: 'Istighfar', arabic: 'أستغفر الله', target: 100 },
      { title: 'Salawat', arabic: 'اللهم صل وسلم على نبينا محمد', target: 100 },
      { title: 'Tasbih', arabic: 'سبحان الله وبحمده', target: 100 }
    ];
    const current = labels[state.dhikr.index] || labels[0];
    elements.dhikrCurrentLabel.textContent = current.title;
    elements.tasbihCount.textContent = String(state.dhikr.counts[state.dhikr.index] || 0);
    elements.dhikrList.innerHTML = labels.map((item,index) => `
      <div class="dhikr-row">
        <div><strong>${item.title}</strong><span>${item.arabic}</span></div>
        <div class="dhikr-progress">${Math.min(item.target,state.dhikr.counts[index] || 0)} / ${item.target}</div>
      </div>`).join('');
    state.dhikr.adhkarProgress = state.dhikr.adhkarProgress || { morning: {}, evening: {} };
    elements.morningAdhkarProgress.textContent = formatAdhkarProgress('morning');
    elements.eveningAdhkarProgress.textContent = formatAdhkarProgress('evening');
  }

  function formatAdhkarProgress(period) {
    const collection = ADHKAR_COLLECTIONS[period];
    const progress = state.dhikr.adhkarProgress?.[period] || {};
    const done = collection.items.filter(item => progress[item.id]).length;
    return done ? `${done}/${collection.items.length} lus` : 'Ouvrir la liste';
  }

  function openAdhkarCollection(period) {
    const collection = ADHKAR_COLLECTIONS[period];
    if (!collection) return;
    elements.dhikrModal.classList.add('showing-adhkar');
    elements.adhkarDetail.hidden = false;
    elements.adhkarPeriodLabel.textContent = collection.period;
    elements.adhkarDetailTitle.textContent = collection.title;
    renderAdhkarItems(period);
    elements.dhikrModal.scrollTop = 0;
  }

  function closeAdhkarCollection() {
    elements.dhikrModal.classList.remove('showing-adhkar');
    elements.adhkarDetail.hidden = true;
    renderDhikr();
  }

  function renderAdhkarItems(period) {
    const collection = ADHKAR_COLLECTIONS[period];
    if (!collection) return;
    state.dhikr.adhkarProgress = state.dhikr.adhkarProgress || { morning: {}, evening: {} };
    const progress = state.dhikr.adhkarProgress[period] || {};
    elements.adhkarItems.innerHTML = collection.items.map((item, index) => `
      <article class="adhkar-item ${progress[item.id] ? 'is-done' : ''}">
        <div class="adhkar-item-top">
          <span class="adhkar-index">${String(index + 1).padStart(2, '0')}</span>
          <span class="adhkar-repeat">${item.repetitions}×</span>
        </div>
        <p class="adhkar-arabic" lang="ar" dir="rtl">${escapeHtml(item.arabic)}</p>
        <p class="adhkar-translation">${escapeHtml(item.translation)}</p>
        <div class="adhkar-item-foot">
          <small>${escapeHtml(item.source)}</small>
          <button type="button" data-adhkar-period="${period}" data-adhkar-item="${escapeAttr(item.id)}">${progress[item.id] ? '✓ Lu' : 'Marquer comme lu'}</button>
        </div>
      </article>`).join('');
  }

  function toggleAdhkarItem(period, itemId) {
    state.dhikr.adhkarProgress = state.dhikr.adhkarProgress || { morning: {}, evening: {} };
    state.dhikr.adhkarProgress[period] = state.dhikr.adhkarProgress[period] || {};
    state.dhikr.adhkarProgress[period][itemId] = !state.dhikr.adhkarProgress[period][itemId];
    saveState();
    renderAdhkarItems(period);
  }

  function incrementDhikr() {
    state.dhikr.counts[state.dhikr.index] = (state.dhikr.counts[state.dhikr.index] || 0) + 1;
    if (navigator.vibrate) navigator.vibrate(12);
    saveState();
    renderDhikr();
  }

  function resetDhikrCurrent() {
    state.dhikr.counts[state.dhikr.index] = 0;
    saveState();
    renderDhikr();
  }

  function nextDhikr() {
    state.dhikr.index = (state.dhikr.index + 1) % 3;
    saveState();
    renderDhikr();
  }

  function saveNote() {
    const title = elements.noteTitleInput.value.trim();
    const body = elements.noteBodyInput.value.trim();
    if (!title && !body) return showToast('Écris quelque chose avant d’enregistrer.');
    state.notes.unshift({ id: cryptoRandomId(), title: title || 'Note sans titre', body, createdAt: new Date().toISOString() });
    elements.noteTitleInput.value = '';
    elements.noteBodyInput.value = '';
    saveState();
    renderNotes();
  }

  function renderNotes() {
    elements.notesGrid.innerHTML = state.notes.length ? state.notes.map(note => `
      <article class="note-card">
        <button class="note-delete" data-note-delete="${escapeAttr(note.id)}" title="Supprimer">×</button>
        <h3>${escapeHtml(note.title)}</h3>
        <p>${escapeHtml(note.body)}</p>
        <time>${formatNoteDate(note.createdAt)}</time>
      </article>`).join('') : '<div class="timeline-empty"><div><span>Aucune note</span>Ton carnet reste disponible toute la journée.</div></div>';
    $$('[data-note-delete]').forEach(btn => btn.addEventListener('click', () => {
      state.notes = state.notes.filter(note => note.id !== btn.dataset.noteDelete);
      saveState();
      renderNotes();
    }));
  }

  function openModal(modal) {
    if (!modal) return;
    if (activeModal) activeModal.hidden = true;
    activeModal = modal;
    modal.hidden = false;
    elements.modalBackdrop.hidden = false;
    if (modal === elements.quranModal) renderSurahGrid();
    if (modal === elements.dhikrModal) { closeAdhkarCollection(); renderDhikr(); }
    if (modal === elements.notesModal) renderNotes();
  }

  function closeModal() {
    if (activeModal === elements.dhikrModal) closeAdhkarCollection();
    if (activeModal) activeModal.hidden = true;
    elements.modalBackdrop.hidden = true;
    activeModal = null;
  }

  function initResizeHandles() {
    $$('.resize-handle').forEach(handle => {
      handle.addEventListener('pointerdown', event => {
        handle.classList.add('is-dragging');
        handle.setPointerCapture(event.pointerId);
        const side = handle.dataset.resize;
        const startX = event.clientX;
        const startLeft = state.layout.left;
        const startRight = state.layout.right;
        const move = moveEvent => {
          if (side === 'left') state.layout.left = clampNumber(startLeft + (moveEvent.clientX - startX), 260, 430);
          else state.layout.right = clampNumber(startRight - (moveEvent.clientX - startX), 330, 560);
          applyLayout();
        };
        const stop = () => {
          handle.classList.remove('is-dragging');
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', stop);
          handle.removeEventListener('pointercancel', stop);
          saveState();
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', stop);
        handle.addEventListener('pointercancel', stop);
      });
    });
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => elements.toast.classList.remove('is-visible'), 2800);
  }

  function formatClock(date) {
    return new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(date);
  }

  function formatDuration(minutes) {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return rest ? `${hours} h ${rest}` : `${hours} h`;
  }

  function formatSeconds(seconds) {
    const total = Math.max(0, Math.floor(seconds));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    if (hours > 0) return `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    return `${String(minutes).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
  }

  function formatMediaTime(seconds) {
    if (!Number.isFinite(seconds)) return '0:00';
    const total = Math.floor(seconds);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return h ? `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}` : `${m}:${String(s).padStart(2,'0')}`;
  }

  function formatNoteDate(value) {
    try {
      return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(value));
    } catch { return ''; }
  }

  function stripTime(value) {
    return typeof value === 'string' ? value.match(/\d{2}:\d{2}/)?.[0] || '' : '';
  }

  function timeToMinutes(value) {
    if (!/^\d{2}:\d{2}$/.test(value || '')) return NaN;
    const [h,m] = value.split(':').map(Number);
    return h * 60 + m;
  }

  function clampNumber(value, min, max) {
    const number = Number(value);
    return Math.min(max, Math.max(min, Number.isFinite(number) ? number : min));
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' })[char]);
  }

  function escapeAttr(value) { return escapeHtml(value); }

  init();
})();
