/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
'use strict';
// A local teaching server. It is not needed to install Vualtoo on a website.
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };

function createServer() {
  return http.createServer(async function (request, response) {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }); response.end(); return;
    }
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
    catch { response.writeHead(400); response.end('Invalid address.'); return; }
    let filename = path.resolve(root, '.' + (pathname === '/' ? '/exemple.html' : pathname));
    if (!filename.startsWith(root + path.sep)) {
      response.writeHead(404); response.end('Not found.'); return;
    }
    try {
      if ((await fs.stat(filename)).isDirectory()) filename = path.join(filename, 'index.html');
      const content = await fs.readFile(filename);
      response.writeHead(200, { 'Content-Type': types[path.extname(filename)] || 'application/octet-stream' });
      response.end(request.method === 'HEAD' ? undefined : content);
    } catch { response.writeHead(404); response.end('Not found.'); }
  });
}
if (require.main === module) {
  const port = process.argv[2] === undefined ? 4191 : Number(process.argv[2]);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    console.error('Use: node examples/serve.cjs [port], with a port from 0 to 65535.');
    process.exitCode = 1;
  } else {
    const server = createServer().listen(port, '127.0.0.1', function () {
      const base = 'http://127.0.0.1:' + server.address().port;
      console.log('Vualtoo examples (keep this terminal open; Ctrl+C to stop):');
      console.log('Quick demo: ' + base + '/exemple.html');
      console.log('Vanilla JS: ' + base + '/examples/vanilla-js/index.html');
      console.log('jQuery:     ' + base + '/examples/jquery/index.html');
    });
    server.on('error', function (error) {
      console.error(error.code === 'EADDRINUSE' ? 'Port in use. Try: node examples/serve.cjs 4192' : error.message);
      process.exitCode = 1;
    });
    for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => server.close(() => process.exit(0)));
  }
}
module.exports = { createServer };
