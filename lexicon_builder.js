
(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  const VALID_SHORT_EN = new Set([
    'a', 'i', 'am', 'an', 'as', 'at', 'be', 'by', 'do', 'go', 'he', 'hi',
    'if', 'in', 'is', 'it', 'me', 'my', 'no', 'of', 'ok', 'on', 'or', 'so',
    'to', 'up', 'us', 'we'
  ]);

  function isCleanToken(w, isEn) {
    if (!w || !/^[a-z]+$/.test(w)) return false;
    if (/^(.)\1{2,}$/.test(w)) return false;
    if (isEn && w.length <= 2) return VALID_SHORT_EN.has(w);
    return true;
  }

  function buildLexicon() {
    const enToHi = Object.create(null);
    const hiToEn = Object.create(null);
    const enPriority = new Set();
    const enExtended = new Set();
    const hiDict = new Set();

    // Verb indices
    const verbEntries = [];
    const byV1 = Object.create(null);
    const byV2 = Object.create(null);
    const byV3 = Object.create(null);
    const byV4 = Object.create(null);
    const byV5 = Object.create(null);
    const anyVerbForm = Object.create(null);
    const enV1ToHiStem = Object.create(null);
    const hiStemToEnV1 = Object.create(null);
    const hiVerbStems = new Set();
    const hiVerbForms = new Set();

    let duplicatesRemoved = 0;

    function registerPair(enRaw, hiRaw, isPriority) {
      const en = String(enRaw || '').toLowerCase().trim();
      const hi = String(hiRaw || '').toLowerCase().trim();
      if (!en || !hi) return;

      if (enToHi[en]) {
        duplicatesRemoved++;
      } else {
        enToHi[en] = hi;
      }
      if (!hiToEn[hi]) {
        hiToEn[hi] = en;
      }

      // Register individual tokens into spellcheck sets
      en.split(/\s+/).forEach(function (tok) {
        if (isCleanToken(tok, true)) {
          if (isPriority) enPriority.add(tok);
          else if (!enPriority.has(tok)) enExtended.add(tok);
        }
      });
      hi.split(/\s+/).forEach(function (tok) {
        if (isCleanToken(tok, false)) hiDict.add(tok);
      });
    }

    // 1. Load Tier-1 Daily Bilingual Words
    const w1 = global.GrammarApp.BILINGUAL_WORDS_1 || {};
    Object.keys(w1).forEach(function (en) { registerPair(en, w1[en], true); });

    // 2. Load Tier-2 Domain Bilingual Words
    const w2 = global.GrammarApp.BILINGUAL_WORDS_2 || {};
    Object.keys(w2).forEach(function (en) { registerPair(en, w2[en], false); });

    // 3. Load Unified Bilingual Verbs (deduplicated by V1)
    const rawVerbs = (global.GrammarApp.RAW_BILINGUAL_VERBS || '').split('\n');
    for (let i = 0; i < rawVerbs.length; i++) {
      const line = rawVerbs[i].trim();
      if (!line) continue;
      const parts = line.split(',');
      if (parts.length < 7) continue;

      const v1 = parts[0].toLowerCase().trim();
      if (byV1[v1]) {
        duplicatesRemoved++;
        continue;
      }

      const v2All = parts[1].toLowerCase().trim().split('|');
      const v3All = parts[2].toLowerCase().trim().split('|');
      const v4 = parts[3].toLowerCase().trim();
      const v5 = parts[4].toLowerCase().trim();
      const hiStem = parts[5].toLowerCase().trim();
      const hiInf = parts[6].toLowerCase().trim();

      const entry = {
        v1: v1, v2: v2All[0], v2All: v2All, v3: v3All[0], v3All: v3All,
        v4: v4, v5: v5, hiStem: hiStem, hiInf: hiInf
      };
      verbEntries.push(entry);

      byV1[v1] = entry;
      v2All.forEach(function (f) { byV2[f] = entry; });
      v3All.forEach(function (f) { byV3[f] = entry; });
      byV4[v4] = entry;
      byV5[v5] = entry;

      [v1].concat(v2All, v3All, [v4, v5]).forEach(function (f) {
        if (isCleanToken(f, true)) enPriority.add(f);
        if (!anyVerbForm[f]) anyVerbForm[f] = entry;
      });

      enV1ToHiStem[v1] = hiStem;
      const rootStem = hiStem.split(' ').pop();
      if (hiStem.indexOf(' ') === -1 && !hiStemToEnV1[hiStem]) {
        hiStemToEnV1[hiStem] = v1;
      }
      if (rootStem && rootStem.length >= 2) {
        hiVerbStems.add(rootStem);
        [
          rootStem, rootStem + 'na', rootStem + 'ne', rootStem + 'ni',
          rootStem + 'ta', rootStem + 'ti', rootStem + 'te',
          rootStem + 'a', rootStem + 'i', rootStem + 'e',
          rootStem + 'ya', rootStem + 'yi', rootStem + 'ye',
          rootStem + 'unga', rootStem + 'ungi',
          rootStem + 'ega', rootStem + 'egi', rootStem + 'enge',
          rootStem + 'kar'
        ].forEach(function (hf) {
          if (isCleanToken(hf, false)) {
            hiVerbForms.add(hf);
            hiDict.add(hf);
          }
        });
      }

      registerPair(v1, hiInf, true);
    }

    // Ensure essential Hindi stems map cleanly to English
    hiStemToEnV1.kar = 'do';
    hiStemToEnV1.ho = 'be';

    // 4. Load Unified Bilingual Linkers (deduplicated)
    const linkers = global.GrammarApp.BILINGUAL_LINKERS || [];
    const enLinkers = [];
    const hiLinkers = [];
    const seenEnL = new Set();
    const seenHiL = new Set();

    for (let i = 0; i < linkers.length; i++) {
      const item = linkers[i];
      registerPair(item.en, item.hi, true);
      if (!seenEnL.has(item.en)) {
        seenEnL.add(item.en);
        enLinkers.push({ word: item.en, pair: item.hi, group: item.group });
      }
      if (!seenHiL.has(item.hi)) {
        seenHiL.add(item.hi);
        hiLinkers.push({ word: item.hi, pair: item.en, group: item.group });
      }
    }

    // Add essential Hindi grammatical auxiliaries & gendered variants to hiDict / hiToEn
    [
      'hoon', 'hai', 'ho', 'hain', 'tha', 'thi', 'the', 'raha', 'rahi', 'rahe',
      'sakta', 'sakti', 'sakte', 'chuka', 'chuki', 'chuke', 'chahiye', 'wala', 'wali', 'wale',
      'gaya', 'gayi', 'gaye', 'aaya', 'aayi', 'aaye', 'kiya', 'kiyi', 'kiye',
      'meri', 'mere', 'tumhari', 'tumhare', 'aap', 'aapka', 'aapki', 'aapke',
      'achhi', 'achhe', 'badi', 'bade', 'chhoti', 'chhote', 'nayi', 'naye', 'purani', 'purane'
    ].forEach(function (hw) { hiDict.add(hw); });

    hiToEn.aap = 'you';
    hiToEn.meri = 'my';
    hiToEn.mere = 'my';
    hiToEn.tumhari = 'your';
    hiToEn.aapka = 'your';
    hiToEn.achhi = 'good';
    hiToEn.achhe = 'good';
    hiToEn.badi = 'big';
    hiToEn.chhoti = 'small';

    // Add essential English modals & auxiliaries to enPriority
    [
      'am', 'is', 'are', 'was', 'were', 'been', 'being', 'has', 'had', 'did', 'does', 'done',
      'can', 'could', 'may', 'might', 'must', 'shall', 'should', 'will', 'would', 'cannot',
      'the', 'ram', 'sita', 'riya', 'honest', 'university', 'uniform', 'umbrella', 'european'
    ].forEach(function (ew) { enPriority.add(ew); });

    return {
      enToHi: enToHi,
      hiToEn: hiToEn,
      enPriority: enPriority,
      enExtended: enExtended,
      enPriorityArr: Array.from(enPriority),
      enExtendedArr: Array.from(enExtended),
      hiDict: hiDict,
      hiDictArr: Array.from(hiDict),
      verbs: {
        entries: verbEntries,
        byV1: byV1, byV2: byV2, byV3: byV3, byV4: byV4, byV5: byV5,
        anyForm: anyVerbForm,
        enV1ToHiStem: enV1ToHiStem,
        hiStemToEnV1: hiStemToEnV1,
        hiVerbStems: hiVerbStems,
        hiVerbForms: hiVerbForms
      },
      linkers: { en: enLinkers, hi: hiLinkers },
      stats: {
        bilingualPairs: Object.keys(enToHi).length,
        enWords: enPriority.size + enExtended.size,
        hiWords: hiDict.size,
        verbsCount: verbEntries.length,
        linkersCount: enLinkers.length,
        duplicatesRemoved: duplicatesRemoved
      }
    };
  }

  let CACHE = null;
  function getLexicon() {
    if (!CACHE) CACHE = buildLexicon();
    return CACHE;
  }

  global.GrammarApp.Lexicon = { get: getLexicon };
})(window);
