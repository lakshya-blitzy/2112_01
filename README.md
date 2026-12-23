# Hello, World! HTTP Server

`server (1).js` is a five-line CommonJS Node.js service that answers every request on TCP port 3000 with the constant body `Hello, World!`, and answers a `HEAD` request with the same status and the same headers apart from `Content-Length`, and with no body [server (1).js:1-5].

## Overview

The repository is one source file. `server (1).js` holds five lines, four of them executable statements and the second one blank; the 185 bytes are those of the whole five-line original, blank line included, and the four executable statements alone measure 184 [server (1).js:1-5]. The file now also carries the JSDoc and inline comment blocks that this document explains. It is built on Node's core `http` module only: no framework, no router and no middleware [server (1).js:3]. Every `server (1).js:<line>` citation in this document numbers the original five-line file rather than the annotated file that the comment blocks now make of it - the single exception being the annotated positions recorded in Inline Code Explanations - so a reference cannot drift as those comments grow.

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

Whatever the method, path, query string, headers or body of a request, the handler writes the same response, and Node's `http` layer suppresses the body and the `Content-Length` header when the method is `HEAD` [server (1).js:3-4].

## Requirements

- **A Node.js runtime with CommonJS `require`.** The repository declares no version at all - no `engines` field, no `.nvmrc`, no CI matrix and no container image - so nothing pins one. The commands in this document were executed on Node.js v22.24.0 with npm 11.21.3 and were first verified on Node.js v22.23.5; both runtimes produce the output shown here. The file relies on `http`, `require`, arrow functions and `console` only, beyond its one package dependency [server (1).js:1-5].
- **`lodash` resolvable from the script's directory** [server (1).js:1]. The repository pins nothing - it commits no manifest, no lockfile and no `engines` field - so `4.18.1` is the version the public registry resolves today, and Setup pins that exact version rather than accepting whatever `latest` names on the day a reader installs. This is a startup gate, not a runtime nicety: an unresolvable `lodash` aborts the process with `Error: Cannot find module 'lodash'` and exit status 1 before anything binds a socket [server (1).js:1].
- **TCP port 3000 free on the host.** The port is a literal, so it cannot be overridden [server (1).js:5]. If it is held, the process exits with `Error: listen EADDRINUSE: address already in use :::3000` [server (1).js:5].
- **Nothing else.** The repository commits no manifest and no lockfile, so there is no dependency set beyond `lodash` [server (1).js:1].

## Setup

1. Copy `server (1).js` into a working directory and quote its name in every command: it contains a space and parentheses, and the parentheses are shell metacharacters, so the unquoted form fails with ``syntax error near unexpected token `('`` instead of starting the service. The remaining steps assume that directory is the current one.

2. Install the one dependency, so the working copy gains only `node_modules`:

   ```bash
   npm install lodash@4.18.1 --no-save --package-lock=false
   ```

   Both flags matter. `--no-save` stops a `package.json` being written, and `--package-lock=false` stops a `package-lock.json`, because the lockfile write is governed by the `package-lock` configuration rather than by `save`. Together they leave the directory with only `node_modules` (verified on npm 11.21.3).

   The alternatives do more than they appear to. A plain `npm install lodash` writes the reader's own `package.json`, containing `{"dependencies":{"lodash":"^4.18.1"}}`, plus a `package-lock.json`. A plain `npm install` with no manifest fails with `npm error enoent Could not read package.json` and exit status 254, and still writes a `package-lock.json`. None of those files belongs to this repository.

   The `@4.18.1` suffix pins the exact release this document was verified against, rather than whatever the registry's `latest` tag points at on the day a reader installs. The repository itself pins nothing - no manifest, no lockfile, no `engines` field - so an unpinned install is decided by registry state, and two hosts installing weeks apart can run different code with no record of which.

   Record the resolved version with the deployment, because nothing in the checkout carries it for audit or incident response. The install above resolves the dependency `server (1).js` requires [server (1).js:1] to `4.18.1`, and `node -e "console.log(require('lodash').VERSION)"` prints that version.

   Without this install the module-scope `require` throws `Error: Cannot find module 'lodash'` and the process exits with status 1 before any socket binds [server (1).js:1].

3. Verify that the dependency resolves from that directory:

   ```bash
   node -e "console.log(require.resolve('lodash'))"
   ```

   It prints the absolute path of the resolved module, for example `/path/to/working-directory/node_modules/lodash/lodash.js`. This is the startup precondition the Deployment section calls a resolvable `lodash`, proved before the service is started.

4. Confirm the port is free. Use a Node.js bind probe rather than `lsof`, `ss`, `netstat`, `fuser` or `nc`, which are absent from the minimal host these steps were verified on:

   ```bash
   node -e "require('net').createServer().once('error',e=>console.log(e.code==='EADDRINUSE'?'port 3000 is in use':'probe error: '+e.message)).listen(3000,function(){console.log('port 3000 is free');this.close()})"
   ```

   It prints `port 3000 is free`, or `port 3000 is in use` while another process holds the port. A third form, `probe error: <message>`, is any other bind failure - an address the host does not hold, for example - and it means the port could not be tested rather than that it is free.

5. Start it in the foreground:

   ```bash
   node "server (1).js"
   ```

   This foreground form is the published one: the process prints the readiness line `Server running at http://127.0.0.1:3000/` [server (1).js:5] and keeps running until it is stopped. Ctrl+C sends `SIGINT`, which terminates the process and releases port 3000 [server (1).js:1-5].

