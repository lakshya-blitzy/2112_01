# 2112_01

A single-file CommonJS Node.js HTTP server that listens on TCP port 3000 and answers every request the runtime delivers to its request handler with `Hello, World!` [server (1).js:1], [server (1).js:10-12], [server (1).js:13].

## Project Details

| Fact | Value | Source |
|---|---|---|
| Project owner | `Marigold Thistlewood` | [test2_contact.pdf:page 1] |
| Brand color | `TURQUOISE` | [test2_brand.png:single text line] |
| Maximum number of concurrent sessions | `7319` | [test2_notes.md:3] |

Each value is written exactly as its attachment states it — no rounding, no case change, no unit and no conversion — and the three attachments state these three facts and nothing beyond them.

The brand color is a name only: the attachment supplies the name and nothing further, and this file is plain Markdown rendered by the git host, so there is no theme, stylesheet, badge, heading color or page accent to configure. Besides the table above, the color is used only as the styling keyword on the healthy-path nodes of the flowchart in Deployment Guide.

The maximum number of concurrent sessions is a stated project figure, not a limit this server enforces. Nothing in the file counts, caps or rejects sessions: the request handler never reads the incoming request [server (1).js:10-12], `listen` is called with the port and the startup callback and no host or connection option [server (1).js:13], [server (1).js:18], and no line of the file opens a session store, sets a cookie or reads an environment variable [server (1).js:1-19].

## Overview

`server (1).js` is the whole program: it opens an HTTP listener on TCP port 3000 and answers every request the runtime delivers to its request handler with the same fixed body, `Hello, World!` followed by a newline, whatever the method, path, query string or request body [server (1).js:10-12], [server (1).js:13], [server (1).js:18-19]. The code lives in that single file at the repository root, with no manifest, no configuration file, no test suite and no other source file beside it.

## Requirements

| Requirement | Verified version | What it is for |
|---|---|---|
| Node.js | `v22.24.0` | The runtime the server executes on, and the runtime every command, response and failure message in this document was captured on |
| npm | `11.21.3` | Installs the one runtime dependency; not needed to run the server itself |
| `lodash` | `4.18.1` | Satisfies the `require` that runs at load [server (1).js:1]; the repository pins no version |

The checkout declares no version constraint of any kind: it holds no `package.json`, no lockfile, no `.nvmrc`, no `.node-version` and no `engines` field, so nothing in the repository tells a package manager or a version manager what to install. The versions above are the ones this documentation was verified against, not constraints the repository declares. The file calls only long-standing Node core API — `require`, `http.createServer`, a request listener, `res.end` and `Server.listen` with a callback [server (1).js:1], [server (1).js:3], [server (1).js:11], [server (1).js:13] — so any Node.js 22.x release provides what it needs. Node.js 22 is in maintenance LTS with end of life on 2027-04-30; that is a property of the release line, not something the repository asks for.

`lodash` is the one requirement the repository does not record. `const _ = require('lodash')` executes the moment the file loads [server (1).js:1], while the checkout ships no manifest, no lockfile and no `node_modules`, so the version installed is whichever the npm registry resolves at install time: `4.18.1` when these instructions were verified.

## Setup Instructions

Run the five steps in order from the repository root. Every command that names the server file quotes the filename, because it contains a space and parentheses.

**Step 1 — confirm the runtime.**

```bash
node --version
```

Expected: a `v22.x` release string. The commands, responses and failure messages in this document were captured on `v22.24.0`.

**Step 2 — install the runtime dependency.**

```bash
npm install lodash --no-save
```

Expected: npm adds one package and reports how long it took —

```plaintext
added 1 package in 324ms
```

— after which `node_modules/lodash` is lodash `4.18.1`. Nothing else is created: no `package.json` and no `package-lock.json` appears beside the source.

Two details about this step are worth stating plainly.

The repository pins no version. The `require` on [server (1).js:1] runs as soon as the file loads, yet the checkout holds no manifest, no lockfile and no `node_modules`, so nothing records which version should be installed. Install it explicitly, as above. The version npm resolves today is `4.18.1` — the registry's current published release, resolved with `npm view lodash version` and installed to verify these instructions. Because the repository pins nothing, the install decides the version rather than the repository.

The `--no-save` flag is deliberate. With no manifest in the repository, an install without the flag writes `package.json` and `package-lock.json` beside the source in your copy, and your copy would then declare a version constraint the published repository does not have — at which point the Requirements statement that no manifest exists would no longer describe what you are looking at. With the flag, only `node_modules` appears, and it stays a local install artifact rather than part of the project.

