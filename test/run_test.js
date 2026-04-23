// Simple smoke test: start a local echo server, call the built library, then exit
const http = require('http');

// Minimal fetch polyfill for Node (works for http/https)
global.fetch = (url, opts = {}) => new Promise((resolve, reject) => {
  const u = new URL(url);
  const httpm = u.protocol === 'https:' ? require('https') : require('http');
  const headers = opts.headers || {};
  const req = httpm.request({ hostname: u.hostname, port: u.port, path: u.pathname + u.search, method: opts.method || 'GET', headers }, (res) => {
    let body = '';
    res.on('data', (c) => body += c);
    res.on('end', () => {
      resolve({
        ok: res.statusCode >= 200 && res.statusCode < 300,
        status: res.statusCode,
        statusText: res.statusMessage,
        json: async () => JSON.parse(body),
        text: async () => body
      });
    });
  });
  req.on('error', reject);
  if (opts.body) req.write(opts.body);
  req.end();
});

const server = http.createServer((req, res) => {
  if (req.method === 'POST') {
    let b = '';
    req.on('data', (c) => b += c);
    req.on('end', () => {
      try {
        const data = JSON.parse(b || '{}');
        const message = data.message || (data.prompt || '');
        const reply = `Echo: ${message}`;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ reply }));
      } catch (err) {
        res.writeHead(500);
        res.end('invalid json');
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(4000, async () => {
  console.log('Echo server listening on http://localhost:4000');

  // require the built bundle
  let ChatbotModule;
  try {
    ChatbotModule = require('../dist/chatbot.cjs.js');
  } catch (e) {
    console.error('Failed to require built bundle:', e.message);
    server.close(() => process.exit(1));
    return;
  }

  const Chatbot = ChatbotModule && ChatbotModule.default ? ChatbotModule.default : ChatbotModule.Chatbot || ChatbotModule;

  const bot = new Chatbot({ apiUrl: 'http://localhost:4000', apiKey: '' });

  try {
    const res = await bot.send('hello from test');
    console.log('bot.send returned:', res);
    console.log('Test succeeded');
    server.close(() => process.exit(0));
  } catch (err) {
    console.error('bot.send error:', err);
    server.close(() => process.exit(2));
  }
});
