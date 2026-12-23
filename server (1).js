/**
 * @fileoverview Minimal HTTP service in plain CommonJS JavaScript on Node.js, using only
 * the core `http` module - no framework, no router and no middleware.
 *
 * It binds TCP port 3000 on a wildcard (all-interface) bind and answers every request
 * with a constant 14-byte body: `Hello, World!` plus a newline.
 *
 * It has no routing, no configuration (no environment variable, CLI argument or file is
 * read; the port, the body and the readiness text are hardcoded literals), no persistence
 * and no exports. Running the file is the only way to use it: importing it starts a
 * long-running listener as a side effect, because `module.exports` is never assigned.
 *
 * The one external dependency is `lodash`, required at module scope on the `require` line
 * below, after the startup-gate comment. Three startup preconditions gate the listener:
 * a Node.js runtime with CommonJS `require`, a `lodash` resolvable from the script's
 * directory, and a free TCP port 3000.
 */
// Startup gate rather than a runtime nicety: this module-scope load runs before anything
// binds a socket, so an unresolvable lodash aborts the process with
// `Error: Cannot find module 'lodash'` and exit status 1. The `_` binding is never
// referenced again in this file, and the load contributes no behaviour.

const _ = require('lodash');

/**
 * The anonymous `(req, res) => { ... }` catch-all handler passed to
 * `http.createServer` on the line below.
 *
 * Every request gets the same answer. `req` is never dereferenced, so the request's
 * method, path, query string, headers and body cannot affect the outcome - which is why
 * this is a catch-all handler and not a route table. The body is a constant body: the
 * 14 bytes `Hello, World!` plus a newline, written by the single `res.end` call in the
 * handler body.
 *
 * No status code and no header are set explicitly, so `200` and every response header
 * are the defaults of Node's core `http` module - which also means no `Content-Type` is
 * emitted.
 *
 * @param {import('node:http').IncomingMessage} req The inbound request, never read.
 * @param {import('node:http').ServerResponse} res The response, used only for `end()`.
 * @returns {void}
 */
require('http').createServer((req, res) => {
  // The only place the response body exists: editing this string literal is the only
  // way to change the body, and it changes the reported length with it - the current
  // 14 bytes become whatever the new literal plus its trailing newline measures.
  res.end('Hello, World!\n');

/**
 * The anonymous `() => console.log(...)` callback passed to `server.listen` on the line
 * below.
 *
 * It runs once, after the socket has bound, so it is the readiness line: the single
 * signal that the port is held and the service can be called. The message it prints is
 * `Server running at http://127.0.0.1:3000/`, and its URL text names loopback
 * (`127.0.0.1`), although the listener performs a wildcard bind across all
 * interfaces; the log text is informational and does not describe the bound address. The
 * port is the literal `3000`, and no host is passed to `listen`: the port is the only
 * address component the code sets.
 *
 * @returns {void}
 */
}).listen(3000, () => console.log('Server running at http://127.0.0.1:3000/'));
