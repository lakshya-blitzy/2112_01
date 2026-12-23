# Hello, World! HTTP Server

`server (1).js` is a five-line CommonJS Node.js service that answers every request on TCP port 3000 with the constant body `Hello, World!` [server (1).js:1-5].

## Overview

The repository is one source file. `server (1).js` holds five executable lines - 185 bytes of code - together with the JSDoc and inline comment blocks that this document explains. It is built on Node's core `http` module only: no framework, no router and no middleware [server (1).js:3].

Everything the service does is fixed by three literals: the port `3000` on a wildcard bind [server (1).js:5], the constant body `Hello, World!` plus a trailing newline, 14 bytes in all [server (1).js:4], and the readiness line written once the socket has bound, `Server running at http://127.0.0.1:3000/` [server (1).js:5].

There is no routing, because the catch-all handler never dereferences `req` [server (1).js:3-4]. There is no configuration, because nothing reads an environment variable, a CLI argument or a file: the port, the body and the readiness text are literals [server (1).js:4-5]. There are no exports, because `module.exports` is never assigned [server (1).js:1-5], so requiring the file starts a long-running listener as a side effect rather than exposing an API.

The flowchart below follows one process from the startup preconditions, through the catch-all handler, to the bytes a caller receives.

```mermaid
flowchart TD
    subgraph StartupGates[Startup gates]
        A[Operator runs node with the quoted filename] --> B{lodash resolvable}
        B -- No --> B1["Error: Cannot find module 'lodash'<br/>exit 1"]
        B -- Yes --> C{port 3000 free}
        C -- No --> C1["Error: listen EADDRINUSE<br/>address already in use<br/>exit 1"]
        C -- Yes --> D[listener binds all interfaces on 3000]
        D --> E[readiness line written to stdout]
    end
    E --> F[Catch-all handler awaits connections]
    F --> G[res.end writes the constant 14-byte body]
    G --> H["200 OK, Date, Connection: keep-alive<br/>Keep-Alive: timeout=5, Content-Length: 14<br/>no Content-Type"]
    H --> F
```

Whatever the method, path, query string, headers or body of a request, the handler produces the same response [server (1).js:3-4].

## Requirements

- **A Node.js runtime with CommonJS `require`.** The repository declares no version at all - no `engines` field, no `.nvmrc`, no CI matrix and no container image - so nothing pins one. The commands in this document were executed on Node.js v22.24.0 with npm 11.21.3 and were first verified on Node.js v22.23.5; both runtimes produce the output shown here. The file relies on `http`, `require` and arrow functions only [server (1).js:1-5].
- **`lodash` resolvable from the script's directory** [server (1).js:1]. It is unpinned - the repository commits no manifest - and `4.18.1` is the version the public registry resolves today. This is a startup gate, not a runtime nicety: an unresolvable `lodash` aborts the process with `Error: Cannot find module 'lodash'` and exit status 1 before anything binds a socket [server (1).js:1].
- **TCP port 3000 free on the host.** The port is a literal, so it cannot be overridden [server (1).js:5]. If it is held, the process exits with `Error: listen EADDRINUSE: address already in use :::3000` [server (1).js:5].
- **Nothing else.** The repository commits no manifest and no lockfile, so there is no dependency set beyond `lodash`.

## Setup

1. Copy `server (1).js` into a working directory and quote its name in every command: it contains a space and parentheses, and the parentheses are shell metacharacters, so the unquoted form fails with `syntax error near unexpected token '('` instead of starting the service. The remaining steps assume that directory is the current one.

2. Install the one dependency, so the working copy gains only `node_modules`:

   ```bash
   npm install lodash --no-save --package-lock=false
   ```

   Both flags matter. `--no-save` stops a `package.json` being written, and `--package-lock=false` stops a `package-lock.json`, because the lockfile write is governed by the `package-lock` configuration rather than by `save`. Together they leave the directory with only `node_modules` (verified on npm 11.21.3).

   The alternatives do more than they appear to. A plain `npm install lodash` writes the reader's own `package.json`, containing `{"dependencies":{"lodash":"^4.18.1"}}`, plus a `package-lock.json`. A plain `npm install` with no manifest fails with `npm error enoent Could not read package.json` and exit status 254, and still writes a `package-lock.json`. None of those files belongs to this repository.

3. Verify that the dependency resolves from that directory:

   ```bash
   node -e "console.log(require.resolve('lodash'))"
   ```

   It prints the absolute path of the resolved module, for example `/path/to/working-directory/node_modules/lodash/lodash.js`. This is the startup precondition the Deployment section calls a resolvable `lodash`, proved before the service is started.

