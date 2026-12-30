'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const ROOT_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav'
};

const ALLOWED_FILES = new Set([
  'index.html',
  'styles.css',
  'app.js',
  'coloring.js',
  'avatar.js',
  'hijaiyah.js',
  'wordbuilder.js',
  'firebase-auth-recap.js',
  'firebase-applet-config.json',
  'manifest.webmanifest',
  'sw.js',
  'icon.svg'
]);

// In-memory cache for Indonesian TTS MP3 clips (keeps tablet voice instant & low-latency)
const ttsCache = new Map();
const MAX_TTS_CACHE = 300;

function sanitizeTtsText(raw) {
  return String(raw || '')
    // Remove emojis and pictographs that TTS engines read awkwardly
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 180);
}

async function fetchGoogleIndonesianTts(text) {
  const cached = ttsCache.get(text);
  if (cached) return cached;

  const q = encodeURIComponent(text);
  const endpoints = [
    `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=id&q=${q}`,
    `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=id&q=${q}`
  ];

  for (const url of endpoints) {
    try {
      const resp = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Tablet) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'audio/mpeg, audio/*;q=0.9, */*;q=0.5',
          'Referer': 'https://translate.google.com/'
        },
        signal: AbortSignal.timeout(4500)
      });

      if (!resp.ok) continue;
      const contentType = resp.headers.get('content-type') || '';
      if (!contentType.includes('audio') && !contentType.includes('mpeg') && !contentType.includes('octet-stream')) {
        continue;
      }

      const arrayBuf = await resp.arrayBuffer();
      const buf = Buffer.from(arrayBuf);
      if (buf.length < 128) continue;

      if (ttsCache.size >= MAX_TTS_CACHE) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey !== undefined) ttsCache.delete(oldestKey);
      }
      ttsCache.set(text, buf);
      return buf;
    } catch (_) {
      // Try next upstream endpoint
    }
  }

  return null;
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  } catch (_) {
    parsedUrl = new URL('/', `http://localhost:${PORT}`);
  }

  const pathname = parsedUrl.pathname;

  if (pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  // Indonesian Google Voice MP3 endpoint for 100% reliable tablet & iPad playback
  if (pathname === '/api/tts') {
    const cleanText = sanitizeTtsText(parsedUrl.searchParams.get('text'));
    if (!cleanText) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Missing text parameter' }));
      return;
    }

    const audioBuf = await fetchGoogleIndonesianTts(cleanText);
    if (!audioBuf) {
      res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ error: 'TTS upstream unavailable' }));
      return;
    }

    res.writeHead(200, {
      'Content-Type': 'audio/mpeg',
      'Content-Length': audioBuf.length,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=86400',
      'Access-Control-Allow-Origin': '*',
      'X-Content-Type-Options': 'nosniff'
    });
    if (req.method === 'HEAD') {
      res.end();
    } else {
      res.end(audioBuf);
    }
    return;
  }

  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');

  if (!ALLOWED_FILES.has(relativePath) && path.extname(relativePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const targetFile = ALLOWED_FILES.has(relativePath) ? relativePath : 'index.html';
  const fullPath = path.join(ROOT_DIR, targetFile);
  const ext = path.extname(targetFile).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Internal Server Error');
      return;
    }

    const headers = {
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': targetFile === 'sw.js' || targetFile === 'index.html'
        ? 'no-cache, no-store, must-revalidate'
        : 'public, max-age=3600'
    };

    res.writeHead(200, headers);
    if (req.method === 'HEAD') {
      res.end();
    } else {
      res.end(data);
    }
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Calistung TK running at http://localhost:${PORT}`);
});