None of these steps configures the service: `3000` is the literal at [server (1).js:5] and the body the constant at [server (1).js:4], and no environment variable, CLI argument or configuration file sets either of them [server (1).js:4-5], so changing the port or the response body means editing `server (1).js`.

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

Stop it with Ctrl+C: `SIGINT` terminates the process and releases port 3000 [server (1).js:1-5]. Two further facts matter to anyone calling it:

- Requiring the file starts the listener as a side effect. `module.exports` is never assigned [server (1).js:1-5], so `require('./server (1).js')` from another module starts a service rather than returning a value.
- One instance fits per host or network namespace, because the port is a literal [server (1).js:5]. A second copy started in the same network namespace exits with the `EADDRINUSE` message in Deployment.

## API

There is no route table to publish: `req` is never dereferenced, so the method, the path and everything else a caller sends are ignored [server (1).js:3-4]. What the service offers is a single catch-all contract, described below.

### Request

Every request is accepted and none of it is read [server (1).js:3-4]. The handler cannot distinguish `GET /` from `POST /anything?x=1` or `PATCH /deep/path`, so no method, path, query string, header or body means anything to it, and there are no request parameters, no authentication headers and no content negotiation to satisfy [server (1).js:3-4]. That is a statement about the handler, not about the whole service: Node's core `http` layer inspects the request around it, and the only request header that changes the reply's header set is `Connection`, which that layer honours for connection handling without the application taking part, while the `HEAD` method and the HTTP/1.0 protocol version change the reply for the same reason [server (1).js:3-4]. The three variations that follow are enumerated under Response.

| Part | Value | Why |
| --- | --- | --- |
| Method | ignored | No method is compared, and no branch depends on one, so `GET`, `POST`, `PATCH` and every other method take the same path through the handler [server (1).js:3-4] |
| Path | ignored | No path is parsed or matched, so there is no route table and no resource address to resolve [server (1).js:3-4] |
| Query string | ignored | No query string is parsed, so no parameter can be read and none can change the outcome [server (1).js:3-4] |
| Headers | ignored | No header is inspected by the handler, so authentication headers, `Accept` and every other header make no difference to it, and no content negotiation takes place [server (1).js:3-4]. `Connection` is the sole exception, and it is Node's core `http` layer rather than the handler that acts on it, as the third variation under Response records [server (1).js:3-4] |
| Body | ignored | No `'data'` listener is attached and nothing parses a request body, so a body is never read [server (1).js:3-4] |

### Response

For an HTTP/1.1 request that leaves the connection open, every response that carries a body is the same, and every header in it is a default of Node's core `http` module, because the handler sets neither a status nor a header [server (1).js:4]. Each value below is the one such a client receives:

