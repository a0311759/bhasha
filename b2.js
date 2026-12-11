
(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  // Single-source-of-truth bilingual key-value pairs (Tier-2 Knowledge & Domain Vocabulary)
  global.GrammarApp.BILINGUAL_WORDS_2 = {
    // Language, Education & Literature
    language: 'bhasha', english: 'angrezi', hindi: 'hindi', grammar: 'vyakaran',
    vocabulary: 'shabdavali', word: 'shabd', words: 'shabd', sentence: 'vakya',
    noun: 'sangya', pronoun: 'sarvanam', script: 'lipi', devanagari: 'devanagari',
    pronunciation: 'uchcharan', definition: 'paribhasha', meaning: 'arth',
    translation: 'anuvad', dictionary: 'shabdkosh', literature: 'sahitya',
    poetry: 'kavya', story: 'kahani', drama: 'natak', song: 'geet',
    music: 'sangeet', art: 'kala', painting: 'chitrakala', picture: 'chitra',
    education: 'shiksha', knowledge: 'gyan', lesson: 'paath', exam: 'pariksha',
    test: 'pariksha', question: 'prashna', answer: 'uttar', example: 'udaharan',
    mistake: 'galti', idea: 'vichar', ideas: 'vichar', reason: 'karan',
    fact: 'tathya', truth: 'satya', opinion: 'raay', debate: 'bahas',
    introduction: 'parichay', summary: 'saransh', title: 'sheershak',

    // Science, Physics, Biology & Math
    science: 'vigyan', physics: 'bhautiki', biology: 'jeev vigyan',
    mathematics: 'ganit', math: 'ganit', algebra: 'beejganit', geometry: 'jyamiti',
    calculus: 'kalan', number: 'sankhya', numbers: 'sankhyaen', equation: 'samikaran',
    formula: 'sootra', theorem: 'pramey', proof: 'praman', logic: 'tark',
    square: 'varg', rectangle: 'aayat', circle: 'vritt', angle: 'kon',
    line: 'rekha', point: 'bindu', curve: 'vakra', shape: 'aakar',
    force: 'bal', energy: 'oorja', power: 'shakti', speed: 'gati',
    velocity: 'veg', pressure: 'daab', weight: 'wajan', mass: 'dravyaman',
    gravity: 'gurutvakarshan', heat: 'ooshma', temperature: 'tapman',
    light: 'prakash', sound: 'dhvani', wave: 'tarang', color: 'rang',
    atom: 'parmanu', molecule: 'anu', gas: 'gas', liquid: 'drav', solid: 'thos',
    cell: 'koshika', organism: 'jeev', species: 'prajati', insect: 'keet',
    fungus: 'kavak', mammal: 'standhari', habitat: 'aawas', climate: 'jalvayu',
    weather: 'mausam', season: 'ritu', planet: 'grah', universe: 'brahmand',
    galaxy: 'aakashganga', experiment: 'prayog', evidence: 'saboot',
    research: 'shodh', theory: 'siddhant', method: 'vidhi', process: 'prakriya',
    structure: 'sanrachna', system: 'pranali', result: 'parinam', effect: 'prabhav',

    // Technology & Computing
    technology: 'prodyogiki', software: 'software', hardware: 'hardware',
    program: 'karyakram', code: 'code', algorithm: 'algorithm', data: 'data',
    database: 'database', network: 'network', internet: 'internet',
    website: 'website', message: 'sandesh', email: 'email', file: 'file',
    machine: 'yantra', device: 'upkaran', tool: 'auzar', engine: 'engine',
    engineering: 'abhiyantriki', design: 'design', model: 'model',

    // Society, History, Law & Governance
    society: 'samaj', community: 'samuday', culture: 'sanskriti',
    tradition: 'parampara', custom: 'reeti', religion: 'dharm', faith: 'aastha',
    philosophy: 'darshan', ethics: 'neetishastra', virtue: 'sadgun',
    festival: 'tyohar', marriage: 'vivah', history: 'itihas', century: 'shatabdi',
    era: 'yug', war: 'yuddh', peace: 'shanti', freedom: 'aazadi',
    equality: 'samanta', justice: 'nyay', law: 'kanoon', rule: 'niyam',
    policy: 'neeti', right: 'adhikar', rights: 'adhikar', duty: 'kartavya',
    government: 'sarkar', governance: 'shasan', politics: 'rajniti',
    election: 'chunav', vote: 'mat', court: 'nyayalay', police: 'police',
    crime: 'apradh', corruption: 'bhrashtachar', safety: 'suraksha',
    security: 'suraksha', defense: 'raksha', population: 'janasankhya',
    geography: 'bhugol', continent: 'mahadweep', border: 'seema',
    news: 'samachar', media: 'madhyam', tourism: 'paryatan',

    // Finance, Work & Economics
    money: 'paisa', rupee: 'rupaya', currency: 'mudra', cash: 'nakad',
    price: 'keemat', cost: 'lagat', value: 'moolya', profit: 'labh',
    loss: 'hani', income: 'aay', expense: 'kharch', budget: 'budget',
    tax: 'kar', loan: 'karz', debt: 'rin', interest: 'byaj',
    investment: 'nivesh', savings: 'bachat', account: 'khata', bill: 'bill',
    market: 'bazar', business: 'vyapar', trade: 'vyapar', industry: 'udyog',
    company: 'company', job: 'naukri', career: 'pesha', work: 'kaam',
    department: 'vibhag', team: 'dal', group: 'samooh', meeting: 'baithak',
    project: 'pariyojana', plan: 'yojana', goal: 'lakshya', purpose: 'uddeshya',
    success: 'safalta', failure: 'asafalta', problem: 'samasya', solution: 'samadhan',

    // Health, Sports & Colors
    health: 'swasthya', medicine: 'dawa', disease: 'bimari', pain: 'dard',
    injury: 'chot', treatment: 'ilaaj', exercise: 'vyayam', rest: 'aaram',
    sleep: 'neend', dream: 'sapna', life: 'jeevan', death: 'mrityu',
    birth: 'janm', age: 'aayu',
    sport: 'khel', game: 'khel', match: 'muqabla', cricket: 'cricket',
    football: 'football', ball: 'gend', race: 'daud',
    red: 'laal', blue: 'neela', green: 'hara', yellow: 'peela',
    white: 'safed', black: 'kala', brown: 'bhoora', pink: 'gulabi',

    // Prepositions (for single-word lookup & analysis)
    in: 'mein', on: 'par', at: 'par', from: 'se', to: 'ko',
    of: 'ka', with: 'saath', for: 'liye', by: 'dwara', under: 'neeche',
    between: 'beech', without: 'bina', about: 'baare mein'
  };
})(window);
