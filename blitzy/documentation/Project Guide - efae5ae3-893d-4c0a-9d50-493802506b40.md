# 1. Executive Summary

## 1.1 Project Overview

The repository holds a five-line CommonJS Node.js service that answers every request on TCP port 3000 with the constant body `Hello, World!` and Node's default reply headers. This work made it self-explanatory at three levels: a README covering setup, the API contract, deployment and a line-by-line explanation; JSDoc and inline comments in the script; and `codename.txt`, a one-line record of the BLUE-HERON-42 release. No executable statement changed. It serves the operator who runs the service and the maintainer who must change it without breaking what the documentation promises.

## 1.2 Completion Status

Completion is measured against the 18 scoped requirements by engineering hours: 39 delivered plus 13 follow-on, 52 in total — (39 ÷ 52) × 100 = **75% complete**. Every requested deliverable is in place and was exercised.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 75% Complete
    "Completed Work (39h)" : 39
    "Remaining Work (13h)" : 13
```

| Metric | Hours |
| --- | --- |
| Total Hours | 52 |
| Completed Hours (Baseline: Human with agentic-assist) | 39 |
| Remaining Hours | 13 |
| Percent Complete | 75% |

## 1.3 Key Accomplishments

- `README.md` — eight sections, 356 lines, 107 inline citations, every runtime claim measured.
- API reference — request and response contracts tabulated, four captured exchanges, three header variations verified.
- Deployment guide — five preconditions, both startup failures, six operating constraints, a labelled supervision unit.
- `server (1).js` — file overview, one JSDoc block per function, two inline comments: 58 added lines, zero executable bytes changed.
- `codename.txt` — `BLUE-HERON-42` plus one newline, 14 bytes, absent elsewhere.
- Error behaviour — Node's `400`, `431`, `408` and `413` separated from the application's `200`, both chunk-extension timings included.
- Limitations — nine absences with evidence, no invented capability.
- Lifecycle diagram — one Mermaid flowchart, confirmed to render.

## 1.4 Critical Unresolved Issues

5 of the 18 tracked requirements carry an open follow-on item; every requested deliverable is in place.

| Issue | Impact | Owner | ETA |
| --- | --- | --- | --- |
| No automated guard re-asserts the documented contract, so a later edit can silently falsify the README | Documentation drift would be found by a reader, not by a gate | Engineering lead | 6h, next sprint |
| Port 3000's confinement to the reverse proxy is documented but was never verified on a second host | A deployment that omits the firewall or security-group rule exposes a cleartext, unauthenticated endpoint on a wildcard bind | Platform / network owner | 2.5h, next sprint |
| The supervision unit has never been started on a host with systemd | Restart pacing, start-limit recovery and privilege separation rest on systemd's documented defaults rather than on a run | Operations | 3h, next deployment window |
| Requirements name two Node versions and no supported version is declared | An operator cannot tell which runtime line is supported | Engineering lead | 1h, within a week |
| The diagram's final node states `Content-Length: 14` for every reply, while `HEAD` and HTTP/1.0 replies carry none | A monitor written from the diagram alone asserts a header that is absent for those requests | Documentation owner | 0.5h, within a week |

## 1.5 Access Issues

No access issues identified: the project needs no credential, no third-party account and no external service, and the only outbound access any check required was a public package-registry read.

## 1.6 Recommended Next Steps

1. **[High]** Add the contract drift guard — a scripted check of the documented exchanges, the header variations, both startup failures and the codename bytes, run in CI.
2. **[High]** Confine port 3000 to the reverse proxy and confirm from a second host that a direct connection fails while the proxied request succeeds.
3. **[Medium]** Start the supervision unit on a systemd host and confirm its restart pacing and privilege separation.
4. **[Medium]** Declare one supported Node runtime in Requirements.
5. **[Low]** Add the caveat under the lifecycle diagram so its final node cannot be read as promising `Content-Length` on a `HEAD` reply.

# 2. Project Hours Breakdown

## 2.1 Completed Work Detail

| Component | Hours | Description |
| --- | --- | --- |
| `README.md` — eight-section documentation set | 20 | Overview with the lifecycle diagram, Requirements, Setup (five numbered steps plus both install alternatives), Usage, API (request table, response table, the three structural header variations, four captured exchanges, error behaviour), Deployment (five preconditions, launch-and-verify, the labelled supervision unit, failure modes, six constraints), Inline Code Explanations and Limitations with nine evidenced rows. 356 lines, 107 citations, 32,944 bytes. |
| `server (1).js` — inline documentation and provenance proof | 6 | One `@fileoverview` block, two function JSDoc blocks and two explanatory comment blocks: 56 comment lines over four executable statements, tags exactly `1 @fileoverview + 2 @param + 2 @returns` with no `@throws`, `@example` or `@module`. Paired with the diff and the comment-stripped hash that prove no executable byte changed. |
| Live verification programme | 10 | Contract captures for every method and path, the four header sets, ten header-irrelevance probes, HTTP/1.0, the core layer's `400`/`431`/`408`/`413` behaviour including both oversized-chunk-extension timings, the install and port-probe branches, signal and stream checks, and a headless-browser pass. |
| Request-lifecycle Mermaid diagram | 2 | One `flowchart TD` with a single closed startup-gate subgraph, non-colliding node identifiers and `<br/>` line breaks in labels, placed in Overview with a one-sentence lead-in and confirmed to render to a 208,441-byte SVG. |
| Release codename record | 1 | The codename located at the attachment's line 3, stated with its locator, and written to `codename.txt` as 13 characters plus one newline, 14 bytes, with no wrapper. |
| **Total** | **39** | Completed work attributable to the 18 requirements this project was scoped to. |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
| --- | --- | --- |
| Contract drift guard — a scripted smoke check plus a CI job re-asserting the documented exchanges, the three header variations, both startup failures and the codename bytes | 6 | High |
| Port-3000 confinement verified from a second host, with the result recorded beside the deployment | 2.5 | High |
| Supervision unit exercised on a host with systemd — unprivileged account, readiness to the journal, `RestartSec` pacing, start-limit recovery, hardening directives | 3 | Medium |
| Supported Node runtime settled and stated once in Requirements | 1 | Medium |
| Diagram node reconciled with the `HEAD` and HTTP/1.0 replies that carry no `Content-Length` | 0.5 | Low |
| **Total** | **13** | 39 completed hours + 13 remaining hours = 52 total hours, 75% complete |

# 3. Test Results

The repository holds no test framework — no runner, no manifest, no CI configuration — so the suite is the project's own deterministic gate: the interpreter's syntax check plus scripted assertions against a live instance, run here on Node.js v22.24.0 with npm 11.21.3 and lodash 4.18.1, the service started on isolated ports from a copy outside the checkout. 66 checks were executed in this run; all 66 passed.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
| --- | --- | --- | --- | --- | --- | --- |
| Parse and startup gates | Node.js interpreter + CLI | 3 | 3 | 0 | n/a — no coverage tool in the tree | The annotated file is valid JavaScript, and both documented startup failures exit 1 with nothing bound |
| Response contract and header inventory | curl + raw TCP harness | 20 | 20 | 0 | n/a | Every method and path receive the same `200` and 14-byte body with no `Content-Type`, and the three structural variations hold exactly as documented |
| Core-layer rejections | Raw TCP sockets | 4 | 4 | 0 | n/a | `400`, `431` and both oversized-chunk-extension timings behave as the error section states |
| Lifecycle, streams and shutdown | Shell + Node `net` | 4 | 4 | 0 | n/a | One 41-byte readiness line on stdout, empty stderr, and `SIGINT` exiting 130 with the port released |
| Setup and install procedure | npm 11.21.3 + bash | 7 | 7 | 0 | n/a | Every published Setup command produces its documented output, including the pinned `4.18.1` install and the bare-install failure at exit 254 |
| Comment-only provenance | git diff + sha256 | 5 | 5 | 0 | n/a | 58 added comment lines, zero deletions, and comment-stripped statements identical to the original upload |
| Documentation structure, citations and codename | grep / awk / shell | 18 | 18 | 0 | n/a | Eight sections in order, 107 citations, nine Limitations rows, and a 14-byte codename absent from both other files |
| Diagram render and browser client | Mermaid CLI + headless Chrome | 5 | 5 | 0 | n/a | The lifecycle diagram renders to a valid SVG, and a browser receives the documented page with zero console messages |

**Not Covered**

- **The supervision unit.** It was never started: no systemd manager runs in this environment. `systemd-analyze verify` accepts the unit, but restart pacing, start-limit recovery and the privilege separation it prescribes rest on systemd's documented defaults rather than on a run. A human should start it once on the target host before relying on it.
- **Network confinement of port 3000.** The guidance at `README.md:310` was never exercised: no second host was available, so only same-host reachability over the wildcard bind was proven, not the firewall or security-group rule that keeps the backend off a routable network.
- **The `ss -ltnp` / `lsof -i :3000` remedy** (`README.md:304`) is conditional on a host that has those tools; neither exists on the minimal image used here.
- **The second runtime named in Requirements.** Only Node.js v22.24.0 is installed here, so the sentence that both that version and v22.23.5 produce the output shown was verified for one of the two.
- **Coverage and dependency scanning.** With no framework configuration and no scanner in the tree, no coverage figure exists for this repository and no advisory tooling runs; the dependency version was checked against the public registry once, by hand.

# 4. Runtime Validation & UI Verification

Every flow below was driven against a live instance started from a copy of the delivered `server (1).js` with lodash 4.18.1 resolvable beside it.

- ✅ **Start-up and readiness** — exactly one 41-byte line, `Server running at http://127.0.0.1:3000/`, on stdout; stderr 0 bytes; the socket accepts before the line is written.
- ✅ **Primary request path** — `GET /`, `POST /anything?x=1`, `PATCH /deep/path` and arbitrary other paths all return `200`, `Date`, `Connection: keep-alive`, `Keep-Alive: timeout=5`, `Content-Length: 14` and the 14-byte body, with no `Content-Type`.
- ✅ **Header variations** — `HEAD` returns the three headers without `Content-Length` or a body; HTTP/1.0 returns `Connection: close` with no `Keep-Alive` and no `Content-Length` but with the body; a client-sent `Connection: close` (any letter case) returns `Connection: close`, no `Keep-Alive`, and keeps `Content-Length: 14`; `closed` and `close-foo` do not trigger it.
- ✅ **Startup failures** — a directory without lodash exits 1 on `Error: Cannot find module 'lodash'` with nothing bound; a held port exits 1 on `Error: listen EADDRINUSE: address already in use :::3000`.
- ✅ **Core-layer rejections** — an unparseable request line returns the 47-byte `400 Bad Request`; a 20 KB header block returns the 67-byte `431 Request Header Fields Too Large`; an oversized chunk extension produces the `200` first and then, depending on timing, a 53-byte `413 Payload Too Large` on the same connection or no second status line at all.
- ✅ **Shutdown** — `SIGINT` exits 130, writes nothing further to either stream and releases the port.
- ✅ **Setup procedure** — the pinned install leaves only `node_modules` and resolves `4.18.1`; the resolution probe prints an absolute path; the port probe prints its free, in-use and `probe error:` forms; the unquoted filename fails with bash's own message.
- ✅ **Browser client** — four navigations (root, a deep path with a query string, `/health`, a reload) all returned `200` with the 14-byte body, content sniffed as `text/plain` with no `Content-Type` sent, `Date` the only value that changed on reload, and zero console messages of any level; the automatic favicon request is answered by the catch-all rather than with a `404`.
- ⚠ **Supervision** — the published unit was never started: no systemd manager runs in this environment, so its directives were checked structurally (`systemd-analyze verify` exit 0) but its restart pacing and privilege separation were not observed.
- ⚠ **Exposure confinement** — the wildcard bind answered on a non-loopback address as documented, but the proxy confinement that keeps port 3000 off a routable network was never exercised for want of a second host.