If `lodash` is not resolvable, the process ends before any listener exists: it exits with code 1 and prints these three identifying lines [server (1).js:1]:

```plaintext
Error: Cannot find module 'lodash'
Require stack:
- /path/to/server (1).js
```

where `/path/to` stands for the directory holding your copy of the file. The block is an excerpt, not the whole output: Node prints its `node:internal/modules/cjs/loader:<line>` throw header above these lines, and the stack frames, the `code: 'MODULE_NOT_FOUND'` and `requireStack` properties and the `Node.js v22.24.0` version line below them.

**Step 3 — start the server.**

```bash
node "server (1).js"
```

Expected: the process stays in the foreground and prints one line on stdout:

```plaintext
Server running at http://127.0.0.1:3000/
```

That line is written only after the socket is listening [server (1).js:18]. The process prints nothing else and does not exit on its own.

**Step 4 — prove the setup succeeded.**

```bash
curl -s http://127.0.0.1:3000/
```

Expected output, and nothing else:

```plaintext
Hello, World!
```

This is the success gate: one named command with its exact expected output. If it does not print `Hello, World!`, one of the two startup failures listed in Deployment Guide names the message you will have seen instead.

**Step 5 — stop the server.** Press `Ctrl+C` in the terminal running Step 3 and the process ends.

## API Documentation

The server exposes exactly one HTTP interface — a single request handler on TCP port 3000, which the runtime invokes for every request it delivers to the `'request'` event — and the table below is its complete surface [server (1).js:3], [server (1).js:10-12], [server (1).js:13].

| Property | Value | Evidence |
|---|---|---|
| Methods accepted | Every method token Node's HTTP parser accepts — `GET`, `POST` and every other registered method — reaches the same request handler, because the request object is never read. `CONNECT` and tokens outside that table are the exceptions, described below | [server (1).js:3], [server (1).js:10-12] |
| Paths accepted | Any path, query string and request body the parser accepts are all ignored. A request target over the runtime's 16 KiB header limit is answered `431 Request Header Fields Too Large`, and an HTTP/1.1 request with no `Host` header is answered `400 Bad Request`, both by the parser before the handler runs | [server (1).js:10-12] |
| Port and binding | TCP `3000`, every interface — `listen` is called with a port and no host argument | [server (1).js:13] |
| Status | `200 OK`, supplied by the runtime because the handler never sets a status | [server (1).js:11] |
| Response headers | `Date`, `Connection: keep-alive`, `Keep-Alive: timeout=5`, `Content-Length: 14`. No `Content-Type` is set | [server (1).js:11] |
| Response body | `Hello, World!` followed by a newline — 14 bytes | [server (1).js:11] |
| Authentication, request parameters, handler error responses | None exist. The handler writes no status other than `200`; every other status the process emits comes from the runtime's parser, not from this file: `400 Bad Request`, `417 Expectation Failed`, `431 Request Header Fields Too Large`, `408 Request Timeout` and the interim `100 Continue`, described below | [server (1).js:3], [server (1).js:10-12], [server (1).js:13] |

Not every request reaches that handler. Node does not deliver `CONNECT` to a `'request'` listener, and the file registers no `'connect'` listener, so the connection is closed without a response [server (1).js:3]. And the parser rejects a request it cannot accept before the handler runs: an unregistered method token, or an HTTP/1.1 request with no `Host` header, is answered `400 Bad Request`, and a request target over the 16 KiB header limit is answered `431 Request Header Fields Too Large` [server (1).js:3], [server (1).js:10-12]. A header block that is never completed is answered `408 Request Timeout` and the connection closed: when a client stops sending part-way through its headers, the wait is bounded by the runtime's `headersTimeout` default of 60 s and enforced on a 30 s check sweep, so the reply arrives between 60 s and 90 s after the stall — observed at 84.65 s on the capture run [server (1).js:3], [server (1).js:13].

Two replies come from the runtime's handling of the `Expect` header, not from the file. An HTTP/1.1 request carrying `Expect: 100-continue` is answered with the interim `100 Continue` response first and then with the handler's `200 OK` on the same connection, because the file registers no `'checkContinue'` listener and the runtime answers the expectation itself [server (1).js:3], [server (1).js:10-12]. An `Expect` header naming any other expectation is answered `417 Expectation Failed` by the runtime without the handler running, because the file registers no `'checkExpectation'` listener either [server (1).js:3], [server (1).js:10-12].

That is the entire surface: one entry, one fixed reply. The file defines no routes, reads no request parameters or body, performs no authentication, sets no content type, emits no JSON and the handler itself returns no status other than `200`, so there are no further endpoints, parameters, headers or error responses to document [server (1).js:1], [server (1).js:3], [server (1).js:10-12], [server (1).js:13], [server (1).js:18-19].