| Part | Value | Why |
| --- | --- | --- |
| Status | `200 OK` | No status is set, so Node's default applies [server (1).js:4] |
| `Date` | the current GMT time | A default header, and the only value that varies between requests that leave the connection open [server (1).js:4] |
| `Connection` | `keep-alive` | A default header; the connection is reusable [server (1).js:4] |
| `Keep-Alive` | `timeout=5` | A default header; the idle timeout in seconds [server (1).js:4] |
| `Content-Length` | `14` | The measured length of the constant body; a `HEAD` response carries no body, so it carries no `Content-Length` either [server (1).js:4] |
| `Content-Type` | absent | No header is set, so no media type is declared [server (1).js:4] |
| Body | `Hello, World!` and a newline | The single string literal in the file, 14 bytes [server (1).js:4] |

Three structural variations stand outside that set, and Node's core `http` layer produces all three rather than the handler. The first is `HEAD`: Node answers it with the `200` status and the `Date`, `Connection` and `Keep-Alive` headers, and sends neither `Content-Length` nor the body, because that method asks for the headers only. The second is a request made over HTTP/1.0, which receives `Connection: close` in place of `Connection: keep-alive`, no `Keep-Alive` header and no `Content-Length`, yet still receives the body, delimited by the connection closing rather than by a length, unless the method is `HEAD`, which receives no body over HTTP/1.0 either. The third is an HTTP/1.1 request that asks for the connection to be closed, by sending `Connection: close` in any letter case and either as the whole value or as one token of a comma-separated list: Node honours that request header even though the handler never inspects one, so the reply carries `Connection: close` and no `Keep-Alive` header while keeping its `Content-Length: 14` and its 14-byte body [server (1).js:3-4]. The first and third combine: a `HEAD` request that also asks for the connection to be closed is answered with `Date` and `Connection: close` alone, the method removing the `Content-Length` and the body while the request header replaces the connection headers [server (1).js:3-4]. The handler's single `res.end` call is the same for every method [server (1).js:4], and the `HEAD /` exchange under Examples shows the captured result of the first variation.

### Examples

Each exchange below is the output of the command shown above it, captured against a running instance. The `Date` header varies per request; none of the commands below sends a `Connection` header, so among these captures `Date` is the only part of the output that changes between them, and a client that sends `Connection: close` receives the third variation described under Response instead. The `HEAD` exchange at the end differs structurally rather than varying between requests, sending no `Content-Length` and no body [server (1).js:4].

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

There is no application-level error path. The handler has no branch that could produce a status other than the default `200`, so no other status is producible for any request the catch-all handler receives [server (1).js:4].

That is a statement about the handler, not about the whole service: Node's core `http` layer can answer before the handler is reached, and those responses are produced by Node alone, without this application taking part. It returns `400 Bad Request` for a request it cannot parse, `431 Request Header Fields Too Large` when the header block exceeds its 16 KB limit, and `408 Request Timeout` when the `headersTimeout` (60 seconds by default) or `requestTimeout` (300 seconds by default) of the server created here expires [server (1).js:3]. It also rejects an oversized chunk extension with `HPE_CHUNK_EXTENSIONS_OVERFLOW`, and that rejection arrives only after the application has already answered: the catch-all handler has called `res.end` [server (1).js:4] before any chunked body is parsed, so the client first receives the `200` with `Content-Length: 14` and the 14-byte body, which is the application's own response, written by that `res.end` call with Node's default status value. What the core layer does next depends on when the overflow reaches it. When it is detected after that `200` has been sent, the core layer writes a second status line on that same connection, `413 Payload Too Large` with `Connection: close`, which is the core layer's rejection rather than a response the application produced [server (1).js:4], and then closes the connection without reading the rest of the body; a client still sending sees that as a reset. When the oversized extension arrives in the same read as the request head instead, the core layer writes no second status line at all: it resets the connection after that `200`, which a client sees as `ECONNRESET`. None of those rejections is traceable to a line of this file, so a monitor that treats every status other than `200` as an application fault will report Node's own rejections as bugs.

Nothing in the process throttles the traffic that does reach the handler either. The file sets no rate limit, no request-size limit and no per-socket request cap, so sustained load can exhaust a host's sockets or memory even though the handler itself cannot fail [server (1).js:3-5]; resource limits belong to the reverse proxy named in Operational constraints.

The only errors the application can express are the two startup failures documented under Deployment, both of which end the process with exit status 1: `Error: Cannot find module 'lodash'` [server (1).js:1] and `Error: listen EADDRINUSE: address already in use :::3000` [server (1).js:5]. Once the readiness line has been printed the process installs no `'error'` listener and no `try`/`catch` block [server (1).js:1-5], so nothing it does afterwards is reported to a caller.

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