Nothing failed at runtime. There is no user interface to verify: the service's only output is a plain-text body with no markup, no script and no stylesheet, so the browser check confirms the transport contract rather than any rendering.

# 5. Compliance & Quality Review

## 5.1 Compliance Matrix

| Deliverable | Benchmark | Status | Progress |
| --- | --- | --- | --- |
| `README.md` — section design | One H1 and eight H2 in the planned order, four requested parts present | ✅ Pass | 8 of 8 sections; 4 of 4 requested parts |
| `README.md` — claim accuracy | Every claim about the code carries a citation and traces to a measurement | ✅ Pass | 107 citations; 0 uncited code claims |
| `README.md` — no invention | Absences stated rather than filled | ✅ Pass | 9 of 9 Limitations rows evidenced |
| `README.md` — diagram | One renderable lifecycle diagram obeying the rendering rules | ✅ Pass | 1 of 1 rendered to a 208,441-byte SVG |
| API reference — contract fidelity | Documented request and response behaviour matches the wire | ✅ Pass | 4 of 4 exchanges; 3 of 3 header variations |
| Deployment guide — operating conditions | Five preconditions, two failure modes, the operating constraints | ✅ Pass | 5 of 5, 2 of 2, 7 of 7 items |
| `server (1).js` — inline documentation | A file overview and one block per function, with the right tags and no forbidden ones | ✅ Pass | 3 blocks; `1 @fileoverview + 2 @param + 2 @returns`; 0 `@throws`/`@example`/`@module` |
| `server (1).js` — behaviour preservation | No executable change | ✅ Pass | 58 added lines, 0 deletions, identical comment-stripped statements |
| `codename.txt` — release record | Exactly the codename plus one newline, isolated from other files | ✅ Pass | 14 bytes; 0 occurrences in the other two files |
| Repository hygiene — change set | Exactly the three planned paths, no manifest, lockfile or installed dependency | ✅ Pass | 3 tracked paths; 0 added metadata files |
| Security posture — disclosure accuracy | Every absent control documented, none implied | ✅ Pass | 9 Limitations rows and 6 operating constraints; no control claimed that the code lacks |
| Operability — verification durability | Automated re-assertion of the documented behaviour | ⚠ Open | 0 of 1 guard; hand-run checks only |

