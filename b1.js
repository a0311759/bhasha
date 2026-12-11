
(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  // Single-source-of-truth bilingual key-value pairs (Tier-1 Priority Daily Vocabulary)
  global.GrammarApp.BILINGUAL_WORDS_1 = {
    // Pronouns & Determiners
    i: 'main', we: 'hum', you: 'tum', he: 'vah', she: 'vah', it: 'yeh', they: 've',
    me: 'mujhe', us: 'humein', him: 'use', her: 'use', them: 'unhe',
    my: 'mera', our: 'hamara', your: 'tumhara', his: 'uska', their: 'unka',
    this: 'yeh', that: 'vah', these: 'ye', those: 've',
    a: 'ek', an: 'ek', all: 'sab', every: 'har', each: 'pratyek',
    some: 'kuch', any: 'koi', many: 'kai', much: 'bahut', few: 'kam',
    fewer: 'kam', less: 'kam', more: 'zyada', most: 'adhiktar',
    none: 'koi nahi', nothing: 'kuch nahi', everything: 'sab kuch',
    something: 'kuch', someone: 'koi', everyone: 'har koi', nobody: 'koi nahi',
    myself: 'khud', yourself: 'khud', himself: 'khud', herself: 'khud',

    // Question Words & Greetings
    what: 'kya', who: 'kaun', where: 'kahan', when: 'kab', why: 'kyun',
    how: 'kaise', which: 'kaun sa', whose: 'kiska', whom: 'kisko',
    yes: 'haan', no: 'nahi', not: 'nahi', okay: 'theek',
    hello: 'namaste', hi: 'namaste', goodbye: 'alvida', welcome: 'swagat',
    please: 'kripya', thanks: 'dhanyawad', sorry: 'maaf kijiye',

    // Time & Numbers
    today: 'aaj', tomorrow: 'kal', yesterday: 'kal', tonight: 'aaj raat',
    now: 'abhi', soon: 'jaldi', early: 'jaldi', late: 'der',
    always: 'hamesha', never: 'kabhi nahi', often: 'aksar', sometimes: 'kabhi kabhi',
    daily: 'roz', again: 'phir', still: 'abhi bhi', already: 'pehle se',
    morning: 'subah', afternoon: 'dopahar', evening: 'shaam', night: 'raat',
    day: 'din', week: 'hafta', month: 'mahina', year: 'saal',
    hour: 'ghanta', minute: 'minute', second: 'second', time: 'samay',
    one: 'ek', two: 'do', three: 'teen', four: 'char', five: 'paanch',
    six: 'chhah', seven: 'saat', eight: 'aath', nine: 'nau', ten: 'das',
    hundred: 'sau', thousand: 'hazaar', million: 'das lakh', zero: 'shunya',

    // People & Family
    person: 'vyakti', people: 'log', man: 'aadmi', men: 'aadmi',
    woman: 'aurat', women: 'auratein', child: 'bachha', children: 'bachhe',
    boy: 'ladka', boys: 'ladke', girl: 'ladki', girls: 'ladkiyan', baby: 'shishu',
    family: 'parivar', mother: 'maa', father: 'pita', parents: 'mata pita',
    brother: 'bhai', sister: 'behen', son: 'beta', daughter: 'beti',
    husband: 'pati', wife: 'patni', friend: 'dost', friends: 'dost',
    neighbor: 'padosi', guest: 'mehmaan', stranger: 'ajnabi',
    teacher: 'shikshak', student: 'chhatra', doctor: 'doctor', nurse: 'nurse',
    driver: 'driver', worker: 'mazdoor', boss: 'malik', owner: 'swami',
    customer: 'grahak', leader: 'neta', writer: 'lekhak', painter: 'chitrakar',
    artist: 'kalakar', player: 'khiladi', coach: 'prashikshak', winner: 'vijeta',

    // Places & Home
    home: 'ghar', house: 'makan', room: 'kamra', kitchen: 'rasoi',
    bathroom: 'snanghar', bedroom: 'shayan kaksh', door: 'darwaza', window: 'khidki',
    wall: 'deewar', floor: 'farsh', roof: 'chhat', garden: 'bagicha',
    building: 'imarat', office: 'daftar', school: 'school', college: 'mahavidyalaya',
    class: 'kaksha', library: 'pustakalaya', hospital: 'aspatal', hotel: 'hotel',
    market: 'bazar', shop: 'dukan', bank: 'bank', station: 'station',
    airport: 'hawai adda', park: 'park', temple: 'mandir', palace: 'mahal',
    bridge: 'pul', road: 'sadak', street: 'gali', village: 'gaon',
    town: 'kasba', city: 'shehar', country: 'desh', world: 'duniya',
    india: 'bharat', delhi: 'dilli', europe: 'europe',

    // Food & Drink
    food: 'khana', meal: 'bhojan', breakfast: 'nashta', lunch: 'dopahar ka khana',
    dinner: 'raat ka khana', water: 'pani', milk: 'doodh', tea: 'chai',
    coffee: 'coffee', juice: 'ras', bread: 'roti', rice: 'chawal',
    fruit: 'phal', apple: 'seb', mango: 'aam', banana: 'kela', orange: 'santra',
    vegetable: 'sabzi', potato: 'aaloo', tomato: 'tamatar', onion: 'pyaaz',
    egg: 'anda', meat: 'maans', sugar: 'cheeni', salt: 'namak',
    oil: 'tel', butter: 'makkhan', cheese: 'paneer', sweet: 'mithai',
    ice: 'barf', soup: 'shorba', cake: 'cake',

    // Everyday Objects & Clothes
    book: 'kitab', books: 'kitabein', page: 'panna', paper: 'kagaz',
    pen: 'kalam', pencil: 'pencil', pencils: 'pencilein', letter: 'patra',
    box: 'dabba', boxes: 'dabbe', bag: 'thaila', key: 'chabi', lock: 'tala',
    bottle: 'botal', cup: 'pyala', glass: 'gilas', plate: 'thali',
    spoon: 'chammach', knife: 'chaku', bed: 'bistar', chair: 'kursi',
    table: 'mez', lamp: 'deepak', mirror: 'aaina', clock: 'ghadi',
    watch: 'ghadi', phone: 'phone', computer: 'kampyootar', screen: 'screen',
    car: 'gaadi', bus: 'bus', train: 'railgaadi', bike: 'cycle', plane: 'hawai jahaz',
    clothes: 'kapde', shirt: 'kameez', dress: 'poshak', shoes: 'joote',
    hat: 'topi', coat: 'coat', soap: 'sabun', towel: 'tauliya',

    // Body, Animals & Nature
    body: 'shareer', head: 'sir', face: 'chehra', hair: 'baal',
    eye: 'aankh', eyes: 'aankhein', ear: 'kaan', nose: 'naak', mouth: 'muh',
    tooth: 'daant', hand: 'haath', finger: 'ungli', arm: 'baanh',
    leg: 'taang', foot: 'pair', heart: 'dil', blood: 'khoon', skin: 'twacha',
    mind: 'man', brain: 'dimag', voice: 'aawaz',
    animal: 'janwar', dog: 'kutta', cat: 'billi', cow: 'gai', horse: 'ghoda',
    bird: 'pakshi', fish: 'machhli', lion: 'sher', sheep: 'bhed', goat: 'bakri',
    sun: 'soorya', moon: 'chandra', star: 'tara', sky: 'aasman', cloud: 'badal',
    rain: 'barish', wind: 'hawa', air: 'vayu', fire: 'aag', earth: 'prithvi',
    tree: 'ped', flower: 'phool', grass: 'ghaas', plant: 'paudha', forest: 'van',
    mountain: 'parvat', river: 'nadi', lake: 'jheel', sea: 'samudra', ocean: 'sagar',

    // Common Adjectives & Adverbs
    good: 'achha', better: 'behtar', best: 'sabse achha', bad: 'bura',
    big: 'bada', large: 'vishal', small: 'chhota', little: 'thoda',
    long: 'lamba', short: 'chhota', tall: 'ooncha', high: 'ooncha', low: 'neecha',
    new: 'naya', old: 'purana', young: 'jawan', fresh: 'taza',
    right: 'sahi', wrong: 'galat', true: 'sach', false: 'jhooth',
    easy: 'aasan', simple: 'saral', hard: 'kathin', difficult: 'kathin',
    important: 'mahatvapurna', possible: 'sambhav', impossible: 'asambhav',
    ready: 'taiyar', clear: 'spasht', full: 'bhara', empty: 'khali',
    open: 'khula', closed: 'band', free: 'muft', busy: 'vyast',
    happy: 'khush', sad: 'udas', angry: 'naraz', tired: 'thaka',
    hungry: 'bhookha', thirsty: 'pyasa', sick: 'beemar', fine: 'theek',
    great: 'mahan', nice: 'achha', kind: 'dayalu', polite: 'vinamra',
    careful: 'savdhan', safe: 'surakshit', dangerous: 'khatarnak',
    strong: 'mazboot', weak: 'kamzor', fast: 'tez', slow: 'dheema',
    hot: 'garam', cold: 'thanda', warm: 'gunguna', clean: 'saf', dirty: 'ganda',
    wet: 'geela', dry: 'sookha', dark: 'andhera', bright: 'chamkila',
    beautiful: 'sundar', pretty: 'khoobsurat', ugly: 'badsurat',
    cheap: 'sasta', expensive: 'mehenga', rich: 'ameer', poor: 'gareeb',
    very: 'bahut', really: 'sachmuch', quite: 'kafi', almost: 'lagbhag',
    here: 'yahan', there: 'wahan', near: 'paas', far: 'door',
    inside: 'andar', outside: 'bahar', above: 'oopar', below: 'neeche',
    together: 'saath', alone: 'akela', quickly: 'tezi se', slowly: 'dheere'
  };
})(window);