4. Confirm the port is free. Use a Node.js bind probe rather than `lsof`, `ss`, `netstat`, `fuser` or `nc`, which are absent from the minimal host these steps were verified on:

   ```bash
   node -e "require('net').createServer().once('error',e=>console.log(e.code==='EADDRINUSE'?'port 3000 is in use':'probe error: '+e.message)).listen(3000,function(){console.log('port 3000 is free');this.close()})"
   ```

   It prints `port 3000 is free`, or `port 3000 is in use` while another process holds the port.

5. Start it in the foreground:

   ```bash
   node "server (1).js"
   ```

   This foreground form is the published one: the process prints the readiness line `Server running at http://127.0.0.1:3000/` [server (1).js:5] and keeps running until it is stopped. Ctrl+C sends `SIGINT`, which terminates the process and releases port 3000.

## Usage

Run it in the foreground, quoting the filename:

```bash
node "server (1).js"
```

The process prints the readiness line `Server running at http://127.0.0.1:3000/` and holds port 3000 until it is stopped [server (1).js:5]. From another terminal, call it:

```bash
curl -s -i http://127.0.0.1:3000/
```

```http
HTTP/1.1 200 OK
Date: Wed, 23 Dec 2026 06:48:13 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Hello, World!
```

Stop it with Ctrl+C: `SIGINT` terminates the process and releases port 3000. Two further facts matter to anyone calling it:

- Requiring the file starts the listener as a side effect. `module.exports` is never assigned [server (1).js:1-5], so `require('./server (1).js')` from another module starts a service rather than returning a value.
- One instance fits per host or network namespace, because the port is a literal [server (1).js:5]. A second copy started in the same network namespace exits with the `EADDRINUSE` message in Deployment.

## API

There is no route table to publish: `req` is never dereferenced, so the method, the path and everything else a caller sends are ignored [server (1).js:3-4]. What the service offers is a single catch-all contract, described below.

### Request

Every request is accepted and none of it is read [server (1).js:3-4]. The service cannot distinguish `GET /` from `POST /anything?x=1` or `PATCH /deep/path`, so no method, path, query string, header or body has a meaning, and there are no request parameters, no authentication headers and no content negotiation to satisfy [server (1).js:3-4].

### Response

Every response is the same, and every header in it is a default of Node's core `http` module, because the handler sets neither a status nor a header [server (1).js:4]:

| Part | Value | Why |
| --- | --- | --- |
| Status | `200 OK` | No status is set, so Node's default applies [server (1).js:4] |
| `Date` | the current GMT time | A default header, and the only part of the response that varies per request [server (1).js:4] |
| `Connection` | `keep-alive` | A default header; the connection is reusable [server (1).js:4] |
| `Keep-Alive` | `timeout=5` | A default header; the idle timeout in seconds [server (1).js:4] |
| `Content-Length` | `14` | The measured length of the constant body [server (1).js:4] |
| `Content-Type` | absent | No header is set, so no media type is declared [server (1).js:4] |
| Body | `Hello, World!` and a newline | The single string literal in the file, 14 bytes [server (1).js:4] |

### Examples

Each exchange below is the output of the command shown above it, captured against a running instance. The `Date` header varies per request and is the only part of the output that changes.

`GET /`:

```bash
curl -s -i http://127.0.0.1:3000/
```

```http
HTTP/1.1 200 OK
Date: Wed, 23 Dec 2026 06:48:13 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Hello, World!
```

`POST /anything?x=1`, whose path, query string and method change nothing:

```bash
curl -s -i -X POST "http://127.0.0.1:3000/anything?x=1"
```

```http
HTTP/1.1 200 OK
Date: Wed, 23 Dec 2026 06:48:13 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Hello, World!
```

`PATCH /deep/path`, whose depth changes nothing:

```bash
curl -s -i -X PATCH http://127.0.0.1:3000/deep/path
```

```http
HTTP/1.1 200 OK
Date: Wed, 23 Dec 2026 06:48:13 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Hello, World!
```

`HEAD /`, which returns the same status and the same `Date`, `Connection` and `Keep-Alive` headers with no `Content-Length` and no body [server (1).js:4]:

```bash
curl -s -I http://127.0.0.1:3000/
```

```http
HTTP/1.1 200 OK
Date: Wed, 23 Dec 2026 06:48:13 GMT
Connection: keep-alive
Keep-Alive: timeout=5

```

### Error behaviour