## 5.2 AAP & Rule Divergences and Gaps

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
| --- | --- | --- | --- | --- |
| §0.5.1 and §0.13.4 print the install as `npm install lodash --no-save --package-lock=false` | `npm install lodash@4.18.1 --no-save --package-lock=false` (`README.md:47`) | §0.7 of the same plan states that 4.18.1 is the version the documented setup installs; an unpinned install resolves whatever the registry's `latest` names that day, so two hosts installing weeks apart can run different code with no record | The documented install resolves a fixed, advisory-clean release; a reader who wants the newest must drop the specifier deliberately | None. If the plan is ever revised, carry the specifier into its two printed commands |
| §0.1.3 and §0.13.4 require the document to state plainly that no non-`200` status is producible | The assurance is scoped to the catch-all handler, followed by Node's own `400`, `431`, `408` and `413` (`README.md:215-217`) | The unscoped sentence is falsified by the running service, and §0.8.2 of the same plan forbids publishing a claim the executed commands contradict | A monitoring reader now knows Node's own rejections are not application faults | None |
| §0.5.1 asks the Request section to state that method, path, query, headers and body are all ignored | Every `ignored` verdict kept, with `Connection` named as the sole exception and the responsible layer identified (`README.md:121`, `:128`) | Measurement: a client-sent `Connection: close` changes the reply's header set, honoured by Node's core layer rather than the handler | The wording matches what a caller observes; nothing is claimed that the handler does | None |
| §0.2.3 and §0.7 name Node.js v22.23.5 as the runtime the documented commands were run on | v22.24.0 named as the runtime they were executed on, with v22.23.5 named as the version they were first verified on (`README.md:35`) | The runtime installed on the verification host is v22.24.0, so naming only v22.23.5 would be untrue of the execution environment while dropping it would lose the one cross-version observation | Two versions are named and no `engines` constraint exists, so the supported line is ambiguous | Decide the supported runtime and state one version — 1h, Section 2.2 |
| §0.5.1 estimates the README at roughly 130 lines, with every heading visible within one scroll | 356 lines, with the no-table-of-contents rule kept | The growth is the three required tables, the four captured exchanges and the nine Limitations rows; dropping any would lose a required fact | Cosmetic: navigation is by heading, and no section or required fact was shortened away | None |
| §0.2.2 prescribes the diagram's final node, which §0.5.3 adopts as the one diagram | The node is kept verbatim and labels every reply `Content-Length: 14`, while `README.md:141`, `:145` and `:149` record that `HEAD` and HTTP/1.0 replies carry none | The node's text is fixed by the plan, so editing it would depart from a clause higher than the accuracy wording it understates | A reader who reads only the diagram may expect `Content-Length` on a `HEAD` reply | Add a one-line caveat under the diagram, or record that the prescribed wording stands — 0.5h, Section 2.2 |
| §0.10 requires every claim about the code to carry an inline `server (1).js:<line>` citation | 107 citations in the original five-line numbering, with the convention disclosed at `README.md:7` and the four annotated positions (23, 43, 47, 63) named at `README.md:335` | The plan writes every citation in that numbering (§0.1.3, §0.8.1, §0.13.3), so renumbering against the 63-line annotated file would depart from it | A citation such as `[server (1).js:4]` resolves against the original five-line file; the up-front disclosure prevents the misreading | None, or renumber if the plan is ever revised |
| §0.5.2 makes the source comments canonical and asks the README to reproduce rather than paraphrase them | The Inline Code Explanations rows reproduce their comments near-verbatim, with an added article, one elided phrase and one abbreviated clause, each row carrying its own lead-in (`README.md:329-333`) | Each row must name what it documents, which the comments do not; no row states anything its comment contradicts | None observable: a reader comparing the two sees the same account of all five lines | None |
| §0.5.1 specifies four directives for the illustrative supervision unit: `WorkingDirectory`, a quoted `ExecStart`, `Restart=on-failure` and `StandardOutput=journal` | Those four are present, plus `User=`, `Group=`, `NoNewPrivileges=yes`, `ProtectSystem=strict`, `ProtectHome=yes`, `PrivateTmp=yes` and `RestartSec=5s` (`README.md:261-281`) | A unit with no `User=` runs as root, so a copied example would run an unauthenticated cleartext listener on a wildcard bind with full privilege; the plan neither requires nor forbids the additions | A copying operator gets privilege separation and restart pacing instead of a root-run unit | None |

