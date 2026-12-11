

(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  const REQUIRED = {
    Devanagari: 'devanagari.js',
    Lexicon: 'lexicon_builder.js',
    SpellCheck: 'spellcheck.js',
    EnglishGrammar: 'grammar_english.js',
    HindiGrammar: 'grammar_hindi.js',
    Translator: 'translator.js'
  };

  function getMissingModules() {
    return Object.keys(REQUIRED)
      .filter(function (k) { return !global.GrammarApp[k]; })
      .map(function (k) { return k + ' (' + REQUIRED[k] + ')'; });
  }

  function detectLanguage(rawText, asciiText, selected, lex) {
    if (selected === 'en' || selected === 'hi') return selected;
    if (global.GrammarApp.Devanagari.isDevanagari(rawText)) return 'hi';

    const tokens = asciiText.toLowerCase().match(/[a-z]+/g) || [];
    let enScore = 0, hiScore = 0;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (lex.enPriority.has(t)) enScore += 2;
      else if (lex.enExtended.has(t)) enScore += 1;
      if (lex.hiDict.has(t)) hiScore += 2;
    }
    return hiScore > enScore ? 'hi' : 'en';
  }

  function detectTenses(text, lang) {
    const low = text.toLowerCase();
    const out = [];
    if (lang === 'en') {
      if (/\b(am|is|are)\s+[a-z]+ing\b/.test(low)) out.push('Present Continuous (be + V4)');
      if (/\b(was|were)\s+[a-z]+ing\b/.test(low)) out.push('Past Continuous (was/were + V4)');
      if (/\b(have|has)\s+[a-z]+\b/.test(low) && !/\b(have|has)\s+(a|an|the|to)\b/.test(low)) out.push('Present Perfect (have/has + V3)');
      if (/\bhad\s+[a-z]+\b/.test(low)) out.push('Past Perfect (had + V3)');
      if (/\b(will|shall|going to)\s+[a-z]+\b/.test(low)) out.push('Future Tense (will / going to + V1)');
      if (/\b(can|could|may|might|must|should|would)\s+[a-z]+\b/.test(low)) out.push('Modal Construction (modal + V1)');
      if (out.length === 0) out.push('Simple Present / Statement');
    } else {
      if (/\b(raha|rahi|rahe)\s+(hoon|hai|ho|hain)\b/.test(low)) out.push('Present Continuous (verb + raha/rahi/rahe + copula)');
      if (/\b(raha|rahi|rahe)\s+(tha|thi|the)\b/.test(low)) out.push('Past Continuous');
      if (/\b[a-z]+(ta|ti|te)\s+(hoon|hai|ho|hain)\b/.test(low)) out.push('Habitual Present (-ta/-ti/-te + copula)');
      if (/\b[a-z]+(unga|ungi|ega|egi|enge)\b/.test(low)) out.push('Future Tense (-ga/-gi/-ge)');
      if (/\b(sakta|sakti|sakte|chahiye)\b/.test(low)) out.push('Modal Construction');
      if (out.length === 0) out.push('Simple Hindi Clause');
    }
    return out;
  }

  function buildTokens(text, lang, lex) {
    const words = (text.match(/[a-zA-Z']+/g) || []).slice(0, 60);
    return words.map(function (orig) {
      const low = orig.toLowerCase();
      if (lang === 'en') {
        const ve = lex.verbs.anyForm[low];
        if (ve) {
          return {
            word: orig,
            role: 'English Verb',
            detail: 'HI: ' + ve.hiInf + ' | Forms: ' + ve.v1 + ' / ' + ve.v2 + ' / ' + ve.v3 + ' / ' + ve.v4 + ' / ' + ve.v5
          };
        }
        return {
          word: orig,
          role: low.indexOf("'") !== -1 ? 'Contraction / Possessive' : 'English Word',
          detail: lex.enToHi[low] ? ('HI pair: ' + lex.enToHi[low]) : 'Function / Context word'
        };
      } else {
        const isVerb = lex.verbs.hiVerbForms.has(low);
        return {
          word: orig,
          role: isVerb ? 'Hindi Verb Form' : 'Hindi Word',
          detail: lex.hiToEn[low] ? ('EN pair: ' + lex.hiToEn[low]) : (isVerb ? 'Inflected verb stem' : 'Auxiliary / Context word')
        };
      }
    });
  }

  function buildTips(errors, lang) {
    const cats = new Set(errors.map(function (e) { return e.category; }));
    const tips = [];
    if (cats.has('tense')) {
      tips.push(lang === 'en'
        ? 'Tense Rule: Modals & do/does/did take V1; have/has/had take V3; am/is/are/was/were take V4 (-ing) or passive V3.'
        : 'Hindi Verb Stack Rule: Trailing auxiliaries (e.g., "ja raha hoon") collapse into a fronted English auxiliary ("am going").');
    }
    if (cats.has('apostrophe')) tips.push('Apostrophe Rule: Use apostrophes for contractions (don\'t, you\'re, it\'s), never for possessive pronouns (its, your, their).');
    if (cats.has('connector')) tips.push('Connector Rule: Avoid double conjunctions ("Although ..., but ...") and place a comma after introductory adverbs.');
    if (cats.has('spelling')) tips.push('Spelling Rule: Auto-correct checks the deduplicated bilingual priority lexicon first.');
    if (tips.length === 0) tips.push('All checked spelling, tense, agreement, and connector rules passed.');
    return tips;
  }

  function process(options) {
    const opts = options || {};
    const rawInput = String(opts.text || '').trim();
    if (!rawInput) return { ok: false, error: 'Empty input text.' };

    const lex = global.GrammarApp.Lexicon.get();
    const dev = global.GrammarApp.Devanagari;
    const mode = opts.mode === 'learn' ? 'learn' : 'translate';
    const selectedLang = (opts.lang === 'en' || opts.lang === 'hi') ? opts.lang : 'auto';
    const normalize = opts.normalize !== false;
    const autocorrect = opts.autocorrect !== false;

    const hadDevanagari = dev.isDevanagari(rawInput);
    const internalAscii = hadDevanagari
      ? dev.toAscii(rawInput).replace(/\s+/g, ' ').trim()
      : rawInput.replace(/\s+/g, ' ').trim();

    const normalizedText = normalize ? internalAscii : rawInput;
    const detectedLang = detectLanguage(rawInput, internalAscii, selectedLang, lex);

    const spellRes = global.GrammarApp.SpellCheck.checkAndCorrect(internalAscii, detectedLang);
    const grammarRes = detectedLang === 'en'
      ? global.GrammarApp.EnglishGrammar.checkAndCorrect(spellRes.text)
      : global.GrammarApp.HindiGrammar.checkAndCorrect(spellRes.text);

    const allErrors = spellRes.errors.concat(grammarRes.errors);
    const outputText = autocorrect ? grammarRes.text : normalizedText;
    const textForTranslation = autocorrect ? grammarRes.text : internalAscii;
    const translation = global.GrammarApp.Translator.translate(textForTranslation, detectedLang);

    // Unicode Devanagari representations whenever language is Hindi
    const correctedDevanagari = detectedLang === 'hi' ? dev.toDevanagari(grammarRes.text) : '';
    const suggestedDevanagari = detectedLang === 'hi' ? dev.toDevanagari(grammarRes.text) : '';

    const analysisText = autocorrect ? grammarRes.text : internalAscii;
    const wordsArr = analysisText.match(/[a-zA-Z']+/g) || [];
    const accuracyScore = wordsArr.length === 0
      ? 100
      : Math.max(0, Math.round(100 - (allErrors.length / Math.max(wordsArr.length, 4)) * 100));

    return {
      ok: true,
      app: 'BhashaLab',
      mode: mode,
      settings: { lang: selectedLang, normalize: normalize, autocorrect: autocorrect },
      detectedLang: detectedLang,
      hadDevanagari: hadDevanagari,
      rawInput: rawInput,
      normalizedText: normalizedText,
      correctedText: outputText,
      correctedDevanagari: correctedDevanagari,
      suggestedText: grammarRes.text,
      suggestedDevanagari: suggestedDevanagari,
      errors: allErrors,
      linkingWords: grammarRes.linkingWords,
      translation: translation,
      analysis: {
        wordCount: wordsArr.length,
        issueCount: allErrors.length,
        accuracyScore: accuracyScore,
        sentenceType: /\?$/.test(analysisText) ? 'Question' : (/!$/.test(analysisText) ? 'Exclamation' : 'Statement'),
        tenses: detectTenses(analysisText, detectedLang),
        tokens: buildTokens(analysisText, detectedLang, lex),
        studyTips: buildTips(allErrors, detectedLang)
      }
    };
  }

  function getStats() {
    return global.GrammarApp.Lexicon.get().stats;
  }

  global.BhashaLab = { process: process, getStats: getStats, getMissingModules: getMissingModules };
})(window);