Both examples below were executed against a running instance: `node "server (1).js"` on Node.js `v22.24.0` with lodash `4.18.1` resolvable, then `curl -s -i` against `http://127.0.0.1:3000/`. Each response is reproduced verbatim, including the `Date` value the capture run emitted.

**Example 1 — `GET /`.**

```bash
curl -s -i http://127.0.0.1:3000/
```

```plaintext
HTTP/1.1 200 OK
Date: Wed, 30 Dec 2026 06:15:00 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Hello, World!
```

**Example 2 — `POST /some/path?x=1` with a request body.**

```bash
curl -s -i -X POST 'http://127.0.0.1:3000/some/path?x=1' -d 'a=b'
```

```plaintext
HTTP/1.1 200 OK
Date: Wed, 30 Dec 2026 06:15:00 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Hello, World!
```

The method, the path, the query string and the body all differed between the two calls, and none of them changed a byte of the reply [server (1).js:10-12]. The body is 14 bytes because the literal ends in a newline [server (1).js:11]; `curl -s http://127.0.0.1:3000/ | od -c` shows it directly:

```plaintext
0000000   H   e   l   l   o   ,       W   o   r   l   d   !  \n
0000016
```

There is no configuration surface to document: the file reads no environment variable, no command-line argument and no configuration file, and both the port and the body are literals in the source [server (1).js:11], [server (1).js:13]. Changing the port or the body therefore means editing the file and restarting the process.

## Deployment Guide

**Run command and runtime.** Deploy by running `node "server (1).js"` on Node.js 22.x — verified on `v22.24.0`. There is no build step and no compile step; the only preparation is the dependency install from Step 2 of Setup Instructions, because the `require` on [server (1).js:1] runs before anything else.

**Network binding.** `listen` is called with the port and the startup callback, and no host argument [server (1).js:13], [server (1).js:18], so the socket is a wildcard bind covering every interface the host has rather than loopback alone — the runtime's own conflict message names `:::3000`. The readiness line prints a loopback URL; that URL is informational, describing an address a local client can use, and is not the binding.

**Readiness line.** The single stdout line

```plaintext
Server running at http://127.0.0.1:3000/
```

is emitted by the startup callback only after the socket is listening [server (1).js:18]. Nothing else is ever logged: there is no access log, no error log, no health endpoint and no metrics endpoint.

**Conditions that prevent startup.** Two conditions stop the process before it serves anything, and each leaves a distinct message:

| Condition | Exact output | Effect |
|---|---|---|
| `lodash` is not resolvable | `Error: Cannot find module 'lodash'` followed by a `Require stack:` list naming the server file; exit code 1 | Aborts before the listener is created; no port is opened [server (1).js:1] |
| TCP port 3000 is already bound | `Error: listen EADDRINUSE: address already in use :::3000`, thrown from `listen` [server (1).js:13]; exit code 1 | Aborts at bind time; the readiness line is never printed |

The identifying lines of the missing-dependency output are quoted as an excerpt under Setup Instructions, which names the loader header above them and the stack frames, properties and version line below them. The busy-port failure, captured while a first instance held the port, reads

```plaintext
node:events:497
      throw er; // Unhandled 'error' event
      ^

Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle [as _listen2] (node:net:1941:16)
    at listenInCluster (node:net:1998:12)
    at Server.listen (node:net:2103:7)
    at Object.<anonymous> (/path/to/server (1).js:13:3)
```

where `/path/to` stands for the directory holding the copy being run and the stack continues below the frames shown.

Those two preconditions are checked in the order the process meets them, which is the startup path in one picture:

```mermaid
flowchart TD
    Start["Operator runs node on the server file"] --> Dep{"Is lodash resolvable?"}
    Dep -- No --> DepFail["stderr: Cannot find module lodash<br/>exit code 1, no listener"]
    Dep -- Yes --> Port{"Is TCP port 3000 free?"}
    Port -- No --> PortFail["stderr: listen EADDRINUSE on :::3000<br/>exit code 1, no readiness line"]
    Port -- Yes --> Listening["Listening on all interfaces, port 3000"]
    Listening --> Log["stdout: Server running at http://127.0.0.1:3000/"]
    Log --> Serve["Any method, any path: 200 OK with Hello, World!"]
    classDef healthy fill:turquoise,stroke:black,color:black
    class Listening,Log,Serve healthy
```

**Operational limits the code imposes.**