No user-specified rules exist for this work, so no row above departs from a rule; each departs from the plan's own text, and each records the measurement or the plan clause that caused it.

**The error-behaviour wording (`README.md:215-217`).** The plan asks the API section to say plainly that no status other than `200` is producible. Executed against the service, that sentence is false at service level: Node's core layer answers `400`, `431` and `408` before the handler runs, and an oversized chunk extension draws a `413` after the handler has already replied, or no second status line at all when the overflow shares the request head's read. `README.md:215` keeps the assurance in the only form that holds — no other status for any request the catch-all handler receives — and `README.md:217` states the four core-layer rejections with their measured timings. Read the delivered text as the accurate form of the same requirement.

**The request-independence wording (`README.md:121`, `:128`).** The plan describes method, path, query, headers and body as all ignored, and for the handler that is exactly true: `req` is never dereferenced. One exception sits outside the handler — a client that sends `Connection: close` receives `Connection: close` and no `Keep-Alive`, because Node's core layer acts on that header without the application taking part. Both the prose at `:121` and the Headers row at `:128` keep every `ignored` verdict and name `Connection` as the sole exception with the layer identified, and the three structural variations are enumerated together at `:145`.

**The runtime version (`README.md:35`).** The plan names Node.js v22.23.5 as the runtime the published commands ran on; the host that executed them runs v22.24.0. The Requirements section names both — v22.24.0 as the runtime the commands were executed on, v22.23.5 as the version they were first verified on — because naming only the plan's figure would state something untrue of the environment, and dropping it would lose the one cross-version observation behind the claim. What the repository still lacks is a supported-runtime decision: there is no `engines` field and no `.nvmrc`, so an operator has nothing to bind to. Stating one supported line is the 1h item in Section 2.2.

