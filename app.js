
(function (global) {
  'use strict';

  let currentMode = 'translate';
  let lastResult = null;

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function getActiveInputEl() {
    return currentMode === 'translate'
      ? document.getElementById('inputText')
      : document.getElementById('learnInputText');
  }

  function syncInputs(val) {
    const t = document.getElementById('inputText');
    const l = document.getElementById('learnInputText');
    if (t && t.value !== val) t.value = val;
    if (l && l.value !== val) l.value = val;
  }

  function setMode(mode) {
    const prev = getActiveInputEl() ? getActiveInputEl().value : '';
    currentMode = mode === 'learn' ? 'learn' : 'translate';
    syncInputs(prev);

    document.getElementById('translateView').style.display = currentMode === 'translate' ? 'block' : 'none';
    document.getElementById('learnView').style.display = currentMode === 'learn' ? 'block' : 'none';
    document.getElementById('tabTranslate').classList.toggle('active', currentMode === 'translate');
    document.getElementById('tabLearn').classList.toggle('active', currentMode === 'learn');
    if (prev.trim()) run();
  }

  function badge(cat) {
    if (cat === 'spelling') return '<span class="badge badge-spell">Spelling</span>';
    if (cat === 'tense') return '<span class="badge badge-tense">Tense / Verb</span>';
    if (cat === 'apostrophe') return '<span class="badge badge-apostrophe">Apostrophe</span>';
    if (cat === 'connector') return '<span class="badge badge-connector">Linking Word</span>';
    return '<span class="badge badge-grammar">Grammar</span>';
  }

  function renderDualScriptHtml(asciiText, unicodeText) {
    if (!unicodeText) {
      return '<div>' + escapeHtml(asciiText) + '</div>';
    }
    return (
      '<div class="script-ascii"><strong>ASCII:</strong> ' + escapeHtml(asciiText) + '</div>' +
      '<div class="script-unicode"><strong>Unicode:</strong> ' + escapeHtml(unicodeText) + '</div>'
    );
  }

  function renderAll(res) {
    // Translate Mode (ASCII + Unicode when target is Hindi)
    const outEl = document.getElementById('translateOutput');
    outEl.classList.remove('placeholder');
    outEl.innerHTML = renderDualScriptHtml(res.translation.translatedText, res.translation.translatedDevanagari);

    document.getElementById('translateSourceLabel').textContent = 'Source: ' + (res.detectedLang === 'en' ? 'English' : 'Hindi');
    document.getElementById('translateTargetLabel').textContent = 'Translation: ' + (res.translation.targetLang === 'en' ? 'English' : 'Hindi (ASCII + Unicode)');
    document.getElementById('translateMeta').textContent = res.translation.direction;

    const notes = [];
    if (res.hadDevanagari && res.settings.normalize) notes.push('Normalized to ASCII');
    if (res.errors.length > 0) notes.push(res.errors.length + ' issue(s) ' + (res.settings.autocorrect ? 'auto-corrected' : 'detected'));
    document.getElementById('translateNote').textContent = notes.join(' • ');
    document.getElementById('inspectInLearnBtn').style.display = res.errors.length > 0 ? 'inline-block' : 'none';

    // Learn Mode
    document.getElementById('learnResults').style.display = 'flex';
    const a = res.analysis;
    document.getElementById('learnMetrics').innerHTML =
      '<div class="metric-box"><div class="metric-val">' + a.accuracyScore + '%</div><div class="metric-lbl">Grammar Score</div></div>' +
      '<div class="metric-box"><div class="metric-val">' + a.issueCount + '</div><div class="metric-lbl">Mistakes Found</div></div>' +
      '<div class="metric-box"><div class="metric-val">' + a.wordCount + '</div><div class="metric-lbl">Words Analyzed</div></div>' +
      '<div class="metric-box"><div class="metric-val">' + escapeHtml(a.sentenceType) + '</div><div class="metric-lbl">Sentence Type</div></div>';

    document.getElementById('learnLangBadge').textContent = res.detectedLang === 'en' ? 'English' : 'Hindi';
    document.getElementById('learnAsciiOutput').textContent = res.normalizedText;
    document.getElementById('learnCorrectedTitle').textContent = res.settings.autocorrect ? 'Corrected Sentence' : 'Suggested Correction (Auto-Correct OFF)';

    const shownAscii = res.settings.autocorrect ? res.correctedText : res.suggestedText;
    const shownUnicode = res.detectedLang === 'hi'
      ? (res.settings.autocorrect ? res.correctedDevanagari : res.suggestedDevanagari)
      : '';
    document.getElementById('learnCorrectedOutput').innerHTML = renderDualScriptHtml(shownAscii, shownUnicode);

    const ib = document.getElementById('learnIssueBadge');
    ib.textContent = res.errors.length + ' issue' + (res.errors.length === 1 ? '' : 's');
    ib.className = res.errors.length === 0 ? 'badge badge-ok' : 'badge badge-info';

    document.getElementById('learnErrorsOutput').innerHTML = res.errors.length === 0
      ? '<span class="badge badge-ok">Clean</span> No mistakes detected.'
      : '<ul class="error-list">' + res.errors.map(function (e) { return '<li>' + badge(e.category) + escapeHtml(e.message) + '</li>'; }).join('') + '</ul>';

    document.getElementById('learnTensesOutput').innerHTML = a.tenses.map(function (t) { return '<span class="chip">' + escapeHtml(t) + '</span>'; }).join('');
    document.getElementById('learnLinkingOutput').innerHTML = res.linkingWords.length === 0
      ? '<span class="muted-note">No linking words detected.</span>'
      : res.linkingWords.map(function (lw) { return '<span class="chip">' + escapeHtml(lw.word) + ' <small>(' + escapeHtml(lw.group) + ')</small></span>'; }).join('');

    const rows = a.tokens.map(function (tk) {
      return '<tr><td><strong>' + escapeHtml(tk.word) + '</strong></td><td>' + escapeHtml(tk.role) + '</td><td>' + escapeHtml(tk.detail) + '</td></tr>';
    }).join('');
    document.getElementById('learnTokenTable').innerHTML =
      '<table class="analysis-table"><thead><tr><th>Word</th><th>Role</th><th>Bilingual Pair / Forms</th></tr></thead><tbody>' + rows + '</tbody></table>';

    document.getElementById('learnTipsOutput').innerHTML = '<ul class="tip-list">' + a.studyTips.map(function (t) { return '<li>' + escapeHtml(t) + '</li>'; }).join('') + '</ul>';
    document.getElementById('learnTranslationRef').innerHTML = renderDualScriptHtml(
      res.translation.translatedText,
      res.translation.translatedDevanagari
    );
  }

  function run() {
    const missing = global.BhashaLab ? global.BhashaLab.getMissingModules() : ['engine.js'];
    if (missing.length > 0) { alert('Missing module(s): ' + missing.join(', ')); return; }

    const raw = getActiveInputEl().value.trim();
    syncInputs(getActiveInputEl().value);
    if (!raw) return;

    const res = global.BhashaLab.process({
      text: raw,
      mode: currentMode,
      lang: document.getElementById('langSelect').value,
      normalize: document.getElementById('normalizeToggle').checked,
      autocorrect: document.getElementById('autocorrectToggle').checked
    });
    if (!res.ok) return;
    lastResult = res;
    renderAll(res);
  }

  function onOptionChange() {
    if (getActiveInputEl().value.trim()) run();
  }

  function loadSample(key) {
    const samples = {
      hi_going: 'मैं जा रहा हु',
      en_tense: 'she has went to skool yesterday because he did not ate a apple',
      en_apostrophe: 'i dont think your ready because its a hard test and their going to forget there books',
      en_linkers: 'Although the box of pencils are here, but he play cricket every day. However he have less books',
      hi_ascii: 'tum ghar mein khana khata hai aur main ko pani chahiye'
    };
    syncInputs(samples[key] || '');
    document.getElementById('langSelect').value = 'auto';
    run();
  }

  function swapTranslation() {
    if (!lastResult || !lastResult.translation.translatedText) return;
    syncInputs(lastResult.translation.translatedText);
    document.getElementById('langSelect').value = 'auto';
    run();
  }

  function fallbackCopyText(text, noteEl) {
    const tempArea = document.createElement('textarea');
    tempArea.value = text;
    tempArea.setAttribute('readonly', '');
    tempArea.style.position = 'fixed';
    tempArea.style.top = '-9999px';
    tempArea.style.left = '-9999px';
    document.body.appendChild(tempArea);

    tempArea.focus();
    tempArea.select();

    let succeeded = false;
    try {
      succeeded = document.execCommand('copy');
    } catch (err) {
      succeeded = false;
    }
    document.body.removeChild(tempArea);

    if (noteEl) {
      noteEl.textContent = succeeded ? 'Copied!' : 'Press Ctrl+C to copy';
    }
  }

  function copyTranslation() {
    if (!lastResult) return;
    const textToCopy = lastResult.translation.translatedDevanagari
      ? (lastResult.translation.translatedText + '\n' + lastResult.translation.translatedDevanagari)
      : lastResult.translation.translatedText;

    if (!textToCopy) return;
    const noteEl = document.getElementById('translateNote');

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(textToCopy).then(function () {
        if (noteEl) noteEl.textContent = 'Copied!';
      }).catch(function () {
        fallbackCopyText(textToCopy, noteEl);
      });
    } else {
      fallbackCopyText(textToCopy, noteEl);
    }
  }

  function applyCorrected() {
    if (lastResult) {
      syncInputs(lastResult.suggestedText);
      run();
    }
  }

  function clearAll() {
    syncInputs('');
    lastResult = null;
    const o = document.getElementById('translateOutput');
    o.textContent = 'Translation appears here...';
    o.classList.add('placeholder');
    document.getElementById('translateNote').textContent = '';
    document.getElementById('translateMeta').textContent = '';
    document.getElementById('inspectInLearnBtn').style.display = 'none';
    document.getElementById('learnResults').style.display = 'none';
  }

  function parseBool(v, def) {
    if (v === null || v === undefined || v === '') return def;
    return !(['0', 'false', 'off', 'no'].indexOf(String(v).toLowerCase()) !== -1);
  }

  function handleUrlRequest() {
    const p = new URLSearchParams(window.location.search);
    const text = p.get('text');
    const mode = p.get('mode') === 'learn' ? 'learn' : 'translate';
    const lang = p.get('lang') || 'auto';
    const norm = parseBool(p.get('normalize'), true);
    const auto = parseBool(p.get('autocorrect'), true);

    if (p.has('lang') && ['auto', 'en', 'hi'].indexOf(lang) !== -1) document.getElementById('langSelect').value = lang;
    if (p.has('normalize')) document.getElementById('normalizeToggle').checked = norm;
    if (p.has('autocorrect')) document.getElementById('autocorrectToggle').checked = auto;

    if ((p.get('format') || '').toLowerCase() === 'json') {
      const result = text
        ? global.BhashaLab.process({ text: text, mode: mode, lang: lang, normalize: norm, autocorrect: auto })
        : { ok: false, app: 'BhashaLab', error: 'Missing "text" parameter.' };
      document.body.style.background = '#0f172a';
      document.body.style.color = '#e2e8f0';
      document.body.innerHTML = '<pre style="margin:0;white-space:pre-wrap;font-family:monospace;">' + escapeHtml(JSON.stringify(result, null, 2)) + '</pre>';
      if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'BHASHALAB_RESPONSE', result: result }, '*');
      return true;
    }
    if (text) {
      syncInputs(text);
      setMode(mode);
      run();
    }
    return false;
  }

  window.addEventListener('message', function (e) {
    if (!e.data || e.data.type !== 'BHASHALAB_REQUEST') return;
    const res = global.BhashaLab.process({
      text: e.data.text || '',
      mode: e.data.mode || 'translate',
      lang: e.data.lang || 'auto',
      normalize: e.data.normalize !== false,
      autocorrect: e.data.autocorrect !== false
    });
    if (e.source && typeof e.source.postMessage === 'function') {
      e.source.postMessage({ type: 'BHASHALAB_RESPONSE', id: e.data.id || null, result: res }, '*');
    }
  });

  window.addEventListener('DOMContentLoaded', function () {
    if (handleUrlRequest()) return;
    const el = document.getElementById('dbStats');
    const missing = global.BhashaLab ? global.BhashaLab.getMissingModules() : ['engine.js'];
    if (missing.length > 0) {
      if (el) el.textContent = 'Missing: ' + missing.join(', ');
      return;
    }
    const s = global.BhashaLab.getStats();
    if (el) {
      el.textContent = s.bilingualPairs + ' EN↔HI pairs • ' + s.verbsCount + ' verbs • ' +
        s.linkersCount + ' linkers • ' + s.duplicatesRemoved + ' duplicates removed';
    }
  });

  global.BhashaLabUI = {
    setMode: setMode,
    run: run,
    onOptionChange: onOptionChange,
    loadSample: loadSample,
    swapTranslation: swapTranslation,
    copyTranslation: copyTranslation,
    applyCorrected: applyCorrected,
    clearAll: clearAll
  };
})(window);