There is no application-level error path. The handler has no branch that could produce a status other than the default `200`, so no non-`200` response is producible by the service [server (1).js:4], and no request can make it fail [server (1).js:3-4]. The only errors it can express are the two startup failures documented under Deployment, both of which end the process with exit status 1: `Error: Cannot find module 'lodash'` [server (1).js:1] and `Error: listen EADDRINUSE: address already in use :::3000` [server (1).js:5]. Once the readiness line has been printed the process installs no `'error'` listener and no `try`/`catch` block [server (1).js:1-5], so nothing it does afterwards is reported to a caller.

## Deployment

### Preconditions

Five conditions must hold on the target host before the service is started.

1. **A Node.js runtime with CommonJS `require`** [server (1).js:1].
2. **`lodash` resolvable from the script's directory**, because the module-scope load is the first thing that runs [server (1).js:1]. This is the same precondition Setup proves in step 3: install it beside the script, then start the service.
3. **TCP port 3000 free in the target namespace**, because the port is a literal [server (1).js:5].
4. **A consumer of the process's standard output**, if readiness is to be observed at all: the readiness line is written to stdout and nothing else in the file signals that the port is held [server (1).js:5].
5. **Network reachability from callers to the host's port 3000.** The listener binds every interface (`:::3000`), so any caller that can route to the host reaches it; nothing in the file restricts source addresses [server (1).js:5].

The first three restate Requirements for the target host. The last two appear only here, because they describe the host and its network rather than a development machine.

### Launch and verify

```bash
node "server (1).js"
```

The process prints `Server running at http://127.0.0.1:3000/` [server (1).js:5]; that line is the only readiness signal. Then assert the contract:

```bash
curl -s -i http://127.0.0.1:3000/
```

The assertion holds when the status line is `HTTP/1.1 200 OK`, the header `Content-Length: 14` is present and the body is 14 bytes [server (1).js:4]. The body size is measurable on its own:

```bash
curl -s http://127.0.0.1:3000/ | wc -c
```

which prints `14`.

### Supervising the process

The unit below is an **illustrative example**: this repository neither ships nor tests it. A container, a process manager or any other supervisor is equally valid; whichever is used, the directory that holds the script must also hold the `node_modules` that provides `lodash`, and the process's standard output must be captured so the readiness line survives.

```text
[Unit]
Description=Hello, World! HTTP server
After=network.target

[Service]
WorkingDirectory=/opt/hello
ExecStart=/usr/bin/node "/opt/hello/server (1).js"
Restart=on-failure
StandardOutput=journal

[Install]
WantedBy=multi-user.target
```

The directives that matter are `WorkingDirectory`, the directory holding both the script and its `lodash`; `ExecStart`, which quotes the path because the filename contains a space and parentheses; `Restart=on-failure`, which retries a process that exited on a startup failure; and `StandardOutput=journal`, which captures the readiness line [server (1).js:5].

### Failure modes

Both failures end the process with exit status 1, and both are the working of the two startup preconditions [server (1).js:1] [server (1).js:5].

| Message | Exit status | Cause | Remedy |
| --- | --- | --- | --- |
| `Error: Cannot find module 'lodash'` | 1 | The module-scope `require` [server (1).js:1] cannot resolve `lodash` from the script's directory, so the process aborts before any socket binds. | Install the dependency in the directory that holds the script and prove the resolution (Setup steps 2 and 3), then start the service again. |
| `Error: listen EADDRINUSE: address already in use :::3000` | 1 | Port 3000 is already held in the namespace and the `.listen` call [server (1).js:5] has no `'error'` listener, so Node emits the error as an unhandled one. The unbracketed `::` is the wildcard address the bind attempted. | Stop the process that holds port 3000, then start the service again. The port is a literal [server (1).js:5], so no configuration change can move it: a second instance needs its own host or network namespace. |

### Operational constraints

- **The port is a literal.** `3000` is written into the file [server (1).js:5], so changing it means editing the source, and two instances cannot share a host or network namespace.
- **The wildcard bind contradicts the log line.** The listener binds all interfaces (`:::3000`) while the readiness line names loopback, `Server running at http://127.0.0.1:3000/` [server (1).js:5]. The message does not describe the bound address, and it must not be read as evidence that the service is reachable only from the host.
- **Cleartext HTTP only.** The server is created with `http` and no TLS option appears [server (1).js:3], so TLS termination, authentication and rate limiting have to come from a reverse proxy in front of it.
- **No health endpoint.** The only readiness signal is the readiness line on standard output [server (1).js:5]; a supervisor must read that line or probe the port itself.
- **No graceful shutdown.** The file installs no signal handler and calls no `server.close()` [server (1).js:1-5], so a stop signal terminates the process with connections still open and any request in flight is dropped.
- **Rollback** means restoring the previous copy of `server (1).js` and restarting the process: the file holds the whole of the behaviour and no state outlives the process [server (1).js:1-5].