**The diagram's final node (`README.md:27`).** The node reads `200 OK, Date, Connection: keep-alive, Keep-Alive: timeout=5, Content-Length: 14, no Content-Type`. That holds for an ordinary HTTP/1.1 request and not for a `HEAD` reply, which carries no `Content-Length`, nor for an HTTP/1.0 reply, which carries neither that header nor `Keep-Alive`. The node's content is prescribed by the plan and adopted as the single diagram, so it is delivered verbatim while the qualifications sit in the prose at `:141`, `:145` and `:149` and in the captured `HEAD` exchange. Adding one caveat line beneath the diagram, or recording that the prescribed wording stands, closes the last ambiguity a monitoring reader could hit.

# 6. Risk Assessment

| Risk | Category | Severity | Probability | Mitigation | Status |
| --- | --- | --- | --- | --- | --- |
| Documentation drift: the README asserts wire-level facts that nothing re-checks, so a later edit to the service or a change in Node's defaults can falsify it silently | Technical | High | Medium | The 6h drift-guard task: a scripted smoke check asserting the documented exchanges, the three header variations, both startup failures and the codename bytes, run in CI | Open |
| The diagram's final node promises `Content-Length: 14` for every reply, which is untrue for `HEAD` and HTTP/1.0 | Technical | Low | Medium | Prose qualifications at `README.md:141`, `:145` and `:149`, the captured `HEAD` exchange, and the 0.5h caveat task | Accepted caveat |
| The listener is unauthenticated, cleartext and bound to every interface; all of its protection comes from confining port 3000 behind the reverse proxy | Security | High | Medium | `README.md:310` requires the port be reachable only from the proxy and the restriction verified from another host; the 2.5h verification task | Open |
| An unused, undeclared, unpinned third-party dependency executes at module scope before the socket binds, so the code that runs is decided at install time | Security | Medium | Low–Medium | The documented install pins 4.18.1 and requires the resolved version be recorded with the deployment; a manifest and lockfile need a separately authorised change | Accepted with documented mitigation |
| Readiness exists on stdout alone: a closed or failing sink loses the line silently while the service keeps answering | Operational | Medium | Medium | `README.md:232` makes a stdout consumer an explicit precondition; the supervisor must own that sink | Accepted |
| Port 3000 is a host-global literal, so one instance fits per host or namespace and a shared host can collide | Operational | Medium | Medium | The failure-mode remedy at `README.md:304` (identify the holder, confirm a stale instance, escalate otherwise) and the separate-namespace remedy | Accepted |
| No graceful shutdown and no `'error'` listener: a stop signal drops in-flight requests, and an unhandled socket error would terminate the process | Operational | Medium | Low | Supervisor restart policy; the absence is stated at `README.md:312`; a signal handler or `'error'` listener would be an executable change outside this work's scope | Accepted |
| The published supervision unit and the proxy path have never been run: no systemd manager and no second host exist in the build environment | Integration | Medium | Low | The 3h and 2.5h target-host tasks; until then the unit rests on `systemd-analyze verify` and systemd's documented defaults | Open |

# 7. Visual Project Status

Completion stands at **75%** of the 52 hours scoped: 39 hours of delivered, exercised work and 13 hours of follow-on production work.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (39h)" : 39
    "Remaining Work (13h)" : 13
```

Remaining hours by category, matching the categories and figures in Section 2.2:

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'xyChart': {'plotColorPalette': '#5B39F3'}}}}%%
xychart-beta
    title "Remaining Hours by Work Category"
    x-axis ["Drift guard", "Supervision unit", "Port confinement", "Runtime policy", "Diagram caveat"]
    y-axis "Hours" 0 --> 7
    bar [6, 3, 2.5, 1, 0.5]
```

# 8. Summary & Recommendations

The repository now explains itself completely. `README.md` carries eight sections — Overview with a rendered lifecycle diagram, Requirements, Setup, Usage, an API reference with tabulated request and response contracts and four captured exchanges, a Deployment guide with five preconditions, both startup failures and six operating constraints, Inline Code Explanations and nine evidenced Limitations rows — and every statement about the code carries an inline citation to the line that supports it. `server (1).js` gained a file overview, one JSDoc block per function and two inline comments, for 58 added comment lines and zero executable bytes changed. `codename.txt` records BLUE-HERON-42 in 14 bytes and appears nowhere else.

Everything the documentation asserts about runtime behaviour was exercised against a live instance: 66 checks, all passing. The four published exchanges reproduce byte-for-byte with only `Date` normalised, the three structural header variations (`HEAD`, HTTP/1.0, and a client-requested connection close) behave exactly as written, both startup failures exit 1 with the quoted messages and bind nothing, the core layer's own `400`/`431`/`413` responses behave as the error section states in both of its timings, and a headless browser receives the documented page with no console messages. The change set is provably documentation-only: three tracked paths, 415 insertions, zero deletions against the base, and comment-stripped source identical to the original upload.

