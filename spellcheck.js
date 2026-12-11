
(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  const ENGLISH_TYPOS = {
    teh: 'the', hte: 'the', adn: 'and', taht: 'that', wiht: 'with',
    recieve: 'receive', recieve: 'receive', beleive: 'believe', acheive: 'achieve',
    grammer: 'grammar', becuase: 'because', becasue: 'because', beacuse: 'because',
    skool: 'school', scool: 'school', techer: 'teacher', teachr: 'teacher',
    studnet: 'student', freind: 'friend', frend: 'friend', aple: 'apple', appel: 'apple',
    watar: 'water', boko: 'book', giong: 'going', eeting: 'eating', helo: 'hello',
    thier: 'their', langauge: 'language', alwyas: 'always', tommorow: 'tomorrow',
    tomorow: 'tomorrow', yestarday: 'yesterday', englsih: 'english',
    definately: 'definitely', seperate: 'separate', occured: 'occurred', untill: 'until',
    writting: 'writing', comming: 'coming', runing: 'running', stoped: 'stopped',
    alot: 'a lot', inspite: 'in spite', wich: 'which', wether: 'whether'
  };

  const HINDI_TYPOS = {
    mai: 'main', me: 'mein', men: 'mein', skul: 'school', skool: 'school',
    ischool: 'school', nahii: 'nahi', nhi: 'nahi', nahin: 'nahi',
    he: 'hai', hu: 'hoon', hun: 'hoon', hainn: 'hain',
    khaa: 'kha', jaata: 'jata', jaati: 'jati', jaate: 'jate',
    khaata: 'khata', khaati: 'khati', ladkaa: 'ladka', ladkii: 'ladki',
    paani: 'pani', kitaab: 'kitab', achhaa: 'achha', achcha: 'achha',
    bohot: 'bahut', bht: 'bahut', kyuki: 'kyunki', woh: 'vah',
    wo: 'vah', ye: 'yeh', ham: 'hum', rahaa: 'raha', rahii: 'rahi'
  };

  const VALID_CONTRACTIONS = new Set([
    "i'm", "i've", "i'll", "i'd", "you're", "you've", "you'll", "you'd",
    "he's", "he'll", "he'd", "she's", "she'll", "she'd", "it's", "it'll",
    "we're", "we've", "we'll", "we'd", "they're", "they've", "they'll", "they'd",
    "don't", "doesn't", "didn't", "can't", "won't", "wouldn't", "shouldn't",
    "couldn't", "mustn't", "isn't", "aren't", "wasn't", "weren't",
    "haven't", "hasn't", "hadn't", "that's", "there's", "here's", "what's", "who's", "let's"
  ]);

  const DEFER_TO_APOSTROPHE = new Set([
    'dont', 'doesnt', 'didnt', 'cant', 'wont', 'isnt', 'arent', 'wasnt', 'werent',
    'havent', 'hasnt', 'hadnt', 'shouldnt', 'wouldnt', 'couldnt', 'mustnt',
    'im', 'ive', 'youre', 'youve', 'youll', 'theyre', 'theyve', 'theyll',
    'weve', 'hes', 'shes', 'thats', 'theres', 'heres', 'whats', 'whos', 'lets'
  ]);

  function damerauLevenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = [];
    for (let i = 0; i <= m; i++) {
      dp[i] = new Array(n + 1).fill(0);
      dp[i][0] = i;
    }
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
        }
      }
    }
    return dp[m][n];
  }

  function matchCase(original, replacement) {
    if (original.length > 1 && original === original.toUpperCase()) return replacement.toUpperCase();
    if (original[0] === original[0].toUpperCase()) return replacement[0].toUpperCase() + replacement.slice(1);
    return replacement;
  }

  function isValidEnInflection(word, lex) {
    function has(w) { return lex.enPriority.has(w) || lex.enExtended.has(w); }
    if (word.endsWith('ies') && word.length > 4 && has(word.slice(0, -3) + 'y')) return true;
    if (word.endsWith('es') && word.length > 3 && has(word.slice(0, -2))) return true;
    if (word.endsWith('s') && word.length > 3 && has(word.slice(0, -1))) return true;
    if (word.endsWith('ly') && word.length > 4 && has(word.slice(0, -2))) return true;
    return false;
  }

  function findBest(lower, arr, maxDist) {
    let bestWord = null;
    let bestScore = Infinity;
    for (let i = 0; i < arr.length; i++) {
      const cand = arr[i];
      if (Math.abs(cand.length - lower.length) > maxDist) continue;
      const d = damerauLevenshtein(lower, cand);
      if (d <= maxDist) {
        const penalty = (cand[0] === lower[0] ? 0 : 0.25) + (cand.length === lower.length ? 0 : 0.15);
        const score = d + penalty;
        if (score < bestScore) {
          bestScore = score;
          bestWord = cand;
        }
      }
    }
    return bestWord ? { word: bestWord, dist: Math.floor(bestScore) } : null;
  }

  function checkAndCorrect(text, lang) {
    const lex = global.GrammarApp.Lexicon.get();
    const errors = [];
    const tokens = text.split(/(\s+|[.,!?;:"()]+)/);

    const out = tokens.map(function (token) {
      if (!/^[a-zA-Z']+$/.test(token)) return token;
      const lower = token.toLowerCase();

      if (lower.indexOf("'") !== -1) {
        if (VALID_CONTRACTIONS.has(lower) || /^[a-z]+'s$/.test(lower) || /^[a-z]+s'$/.test(lower)) {
          return token;
        }
      }

      if (lang === 'en') {
        if (DEFER_TO_APOSTROPHE.has(lower)) return token;
        if (lex.enPriority.has(lower) || lex.enExtended.has(lower) || isValidEnInflection(lower, lex)) return token;

        if (ENGLISH_TYPOS[lower]) {
          const fixed = matchCase(token, ENGLISH_TYPOS[lower]);
          errors.push({ category: 'spelling', message: 'Spelling: "' + token + '" -> "' + fixed + '" (typo rule).' });
          return fixed;
        }
        const maxDist = lower.length <= 4 ? 1 : 2;
        const hit = findBest(lower, lex.enPriorityArr, maxDist) || findBest(lower, lex.enExtendedArr, 1);
        if (hit) {
          const fixed = matchCase(token, hit.word);
          errors.push({ category: 'spelling', message: 'Spelling: "' + token + '" -> "' + fixed + '" (edit distance ' + hit.dist + ').' });
          return fixed;
        }
      } else {
        if (lex.hiDict.has(lower)) return token;
        if (HINDI_TYPOS[lower]) {
          const fixed = matchCase(token, HINDI_TYPOS[lower]);
          errors.push({ category: 'spelling', message: 'Hindi Spelling: "' + token + '" -> "' + fixed + '" (typo rule).' });
          return fixed;
        }
        const maxDist = lower.length <= 4 ? 1 : 2;
        const hit = findBest(lower, lex.hiDictArr, maxDist);
        if (hit) {
          const fixed = matchCase(token, hit.word);
          errors.push({ category: 'spelling', message: 'Hindi Spelling: "' + token + '" -> "' + fixed + '" (edit distance ' + hit.dist + ').' });
          return fixed;
        }
      }
      return token;
    });

    return { text: out.join(''), errors: errors };
  }

  global.GrammarApp.SpellCheck = { checkAndCorrect: checkAndCorrect };
})(window);
