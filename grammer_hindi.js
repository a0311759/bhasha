

(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  const FEM_SUBJECTS = new Set([
    'ladki', 'sita', 'priya', 'riya', 'maa', 'behen', 'beti', 'patni', 'aurat', 'billi', 'gai',
    'bhasha', 'janasankhya', 'vayu', 'ooshma', 'sangya', 'mudra', 'sanskriti',
    'shabdavali', 'sanrachna', 'lipi', 'paribhasha', 'shiksha', 'vidya', 'ratri', 'ritu', 'kitab', 'gaadi', 'chai', 'roti'
  ]);

  const MASC_SUBJECTS = new Set([
    'ladka', 'ram', 'mohan', 'amit', 'pita', 'bhai', 'beta', 'pati', 'aadmi', 'kutta', 'ghoda',
    'samachar', 'jeev', 'jal', 'soorya', 'tapman', 'varg', 'itihas', 'paisa', 'naam', 'rupaya',
    'kampyootar', 'sahitya', 'vyakaran', 'shasan', 'samuday', 'dharm', 'man', 'ganit', 'vigyan', 'mandir', 'sangeet'
  ]);

  const PLURAL_SUBJECTS = new Set(['hum', 'aap', 've', 'ye', 'ladke', 'ladkiyan', 'bachhe', 'log', 'dost']);

  const IRREG_M_TO_F = {
    raha: 'rahi', gaya: 'gayi', aaya: 'aayi', khaya: 'khayi', kiya: 'kiyi',
    achha: 'achhi', bura: 'buri', bada: 'badi', chhota: 'chhoti', naya: 'nayi',
    purana: 'purani', lamba: 'lambi', mera: 'meri', tumhara: 'tumhari',
    aapka: 'aapki', uska: 'uski', hamara: 'hamari', tha: 'thi',
    sakta: 'sakti', chuka: 'chuki', wala: 'wali'
  };
  const IRREG_F_TO_M = Object.create(null);
  Object.keys(IRREG_M_TO_F).forEach(function (k) { IRREG_F_TO_M[IRREG_M_TO_F[k]] = k; });

  const IRREG_S_TO_P = {
    raha: 'rahe', gaya: 'gaye', aaya: 'aaye', khaya: 'khaye',
    achha: 'achhe', bura: 'bure', bada: 'bade', chhota: 'chhote', tha: 'the',
    sakta: 'sakte', chuka: 'chuke', wala: 'wale'
  };

  function inflectWord(word, mode, stems) {
    const low = word.toLowerCase();
    if (mode === 'fem') {
      if (IRREG_M_TO_F[low]) return IRREG_M_TO_F[low];
      if (low.endsWith('ta') && stems.has(low.slice(0, -2))) return low.slice(0, -2) + 'ti';
      if (low.endsWith('ega') && stems.has(low.slice(0, -3))) return low.slice(0, -3) + 'egi';
    } else if (mode === 'masc') {
      if (IRREG_F_TO_M[low]) return IRREG_F_TO_M[low];
      if (low.endsWith('ti') && stems.has(low.slice(0, -2))) return low.slice(0, -2) + 'ta';
      if (low.endsWith('egi') && stems.has(low.slice(0, -3))) return low.slice(0, -3) + 'ega';
    } else if (mode === 'plural') {
      if (IRREG_S_TO_P[low]) return IRREG_S_TO_P[low];
      if (low.endsWith('ta') && stems.has(low.slice(0, -2))) return low.slice(0, -2) + 'te';
      if (low.endsWith('ega') && stems.has(low.slice(0, -3))) return low.slice(0, -3) + 'enge';
    }
    return null;
  }

  function checkAndCorrect(text) {
    const lex = global.GrammarApp.Lexicon.get();
    const stems = lex.verbs.hiVerbStems;
    const errors = [];
    let out = text.trim().replace(/\s{2,}/g, ' ');

    const validRedup = new Set(['dheere', 'jaldi', 'kabhi', 'bar', 'saath']);
    out = out.replace(/\b([a-zA-Z]+)\s+\1\b/gi, function (m, w) {
      if (validRedup.has(w.toLowerCase())) return m;
      errors.push({ category: 'grammar', message: 'Removed duplicate word: "' + m + '" -> "' + w + '".' });
      return w;
    });

    // Oblique pronoun & possessive rules
    [
      [/\bmain\s+ko\b/gi, 'mujhe', 'Oblique pronoun: "main ko" -> "mujhe".'],
      [/\bmain\s+ka\b/gi, 'mera', 'Possessive: "main ka" -> "mera".'],
      [/\bmain\s+ki\b/gi, 'meri', 'Possessive: "main ki" -> "meri".'],
      [/\btum\s+ko\b/gi, 'tumhe', 'Oblique pronoun: "tum ko" -> "tumhe".'],
      [/\bhum\s+ko\b/gi, 'humein', 'Oblique pronoun: "hum ko" -> "humein".'],
      [/\bvah\s+ko\b/gi, 'use', 'Oblique pronoun: "vah ko" -> "use".']
    ].forEach(function (r) {
      if (r[0].test(out)) {
        errors.push({ category: 'grammar', message: r[2] });
        out = out.replace(r[0], r[1]);
      }
    });

    // Oblique infinitive before postposition
    out = out.replace(/\b([a-z]+na)\s+(ke\s+liye|ke\s+baad|se\s+pehle|mein|par|ko|se)\b/gi, function (m, inf, postp) {
      const st = inf.toLowerCase().slice(0, -2);
      if (stems.has(st)) {
        errors.push({ category: 'tense', message: 'Oblique infinitive: "' + inf + ' ' + postp + '" -> "' + st + 'ne ' + postp + '".' });
        return st + 'ne ' + postp;
      }
      return m;
    });

    // Correlative linkers
    out = out.replace(/\b(halanki|yadyapi)\b([^.!?]+?)\blekin\b/gi, function (m, c1, mid) {
      errors.push({ category: 'connector', message: 'Hindi linker: "' + c1 + '" pairs with "phir bhi", not "lekin".' });
      return c1 + mid + 'phir bhi';
    });

    // Clause-level Subject-Copula & Gender/Number Agreement
    const clauses = out.split(/(\s*(?:aur|tatha|evam|lekin|parantu|magar|kintu|kyunki|chunki|isliye|isiliye|jabki|balki|phir bhi|[.!?])\s*)/i);
    const fixed = clauses.map(function (part) {
      if (/^\s*(?:aur|tatha|evam|lekin|parantu|magar|kintu|kyunki|chunki|isliye|isiliye|jabki|balki|phir bhi|[.!?])\s*$/i.test(part) || !part.trim()) return part;

      let c = part;
      const words = c.toLowerCase().match(/[a-z]+/g) || [];
      if (words.length === 0) return c;

      const introAdv = new Set(['halanki', 'yadyapi', 'darasal', 'shayad', 'aaj', 'kal', 'roz', 'abhi']);
      let subj = words[0];
      if (introAdv.has(subj) && words.length > 1) subj = words[1];

      if (subj === 'main') {
        c = c.replace(/\b(hai|ho|hain)\s*$/i, function (m) {
          errors.push({ category: 'tense', message: 'Hindi agreement: "main" takes "hoon", not "' + m.trim() + '".' });
          return 'hoon';
        });
      } else if (subj === 'tum') {
        c = c.replace(/\b(hoon|hai|hain)\s*$/i, function (m) {
          errors.push({ category: 'tense', message: 'Hindi agreement: "tum" takes "ho", not "' + m.trim() + '".' });
          return 'ho';
        });
      } else if (PLURAL_SUBJECTS.has(subj)) {
        c = c.replace(/\b(hoon|hai|ho)\s*$/i, function (m) {
          errors.push({ category: 'tense', message: 'Hindi agreement: "' + subj + '" takes "hain", not "' + m.trim() + '".' });
          return 'hain';
        });
      } else if (subj === 'vah' || subj === 'yeh' || FEM_SUBJECTS.has(subj) || MASC_SUBJECTS.has(subj)) {
        c = c.replace(/\b(hoon|ho)\s*$/i, function (m) {
          errors.push({ category: 'tense', message: 'Hindi agreement: "' + subj + '" takes "hai", not "' + m.trim() + '".' });
          return 'hai';
        });
      }

      const mode = FEM_SUBJECTS.has(subj) ? 'fem' : (MASC_SUBJECTS.has(subj) ? 'masc' : (PLURAL_SUBJECTS.has(subj) ? 'plural' : null));
      if (mode) {
        c = c.replace(/\b([a-zA-Z]+)\b/g, function (tok) {
          const rep = inflectWord(tok, mode, stems);
          if (rep && rep !== tok.toLowerCase()) {
            errors.push({ category: 'tense', message: 'Hindi ' + mode + ' agreement for "' + subj + '": "' + tok + '" -> "' + rep + '".' });
            return rep;
          }
          return tok;
        });
      }
      return c;
    });

    out = fixed.join('').replace(/\s+([.!?])/g, '$1').trim();

    const isQ = /\b(kya|kyun|kab|kahan|kaise|kaun|kisko)\b/i.test(out);
    if (out && !/[.!?]$/.test(out)) {
      const p = isQ ? '?' : '.';
      errors.push({ category: 'grammar', message: 'Added missing "' + p + '" at end of Hindi sentence.' });
      out += p;
    }

    const found = [];
    const low = out.toLowerCase();
    for (let i = 0; i < lex.linkers.hi.length; i++) {
      const item = lex.linkers.hi[i];
      const rx = new RegExp('\\b' + item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      if (rx.test(low)) found.push({ word: item.word + ' (' + item.pair + ')', group: item.group });
    }

    return { text: out, errors: errors, linkingWords: found };
  }

  global.GrammarApp.HindiGrammar = { checkAndCorrect: checkAndCorrect };
})(window);