Completion measured against the work this project was scoped to is 75%: 39 hours delivered and 13 hours of production hardening outstanding. The critical path is two items — a contract drift guard that re-asserts the documented behaviour automatically, and the verification on a second host that port 3000 really is reachable only through the reverse proxy. The first protects the accuracy this work established; the second is the difference between guidance that is true and a deployment that is safe. Behind them sit the supervision unit's first real run on systemd, a declared supported runtime, and one line of diagram caveat.

The metrics to hold the delivery to are concrete: zero uncited claims about the code, four of four captured exchanges byte-identical, three of three header variations as documented, two of two failure modes reproduced, nine of nine Limitations rows demonstrated as real absences, a 14-byte codename with zero leakage, and zero executable bytes changed.

The documentation is ready to hand to an operator today, and the service is deployable behind a reverse proxy once the confinement and supervision items above are closed. It is not safe by default: the listener is unauthenticated, cleartext and bound to every interface, and the only control over who reaches it lives in the network layer. Treat the README's Deployment section as the deployment checklist rather than background reading, and close the two high-priority items before the service faces anything routable.

# 9. Development Guide

### 9.1 Repository layout

```
README.md          eight sections; setup, API, deployment and line-level explanation
codename.txt       BLUE-HERON-42 plus one newline, 14 bytes
server (1).js      the service: 63 lines, four executable statements, the rest comments
```

There is no manifest, lockfile, test runner, build step or container file. The file name contains a space and parentheses, so **quote it in every command** — the unquoted form fails with bash's own ``syntax error near unexpected token `('`` and starts nothing.

### 9.2 Prerequisites

| Requirement | Version used and verified |
| --- | --- |
| Node.js with CommonJS `require` | v22.24.0 at `/usr/bin/node` (the README also names v22.23.5, its first verification runtime) |
| npm | 11.21.3, used only to resolve the one dependency |
| `lodash` resolvable from the script's directory | 4.18.1; the repository declares no version, so the install command pins one |
| A free TCP port | 3000, a literal in the source and not configurable |
| Tools for the checks below | `curl`, `git`, and optionally the Mermaid CLI for the diagram |

`lsof`, `ss`, `netstat`, `fuser` and `nc` are absent from the minimal image these steps were verified on; the port probe below uses Node's own `net` module instead.

### 9.3 Environment setup

Work in a directory outside the checkout so the repository keeps exactly its three files. From the repository root:

```bash
mkdir -p ~/hello-work
cp "server (1).js" ~/hello-work/
cd ~/hello-work
```

Check the syntax first; it needs no dependency:

```bash
node --check "server (1).js"      # exits 0, prints nothing
```

Install the one dependency so the directory gains only `node_modules`:

```bash
npm install lodash@4.18.1 --no-save --package-lock=false
# added 1 package in ~300ms
ls -A                             # node_modules  server (1).js
```

Both flags matter: `--no-save` stops a `package.json` being written and `--package-lock=false` stops a lockfile. The alternatives do more than they appear to. Plain `npm install lodash` writes your own `package.json` containing `{"dependencies":{"lodash":"^4.18.1"}}` plus a lockfile. Plain `npm install` with no manifest exits **254** with `npm error enoent Could not read package.json` and still writes a lockfile. None of those files belongs to this repository.

Prove the resolution:

```bash
node -e "console.log(require.resolve('lodash'))"   # absolute path of node_modules/lodash/lodash.js
node -e "console.log(require('lodash').VERSION)"   # 4.18.1
```

Record that resolved version with any deployment: nothing in the checkout carries it for audit or incident response.

### 9.4 Starting the service

Check the port, then start it in the foreground:

```bash
node -e "require('net').createServer().once('error',e=>console.log(e.code==='EADDRINUSE'?'port 3000 is in use':'probe error: '+e.message)).listen(3000,function(){console.log('port 3000 is free');this.close()})"
# port 3000 is free     |  port 3000 is in use     |  probe error: <message>

node "server (1).js"
# Server running at http://127.0.0.1:3000/
```

The readiness line is the only signal that the socket is bound, and it names loopback although the listener binds every interface. On a shared host where 3000 is already held, run the same file on an isolated port by patching `listen` before the file loads, leaving the source untouched:

```bash
PORT=3487 node -e 'const http=require("http");const p=Number(process.env.PORT);const o=http.Server.prototype.listen;http.Server.prototype.listen=function(...a){return o.call(this,p,...a.slice(1));};require(process.argv[1]);' "$PWD/server (1).js"
```

The readiness line still prints `:3000`; the listener is on `$PORT`.

### 9.5 Verifying the contract

With the service running (port 3487 shown; substitute 3000 for the published form):