- Exactly one process per host can hold port 3000, because the port is a literal in the source rather than a value the operator supplies [server (1).js:13].
- No `'error'` listener is attached to the server, so a bind conflict surfaces as an unhandled event that ends the process rather than a failure the code handles [server (1).js:13].
- No signal handler is registered, so shutdown is whatever the operator or the platform sends and no in-flight response is drained: the file's two module-scope statements are the import [server (1).js:1] and the chained `createServer`/`listen` expression [server (1).js:3-19], and the only listeners it registers are the `'request'` handler [server (1).js:10-12] and the `'listening'` startup callback [server (1).js:18-19] — neither of them a signal handler.
- No request timeouts, no body-size limits and no connection caps are configured anywhere in the file [server (1).js:1-19], so the runtime's own `http.Server` defaults are what apply: `requestTimeout` 300 s, `headersTimeout` 60 s, `keepAliveTimeout` 5 s (the `Keep-Alive: timeout=5` header recorded in API Documentation is this default), `timeout` unset, and `maxConnections` and `maxRequestsPerSocket` unlimited. The code itself imposes no request-body size limit.
- Traffic is cleartext HTTP: the process terminates no TLS and holds no certificate [server (1).js:3], [server (1).js:13].
- Only the one readiness line, from the startup callback, is logged [server (1).js:18], so there is nothing else to ship to a log collector.

**What this guide does not cover.** The repository holds no container definition, no CI workflow, no hosting or platform manifest, no process-manager configuration, no reverse-proxy or TLS configuration, and no migration or rollback procedure, so none of those is documented here. Provisioning, network exposure, TLS termination, supervision and release rollout are properties of the marshalling layer the platform provides, and this repository describes none of it.

## Inline Code Explanations

Each excerpt below quotes the executable lines of `server (1).js` exactly as they stand in the annotated file, with its JSDoc comment lines left out; where the quoted lines are not adjacent in the file, a `// ...` line inside the block marks the gap, and the locator opening each commentary paragraph names the line or lines the excerpt comes from. The annotations inside the source state the contract for a caller, while this walkthrough explains the file itself for a reader meeting it for the first time.

**The dependency import**

```javascript
const _ = require('lodash');
```

[server (1).js:1] runs before any other statement and is the only line that can end the process before a socket exists: `require('lodash')` is resolved from `node_modules` the moment the file loads, so a copy without the package installed stops here with exit code 1 and never reaches the listener. The exported value is bound to the name `_`, and that name is never read again, so the import changes nothing the server does — what it contributes is a startup gate. `require` is the CommonJS module system the file runs under, and no `module.exports` or `exports` is assigned anywhere, so loading the file starts the listener as a side effect instead of handing a caller an object.

**Creating the server**

```javascript
require('http').createServer(
  // ...
  (req, res) => {
```

[server (1).js:3] is where the listener comes into existence, and `http` is one of Node's core modules, shipped with the runtime and never part of any install step. `http.createServer` returns an `http.Server` object, and the arrow on [server (1).js:10] is registered as its `'request'` listener: the runtime calls it once for each request the parser delivers to that event, passing the request object and the response object. The only other listener the file registers is the `'listening'` startup callback on [server (1).js:18], which writes the readiness line and takes no part in handling a request; nothing reads the request, which is why the handler's behaviour cannot vary from one request to the next.

**The response body**

```javascript
    res.end('Hello, World!\n');
  }
```

[server (1).js:11] sends the whole body and ends the response in a single call: `res.end` takes a chunk, writes it, and signals that no further data follows. The handler sets no status code and no header, so the runtime fills in `200` and the framing headers itself, which is why the reply carries a `Content-Length` and no `Content-Type`. Because the literal ends in a newline, the body is `Hello, World!` plus that newline — 14 bytes, matching the `Content-Length: 14` header the wire carries. The brace on [server (1).js:12] closes the handler, so the response is finished by the end of the function and no second write follows.

**Binding the port and logging readiness**

```javascript
).listen(3000,
  // ...
  () => console.log('Server running at http://127.0.0.1:3000/')
);
```

[server (1).js:13] hands the port literal `3000` to `listen` with no host argument, which makes the socket a wildcard bind covering every interface the host has rather than loopback only. Because the port is written here as a literal, changing it means editing this line and restarting: no environment variable, argument or configuration file is consulted anywhere in the file. The arrow on [server (1).js:18] is the startup callback, registered for the `'listening'` event, so it runs once, after the kernel has accepted the bind, and writes the one readiness line. The URL in that line is fixed text written in the callback rather than a value read back from the socket, so a reader who changes the port literal on [server (1).js:13] must edit this string as well. The closing `);` on [server (1).js:19] ends the chained expression.

