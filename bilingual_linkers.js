
(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  // Unified EN <-> HI Linking Words & Connectors (grouped by discourse role)
  const BILINGUAL_LINKERS = [
    // Addition
    { en: 'and', hi: 'aur', group: 'addition' },
    { en: 'also', hi: 'bhi', group: 'addition' },
    { en: 'too', hi: 'bhi', group: 'addition' },
    { en: 'besides', hi: 'iske alawa', group: 'addition' },
    { en: 'furthermore', hi: 'iske atirikt', group: 'addition' },
    { en: 'moreover', hi: 'iske alawa bhi', group: 'addition' },
    { en: 'additionally', hi: 'saath hi', group: 'addition' },
    { en: 'in addition', hi: 'iske alawa', group: 'addition' },
    { en: 'as well as', hi: 'tatha', group: 'addition' },
    { en: 'along with', hi: 'ke saath', group: 'addition' },
    { en: 'likewise', hi: 'isi prakar', group: 'addition' },
    { en: 'similarly', hi: 'isi tarah', group: 'addition' },
    { en: 'apart from', hi: 'ke alawa', group: 'addition' },
    { en: 'not only', hi: 'na keval', group: 'addition' },
    { en: 'but also', hi: 'balki', group: 'addition' },

    // Contrast
    { en: 'but', hi: 'lekin', group: 'contrast' },
    { en: 'however', hi: 'halanki', group: 'contrast' },
    { en: 'yet', hi: 'phir bhi', group: 'contrast' },
    { en: 'still', hi: 'phir bhi', group: 'contrast' },
    { en: 'although', hi: 'halanki', group: 'contrast' },
    { en: 'though', hi: 'yadyapi', group: 'contrast' },
    { en: 'even though', hi: 'yadyapi', group: 'contrast' },
    { en: 'whereas', hi: 'jabki', group: 'contrast' },
    { en: 'while', hi: 'jabki', group: 'contrast' },
    { en: 'nevertheless', hi: 'tathapi', group: 'contrast' },
    { en: 'nonetheless', hi: 'iske bawajood', group: 'contrast' },
    { en: 'instead', hi: 'iske bajay', group: 'contrast' },
    { en: 'on the other hand', hi: 'doosri or', group: 'contrast' },
    { en: 'in contrast', hi: 'iske vipreet', group: 'contrast' },
    { en: 'despite', hi: 'ke bawajood', group: 'contrast' },
    { en: 'in spite of', hi: 'ke bawajood', group: 'contrast' },
    { en: 'rather than', hi: 'ki bajay', group: 'contrast' },
    { en: 'on the contrary', hi: 'iske ulat', group: 'contrast' },
    { en: 'otherwise', hi: 'anyatha', group: 'contrast' },
    { en: 'regardless', hi: 'bawajood iske', group: 'contrast' },
    { en: 'or', hi: 'ya', group: 'contrast' },
    { en: 'alternatively', hi: 'athva', group: 'contrast' },

    // Cause & Effect
    { en: 'because', hi: 'kyunki', group: 'causeEffect' },
    { en: 'since', hi: 'chunki', group: 'causeEffect' },
    { en: 'as', hi: 'kyunki', group: 'causeEffect' },
    { en: 'so', hi: 'isliye', group: 'causeEffect' },
    { en: 'therefore', hi: 'atah', group: 'causeEffect' },
    { en: 'thus', hi: 'is prakar', group: 'causeEffect' },
    { en: 'hence', hi: 'is karan', group: 'causeEffect' },
    { en: 'consequently', hi: 'parinamswaroop', group: 'causeEffect' },
    { en: 'as a result', hi: 'falswaroop', group: 'causeEffect' },
    { en: 'for this reason', hi: 'is karan se', group: 'causeEffect' },
    { en: 'due to', hi: 'ke karan', group: 'causeEffect' },
    { en: 'because of', hi: 'ki wajah se', group: 'causeEffect' },
    { en: 'so that', hi: 'taki', group: 'causeEffect' },
    { en: 'in order that', hi: 'jisse', group: 'causeEffect' },
    { en: 'accordingly', hi: 'is aadhar par', group: 'causeEffect' },

    // Time & Sequence
    { en: 'first', hi: 'pehle', group: 'timeSequence' },
    { en: 'firstly', hi: 'sabse pehle', group: 'timeSequence' },
    { en: 'second', hi: 'doosra', group: 'timeSequence' },
    { en: 'next', hi: 'agla', group: 'timeSequence' },
    { en: 'then', hi: 'tab', group: 'timeSequence' },
    { en: 'after', hi: 'ke baad', group: 'timeSequence' },
    { en: 'afterwards', hi: 'baad mein', group: 'timeSequence' },
    { en: 'before', hi: 'se pehle', group: 'timeSequence' },
    { en: 'meanwhile', hi: 'is beech', group: 'timeSequence' },
    { en: 'finally', hi: 'antatah', group: 'timeSequence' },
    { en: 'eventually', hi: 'aakhirkar', group: 'timeSequence' },
    { en: 'lastly', hi: 'ant mein', group: 'timeSequence' },
    { en: 'until', hi: 'jab tak', group: 'timeSequence' },
    { en: 'till', hi: 'tak', group: 'timeSequence' },
    { en: 'as soon as', hi: 'jaise hi', group: 'timeSequence' },
    { en: 'during', hi: 'ke dauran', group: 'timeSequence' },
    { en: 'immediately', hi: 'tatkal', group: 'timeSequence' },

    // Condition
    { en: 'if', hi: 'agar', group: 'condition' },
    { en: 'unless', hi: 'jab tak nahi', group: 'condition' },
    { en: 'whether', hi: 'chahe', group: 'condition' },
    { en: 'provided that', hi: 'yadi', group: 'condition' },
    { en: 'in case', hi: 'yadi', group: 'condition' },
    { en: 'even if', hi: 'bhale hi', group: 'condition' },

    // Example & Emphasis
    { en: 'for example', hi: 'udaharan ke liye', group: 'exampleEmphasis' },
    { en: 'for instance', hi: 'maslan', group: 'exampleEmphasis' },
    { en: 'such as', hi: 'jaise ki', group: 'exampleEmphasis' },
    { en: 'namely', hi: 'arthat', group: 'exampleEmphasis' },
    { en: 'in other words', hi: 'doosre shabdon mein', group: 'exampleEmphasis' },
    { en: 'especially', hi: 'khaskar', group: 'exampleEmphasis' },
    { en: 'specifically', hi: 'vishesh roop se', group: 'exampleEmphasis' },
    { en: 'indeed', hi: 'vastav mein', group: 'exampleEmphasis' },
    { en: 'in fact', hi: 'darasal', group: 'exampleEmphasis' },
    { en: 'actually', hi: 'asal mein', group: 'exampleEmphasis' },
    { en: 'certainly', hi: 'nishchit roop se', group: 'exampleEmphasis' },
    { en: 'clearly', hi: 'spasht roop se', group: 'exampleEmphasis' },
    { en: 'probably', hi: 'shayad', group: 'exampleEmphasis' },
    { en: 'mainly', hi: 'mukhya roop se', group: 'exampleEmphasis' },
    { en: 'generally', hi: 'aamtaur par', group: 'exampleEmphasis' },

    // Conclusion
    { en: 'in conclusion', hi: 'nishkarsh ke roop mein', group: 'conclusion' },
    { en: 'in summary', hi: 'sankshep mein', group: 'conclusion' },
    { en: 'in short', hi: 'sankshep mein', group: 'conclusion' },
    { en: 'overall', hi: 'kul milakar', group: 'conclusion' },
    { en: 'ultimately', hi: 'antatah', group: 'conclusion' },

    // Extra Hindi literary/formal linkers mapped to English
    { en: 'and', hi: 'evam', group: 'addition' },
    { en: 'but', hi: 'parantu', group: 'contrast' },
    { en: 'but', hi: 'kintu', group: 'contrast' },
    { en: 'but', hi: 'magar', group: 'contrast' },
    { en: 'so', hi: 'isiliye', group: 'causeEffect' },
    { en: 'if', hi: 'yadi', group: 'condition' },
    { en: 'that is', hi: 'yani', group: 'exampleEmphasis' },
    { en: 'otherwise', hi: 'varna', group: 'contrast' },
    { en: 'according to', hi: 'ke anusar', group: 'exampleEmphasis' },
    { en: 'compared to', hi: 'ki tulna mein', group: 'contrast' }
  ];

  // Sentence-initial English conjunctive adverbs requiring a comma
  const INTRO_COMMA_CONNECTORS = [
    'however', 'therefore', 'moreover', 'furthermore', 'nevertheless', 'nonetheless',
    'consequently', 'meanwhile', 'otherwise', 'instead', 'additionally', 'accordingly',
    'similarly', 'likewise', 'afterwards', 'finally', 'firstly', 'lastly', 'eventually',
    'ultimately', 'indeed', 'certainly', 'clearly', 'specifically', 'in addition',
    'for example', 'for instance', 'in contrast', 'on the other hand', 'as a result',
    'in conclusion', 'in summary', 'in short', 'in fact', 'in other words', 'on the contrary'
  ];

  // Fixed & structural idiomatic phrase cases (EN <-> HI)
  const PHRASE_SPECIAL_CASES = [
    { srcLang: 'hi', rx: /^namaste[.!?]*$/i, out: 'Hello.' },
    { srcLang: 'hi', rx: /^dhanyawad[.!?]*$/i, out: 'Thank you.' },
    { srcLang: 'hi', rx: /^aap\s+kaise\s+hain[.!?]*$/i, out: 'How are you?' },
    { srcLang: 'hi', rx: /^aap\s+kaisi\s+hain[.!?]*$/i, out: 'How are you?' },
    { srcLang: 'hi', rx: /^tum\s+kaise\s+ho[.!?]*$/i, out: 'How are you?' },
    { srcLang: 'hi', rx: /^main\s+theek\s+hoon[.!?]*$/i, out: 'I am fine.' },
    { srcLang: 'hi', rx: /^tumhara\s+naam\s+kya\s+hai[.!?]*$/i, out: 'What is your name?' },
    { srcLang: 'hi', rx: /^aapka\s+naam\s+kya\s+hai[.!?]*$/i, out: 'What is your name?' },
    { srcLang: 'hi', rx: /^mera\s+naam\s+([a-z]+)\s+hai[.!?]*$/i, out: 'My name is $1.' },
    { srcLang: 'hi', rx: /^mujhe\s+([a-z]+)\s+pasand\s+hai[.!?]*$/i, out: 'I like $1.' },
    { srcLang: 'hi', rx: /^mere\s+paas\s+(?:ek\s+)?([a-z]+)\s+hai[.!?]*$/i, out: 'I have a $1.' },
    { srcLang: 'hi', rx: /^mere\s+paas\s+(?:ek\s+)?([a-z]+)\s+nahi\s+hai[.!?]*$/i, out: 'I do not have a $1.' },

    { srcLang: 'en', rx: /^hello[.!?]*$/i, out: 'Namaste.' },
    { srcLang: 'en', rx: /^thank\s+you[.!?]*$/i, out: 'Dhanyawad.' },
    { srcLang: 'en', rx: /^thanks[.!?]*$/i, out: 'Dhanyawad.' },
    { srcLang: 'en', rx: /^how\s+are\s+you[.!?]*$/i, out: 'Aap kaise hain?' },
    { srcLang: 'en', rx: /^i\s+am\s+fine[.!?]*$/i, out: 'Main theek hoon.' },
    { srcLang: 'en', rx: /^what\s+is\s+your\s+name[.!?]*$/i, out: 'Tumhara naam kya hai?' },
    { srcLang: 'en', rx: /^my\s+name\s+is\s+([a-z]+)[.!?]*$/i, out: 'Mera naam $1 hai.' },
    { srcLang: 'en', rx: /^i\s+have\s+(?:a|an)\s+([a-z]+)[.!?]*$/i, out: 'Mere paas ek $1 hai.' },
    { srcLang: 'en', rx: /^i\s+do\s+not\s+have\s+(?:a|an)\s+([a-z]+)[.!?]*$/i, out: 'Mere paas $1 nahi hai.' }
  ];

  

  global.GrammarApp.BILINGUAL_LINKERS = BILINGUAL_LINKERS;
  global.GrammarApp.INTRO_COMMA_CONNECTORS = INTRO_COMMA_CONNECTORS;
  global.GrammarApp.PHRASE_SPECIAL_CASES = PHRASE_SPECIAL_CASES;
})(window);