```bash
curl -s -i http://127.0.0.1:3487/            # 200, four headers, 14-byte body
curl -s http://127.0.0.1:3487/ | wc -c       # 14
curl -s -I http://127.0.0.1:3487/            # HEAD: no Content-Length, no body
curl -s --http1.0 -i http://127.0.0.1:3487/  # HTTP/1.0: Connection: close, no Keep-Alive, no Content-Length
curl -s -i -H 'Connection: close' http://127.0.0.1:3487/  # close honoured, Content-Length: 14 kept
```

The expected default response, with `Date` the only value that varies between requests that leave the connection open:

```http
HTTP/1.1 200 OK
Date: <current GMT time>
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 14

Hello, World!
```

Every method and every path take the same path through the handler, so `POST /anything?x=1` and `PATCH /deep/path` return the block above unchanged. There is no `Content-Type` header at all.

### 9.6 Stopping the service

`Ctrl+C`, which sends `SIGINT`:

```bash
kill -INT <pid>    # exits 130, releases the port, writes nothing further
```

There is no graceful shutdown: a request in flight is dropped. Confirm the port is free with the probe in 9.4.

### 9.7 Repository gates

Run from the checkout root; each of these was verified at the delivered commit:

```bash
node --check "server (1).js"                                  # 0
grep -c '^# ' README.md; grep -c '^## ' README.md; grep -c '^### ' README.md   # 1, 8, 9
grep -c '^```' README.md; grep -c '^```mermaid' README.md     # 36, 1
grep -o 'server (1)\.js:[0-9-]*' README.md | wc -l            # 107
awk '/^## Limitations/,0' README.md | grep -c '^| '           # 11 (header, separator, nine rows)
wc -c < codename.txt; od -c codename.txt                      # 14; B L U E - H E R O N - 4 2 \n
git diff --numstat $(git rev-list --max-parents=0 HEAD) -- "server (1).js"   # 58  0
git ls-files                                                  # README.md, codename.txt, server (1).js
```

### 9.8 Rendering the diagram

The README's single Mermaid block renders with the Mermaid CLI. Copy its contents — the `flowchart TD` line in Overview through the closing brace of the last node — into a file named `diagram.mmd`, then render it:

```bash
printf '{"args":["--no-sandbox","--disable-dev-shm-usage"]}' > puppeteer.json
mmdc -p puppeteer.json -i diagram.mmd -o diagram.svg    # exit 0, ~208 KB SVG
```

The puppeteer config is required because the CLI drives a Chromium that runs as root in a container; the default invocation fails before rendering. The output is an ordinary flowchart SVG containing both the startup-gate subgraph and the catch-all handler's reply node.

### 9.9 Troubleshooting

| Symptom | Cause | Resolution |
| --- | --- | --- |
| `Error: Cannot find module 'lodash'`, exit 1, nothing bound | The module-scope `require` cannot resolve the dependency | Install it in the directory that holds the script or in an ancestor, then run the resolution check in 9.3 |
| `Error: listen EADDRINUSE: address already in use :::3000`, exit 1 | Port 3000 is held in this namespace; the `.listen` call has no `'error'` listener, so the error is unhandled | Identify the holder before touching it (`ss -ltnp 'sport = :3000'` or `lsof -i :3000` where those exist), confirm it is a stale copy of this service, stop only that one; otherwise escalate. A second instance needs its own host or network namespace |
| `syntax error near unexpected token '('` | The file name was not quoted | Quote it: `node "server (1).js"` |
| `npm error enoent Could not read package.json`, exit 254 | `npm install` was run with no manifest, which this repository does not have | Use the pinned install command in 9.3 |
| The readiness line never appears but the service still answers | No stdout consumer, or a failing sink: readiness is written to stdout only | Give the supervisor a stdout sink; liveness does not depend on it |
| The service answers on a different port from the one printed | The isolated-port harness in 9.4 was used, and the readiness line still prints `:3000` | Check the `PORT` you passed to the harness, not the text of the line |

### 9.10 Supervision

The README's Deployment section carries an illustrative systemd unit — `WorkingDirectory`, a quoted `ExecStart`, `Restart=on-failure`, `RestartSec=5s`, `StandardOutput=journal`, `User=`/`Group=` and a small hardening set. It is an example the repository neither ships nor tests; a container or another process manager is equally valid. Whichever is used, the directory holding the script must also hold the `node_modules` that provides `lodash`, and the process's standard output must be captured so the readiness line survives. Neither documented startup failure clears itself, so a restart policy only surfaces the failure; the cause still needs an operator.

# 10. Appendices

### A. Command Reference

