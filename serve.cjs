// Tiny static server for the Celfflow demo: node serve.cjs  →  http://localhost:5190
const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname, port = 5190;
http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]) === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/plain' });
    res.end(data);
  });
}).listen(port, () => console.log(`Celfflow demo: http://localhost:${port}`));