The unit below is an **illustrative example**: this repository neither ships nor tests it. A container, a process manager or any other supervisor is equally valid; whichever is used, the directory that holds the script must also hold the `node_modules` that provides `lodash` [server (1).js:1], and the process's standard output must be captured so the readiness line survives [server (1).js:5].

```text
[Unit]
Description=Hello, World! HTTP server
After=network.target

[Service]
WorkingDirectory=/opt/hello
ExecStart=/usr/bin/node "/opt/hello/server (1).js"
Restart=on-failure
RestartSec=5s
StandardOutput=journal
User=hello
Group=hello
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes

[Install]
WantedBy=multi-user.target
```

The directives that matter are `WorkingDirectory`, the directory holding both the script and its `lodash`; `ExecStart`, which quotes the path because the filename contains a space and parentheses; `Restart=on-failure`, which restarts a process that exited non-zero; and `StandardOutput=journal`, which captures the readiness line [server (1).js:5].

`Restart=on-failure` restarts the process, but neither documented startup failure clears itself: a missing `lodash` [server (1).js:1] and a port held by another process [server (1).js:5] both persist until an operator fixes the cause, so no amount of retrying produces the readiness line. `RestartSec=5s` paces those attempts. Without a `RestartSec=`, systemd's 100 ms default spends the five starts its default start limit allows within ten seconds in under half a second, the limit is hit, and the unit lands in `failed` with `Result=start-limit-hit`, from which even a manual start is refused until `systemctl reset-failed` clears the counter; at five-second spacing the retries stay under that limit, so the unit keeps reporting the failure until the cause is fixed.

The unit also separates privilege, which those four required directives alone do not provide: a system unit with no `User=` runs as root, so a copied unit would run an unauthenticated cleartext listener on a wildcard bind with full privilege, and any compromise through the Node runtime or through `lodash` would land as root. `User=hello` and `Group=hello` name a dedicated unprivileged account that must already exist on the host, so create it once before the first start:

```bash
useradd --system --no-create-home --shell /usr/sbin/nologin hello
```

`DynamicUser=yes` is the alternative that needs no pre-created account: systemd then allocates a transient unprivileged user for the unit's lifetime, at the cost of a fresh uid on each start. Either way the process needs no elevated privilege at all, because port 3000 is above 1024 and the file opens no privileged resource [server (1).js:1-5], and it must not run as root.

The remaining directives harden the process around that account, and cost it nothing, because it only binds a socket and writes to stdout [server (1).js:5]: `NoNewPrivileges=yes` denies it any way to gain privilege, `ProtectSystem=strict` mounts the whole filesystem read-only apart from the API file systems, `ProtectHome=yes` makes `/home`, `/root` and `/run/user` inaccessible, and `PrivateTmp=yes` gives it a `/tmp` of its own.

### Failure modes

Both failures end the process with exit status 1. Each is one of the three startup preconditions failing - the dependency precondition [server (1).js:1] in the first row and the port precondition [server (1).js:5] in the second - with the runtime precondition, the `node` that runs the file at all, met in both.

| Message | Exit status | Cause | Remedy |
| --- | --- | --- | --- |
| `Error: Cannot find module 'lodash'` | 1 | The module-scope `require` [server (1).js:1] cannot resolve `lodash` from the script's directory, so the process aborts before any socket binds. | Install the dependency in the directory that holds the script and prove the resolution (Setup steps 2 and 3), then start the service again. |
| `Error: listen EADDRINUSE: address already in use :::3000` | 1 | Port 3000 is already held in the namespace and the `.listen` call [server (1).js:5] has no `'error'` listener, so Node emits the error as an unhandled one. The unbracketed `::` is the wildcard address the bind attempted. | Identify the holder before touching it: the Setup port probe reports only that the port is in use, so on a host with the tools use `ss -ltnp 'sport = :3000'` or `lsof -i :3000` to name the process. Confirm it is a stale instance of this service - its command line runs this file [server (1).js:5] - and stop that one only, then start the service again. An unrecognised holder must be escalated rather than terminated: on a shared host, stopping whatever happens to own port 3000 is how an unrelated service goes down. The port is a literal [server (1).js:5], so no configuration change can move it: a second instance needs its own host or network namespace. |

