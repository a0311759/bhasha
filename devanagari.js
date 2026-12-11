

(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  const DEVANAGARI_REGEX = /[\u0900-\u097F]/;

  const VOWELS = {
    'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo',
    'ऋ': 'ri', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au'
  };

  const MATRAS = {
    'ा': 'a', 'ि': 'i', 'ी': 'i', 'ु': 'u', 'ू': 'oo',
    'ृ': 'ri', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au'
  };

  const CONSONANTS = {
    'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'ng',
    'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'ny',
    'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
    'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
    'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
    'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v',
    'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
    'क़': 'q', 'ख़': 'kh', 'ग़': 'g', 'ज़': 'z', 'ड़': 'd', 'ढ़': 'dh', 'फ़': 'f'
  };

  const NUKTA_COMBO = { 'क': 'q', 'ख': 'kh', 'ग': 'g', 'ज': 'z', 'ड': 'd', 'ढ': 'dh', 'फ': 'f' };
  const DIGITS = { '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9' };

  const PHONETIC_NORMALIZE = {
    men: 'mein', ham: 'hum', nahin: 'nahi', isalie: 'isliye', isilie: 'isiliye',
    choonki: 'chunki', kyonki: 'kyunki', ladaka: 'ladka', ladaki: 'ladki', ladake: 'ladke',
    karata: 'karta', karati: 'karti', karate: 'karte', padhata: 'padhta', padhati: 'padhti',
    likhata: 'likhta', likhati: 'likhti', khelata: 'khelta', khelati: 'khelti',
    bolata: 'bolta', bolati: 'bolti', dekhata: 'dekhta', dekhati: 'dekhti',
    chalata: 'chalta', chalati: 'chalti', daudata: 'daudta', daudati: 'daudti',
    achchha: 'achha', achchhi: 'achhi', achchhe: 'achhe', bajaar: 'bazar', ischool: 'school'
  };

  // High-frequency Hindi ASCII -> Exact Devanagari Unicode overrides
  const ASCII_TO_DEV_EXCEPTIONS = {
    main: 'मैं', mein: 'में', hum: 'हम', tum: 'तुम', aap: 'आप',
    vah: 'वह', yeh: 'यह', ve: 'वे', ye: 'ये',
    mujhe: 'मुझे', tumhe: 'तुम्हें', tumhein: 'तुम्हें', humein: 'हमें', use: 'उसे', unhe: 'उन्हें',
    mera: 'मेरा', meri: 'मेरी', mere: 'मेरे',
    tumhara: 'तुम्हारा', tumhari: 'तुम्हारी', tumhare: 'तुम्हारे',
    aapka: 'आपका', aapki: 'आपकी', aapke: 'आपके',
    uska: 'उसका', uski: 'उसकी', uske: 'उसके',
    hamara: 'हमारा', hamari: 'हमारी', hamare: 'हमारे',
    unka: 'उनका', unki: 'उनकी', unke: 'उनके',
    hoon: 'हूँ', hai: 'है', ho: 'हो', hain: 'हैं',
    tha: 'था', thi: 'थी', the: 'थे',
    nahi: 'नहीं', haan: 'हाँ', na: 'न', kya: 'क्या', kyun: 'क्यों',
    kahan: 'कहाँ', kab: 'कब', kaise: 'कैसे', kaun: 'कौन',
    aur: 'और', lekin: 'लेकिन', parantu: 'परंतु', kyunki: 'क्योंकि', chunki: 'चूँकि',
    isliye: 'इसलिए', isiliye: 'इसीलिए', halanki: 'हालाँकि', yadyapi: 'यद्यपि',
    ya: 'या', agar: 'अगर', yadi: 'यदि', jabki: 'जबकि',
    ko: 'को', ka: 'का', ki: 'की', ke: 'के', se: 'से', par: 'पर', tak: 'तक',
    saath: 'साथ', liye: 'लिए', paas: 'पास', bina: 'बिना', beech: 'बीच',
    ja: 'जा', jata: 'जाता', jati: 'जाती', jate: 'जाते', jana: 'जाना', jane: 'जाने',
    gaya: 'गया', gayi: 'गयी', gaye: 'गये', jaunga: 'जाऊँगा', jaungi: 'जाऊँगी', jaega: 'जाएगा', jaegi: 'जाएगी', jaenge: 'जाएँगे',
    aa: 'आ', aata: 'आता', aati: 'आती', aate: 'आते', aana: 'आना', aaya: 'आया', aayi: 'आयी', aaye: 'आये',
    kha: 'खा', khata: 'खाता', khati: 'खाती', khate: 'खाते', khana: 'खाना', khaya: 'खाया',
    pi: 'पी', pita: 'पीता', piti: 'पीती', pite: 'पीते', pina: 'पीना', piya: 'पिया',
    padh: 'पढ़', padhta: 'पढ़ता', padhti: 'पढ़ती', padhte: 'पढ़ते', padhna: 'पढ़ना', padha: 'पढ़ा',
    likh: 'लिख', likhta: 'लिखता', likhti: 'लिखती', likhte: 'लिखते', likhna: 'लिखना', likha: 'लिखा',
    khel: 'खेल', khelta: 'खेलता', khelti: 'खेलती', khelte: 'खेलते', khelna: 'खेलना', khela: 'खेला',
    kar: 'कर', karta: 'करता', karti: 'करती', karte: 'करते', karna: 'करना', karne: 'करने', kiya: 'किया',
    dekh: 'देख', dekhta: 'देखता', dekhti: 'देखती', dekhte: 'देखते', dekhna: 'देखना', dekha: 'देखा',
    bol: 'बोल', bolta: 'बोलता', bolti: 'बोलती', bolte: 'बोलते', bolna: 'बोलना', bola: 'बोला',
    sun: 'सुन', sunta: 'सुनता', sunti: 'सुनती', sunte: 'सुनते', sunna: 'सुनना', suna: 'सुना',
    so: 'सो', sota: 'सोता', soti: 'सोती', sote: 'सोते', sona: 'सोना', soya: 'सोया',
    reh: 'रह', rehta: 'रहता', rehti: 'रहती', rehte: 'रहते', rehna: 'रहना',
    raha: 'रहा', rahi: 'रही', rahe: 'रहे',
    sakta: 'सकता', sakti: 'सकती', sakte: 'सकते',
    chuka: 'चुका', chuki: 'चुकी', chuke: 'चुके', chahiye: 'चाहिए',
    ladka: 'लड़का', ladki: 'लड़की', ladke: 'लड़के', ladkiyan: 'लड़कियाँ',
    aadmi: 'आदमी', aurat: 'औरत', bachha: 'बच्चा', bachhe: 'बच्चे', log: 'लोग', dost: 'दोस्त',
    shikshak: 'शिक्षक', chhatra: 'छात्र', maa: 'माँ', pita: 'पिता', bhai: 'भाई', behen: 'बहन',
    school: 'स्कूल', ghar: 'घर', makan: 'मकान', bazar: 'बाज़ार', daftar: 'दफ़्तर',
    shehar: 'शहर', gaon: 'गाँव', desh: 'देश', bharat: 'भारत', dilli: 'दिल्ली', kamra: 'कमरा',
    seb: 'सेब', aam: 'आम', kela: 'केला', pani: 'पानी', doodh: 'दूध', chai: 'चाय',
    roti: 'रोटी', chawal: 'चावल', phal: 'फल', sabzi: 'सब्ज़ी',
    kitab: 'किताब', kitabein: 'किताबें', kalam: 'कलम', kagaz: 'कागज़', patra: 'पत्र',
    gaadi: 'गाड़ी', gend: 'गेंद', cricket: 'क्रिकेट', football: 'फ़ुटबॉल',
    hindi: 'हिंदी', angrezi: 'अंग्रेज़ी', bhasha: 'भाषा', vyakaran: 'व्याकरण',
    achha: 'अच्छा', achhi: 'अच्छी', achhe: 'अच्छे', bura: 'बुरा', buri: 'बुरी', bure: 'बुरे',
    bada: 'बड़ा', badi: 'बड़ी', bade: 'बड़े', chhota: 'छोटा', chhoti: 'छोटी', chhote: 'छोटे',
    naya: 'नया', nayi: 'नयी', naye: 'नये', purana: 'पुराना', purani: 'पुरानी', purane: 'पुराने',
    theek: 'ठीक', khush: 'खुश', udas: 'उदास', taiyar: 'तैयार', sundar: 'सुंदर', saf: 'साफ़',
    tez: 'तेज़', dheere: 'धीरे', garam: 'गरम', thanda: 'ठंडा', bahut: 'बहुत',
    aaj: 'आज', kal: 'कल', abhi: 'अभी', hamesha: 'हमेशा', roz: 'रोज़',
    yahan: 'यहाँ', wahan: 'वहाँ', namaste: 'नमस्ते', dhanyawad: 'धन्यवाद', kaam: 'काम', samay: 'समय'
  };

  const REV_CONSONANTS = [
    ['chh', 'छ'], ['kh', 'ख'], ['gh', 'घ'], ['ng', 'ङ'], ['ch', 'च'], ['jh', 'झ'],
    ['ny', 'ञ'], ['th', 'थ'], ['dh', 'ध'], ['ph', 'फ'], ['bh', 'भ'], ['sh', 'श'],
    ['k', 'क'], ['g', 'ग'], ['j', 'ज'], ['t', 'त'], ['d', 'द'], ['n', 'न'],
    ['p', 'प'], ['b', 'ब'], ['m', 'म'], ['y', 'य'], ['r', 'र'], ['l', 'ल'],
    ['v', 'व'], ['w', 'व'], ['s', 'स'], ['h', 'ह'], ['q', 'क़'], ['z', 'ज़'], ['f', 'फ़']
  ];

  const REV_IND_VOWELS = [
    ['aa', 'आ'], ['ee', 'ई'], ['oo', 'ऊ'], ['ai', 'ऐ'], ['au', 'औ'], ['ri', 'ऋ'],
    ['a', 'अ'], ['i', 'इ'], ['u', 'उ'], ['e', 'ए'], ['o', 'ओ']
  ];

  const REV_MATRAS = [
    ['aa', 'ा'], ['ee', 'ी'], ['oo', 'ू'], ['ai', 'ै'], ['au', 'ौ'], ['ri', 'ृ'],
    ['a', 'ा'], ['i', 'ि'], ['u', 'ु'], ['e', 'े'], ['o', 'ो']
  ];

  function isDevanagari(text) {
    return DEVANAGARI_REGEX.test(text);
  }

  function transliterateWord(word) {
    if (!isDevanagari(word)) return word;
    let out = '';
    const chars = Array.from(word);

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (DIGITS[ch]) out += DIGITS[ch];
      else if (ch === '।') out += '.';
      else if (ch === 'ं' || ch === 'ँ') out += 'n';
      else if (ch === 'ः') out += 'h';
      else if (VOWELS[ch]) out += VOWELS[ch];
      else if (MATRAS[ch]) out += MATRAS[ch];
      else if (ch === '्') { /* halant */ }
      else if (CONSONANTS[ch]) {
        let cons = CONSONANTS[ch];
        let nextIdx = i + 1;
        if (chars[nextIdx] === '़' && NUKTA_COMBO[ch]) {
          cons = NUKTA_COMBO[ch];
          i++;
          nextIdx++;
        }
        out += cons;
        const after = chars[nextIdx];
        const hasMatra = after && MATRAS[after];
        const hasHalant = after === '्';
        const isEnd = !after || !isDevanagari(after);
        if (!hasMatra && !hasHalant && (!isEnd || chars.length === 1)) out += 'a';
      } else {
        out += ch;
      }
    }

    const lower = out.toLowerCase();
    return PHONETIC_NORMALIZE[lower] || out;
  }

  function toAscii(text) {
    return text
      .split(/(\s+|[.,!?;:"'()]+)/)
      .map(function (part) { return isDevanagari(part) ? transliterateWord(part) : part; })
      .join('')
      .replace(/[^\x00-\x7F]/g, '');
  }

  function transliterateAsciiWordToDevanagari(word) {
    const low = word.toLowerCase();
    if (ASCII_TO_DEV_EXCEPTIONS[low]) return ASCII_TO_DEV_EXCEPTIONS[low];
    if (!/^[a-z]+$/.test(low)) return word;

    let out = '';
    let i = 0;
    const len = low.length;

    while (i < len) {
      let matchedCons = null;
      for (let c = 0; c < REV_CONSONANTS.length; c++) {
        const pair = REV_CONSONANTS[c];
        if (low.indexOf(pair[0], i) === i) {
          matchedCons = pair;
          break;
        }
      }

      if (matchedCons) {
        out += matchedCons[1];
        i += matchedCons[0].length;

        // Check if followed by a vowel (matra)
        let matchedMatra = null;
        for (let m = 0; m < REV_MATRAS.length; m++) {
          const mp = REV_MATRAS[m];
          if (low.indexOf(mp[0], i) === i) {
            matchedMatra = mp;
            break;
          }
        }

        if (matchedMatra) {
          // Single 'a' is the inherent vowel in Devanagari (no matra added)
          if (matchedMatra[0] !== 'a') {
            out += matchedMatra[1];
          }
          i += matchedMatra[0].length;
        } else if (i < len) {
          // Consonant cluster inside word -> add halant
          out += '्';
        }
      } else {
        // Independent vowel
        let matchedVowel = null;
        for (let v = 0; v < REV_IND_VOWELS.length; v++) {
          const vp = REV_IND_VOWELS[v];
          if (low.indexOf(vp[0], i) === i) {
            matchedVowel = vp;
            break;
          }
        }
        if (matchedVowel) {
          out += matchedVowel[1];
          i += matchedVowel[0].length;
        } else {
          out += low[i];
          i++;
        }
      }
    }
    return out;
  }

  function toDevanagari(text) {
    return String(text || '')
      .split(/(\s+|[.,!?;:"'()]+)/)
      .map(function (part) {
        if (part === '.') return '।';
        if (/^[a-zA-Z]+$/.test(part)) return transliterateAsciiWordToDevanagari(part);
        return part;
      })
      .join('');
  }

  global.GrammarApp.Devanagari = {
    isDevanagari: isDevanagari,
    toAscii: toAscii,
    toDevanagari: toDevanagari
  };
})(window);
