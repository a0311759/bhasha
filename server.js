

'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { URL } = require('url');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const sandbox = { console: console, Set: Set, Object: Object, Array: Array, RegExp: RegExp, Math: Math, String: String };
sandbox.window = sandbox;
vm.createContext(sandbox);

[
  'devanagari.js',
  'bilingual_words_1.js',
  'bilingual_words_2.js',
  'bilingual_verbs.js',
  'bilingual_linkers.js',
  'lexicon_builder.js',
  'spellcheck.js',
  'grammar_english.js',
  'grammar_hindi.js',
  'translator.js',
  'engine.js'
].forEach(function (file) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), sandbox, { filename: file });
});

const BhashaLab = sandbox.BhashaLab;
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8' };

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(data, null, 2));
}

function parseBool(v, def) {
  if (v === undefined || v === null || v === '') return def;
  return ['0', 'false', 'off', 'no'].indexOf(String(v).toLowerCase()) === -1;
}

http.createServer(function (req, res) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' });
    return res.end();
  }

  const u = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
  if (u.pathname === '/api/health' && req.method === 'GET') return sendJson(res, 200, { ok: true, app: 'BhashaLab', stats: BhashaLab.getStats() });

  if (u.pathname === '/api/process' && req.method === 'GET') {
    const out = BhashaLab.process({
      text: u.searchParams.get('text') || '',
      mode: u.searchParams.get('mode') || 'translate',
      lang: u.searchParams.get('lang') || 'auto',
      normalize: parseBool(u.searchParams.get('normalize'), true),
      autocorrect: parseBool(u.searchParams.get('autocorrect'), true)
    });
    return sendJson(res, out.ok ? 200 : 400, out);
  }

  if (u.pathname === '/api/process' && req.method === 'POST') {
    let body = '';
    req.on('data', function (c) { body += c; if (body.length > 1e6) req.destroy(); });
    req.on('end', function () {
      try {
        const out = BhashaLab.process(JSON.parse(body || '{}'));
        sendJson(res, out.ok ? 200 : 400, out);
      } catch (e) {
        sendJson(res, 400, { ok: false, error: 'Invalid JSON.' });
      }
    });
    return;
  }

  const target = path.join(ROOT, path.basename(u.pathname === '/' ? 'index.html' : u.pathname));
  if (fs.existsSync(target) && fs.statSync(target).isFile()) {
    res.writeHead(200, { 'Content-Type': MIME[path.extname(target)] || 'application/octet-stream' });
    fs.createReadStream(target).pipe(res);
  } else {
    sendJson(res, 404, { ok: false, error: 'Not found.' });
  }
}).listen(PORT, function () {
  console.log('BhashaLab running on port ' + PORT);
});
