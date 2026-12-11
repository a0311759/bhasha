
(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  const AMBIGUOUS_NOUN_OR_ADJ = new Set([
    'open', 'close', 'clean', 'clear', 'dry', 'empty', 'free', 'full', 'light', 'warm',
    'cool', 'calm', 'fit', 'present', 'separate', 'complete', 'correct', 'right', 'wrong',
    'round', 'safe', 'same', 'short', 'slow', 'still', 'straight', 'true', 'wet', 'fine',
    'work', 'time', 'water', 'food', 'money', 'help', 'care', 'hope', 'love', 'rest',
    'dream', 'doubt', 'fear', 'class', 'order', 'plan', 'room', 'place', 'face', 'name',
    'point', 'taste', 'smell', 'sound', 'heat', 'cold', 'rain', 'wind', 'fire', 'air',
    'book', 'pen', 'phone', 'car', 'bus', 'train', 'job', 'bill', 'cash', 'card', 'bank',
    'answer', 'question', 'problem', 'idea', 'reason', 'truth', 'mistake', 'line', 'end',
    'walk', 'run', 'ride', 'drive', 'sleep', 'drink', 'smile', 'laugh', 'cry', 'look', 'talk',
    'change', 'check', 'test', 'offer', 'promise', 'rule', 'need', 'pass', 'pay', 'print',
    'search', 'share', 'show', 'start', 'stay', 'stop', 'study', 'support', 'travel', 'try', 'turn', 'use', 'visit', 'wait', 'wash', 'wish'
  ]);

  const SINGULAR_SUBJECTS = new Set([
    'he', 'she', 'it', 'this', 'that', 'everyone', 'everybody', 'someone', 'somebody',
    'anyone', 'anybody', 'nobody', 'nothing', 'everything', 'boy', 'girl', 'man', 'woman',
    'child', 'baby', 'teacher', 'student', 'doctor', 'nurse', 'driver', 'worker', 'boss',
    'friend', 'mother', 'father', 'brother', 'sister', 'son', 'daughter', 'husband', 'wife',
    'dog', 'cat', 'bird', 'box', 'book', 'car', 'bus', 'train', 'phone', 'computer', 'ram',
    'sita', 'riya', 'india', 'weather', 'water', 'food', 'music', 'time', 'life', 'work',
    'school', 'company', 'team', 'family', 'group', 'class'
  ]);

  const PLURAL_SUBJECTS = new Set([
    'you', 'we', 'they', 'these', 'those', 'people', 'men', 'women', 'children', 'parents',
    'friends', 'students', 'teachers', 'boys', 'girls', 'books', 'apples', 'pencils', 'boxes',
    'dogs', 'cats', 'cars', 'houses', 'days', 'years', 'things', 'eyes', 'feet', 'teeth',
    'words', 'ideas', 'numbers', 'rights', 'laws', 'rules', 'systems'
  ]);

  const UNCOUNTABLE_NOUNS = new Set([
    'water', 'milk', 'tea', 'coffee', 'juice', 'rice', 'bread', 'sugar', 'salt', 'oil',
    'butter', 'cheese', 'meat', 'food', 'money', 'cash', 'time', 'work', 'air', 'rain',
    'music', 'news', 'information', 'advice', 'weather', 'health', 'love', 'energy',
    'paper', 'ice', 'soup', 'evidence', 'knowledge', 'research', 'software', 'data'
  ]);

  const PROPER_NOUNS = new Set([
    'india', 'delhi', 'english', 'hindi', 'riya', 'ram', 'sita', 'europe',
    'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday',
    'january', 'february', 'march', 'april', 'june', 'july', 'august',
    'september', 'october', 'november', 'december'
  ]);

  const MODALS = new Set(['can', 'could', 'may', 'might', 'must', 'shall', 'should', 'will', 'would', 'cannot', "can't", "won't", "wouldn't", "shouldn't", "couldn't", "mustn't"]);
  const DO_AUX = new Set(['do', 'does', 'did', "don't", "doesn't", "didn't"]);
  const HAVE_AUX = new Set(['have', 'has', 'had', "haven't", "hasn't", "hadn't"]);
  const BE_AUX = new Set(['am', 'is', 'are', 'was', 'were', 'be', 'been', "isn't", "aren't", "wasn't", "weren't"]);

  function preserveCap(orig, rep) {
    if (!orig) return rep;
    if (orig[0] === orig[0].toUpperCase() && orig[0] !== orig[0].toLowerCase()) {
      return rep[0].toUpperCase() + rep.slice(1);
    }
    return rep;
  }

  function splitSentences(str) {
    const trimmed = str.trim();
    if (!trimmed) return [];
    const matches = trimmed.match(/[^.!?]+[.!?]*/g);
    return matches ? matches.map(function (s) { return s.trim(); }).filter(Boolean) : [trimmed];
  }

  function fixPronounsApostrophesConfusables(text, errors, vdb) {
    let out = text;

    // Pronoun case
    out = out.replace(/\b(me|him|her|us|them)\s+(am|is|are|was|were|have|has|had|will|can|should|did|do|does)\b/gi, function (m, obj, aux) {
      const map = { me: 'I', him: 'he', her: 'she', us: 'we', them: 'they' };
      const fixed = obj.toLowerCase() === 'me' ? 'I' : preserveCap(obj, map[obj.toLowerCase()]);
      errors.push({ category: 'grammar', message: 'Subject pronoun required: "' + obj + ' ' + aux + '" -> "' + fixed + ' ' + aux + '".' });
      return fixed + ' ' + aux;
    });
    out = out.replace(/\b(for|to|with|from|by|at|between)\s+(I|he|she|we|they)\b/g, function (m, prep, subj) {
      const map = { I: 'me', he: 'him', she: 'her', we: 'us', they: 'them' };
      errors.push({ category: 'grammar', message: 'Object pronoun required after "' + prep + '": "' + subj + '" -> "' + map[subj] + '".' });
      return prep + ' ' + map[subj];
    });

    // Contractions
    const cmap = {
      dont: "don't", doesnt: "doesn't", didnt: "didn't", cant: "can't", wont: "won't",
      isnt: "isn't", arent: "aren't", wasnt: "wasn't", werent: "weren't",
      havent: "haven't", hasnt: "hasn't", hadnt: "hadn't",
      shouldnt: "shouldn't", wouldnt: "wouldn't", couldnt: "couldn't", mustnt: "mustn't",
      im: "I'm", ive: "I've", youre: "you're", youve: "you've", youll: "you'll",
      theyre: "they're", theyve: "they've", theyll: "they'll", weve: "we've",
      hes: "he's", shes: "she's", thats: "that's", theres: "there's", heres: "here's",
      whats: "what's", whos: "who's"
    };
    out = out.replace(/\b([a-zA-Z]+)\b/g, function (m) {
      const low = m.toLowerCase();
      if (cmap[low]) {
        const rep = low[0] === 'i' && cmap[low][0] === 'I' ? cmap[low] : preserveCap(m, cmap[low]);
        errors.push({ category: 'apostrophe', message: 'Contraction apostrophe: "' + m + '" -> "' + rep + '".' });
        return rep;
      }
      return m;
    });

    out = out.replace(/\b(lets)\s+(go|eat|play|study|work|start|try|talk|see|meet|make|do|read|write)\b/gi, function (m, a, b) {
      const rep = preserveCap(a, "let's");
      errors.push({ category: 'apostrophe', message: 'Contraction apostrophe: "' + m + '" -> "' + rep + ' ' + b + '".' });
      return rep + ' ' + b;
    });
    out = out.replace(/\b(hers|ours|yours|theirs)'\b/gi, function (m, base) {
      errors.push({ category: 'apostrophe', message: 'Remove apostrophe from possessive pronoun "' + m + '" -> "' + base + '".' });
      return base;
    });
    out = out.replace(/\b(he|she|it)\s+([a-z]+)'s\b/gi, function (m, subj, stem) {
      if (vdb.byV1[stem.toLowerCase()]) {
        const fixed = vdb.byV1[stem.toLowerCase()].v5;
        errors.push({ category: 'apostrophe', message: 'Verb does not take apostrophe: "' + m + '" -> "' + subj + ' ' + fixed + '".' });
        return subj + ' ' + fixed;
      }
      return m;
    });

    // Confusables: its/it's, your/you're, their/there/they're
    out = out.replace(/\b(its)\s+(a|an|the|not|very|really|been|going|raining|time|good|bad|easy|hard|possible|important|ready|fine|great)\b/gi, function (m, a, b) {
      const rep = preserveCap(a, "it's");
      errors.push({ category: 'apostrophe', message: 'Use contraction "it\'s": "' + m + '" -> "' + rep + ' ' + b + '".' });
      return rep + ' ' + b;
    });
    out = out.replace(/\b(your)\s+(welcome|right|wrong|late|early|here|there|not|very|really|ready|busy|happy|sad|tired|a|an|going|coming|working|playing|studying)\b/gi, function (m, a, b) {
      const rep = preserveCap(a, "you're");
      errors.push({ category: 'apostrophe', message: 'Use contraction "you\'re": "' + m + '" -> "' + rep + ' ' + b + '".' });
      return rep + ' ' + b;
    });
    out = out.replace(/\b(you're)\s+(book|car|home|house|name|friend|friends|mother|father|phone|bag|work|job|life|school|teacher|idea|room)\b/gi, function (m, a, b) {
      const rep = preserveCap(a, 'your');
      errors.push({ category: 'apostrophe', message: 'Use possessive "your": "' + m + '" -> "' + rep + ' ' + b + '".' });
      return rep + ' ' + b;
    });
    out = out.replace(/\b(their)\s+(is|are|was|were)\b/gi, function (m, a, b) {
      const rep = preserveCap(a, 'there');
      errors.push({ category: 'grammar', message: 'Use "there": "' + m + '" -> "' + rep + ' ' + b + '".' });
      return rep + ' ' + b;
    });
    out = out.replace(/\b(there)\s+(book|books|car|home|house|friend|friends|family|name|school|work|children|dog|cat|room|teacher|job|bag)\b/gi, function (m, a, b) {
      const rep = preserveCap(a, 'their');
      errors.push({ category: 'grammar', message: 'Use possessive "their": "' + m + '" -> "' + rep + ' ' + b + '".' });
      return rep + ' ' + b;
    });
    out = out.replace(/\b(their|there)\s+(going|coming|working|playing|studying|eating|ready|happy|late|not|very|always|here)\b/gi, function (m, a, b) {
      const rep = preserveCap(a, "they're");
      errors.push({ category: 'apostrophe', message: 'Use contraction "they\'re": "' + m + '" -> "' + rep + ' ' + b + '".' });
      return rep + ' ' + b;
    });

    return out;
  }

  function fixAndDetectLinkers(text, errors, lex) {
    let out = text;

    [
      [/\bdespite\s+of\b/gi, 'despite', 'Connector: "despite of" -> "despite".'],
      [/\binspite\s+of\b/gi, 'in spite of', 'Connector: "inspite of" -> "in spite of".'],
      [/\birregardless\b/gi, 'regardless', 'Connector: "irregardless" -> "regardless".']
    ].forEach(function (r) {
      out = out.replace(r[0], function (m) {
        errors.push({ category: 'connector', message: r[2] });
        return preserveCap(m, r[1]);
      });
    });

    out = out.replace(/\b(although|though|even though)\b([^.!?]+?),?\s+\bbut\b\s+/gi, function (m, c1, mid) {
      errors.push({ category: 'connector', message: 'Redundant connector: do not use "but" after "' + c1 + '".' });
      return c1 + mid + ', ';
    });
    out = out.replace(/\b(because|since)\b([^.!?]+?),?\s+\bso\b\s+/gi, function (m, c1, mid) {
      errors.push({ category: 'connector', message: 'Redundant connector: do not use "so" after "' + c1 + '".' });
      return c1 + mid + ', ';
    });
    out = out.replace(/\bneither\b([^.!?]+?)\bor\b/gi, function (m, mid) {
      errors.push({ category: 'connector', message: '"neither" pairs with "nor", not "or".' });
      return 'neither' + mid + 'nor';
    });

    const introList = global.GrammarApp.INTRO_COMMA_CONNECTORS || [];
    for (let i = 0; i < introList.length; i++) {
      const conn = introList[i];
      const rx = new RegExp('(^|[.!?]\\s+)(' + conn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\s+(?=[a-zA-Z])', 'gi');
      out = out.replace(rx, function (m, pre, word) {
        errors.push({ category: 'connector', message: 'Add comma after introductory linking word "' + word + '".' });
        return pre + word + ', ';
      });
    }

    const found = [];
    const low = out.toLowerCase();
    for (let i = 0; i < lex.linkers.en.length; i++) {
      const item = lex.linkers.en[i];
      const rx = new RegExp('\\b' + item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      if (rx.test(low)) found.push({ word: item.word + ' (' + item.pair + ')', group: item.group });
    }
    return { text: out, foundLinking: found };
  }

  function fixTensesAndSVA(sentence, errors, vdb) {
    const rawParts = sentence.split(/(\s+|[.,!?;:"()]+)/);
    const wordIndices = [];
    for (let i = 0; i < rawParts.length; i++) {
      if (/^[a-zA-Z']+$/.test(rawParts[i])) wordIndices.push(i);
    }
    function w(idx) { return idx >= 0 && idx < wordIndices.length ? rawParts[wordIndices[idx]] : ''; }
    function wl(idx) { return w(idx).toLowerCase(); }
    function setW(idx, val) { rawParts[wordIndices[idx]] = preserveCap(rawParts[wordIndices[idx]], val); }

    const lowSent = sentence.toLowerCase();
    const hasPast = /\b(yesterday|ago|last\s+(night|week|month|year|monday|sunday))\b/.test(lowSent);
    const hasHabit = /\b(every\s+(day|week|month|year)|daily|always|usually|often)\b/.test(lowSent);
    const hasFuture = /\b(tomorrow|next\s+(week|month|year))\b/.test(lowSent);

    // SVA across "X of Y" prepositional phrases
    const dets = new Set(['the', 'a', 'an', 'my', 'your', 'his', 'her', 'our', 'their', 'these', 'those']);
    for (let i = 0; i < wordIndices.length - 3; i++) {
      if (wl(i + 1) === 'of') {
        const head = wl(i);
        const vIdx = dets.has(wl(i + 2)) ? i + 4 : i + 3;
        const vt = wl(vIdx);
        if (SINGULAR_SUBJECTS.has(head) && (vt === 'are' || vt === 'were' || vt === 'have' || vt === 'do')) {
          const map = { are: 'is', were: 'was', have: 'has', do: 'does' };
          setW(vIdx, map[vt]);
          errors.push({ category: 'grammar', message: 'Prepositional-phrase SVA: "' + w(i) + '" is singular -> "' + map[vt] + '".' });
        }
      }
    }

    const infTriggers = new Set(['going', 'want', 'wants', 'wanted', 'need', 'needs', 'try', 'tried', 'like', 'love', 'hope', 'plan', 'decide', 'learn', 'ready', 'happy', 'easy', 'hard', 'able', 'have', 'has', 'had']);

    for (let i = 0; i < wordIndices.length; i++) {
      const curr = wl(i);
      const next = wl(i + 1);

      if (MODALS.has(curr)) {
        let t = i + 1;
        if (['not', 'always', 'never', 'also', 'soon'].indexOf(wl(t)) !== -1) t++;
        const e = vdb.anyForm[wl(t)];
        if (e && wl(t) !== e.v1 && wl(t) !== 'be' && wl(t) !== 'have') {
          errors.push({ category: 'tense', message: 'Modal "' + w(i) + '" requires V1 "' + e.v1 + '", not "' + wl(t) + '".' });
          setW(t, e.v1);
        }
      }

      if (DO_AUX.has(curr)) {
        let t = i + 1;
        if (['not', 'i', 'you', 'he', 'she', 'it', 'we', 'they'].indexOf(wl(t)) !== -1) t++;
        if (wl(t) === 'not') t++;
        const e = vdb.anyForm[wl(t)];
        if (e && wl(t) !== e.v1 && !AMBIGUOUS_NOUN_OR_ADJ.has(wl(t))) {
          errors.push({ category: 'tense', message: 'Auxiliary "' + w(i) + '" requires V1 "' + e.v1 + '", not "' + wl(t) + '".' });
          setW(t, e.v1);
        }
      }

      if (curr === 'to' && i > 0 && (vdb.anyForm[wl(i - 1)] || infTriggers.has(wl(i - 1)))) {
        const e = vdb.anyForm[next];
        if (e && next !== e.v1 && next !== e.v4 && !AMBIGUOUS_NOUN_OR_ADJ.has(next)) {
          errors.push({ category: 'tense', message: 'Infinitive "to" requires V1 "' + e.v1 + '", not "' + next + '".' });
          setW(i + 1, e.v1);
        }
      }

      if (HAVE_AUX.has(curr) && ['to', 'a', 'an', 'the', 'been'].indexOf(next) === -1) {
        let t = i + 1;
        if (['not', 'already', 'just', 'never', 'ever', 'always'].indexOf(wl(t)) !== -1) t++;
        const e = vdb.anyForm[wl(t)];
        if (e && e.v3All.indexOf(wl(t)) === -1 && !AMBIGUOUS_NOUN_OR_ADJ.has(wl(t))) {
          errors.push({ category: 'tense', message: 'Perfect "' + w(i) + '" requires V3 "' + e.v3 + '", not "' + wl(t) + '".' });
          setW(t, e.v3);
        }
      }

      if (BE_AUX.has(curr) && ['to', 'a', 'an', 'the'].indexOf(next) === -1) {
        let t = i + 1;
        if (['not', 'still', 'always', 'now'].indexOf(wl(t)) !== -1) t++;
        const vt = wl(t);
        const e = vdb.anyForm[vt];
        if (e && e.v1 !== 'be' && e.v1 !== 'have') {
          if (e.v2All.indexOf(vt) !== -1 && e.v3All.indexOf(vt) === -1 && vt !== e.v1) {
            errors.push({ category: 'tense', message: 'Passive voice "' + w(i) + '" requires V3 "' + e.v3 + '", not "' + vt + '".' });
            setW(t, e.v3);
          } else if (vt !== e.v4 && e.v3All.indexOf(vt) === -1 && !AMBIGUOUS_NOUN_OR_ADJ.has(vt)) {
            errors.push({ category: 'tense', message: 'Continuous "' + w(i) + '" requires V4 "' + e.v4 + '", not "' + vt + '".' });
            setW(t, e.v4);
          }
        }
      }

      // Subject-Verb Agreement
      const prev = wl(i - 1);
      const skip = DO_AUX.has(prev) || MODALS.has(prev) || ['to', 'of', 'in', 'on', 'for', 'with'].indexOf(prev) !== -1;
      if (!skip && next) {
        if (curr === 'i') {
          if (next === 'is' || next === 'are') { setW(i + 1, 'am'); errors.push({ category: 'grammar', message: '"I ' + next + '" -> "I am".' }); }
          else if (next === 'has') { setW(i + 1, 'have'); errors.push({ category: 'grammar', message: '"I has" -> "I have".' }); }
          else if (next === 'does') { setW(i + 1, 'do'); errors.push({ category: 'grammar', message: '"I does" -> "I do".' }); }
          else if (vdb.byV5[next] && next !== 'is') {
            errors.push({ category: 'tense', message: '"I" takes V1 "' + vdb.byV5[next].v1 + '", not "' + next + '".' });
            setW(i + 1, vdb.byV5[next].v1);
          }
        } else if (SINGULAR_SUBJECTS.has(curr) && next !== 'and') {
          if (['am', 'are', 'were', 'have', 'do'].indexOf(next) !== -1) {
            const map = { am: 'is', are: 'is', were: 'was', have: 'has', do: 'does' };
            errors.push({ category: 'grammar', message: '"' + w(i) + ' ' + next + '" -> "' + w(i) + ' ' + map[next] + '".' });
            setW(i + 1, map[next]);
          } else if (vdb.byV1[next] && !MODALS.has(next) && !BE_AUX.has(next) && !HAVE_AUX.has(next) && !DO_AUX.has(next)) {
            const e = vdb.byV1[next];
            if (hasPast && e.v2 !== next) {
              errors.push({ category: 'tense', message: 'Past context: "' + next + '" -> "' + e.v2 + '" (V2).' });
              setW(i + 1, e.v2);
            } else if (!hasPast && (e.v1 !== e.v2 || hasHabit)) {
              errors.push({ category: 'tense', message: '3rd-person singular: "' + w(i) + '" takes V5 "' + e.v5 + '", not "' + next + '".' });
              setW(i + 1, e.v5);
            }
          }
        } else if (PLURAL_SUBJECTS.has(curr)) {
          if (['am', 'is', 'was', 'has', 'does'].indexOf(next) !== -1) {
            const map = { am: 'are', is: 'are', was: 'were', has: 'have', does: 'do' };
            errors.push({ category: 'grammar', message: '"' + w(i) + ' ' + next + '" -> "' + w(i) + ' ' + map[next] + '".' });
            setW(i + 1, map[next]);
          } else if (vdb.byV5[next] && !BE_AUX.has(next)) {
            const target = hasPast ? vdb.byV5[next].v2 : vdb.byV5[next].v1;
            errors.push({ category: 'tense', message: '"' + w(i) + '" takes "' + target + '", not "' + next + '".' });
            setW(i + 1, target);
          }
        }

        if (hasFuture && (curr === 'i' || SINGULAR_SUBJECTS.has(curr) || PLURAL_SUBJECTS.has(curr))) {
          const e = vdb.byV2[next];
          if (e && e.v2 !== e.v1 && !BE_AUX.has(next) && !MODALS.has(next)) {
            errors.push({ category: 'tense', message: 'Future context: "' + next + '" -> "will ' + e.v1 + '".' });
            setW(i + 1, 'will ' + e.v1);
          }
        }
      }
    }

    return rawParts.join('');
  }

  function fixArticlesAndStyle(text, errors) {
    let out = text.trim().replace(/\s{2,}/g, ' ');

    out = out.replace(/\b([a-zA-Z]+)\s+\1\b/gi, function (m, w) {
      errors.push({ category: 'grammar', message: 'Removed duplicate word: "' + m + '" -> "' + w + '".' });
      return w;
    });
    out = out.replace(/\b(more|most)\s+(better|best|worse|worst|easier|harder|faster|bigger|smaller)\b/gi, function (m, mod, adj) {
      errors.push({ category: 'grammar', message: 'Double comparative avoided: "' + m + '" -> "' + adj + '".' });
      return preserveCap(mod, adj);
    });

    const silentH = new Set(['hour', 'hours', 'honest', 'honor', 'heir']);
    const ySound = new Set(['university', 'uniform', 'user', 'unique', 'unit', 'european', 'one', 'useful']);
    out = out.replace(/\b(a|an)\s+([a-zA-Z]+)\b/gi, function (m, art, next) {
      const vow = (/^[aeiou]/i.test(next) && !ySound.has(next.toLowerCase())) || silentH.has(next.toLowerCase());
      if (art.toLowerCase() === 'a' && vow) {
        const rep = preserveCap(art, 'an');
        errors.push({ category: 'grammar', message: 'Article: "' + m + '" -> "' + rep + ' ' + next + '".' });
        return rep + ' ' + next;
      }
      if (art.toLowerCase() === 'an' && !vow) {
        const rep = preserveCap(art, 'a');
        errors.push({ category: 'grammar', message: 'Article: "' + m + '" -> "' + rep + ' ' + next + '".' });
        return rep + ' ' + next;
      }
      return m;
    });

    out = out.replace(/\b(less)\s+([a-z]+)\b/gi, function (m, q, noun) {
      if (PLURAL_SUBJECTS.has(noun.toLowerCase())) {
        const rep = preserveCap(q, 'fewer');
        errors.push({ category: 'grammar', message: 'Countable quantifier: "' + m + '" -> "' + rep + ' ' + noun + '".' });
        return rep + ' ' + noun;
      }
      return m;
    });
    out = out.replace(/\b(fewer|many)\s+([a-z]+)\b/gi, function (m, q, noun) {
      if (UNCOUNTABLE_NOUNS.has(noun.toLowerCase())) {
        const rep = preserveCap(q, q.toLowerCase() === 'fewer' ? 'less' : 'much');
        errors.push({ category: 'grammar', message: 'Uncountable quantifier: "' + m + '" -> "' + rep + ' ' + noun + '".' });
        return rep + ' ' + noun;
      }
      return m;
    });
    out = out.replace(/\b(much)\s+([a-z]+)\b/gi, function (m, q, noun) {
      if (PLURAL_SUBJECTS.has(noun.toLowerCase())) {
        const rep = preserveCap(q, 'many');
        errors.push({ category: 'grammar', message: 'Plural quantifier: "' + m + '" -> "' + rep + ' ' + noun + '".' });
        return rep + ' ' + noun;
      }
      return m;
    });

    out = out.replace(/\bi\b/g, function () {
      errors.push({ category: 'grammar', message: 'Capitalized pronoun "i" -> "I".' });
      return 'I';
    });
    out = out.replace(/\b([a-z]+)\b/g, function (m) {
      if (PROPER_NOUNS.has(m)) {
        const cap = m[0].toUpperCase() + m.slice(1);
        errors.push({ category: 'grammar', message: 'Capitalized proper noun "' + m + '" -> "' + cap + '".' });
        return cap;
      }
      return m;
    });

    const sentences = splitSentences(out);
    return sentences.map(function (s) {
      let cur = s.trim();
      if (!cur) return cur;
      if (/^[a-z]/.test(cur)) {
        errors.push({ category: 'grammar', message: 'Capitalized sentence start.' });
        cur = cur[0].toUpperCase() + cur.slice(1);
      }
      const isQ = /^(who|what|where|when|why|how|do|does|did|is|are|am|was|were|can|could|will|would|should|have|has|had)\b/i.test(cur);
      if (!/[.!?]$/.test(cur)) {
        const p = isQ ? '?' : '.';
        errors.push({ category: 'grammar', message: 'Added missing "' + p + '" at sentence end.' });
        cur += p;
      }
      return cur;
    }).join(' ');
  }

  function checkAndCorrect(text) {
    const lex = global.GrammarApp.Lexicon.get();
    const errors = [];
    let out = fixPronounsApostrophesConfusables(text, errors, lex.verbs);
    const linkRes = fixAndDetectLinkers(out, errors, lex);
    out = splitSentences(linkRes.text).map(function (s) {
      return fixTensesAndSVA(s, errors, lex.verbs);
    }).join(' ');
    out = fixArticlesAndStyle(out, errors);
    return { text: out, errors: errors, linkingWords: linkRes.foundLinking };
  }

  global.GrammarApp.EnglishGrammar = { checkAndCorrect: checkAndCorrect };
})(window);

