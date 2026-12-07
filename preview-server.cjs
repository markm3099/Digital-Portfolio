'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { pipeline } = require('node:stream');
const root = __dirname;
const port = Number(process.env.PORT || 5501);
const mimeTypes = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.mp4': 'video/mp4', '.webm': 'video/webm' };
http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end(); return; }
  const filename = path.resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
  const relative = path.relative(root, filename);
  if (relative.startsWith('..') || path.isAbsolute(relative) || relative.split(path.sep).some(part => part.startsWith('.')) || !['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(403).end(); return;
  }
  fs.stat(filename, (error, info) => {
    if (error || !info.isFile()) { response.writeHead(404).end('Not found'); return; }
    const type = mimeTypes[path.extname(filename)] || 'application/octet-stream';
    const headers = { 'Content-Type': type, 'Content-Length': info.size, 'Cache-Control': 'no-cache' };
    if (type.startsWith('video/')) {
      headers['Accept-Ranges'] = 'bytes';
      if (request.method === 'GET') {
        const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || '');
        if (range && (range[1] || range[2])) {
          const start = range[1] ? Number(range[1]) : Math.max(0, info.size - Number(range[2]));
          const end = range[1] && range[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1;
          if (start > end) { response.writeHead(416, { 'Content-Range': `bytes */${info.size}` }).end(); return; }
          headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
          headers['Content-Length'] = end - start + 1;
          response.writeHead(206, headers);
          pipeline(fs.createReadStream(filename, { start, end }), response, () => {});
          return;
        }
      }
    }
    response.writeHead(200, headers);
    if (request.method === 'HEAD') { response.end(); return; }
    pipeline(fs.createReadStream(filename), response, () => {});
  });
}).listen(port, '127.0.0.1', () => console.log(`Portfolio preview: http://127.0.0.1:${port}`));