## Inline Code Explanations

The whole artifact, quoted as the original five-line file:

```javascript
const _ = require('lodash');

require('http').createServer((req, res) => {
  res.end('Hello, World!\n');
}).listen(3000, () => console.log('Server running at http://127.0.0.1:3000/'));
```

| Line | Statement | Explanation |
| --- | --- | --- |
| 1 | `const _ = require('lodash');` | A startup gate rather than a runtime nicety: this module-scope load runs before anything binds a socket, so an unresolvable `lodash` aborts the process with `Error: Cannot find module 'lodash'` and exit status 1. The `_` binding is never referenced again, and the load contributes no behaviour. |
| 2 | *(blank)* | The line is blank; it separates the dependency load from the server. |
| 3 | `require('http').createServer((req, res) => {` | The anonymous `(req, res) => { ... }` catch-all handler passed to `http.createServer`. Every request gets the same answer: `req` is never dereferenced, so the request's method, path, query string, headers and body cannot affect the outcome, which is why this is a catch-all handler and not a route table. The body is a constant body, written by the single `res.end` call in the handler body. |
| 4 | `  res.end('Hello, World!\n');` | The only place the response body exists: editing this string literal is the only way to change the body, and it changes the reported length with it, because the current 14 bytes become whatever the new literal plus its trailing newline measures. No status code and no header are set explicitly, so `200` and every response header are the defaults of Node's core `http` module, which also means no `Content-Type` is emitted. |
| 5 | `}).listen(3000, () => console.log('Server running at http://127.0.0.1:3000/'));` | The anonymous `() => console.log(...)` callback passed to `server.listen`. It runs once, after the socket has bound, so it is the readiness line: the single signal that the port is held and the service can be called. The message it prints is `Server running at http://127.0.0.1:3000/`, and its URL text names loopback (`127.0.0.1`), although the listener performs a wildcard bind across all interfaces; the log text is informational and does not describe the bound address. The port is the literal `3000`, and no host is passed to `listen`: the port is the only address component the code sets. |

The comments in `server (1).js` are the canonical account of these five lines, and the table above reproduces their wording rather than paraphrasing a second account that could drift from it. In the annotated file the four statements sit at lines 23, 43, 47 and 63 inside their comment blocks; the citation numbering used throughout this document is the original five-line file, so every reference stays valid however the comments grow.

Both functions in the file are anonymous arrow expressions passed as call arguments [server (1).js:3] [server (1).js:5]. Each carries a `/** ... */` block, which editors and linters honour on arrow function expressions, so hovering either function shows its contract. A JSDoc generator, though, attaches a doclet only to a named symbol, so neither block would surface in a generated API site: producing one would require naming or hoisting the two callbacks, a code change this documentation-only work does not authorise. The related caveat is the type expression: the blocks type `req` and `res` as `{import('node:http').IncomingMessage}` and `{import('node:http').ServerResponse}`, which editors resolve to real types and a generator's type parser rejects unless run in a lenient mode.

## Limitations

The service is five executable lines, so its absences are part of its contract. Each row below is an absence with the evidence for it; none of these capabilities exists.

| Capability | Status | Evidence |
| --- | --- | --- |
| Routing | Absent | Every method and every path reach the same catch-all handler; `req` is never dereferenced, so no path is compared [server (1).js:3-4] |
| Request parsing | Absent | No header, query string or body is read, so nothing is parsed [server (1).js:3-4] |
| Configuration | Absent | No environment variable, CLI argument or file is read; the port, the body and the readiness text are literals [server (1).js:4-5]. Changing any of them means editing the source |
| Authentication | Absent | No header or credential is inspected, and every caller is answered the same way [server (1).js:3-4] |
| Persistence | Absent | Nothing is written to or read from a file, a database or a cache; the only state is the running process [server (1).js:1-5] |
| TLS | Absent | The server is created with `http`, and no key, certificate or `https` option appears [server (1).js:3] |
| Automated tests | Absent | The repository holds no test file, no test runner and no test script; behaviour was verified by executing the commands in this document |
| Committed manifest and lockfile | Absent | There is no `package.json`, no `package-lock.json`, no `.nvmrc` and no `engines` field, so the `lodash` requirement is real but undeclared [server (1).js:1] |
| Health endpoint and graceful shutdown | Absent | The only readiness signal is the readiness line on standard output, and no signal handler or `server.close()` call exists [server (1).js:1-5] |

Where the code is silent, this document states the absence rather than describing behaviour the five lines do not implement.