| Purpose | Command |
| --- | --- |
| Syntax gate (no dependency needed) | `node --check "server (1).js"` |
| Install the one dependency, read-only to the tree | `npm install lodash@4.18.1 --no-save --package-lock=false` |
| Prove resolution and version | `node -e "console.log(require.resolve('lodash'))"` · `node -e "console.log(require('lodash').VERSION)"` |
| Port probe (free, in use, error) | `node -e "require('net').createServer().once('error',e=>console.log(e.code==='EADDRINUSE'?'port 3000 is in use':'probe error: '+e.message)).listen(3000,function(){console.log('port 3000 is free');this.close()})"` |
| Launch | `node "server (1).js"` |
| Launch on an isolated port | `PORT=3487 node -e '…listen patch…' "$PWD/server (1).js"` (see 9.4) |
| Contract assertion | `curl -s -i http://127.0.0.1:3000/` · `curl -s http://127.0.0.1:3000/ \| wc -c` |
| HEAD and protocol variations | `curl -s -I …` · `curl -s --http1.0 -i …` · `curl -s -i -H 'Connection: close' …` |
| Stop | `Ctrl+C`, or `kill -INT <pid>` |
| Codename checks | `wc -c < codename.txt` · `od -c codename.txt` · `[ "$(cat codename.txt)" = "BLUE-HERON-42" ]` |
| Comment-only proof | `git diff --numstat $(git rev-list --max-parents=0 HEAD) -- "server (1).js"` |
| Diagram render | `mmdc -p puppeteer.json -i diagram.mmd -o diagram.svg` |

### B. Port Reference

| Port | Use |
| --- | --- |
| 3000 | The service's literal port, wildcard-bound; not configurable; one instance per host or network namespace |
| Any other free port | Only for isolated runs on a shared host, via the `listen` patch in 9.4; the readiness line still prints `:3000` |
| No other port | The process opens exactly one socket and no metrics or administration port |

### C. Key File Locations

| Path | What it holds |
| --- | --- |
| `README.md` | Setup, API reference, deployment guide, line-level explanations, limitations |
| `codename.txt` | The release codename, 14 bytes |
| `server (1).js` | The whole service and its documentation; statements at lines 23, 43, 47 and 63 |
| `README.md:15-29` | The single Mermaid lifecycle diagram |
| `README.md:123-129` / `:135-145` | The request and response contract tables and the three header variations |
| `README.md:301-304` | The failure-mode table with both exact messages |
| `README.md:343-353` | The nine Limitations rows |

### D. Technology Versions

| Component | Version | Note |
| --- | --- | --- |
| Node.js | v22.24.0 | Runtime the delivered commands were executed on; the README also names v22.23.5, its first verification runtime. No `engines` field or `.nvmrc` exists |
| npm | 11.21.3 | Used only to resolve the dependency; the `--no-save --package-lock=false` behaviour was verified on it |
| lodash | 4.18.1 | Resolved by the documented install; the repository declares no version |
| git | 2.56.1 | Used for the comment-only provenance proof |
| curl | 8.18.0 | Used for every contract assertion |
| Mermaid CLI | installed at `/usr/bin/mmdc` | Renders the one diagram; needs a `--no-sandbox` puppeteer config in a root container |
| Headless Chrome | 159 | Client used for the browser-level check |

### E. Environment Variable Reference

The service reads **no** environment variable: `PORT`, `HOST` and `NODE_ENV` are ignored, and the port, the body and the readiness text are literals in the source. Changing any of them means editing `server (1).js`. The only environment variable used in this guide is `PORT`, which the isolated-port harness reads so the patched `listen` can bind somewhere other than 3000.

### F. Developer Tools Guide

| Tool | Why it matters here |
| --- | --- |
| `node --check` | The project's only build gate: it proves the annotated file still parses |
| `curl` | Every documented exchange is a `curl` capture; `-i` shows headers, `-I` issues `HEAD`, `--http1.0` exercises the protocol variation |
| Node `net` probe | The port check, because `lsof`, `ss`, `netstat`, `fuser` and `nc` are absent from the minimal image |
| Raw TCP sockets | The only way to observe the core layer's `400`, `431` and the two oversized-chunk-extension timings |
| git | Answers, in one command, whether the source changed only in its comments |
| Mermaid CLI | Confirms the diagram renders rather than merely parsing |
| Headless Chrome | Confirms what a browser actually receives: sniffed `text/plain`, no `Content-Type`, no console messages |

### G. Glossary

| Term | Meaning in this project |
| --- | --- |
| Catch-all handler | The single anonymous request handler passed to `http.createServer`; it never dereferences `req`, so no method or path can change its behaviour |
| Constant body | `Hello, World!` plus a trailing newline: 14 bytes, written by the handler's single `res.end` call |
| Readiness line | `Server running at http://127.0.0.1:3000/`, written once to stdout after the socket binds; the only readiness signal |
| Wildcard bind | The listener accepts on every interface (`:::3000`) although the readiness line names loopback |
| Startup preconditions | The trio that must hold before the service runs: a Node.js runtime, a resolvable `lodash`, and a free TCP port 3000 |
| Structural variation | A reply whose header set differs from the default because of the method or protocol: `HEAD`, HTTP/1.0, and a client-requested `Connection: close` |
| Original five-line file | The uploaded `server (1).js` before documentation; every citation numbers these five lines unless it names one of the four annotated positions (23, 43, 47, 63) |
| Core layer | Node's own `http` implementation, which answers before or after the handler can and produces the `400`, `408`, `413` and `431` responses the README documents |
