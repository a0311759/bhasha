

(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  const SUBJECTS = [
    { en: 'i',        hi: 'main',     person: 1, num: 'sg', gender: 'm' },
    { en: 'we',       hi: 'hum',      person: 1, num: 'pl', gender: 'm' },
    { en: 'you',      hi: 'tum',      person: 2, num: 'sg', gender: 'm' },
    { en: 'he',       hi: 'vah',      person: 3, num: 'sg', gender: 'm' },
    { en: 'she',      hi: 'vah',      person: 3, num: 'sg', gender: 'f' },
    { en: 'it',       hi: 'yeh',      person: 3, num: 'sg', gender: 'm' },
    { en: 'they',     hi: 've',       person: 3, num: 'pl', gender: 'm' },
    { en: 'boy',      hi: 'ladka',    person: 3, num: 'sg', gender: 'm' },
    { en: 'girl',     hi: 'ladki',    person: 3, num: 'sg', gender: 'f' },
    { en: 'boys',     hi: 'ladke',    person: 3, num: 'pl', gender: 'm' },
    { en: 'girls',    hi: 'ladkiyan', person: 3, num: 'pl', gender: 'f' },
    { en: 'man',      hi: 'aadmi',    person: 3, num: 'sg', gender: 'm' },
    { en: 'woman',    hi: 'aurat',    person: 3, num: 'sg', gender: 'f' },
    { en: 'teacher',  hi: 'shikshak', person: 3, num: 'sg', gender: 'm' },
    { en: 'student',  hi: 'chhatra',  person: 3, num: 'sg', gender: 'm' },
    { en: 'mother',   hi: 'maa',      person: 3, num: 'sg', gender: 'f' },
    { en: 'father',   hi: 'pita',     person: 3, num: 'sg', gender: 'm' },
    { en: 'brother',  hi: 'bhai',     person: 3, num: 'sg', gender: 'm' },
    { en: 'sister',   hi: 'behen',    person: 3, num: 'sg', gender: 'f' },
    { en: 'ram',      hi: 'ram',      person: 3, num: 'sg', gender: 'm' },
    { en: 'sita',     hi: 'sita',     person: 3, num: 'sg', gender: 'f' },
    { en: 'riya',     hi: 'riya',     person: 3, num: 'sg', gender: 'f' }
  ];

  const EN_PREPS = { in: 'mein', on: 'par', at: 'par', from: 'se', to: 'ko', with: 'ke saath', for: 'ke liye', of: 'ka', by: 'ke dwara', under: 'ke neeche', near: 'ke paas' };
  const HI_POSTP = { mein: 'in', par: 'on', se: 'from', ko: 'to', ka: 'of', ki: 'of', ke: 'of' };
  const WH_EN_TO_HI = { what: 'kya', where: 'kahan', when: 'kab', why: 'kyun', how: 'kaise', who: 'kaun' };
  const WH_HI_TO_EN = { kya: 'what', kahan: 'where', kab: 'when', kyun: 'why', kaise: 'how', kaun: 'who' };

  const IRREG_HI_PAST = {
    gaya: 'go', gayi: 'go', gaye: 'go', aaya: 'come', aayi: 'come', aaye: 'come',
    khaya: 'eat', khayi: 'eat', piya: 'drink', padha: 'read', likha: 'write',
    khela: 'play', kiya: 'do', dekha: 'see', bola: 'speak', diya: 'give', liya: 'take'
  };

  function expandContractions(t) {
    return t
      .replace(/\bi'm\b/gi, 'i am').replace(/\byou're\b/gi, 'you are').replace(/\bhe's\b/gi, 'he is')
      .replace(/\bshe's\b/gi, 'she is').replace(/\bit's\b/gi, 'it is').replace(/\bwe're\b/gi, 'we are')
      .replace(/\bthey're\b/gi, 'they are').replace(/\bi've\b/gi, 'i have').replace(/\bi'll\b/gi, 'i will')
      .replace(/\bdon't\b/gi, 'do not').replace(/\bdoesn't\b/gi, 'does not').replace(/\bdidn't\b/gi, 'did not')
      .replace(/\bisn't\b/gi, 'is not').replace(/\baren't\b/gi, 'are not').replace(/\bwasn't\b/gi, 'was not')
      .replace(/\bweren't\b/gi, 'were not').replace(/\bwon't\b/gi, 'will not').replace(/\bcan't\b/gi, 'can not')
      .replace(/\bhaven't\b/gi, 'have not').replace(/\bhasn't\b/gi, 'has not').replace(/\bhadn't\b/gi, 'had not');
  }

  function getHindiCopula(subj, tense) {
    if (tense === 'past') return subj.num === 'pl' ? 'the' : (subj.gender === 'f' ? 'thi' : 'tha');
    if (subj.person === 1 && subj.num === 'sg') return 'hoon';
    if (subj.person === 2 && subj.num === 'sg') return 'ho';
    if (subj.num === 'pl') return 'hain';
    return 'hai';
  }

  function conjugateHindi(hiStem, subj, aspect, tense, modal) {
    const cop = getHindiCopula(subj, tense);
    const parts = hiStem.split(' ');
    const pre = parts.length > 1 ? parts.slice(0, -1).join(' ') + ' ' : '';
    const root = parts[parts.length - 1];

    if (modal === 'can') return pre + root + ' ' + (subj.num === 'pl' ? 'sakte' : (subj.gender === 'f' ? 'sakti' : 'sakta')) + ' ' + cop;
    if (modal === 'should' || modal === 'must') return pre + root + 'na chahiye';
    if (aspect === 'future') {
      if (subj.person === 1 && subj.num === 'sg') return pre + root + (subj.gender === 'f' ? 'ungi' : 'unga');
      return pre + root + (subj.num === 'pl' ? 'enge' : (subj.gender === 'f' ? 'egi' : 'ega'));
    }
    if (aspect === 'continuous') {
      return pre + root + ' ' + (subj.num === 'pl' ? 'rahe' : (subj.gender === 'f' ? 'rahi' : 'raha')) + ' ' + cop;
    }
    if (aspect === 'perfect' || tense === 'past') {
      const irr = { ja: ['gaya', 'gayi', 'gaye'], kar: ['kiya', 'ki', 'kiye'], aa: ['aaya', 'aayi', 'aaye'], kha: ['khaya', 'khayi', 'khaye'], de: ['diya', 'di', 'diye'], le: ['liya', 'li', 'liye'] };
      const idx = subj.num === 'pl' ? 2 : (subj.gender === 'f' ? 1 : 0);
      const perf = irr[root] ? irr[root][idx] : (root + ['a', 'i', 'e'][idx]);
      return aspect === 'perfect' ? (pre + perf + ' ' + cop) : (pre + perf);
    }
    return pre + root + (subj.num === 'pl' ? 'te' : (subj.gender === 'f' ? 'ti' : 'ta')) + ' ' + cop;
  }

  function translateEnClauseToHi(clause, lex) {
    const tokens = expandContractions(clause).toLowerCase().match(/[a-z0-9]+/g) || [];
    if (tokens.length === 0) return clause.trim();

    let idx = 0;
    let leadQ = '';
    if (WH_EN_TO_HI[tokens[idx]]) { leadQ = WH_EN_TO_HI[tokens[idx]]; idx++; }

    let tense = 'present', aspect = 'simple', modal = null, isNeg = false, hasBe = false;
    if (['am', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'will', 'can'].indexOf(tokens[idx]) !== -1) {
      const inv = tokens[idx];
      if (!leadQ) leadQ = 'kya';
      if (inv === 'was' || inv === 'were' || inv === 'did') tense = 'past';
      if (inv === 'will') aspect = 'future';
      if (inv === 'can') modal = 'can';
      if (['am', 'is', 'are', 'was', 'were'].indexOf(inv) !== -1) hasBe = true;
      idx++;
    }
    if (tokens[idx] === 'the') idx++;

    const sMatch = SUBJECTS.find(function (s) { return s.en === tokens[idx]; });
    const subj = sMatch || (tokens[idx] ? { en: tokens[idx], hi: lex.enToHi[tokens[idx]] || tokens[idx], person: 3, num: 'sg', gender: 'm' } : null);
    if (subj) idx++;

    while (idx < tokens.length) {
      const tk = tokens[idx];
      if (tk === 'am' || tk === 'is' || tk === 'are') { tense = 'present'; hasBe = true; idx++; }
      else if (tk === 'was' || tk === 'were') { tense = 'past'; hasBe = true; idx++; }
      else if (tk === 'will' || tk === 'shall') { aspect = 'future'; idx++; }
      else if (tk === 'can' || tk === 'could') { modal = 'can'; idx++; }
      else if (tk === 'should' || tk === 'must') { modal = tk; idx++; }
      else if (tk === 'do' || tk === 'does') { tense = 'present'; idx++; }
      else if (tk === 'did') { tense = 'past'; idx++; }
      else if (tk === 'have' || tk === 'has') { tense = 'present'; aspect = 'perfect'; idx++; }
      else if (tk === 'had') { tense = 'past'; aspect = 'perfect'; idx++; }
      else if (tk === 'not') { isNeg = true; idx++; }
      else break;
    }

    if (tokens[idx] === 'going' && tokens[idx + 1] === 'to' && tokens[idx + 2]) {
      aspect = 'future';
      idx += 2;
    }

    let hiStem = null, enV1 = null;
    if (idx < tokens.length) {
      const ve = lex.verbs.anyForm[tokens[idx]];
      if (ve) {
        enV1 = ve.v1;
        hiStem = ve.hiStem;
        if (tokens[idx] === ve.v4) aspect = 'continuous';
        else if (ve.v2All.indexOf(tokens[idx]) !== -1 && tokens[idx] !== ve.v1 && aspect === 'simple') tense = 'past';
        hasBe = false;
        idx++;
      }
    }

    const rest = tokens.slice(idx);
    const objs = [];
    for (let i = 0; i < rest.length; i++) {
      const tk = rest[i];
      if (tk === 'the') continue;
      if (EN_PREPS[tk] && i + 1 < rest.length) {
        let nxt = rest[i + 1];
        if (nxt === 'the' || nxt === 'a' || nxt === 'an') { i++; nxt = rest[i + 1] || ''; }
        const hn = lex.enToHi[nxt] || nxt;
        if (tk === 'to' && enV1 === 'go') objs.push(hn);
        else if (hn) objs.push(hn + ' ' + EN_PREPS[tk]);
        i++;
      } else {
        const v4Entry = lex.verbs.byV4[tk];
        let hw = lex.enToHi[tk] || (v4Entry ? (v4Entry.hiStem + ' raha') : tk);
        if (subj && subj.gender === 'f') {
          if (hw === 'achha') hw = 'achhi';
          else if (hw === 'bada') hw = 'badi';
          else if (hw === 'chhota') hw = 'chhoti';
        }
        objs.push(hw);
      }
    }

    const out = [];
    if (leadQ === 'kya') out.push('kya');
    if (subj) out.push(subj.hi);
    if (leadQ && leadQ !== 'kya') out.push(leadQ);
    if (objs.length > 0) out.push(objs.join(' '));
    if (isNeg) out.push('nahi');

    const activeSubj = subj || { person: 3, num: 'sg', gender: 'm' };
    if (hiStem) out.push(conjugateHindi(hiStem, activeSubj, aspect, tense, modal));
    else if (hasBe) out.push(getHindiCopula(activeSubj, tense));
    else if (aspect === 'perfect') out.push('ke paas ' + getHindiCopula(activeSubj, tense));

    return out.length > 0 ? out.join(' ') : tokens.map(function (t) { return lex.enToHi[t] || t; }).join(' ');
  }

  function translateHiClauseToEn(clause, lex) {
    const tokens = clause.toLowerCase().match(/[a-z0-9]+/g) || [];
    if (tokens.length === 0) return clause.trim();

    let startIdx = 0, isYesNo = false, frontedWh = '';
    if (tokens[0] === 'kya' && tokens.length > 2) { isYesNo = true; startIdx = 1; }

    let endIdx = tokens.length - 1;
    let tense = 'present', aspect = 'simple', modal = null, hasAux = false;
    let infP = null, infN = null, infG = null;

    const last = tokens[endIdx];
    if (['hoon', 'hai', 'ho', 'hain'].indexOf(last) !== -1) {
      tense = 'present'; hasAux = true;
      if (last === 'hoon') { infP = 1; infN = 'sg'; }
      else if (last === 'ho') { infP = 2; infN = 'sg'; }
      else if (last === 'hain') infN = 'pl';
      endIdx--;
    } else if (['tha', 'thi', 'the'].indexOf(last) !== -1) {
      tense = 'past'; hasAux = true;
      if (last === 'thi') infG = 'f';
      else if (last === 'the') infN = 'pl';
      endIdx--;
    } else if (last === 'chahiye') {
      modal = 'should'; endIdx--;
    }

    if (endIdx >= startIdx) {
      const pAux = tokens[endIdx];
      if (['raha', 'rahi', 'rahe'].indexOf(pAux) !== -1) {
        aspect = 'continuous';
        if (pAux === 'rahi') infG = 'f';
        else if (pAux === 'rahe') infN = 'pl';
        endIdx--;
      } else if (['sakta', 'sakti', 'sakte'].indexOf(pAux) !== -1) {
        modal = 'can';
        if (pAux === 'sakti') infG = 'f';
        endIdx--;
      } else if (['chuka', 'chuki', 'chuke'].indexOf(pAux) !== -1) {
        aspect = 'perfect';
        if (pAux === 'chuki') infG = 'f';
        endIdx--;
      } else if (['wala', 'wali', 'wale'].indexOf(pAux) !== -1) {
        aspect = 'future';
        if (pAux === 'wali') infG = 'f';
        endIdx--;
      }
    }

    let enV1 = null;
    if (endIdx >= startIdx) {
      const vt = tokens[endIdx];
      if (IRREG_HI_PAST[vt]) {
        enV1 = IRREG_HI_PAST[vt];
        if (!hasAux) tense = 'past'; else aspect = 'perfect';
        if (/(i|yi)$/.test(vt)) infG = 'f';
        endIdx--;
      } else if ((vt.endsWith('na') || vt.endsWith('ne')) && lex.verbs.hiStemToEnV1[vt.slice(0, -2)]) {
        enV1 = lex.verbs.hiStemToEnV1[vt.slice(0, -2)];
        endIdx--;
      } else {
        const stems = Object.keys(lex.verbs.hiStemToEnV1);
        for (let i = 0; i < stems.length; i++) {
          const st = stems[i];
          if (vt === st || vt === st + 'ta' || vt === st + 'ti' || vt === st + 'te' ||
              vt === st + 'unga' || vt === st + 'ungi' || vt === st + 'ega' || vt === st + 'egi' || vt === st + 'enge') {
            enV1 = lex.verbs.hiStemToEnV1[st];
            if (/(unga|ungi|ega|egi|enge)$/.test(vt)) aspect = 'future';
            if (/(unga|ungi)$/.test(vt)) { infP = 1; infN = 'sg'; }
            if (/(ti|ungi|egi)$/.test(vt)) infG = 'f';
            if (/(te|enge)$/.test(vt)) infN = 'pl';
            endIdx--;
            break;
          }
        }
      }
    }

    let subj = null;
    if (startIdx <= endIdx) {
      const ft = tokens[startIdx];
      const sm = SUBJECTS.find(function (s) { return s.hi === ft; });
      if (sm) {
        subj = Object.assign({}, sm);
        if (ft === 'vah' && infG === 'f') { subj.en = 'she'; subj.gender = 'f'; }
        startIdx++;
      } else if (ft === 'aap') { subj = { en: 'you', hi: 'aap', person: 2, num: 'pl', gender: 'm' }; startIdx++; }
      else if (ft === 'mujhe') { subj = { en: 'i', hi: 'mujhe', person: 1, num: 'sg', gender: 'm' }; if (modal === 'should' && !enV1) modal = 'need'; startIdx++; }
      else if (ft === 'tumhe' || ft === 'tumhein') { subj = { en: 'you', hi: ft, person: 2, num: 'sg', gender: 'm' }; startIdx++; }
      else if (ft === 'humein') { subj = { en: 'we', hi: 'humein', person: 1, num: 'pl', gender: 'm' }; startIdx++; }
      else if (ft === 'use') { subj = { en: infG === 'f' ? 'she' : 'he', hi: 'use', person: 3, num: 'sg', gender: infG || 'm' }; startIdx++; }
      else if (!WH_HI_TO_EN[ft] && !HI_POSTP[tokens[startIdx + 1]]) {
        subj = { en: lex.hiToEn[ft] || ft, hi: ft, person: 3, num: infN || 'sg', gender: infG || 'm' };
        startIdx++;
      }
    }
    if (!subj) {
      if (infP === 1) subj = { en: 'i', hi: 'main', person: 1, num: 'sg', gender: 'm' };
      else if (infP === 2) subj = { en: 'you', hi: 'tum', person: 2, num: 'sg', gender: 'm' };
      else if (infN === 'pl') subj = { en: 'they', hi: 've', person: 3, num: 'pl', gender: 'm' };
      else if (infG === 'f') subj = { en: 'she', hi: 'vah', person: 3, num: 'sg', gender: 'f' };
      else subj = { en: 'he', hi: 'vah', person: 3, num: 'sg', gender: 'm' };
    }

    let isNeg = false;
    const mid = tokens.slice(startIdx, endIdx + 1);
    const objs = [];
    for (let i = 0; i < mid.length; i++) {
      const tk = mid[i];
      if (tk === 'nahi' || tk === 'na') { isNeg = true; continue; }
      if (WH_HI_TO_EN[tk] && !frontedWh) { frontedWh = WH_HI_TO_EN[tk]; continue; }
      if (tk === 'ke' && mid[i + 1] === 'saath' && objs.length > 0) { objs.push('with ' + objs.pop()); i++; continue; }
      if (tk === 'ke' && mid[i + 1] === 'liye' && objs.length > 0) { objs.push('for ' + objs.pop()); i++; continue; }
      if (HI_POSTP[tk] && objs.length > 0) { objs.push(HI_POSTP[tk] + ' ' + objs.pop()); continue; }
      objs.push(lex.hiToEn[tk] || tk);
    }

    const is3Sg = subj.person === 3 && subj.num === 'sg';
    const enSubj = subj.en === 'i' ? 'I' : subj.en;
    const ve = enV1 ? lex.verbs.byV1[enV1] : null;
    let auxFront = '', vp = '';

    if (modal === 'need' && !ve) {
      vp = isNeg ? (is3Sg ? 'does not need' : 'do not need') : (is3Sg ? 'needs' : 'need');
    } else if (ve) {
      if (modal === 'can') { auxFront = 'can'; vp = isNeg ? 'cannot ' + ve.v1 : 'can ' + ve.v1; }
      else if (modal === 'should') { auxFront = 'should'; vp = isNeg ? 'should not ' + ve.v1 : 'should ' + ve.v1; }
      else if (aspect === 'future') { auxFront = 'will'; vp = isNeg ? 'will not ' + ve.v1 : 'will ' + ve.v1; }
      else if (aspect === 'continuous') {
        const be = tense === 'past' ? ((subj.en === 'i' || is3Sg) ? 'was' : 'were') : (subj.en === 'i' ? 'am' : (is3Sg ? 'is' : 'are'));
        auxFront = be; vp = isNeg ? (be + ' not ' + ve.v4) : (be + ' ' + ve.v4);
      } else if (aspect === 'perfect') {
        const hv = tense === 'past' ? 'had' : (is3Sg ? 'has' : 'have');
        auxFront = hv; vp = isNeg ? (hv + ' not ' + ve.v3) : (hv + ' ' + ve.v3);
      } else if (tense === 'past') {
        auxFront = 'did'; vp = isNeg ? ('did not ' + ve.v1) : ve.v2;
      } else {
        auxFront = is3Sg ? 'does' : 'do'; vp = isNeg ? (auxFront + ' not ' + ve.v1) : (is3Sg ? ve.v5 : ve.v1);
      }
      if (ve.v1 === 'go' && objs.length > 0 && !/^(to|in|from|at)\b/.test(objs[0]) && objs[0] !== 'home') {
        objs[0] = 'to ' + objs[0];
      }
    } else if (hasAux) {
      const be = tense === 'past' ? ((subj.en === 'i' || is3Sg) ? 'was' : 'were') : (subj.en === 'i' ? 'am' : (is3Sg ? 'is' : 'are'));
      auxFront = be; vp = isNeg ? (be + ' not') : be;
    }

    const out = [];
    if (frontedWh && auxFront) {
      out.push(frontedWh, auxFront, enSubj);
      const rem = vp.replace(new RegExp('^' + auxFront + '\\s*'), '');
      if (rem) out.push(rem);
    } else if (isYesNo && auxFront) {
      out.push(auxFront, enSubj);
      const rem = vp.replace(new RegExp('^' + auxFront + '\\s*'), '');
      if (rem) out.push(rem);
    } else {
      out.push(enSubj);
      if (vp) out.push(vp);
    }
    if (objs.length > 0) out.push(objs.join(' '));
    return out.length > 0 ? out.join(' ') : tokens.map(function (t) { return lex.hiToEn[t] || t; }).join(' ');
  }

  function translate(text, sourceLang) {
    const trimmed = (text || '').trim();
    if (!trimmed) {
      return {
        translatedText: '',
        translatedDevanagari: '',
        sourceLang: sourceLang,
        targetLang: sourceLang === 'en' ? 'hi' : 'en',
        direction: ''
      };
    }

    const lex = global.GrammarApp.Lexicon.get();
    const cases = global.GrammarApp.PHRASE_SPECIAL_CASES || [];
    const sentences = trimmed.match(/[^.!?]+[.!?]*/g) || [trimmed];

    const outSentences = sentences.map(function (sent) {
      const clean = sent.trim();
      for (let i = 0; i < cases.length; i++) {
        if (cases[i].srcLang === sourceLang && cases[i].rx.test(clean)) {
          return clean.replace(cases[i].rx, cases[i].out);
        }
      }
      const pMatch = clean.match(/([.!?])$/);
      const endP = pMatch ? pMatch[1] : (/\b(kya|kahan|kab|kyun|kaise|kaun|what|where|when|why|how|who)\b/i.test(clean) ? '?' : '.');
      const body = clean.replace(/[.!?]+$/, '');

      if (sourceLang === 'en') {
        const parts = body.split(/\b(and|but|because|so|or|although|though|however|therefore|while|if)\b/i);
        const joined = parts.map(function (p) {
          const t = p.trim(), l = t.toLowerCase();
          if (!t) return '';
          if (lex.enToHi[l] && ['and', 'but', 'because', 'so', 'or', 'although', 'though', 'however', 'therefore', 'while', 'if'].indexOf(l) !== -1) return lex.enToHi[l];
          return translateEnClauseToHi(t, lex);
        }).filter(Boolean).join(' ');
        return (joined || body) + endP;
      } else {
        const parts = body.split(/\b(aur|tatha|evam|lekin|parantu|magar|kyunki|chunki|isliye|isiliye|ya|athva|halanki|yadyapi|jabki|agar|yadi)\b/i);
        let joined = parts.map(function (p) {
          const t = p.trim(), l = t.toLowerCase();
          if (!t) return '';
          if (lex.hiToEn[l] && ['aur', 'tatha', 'evam', 'lekin', 'parantu', 'magar', 'kyunki', 'chunki', 'isliye', 'isiliye', 'ya', 'athva', 'halanki', 'yadyapi', 'jabki', 'agar', 'yadi'].indexOf(l) !== -1) return lex.hiToEn[l];
          return translateHiClauseToEn(t, lex);
        }).filter(Boolean).join(' ') || body;
        joined = joined[0].toUpperCase() + joined.slice(1);
        return joined + endP;
      }
    });

    const translatedAscii = outSentences.join(' ');
    const targetLang = sourceLang === 'en' ? 'hi' : 'en';
    const translatedDevanagari = targetLang === 'hi'
      ? global.GrammarApp.Devanagari.toDevanagari(translatedAscii)
      : '';

    return {
      translatedText: translatedAscii,
      translatedDevanagari: translatedDevanagari,
      sourceLang: sourceLang,
      targetLang: targetLang,
      direction: sourceLang === 'en' ? 'English -> Hindi (SVO -> SOV)' : 'Hindi -> English (SOV -> SVO)'
    };
  }

  global.GrammarApp.Translator = { translate: translate };
})(window);