### Operational constraints

- **The port is a literal.** `3000` is written into the file [server (1).js:5], so changing it means editing the source, and two instances cannot share a host or network namespace.
- **The wildcard bind contradicts the log line.** The listener binds all interfaces (`:::3000`) while the readiness line names loopback, `Server running at http://127.0.0.1:3000/` [server (1).js:5]. The message does not describe the bound address, and it must not be read as evidence that the service is reachable only from the host.
- **Cleartext HTTP only.** The server is created with `http` and no TLS option appears [server (1).js:3], so TLS termination, authentication and rate limiting have to come from a reverse proxy in front of it. Because the listener binds every interface [server (1).js:5] and nothing in the file restricts source addresses, that proxy is the whole of the control: make port 3000 reachable only from the proxy - a host firewall rule, a cloud security group, a network policy, or a network namespace that only the proxy routes into - and verify it from another host by confirming that a direct connection to port 3000 fails while the same request through the proxy still returns the constant body [server (1).js:4]. A backend port left open to a routable network lets any client that reaches 3000 directly bypass TLS, authentication and rate limiting together, which leaves the proxy decorative rather than protective.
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
| 1 | `const _ = require('lodash');` [server (1).js:1] | A startup gate rather than a runtime nicety: this module-scope load runs before anything binds a socket, so an unresolvable `lodash` aborts the process with `Error: Cannot find module 'lodash'` and exit status 1. The `_` binding is never referenced again, and the load contributes no behaviour. |
| 2 | *(blank)* [server (1).js:2] | The line is blank; it separates the dependency load from the server. |
| 3 | `require('http').createServer((req, res) => {` [server (1).js:3] | The anonymous `(req, res) => { ... }` catch-all handler passed to `http.createServer`. Every request gets the same answer: `req` is never dereferenced, so the request's method, path, query string, headers and body cannot affect the outcome, which is why this is a catch-all handler and not a route table. The body is a constant body, written by the single `res.end` call in the handler body. |
| 4 | `  res.end('Hello, World!\n');` [server (1).js:4] | The only place the response body exists: editing this string literal is the only way to change the body, and it changes the reported length with it, because the current 14 bytes become whatever the new literal plus its trailing newline measures. No status code and no header are set explicitly, so `200` and every response header are the defaults of Node's core `http` module, which also means no `Content-Type` is emitted. |
| 5 | `}).listen(3000, () => console.log('Server running at http://127.0.0.1:3000/'));` [server (1).js:5] | The anonymous `() => console.log(...)` callback passed to `server.listen`. It runs once, after the socket has bound, so it is the readiness line: the single signal that the port is held and the service can be called. The message it prints is `Server running at http://127.0.0.1:3000/`, and its URL text names loopback (`127.0.0.1`), although the listener performs a wildcard bind across all interfaces; the log text is informational and does not describe the bound address. The port is the literal `3000`, and no host is passed to `listen`: the port is the only address component the code sets. |

The comments in `server (1).js` are the canonical account of these five lines, and the table above reproduces their wording rather than paraphrasing a second account that could drift from it. In the annotated file each of the four statements follows its comment block, at [server (1).js:23], [server (1).js:43], [server (1).js:47] and [server (1).js:63]. Those four are the only citations in this document that number the annotated file; every other citation numbers the original five-line file, so every reference stays valid however the comments grow.

Both functions in the file are anonymous arrow expressions passed as call arguments [server (1).js:3] [server (1).js:5]. Each carries a `/** ... */` block, which editors and linters honour on arrow function expressions, so hovering either function shows its contract. A JSDoc generator, though, attaches a doclet only to a named symbol, so neither block would surface in a generated API site: producing one would require naming or hoisting the two callbacks, a code change this documentation-only work does not authorise. The related caveat is the type expression: the blocks type `req` and `res` as `{import('node:http').IncomingMessage}` and `{import('node:http').ServerResponse}`, which editors resolve to real types and a generator's type parser rejects unless run in a lenient mode.

## Limitations

The service is five lines, four of them executable statements and the second one blank, 185 bytes in all [server (1).js:1-5], so its absences are part of its contract. Each row below is an absence with the evidence for it; none of these capabilities exists.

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

