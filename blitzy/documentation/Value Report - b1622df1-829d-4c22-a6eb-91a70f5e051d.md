# 1. Value Delivered

Your project now explains itself. Someone who arrives at the repository with nothing else — a new engineer, the operator who has to stand the server up, a team that wants to call it — can install what it needs, start it, send it a request, know what will come back and where that promise ends, recognise the two conditions that stop it starting, and read every line of the server with an explanation beside it. The same account names the project owner, states the brand colour as TURQUOISE, and gives the ceiling of 7319 concurrent sessions together with the plain fact that the running server enforces no such ceiling. None of that knowledge is held by whoever wrote the server any more, and none of it has to be given again in a conversation.

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "layout": "dagre", "htmlLabels": true, "flowchart": {"theme": "base", "look": "classic", "htmlLabels": true, "padding": 3, "nodeSpacing": 16, "rankSpacing": 22, "diagramPadding": 2, "wrappingWidth": 200}, "themeVariables": {"fontSize": "15px", "primaryColor": "#F4F1FE", "primaryTextColor": "#333333", "primaryBorderColor": "#F4F1FE", "lineColor": "#5B39F3"}, "themeCSS": ".nodeLabel { display: block; box-sizing: border-box; width: 172px; padding: 10px 0 } .nodeLabel b { display: block; font-size: 28px; line-height: 34px; font-weight: 600; color: #5B39F3 }"}}%%
flowchart LR
    tile0["<b>26</b>engineer-hours"] ~~~ tile1["<b>$2,600</b>cost avoided"] ~~~ tile2["<b>6 hours</b>Blitzy run time"]
```

**Who the work holds, and for how long.** One block is one engineer for one calendar day.

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "gantt": {"displayMode": "compact", "useWidth": 600, "barHeight": 16, "barGap": 0, "topPadding": 28, "leftPadding": 184, "rightPadding": 28, "gridLineStartPadding": 4, "fontSize": 15, "sectionFontSize": 15, "topAxis": true}, "themeVariables": {"taskBkgColor": "#2D1C77", "activeTaskBkgColor": "#5B39F3", "taskTextOutsideColor": "#333333", "taskTextDarkColor": "#333333", "sectionBkgColor": "#FFFFFF", "altSectionBkgColor": "#FFFFFF", "sectionBkgColor2": "#FFFFFF", "titleColor": "#333333", "textColor": "#666666"}, "themeCSS": ".task { stroke: #FFFFFF; stroke-width: 2px; rx: 3px } .active0 { stroke-width: 0 } .taskText, .taskTextOutsideRight, .taskTextOutsideLeft, .grid .tick, .grid ~ .grid .domain { display: none } .grid .domain { display: block; stroke: #FFFFFF; stroke-width: 3000px } .grid ~ .grid .tick { display: block } .grid .tick line { stroke: #E4DEFD } .grid .tick text { font-size: 12px; transform: translateY(-5px) } .activeText0 { display: block } .activeText0:not(.taskTextOutsideRight) { fill: #FFFFFF !important } .sectionTitle0 { transform: translateX(-10px) } .task1 { transform: translateY(8px) } .task2 { transform: translateY(16px) } .task3 { transform: translateY(24px) } .sectionTitle1 { transform: translate(-10px, 8px) } .sectionTitle2 { transform: translate(-10px, 16px) } .sectionTitle3 { transform: translate(-10px, 24px) }"}}%%
gantt
    dateFormat YYYY-MM-DD
    axisFormat Day %-d
    tickInterval 1day
    weekday monday
    todayMarker off
    section Blitzy, 0.2 days
    none of your engineers :active, 2001-01-01, 4.7h
    section 1 engineer, 4.5 days
    held :2001-01-01, 24h; held :2001-01-02, 24h; held :2001-01-03, 24h; held :2001-01-04, 24h; held :2001-01-05, 11.9h
```

Doing this work yourselves would have held one of your engineers for 3.2 working days. That is the arithmetic of an engineer working with an AI coding assistant, which keeps that engineer on the job for every hour of it, because they start each piece, steer it and check what comes back. With Blitzy your engineers were free for other work: your team approves the plan beforehand and reviews the pull request afterwards, and the work between those two points ties up nobody on your side.

For a team with other work already waiting, that is where the value lands. The answer your next engineer, operator or integrator needs is in the repository today, and no one was taken off the work they were doing to write it.

# 2. What You Can Do Now

Every part of this delivery answers a question that used to end up with the person who wrote the server. A newcomer can go from a clean checkout to a server answering requests without help; a caller can see the whole of the interface before sending anything; an operator can put it in front of users and diagnose a failed start from what is on their screen; and a maintainer can read the source without a walkthrough from its author. The project's own facts sit alongside all of it, so the first question anyone asks about it is answered in the same place.

**Completed hours by capability.**

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "xyChart": {"width": 600, "height": 190, "showDataLabel": true, "showDataLabelOutsideBar": true, "plotReservedSpacePercent": 45, "xAxis": {"labelFontSize": 15, "labelPadding": 8, "showTick": false, "axisLineWidth": 1}, "yAxis": {"showLabel": false, "showTick": false, "showTitle": false, "showAxisLine": false}}, "themeVariables": {"xyChart": {"backgroundColor": "#FFFFFF", "plotColorPalette": "#5B39F3", "xAxisLabelColor": "#333333", "xAxisLineColor": "#C9C2E8", "dataLabelColor": "#333333"}}, "themeCSS": ".left-axis text { font-size-adjust: 0.52 } .bar-plot-0 text { font-size: 15px; font-weight: 600 } .bar-plot-0 rect { rx: 2px }"}}%%
xychart-beta horizontal
    x-axis ["Call the server and know what to expect", "Run it in production and understand it", "Read the contract of each callback", "Start the server from a clean checkout", "Know the project's facts and what it is"]
    y-axis 0 --> 8
    bar [6, 6, 6, 4, 4]
```

| Capability | What it gives you | Hours | Value |
|---|---|---|---|
| Call the server and know what to expect | Anyone who has to call the server sees the whole of what it promises before sending anything: what reaches it, what comes back, and where that promise stops. The reply they receive is the one this project documents, rather than something they worked out by trying. | 6 | $600 |
| Run it in production and understand it | An operator can put the server in front of users, recognise from the message they see which of the two conditions has stopped it starting, and plan within the limits it really has. Whoever maintains it can read the whole server with each line explained, so a change can be judged by someone who did not write it, without a walkthrough from the author. | 6 | $600 |
| Read the contract of each callback | An engineer who opens the source sees at once what each of the server's two pieces of behaviour is given, what it does to the response, and what the address it logs does and does not tell them. A first change starts from the behaviour written down where it happens instead of from a reading of the code alone. | 6 | $600 |
| Start the server from a clean checkout | A newcomer gets from a fresh copy of the repository to a server answering requests in one sitting, with the one dependency the project does not pin installed on the way and a reply that proves the setup worked. A start that fails says which step is missing instead of leaving them to work it out. | 4 | $400 |
| Know the project's facts and what it is | Everyone who touches the repository can see who owns it, the brand colour that applies to it, and the stated ceiling on concurrent sessions, with the plain warning that the running server enforces no such ceiling. It also says what the server does and which runtime it needs, so the first question about the project is answered before it is asked. | 4 | $400 |

Taken together, these five leave the project with nothing that only one person knows: the server's interface, its behaviour when it starts and the source that produces both are described in one place, in terms the next person can check against the running server.

# 3. What Is On Your Branch

What you now own splits into two kinds of thing, and each is what a maintainer reaches for first. The production code is the server itself, and it is the same program it was: no executable statement moved, so nothing you run changed while the work was done. What your maintainers gain is a description of each of the server's two pieces of behaviour, written where that behaviour lives, so the contract sits in front of whoever edits it rather than in the memory of whoever wrote it.

**Billed lines by category.**

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "sankey": {"width": 380, "height": 92, "nodeWidth": 8, "nodePadding": 22, "showValues": false, "labelStyle": "outlined", "nodeAlignment": "justify", "linkColor": "#5B39F3"}, "themeVariables": {"mainBkg": "#FFFFFF"}, "themeCSS": ".node:first-child rect { paint-order: stroke; stroke: #FFFFFF; stroke-width: 3000px } .node rect { fill: #5B39F3 } .link { mix-blend-mode: normal !important } .link path { stroke-opacity: 0.35 } .node-labels text { font-size: 15px } .node-labels .sankey-label-bg { font-size: 17px; opacity: 0 }"}}%%
sankey-beta
"202 billed lines","Production code, 17",17
"202 billed lines","Documentation, 185",185
```

The documentation is the project's written account: what the server is, who owns it and the facts stated for it, how to install and start it, what its interface answers, how to run it and how it fails, and a walkthrough of the source line by line. For the people who maintain the project that is the difference between knowledge being held and knowledge being handed over, and because every claim it makes is anchored to the evidence behind it, they can check the account again themselves when the code changes.

| Category | Files | Code | Comments | Removed | Blank |
|---|---|---|---|---|---|
| Production code | 1 | 7 | 10 | 0 | 0 |
| Documentation | 1 | 185 | 0 | 0 | 88 |

202 lines are billed in total. Code, comment and removed lines are billed and blank lines are not, so the documentation's 88 blank lines count for nothing while its 185 counted lines and the production code's 7 code and 10 comment lines do.

# 4. How It Was Proven

Nothing here asks you to take the documented behaviour on trust. Everything the account states was checked before it reached you, in the way your own engineers would have checked it, and the effort that took sits inside the completed hours rather than waiting for your team to repeat it.

**How the work was checked.**

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "layout": "dagre", "htmlLabels": true, "flowchart": {"theme": "base", "look": "classic", "htmlLabels": true, "padding": 3, "nodeSpacing": 16, "rankSpacing": 22, "diagramPadding": 2, "wrappingWidth": 200}, "themeVariables": {"fontSize": "15px", "primaryColor": "#F4F1FE", "primaryTextColor": "#333333", "primaryBorderColor": "#F4F1FE", "lineColor": "#5B39F3"}, "themeCSS": ".nodeLabel { display: block; box-sizing: border-box; width: 172px; padding: 10px 0 } .nodeLabel b { display: block; font-size: 28px; line-height: 34px; font-weight: 600; color: #5B39F3 }"}}%%
flowchart LR
    tile0["<b>14</b>reviews"] --> tile1["<b>9</b>test runs"] --> tile2["<b>22</b>issues found"]
```

A review reads the delivered work against the plan you approved and against the project's own rules, looking for anything promised that did not arrive and anything that arrived unasked for; 14 reviews were carried out over this work. A test run exercises the product the way its users and the other systems around it do — here the server was run and requests were sent to it as a caller would send them — and there were 9 of them. Between them these checks raised 22 issues, each of which was settled before delivery; the wording questions that still want your decision are recorded in the Project Guide. Because these 26 completed hours already include that review, that exercise and the corrections they led to, all of the checking is part of what your own engineers were spared.

What the checks established is what you and your users rely on. The server behaves exactly as it did before this work, so the account describes a product that has not moved beneath it; its interface answers as the account says it does, down to where that promise stops; both of the conditions that stop it starting produce the messages the account names; and the path the setup teaches ends at a running server, because the checks walked it first. Anyone who follows the account is following something already tried.

# 5. How We Calculated This

- **The hours: 26.** What an engineer working with an AI coding assistant would need for the completed work, with its testing, review and corrections included. They are the completed hours the Project Guide states, taken from it unchanged.
- **The cost: $2,600.** Those 26 hours at $100 an hour. It is the engineering cost avoided, before the price of Blitzy, and each capability's value in the table above is its own hours at the same rate.
- **The working time: 3.2 working days.** Those 26 hours for one engineer who works 8 hours a day, 40 hours a week and 2,080 hours a year. Working days count no weekends, and the calendar days do.
- **The calendar days: 0.2 for Blitzy, 4.5 for one engineer.** A team divides the work evenly among its engineers, and each of them works 8 hours a day on 5 of every 7 calendar days — which is how 3.2 working days come to 4.5 calendar days once weekends are counted.
- **Blitzy ties up no engineer while the run works.** The time your team spends approving the plan before it and reviewing the pull request after it is not counted in this report.
- **Blitzy's run time: 6 hours.** It counts each clock hour in which the work was moving and leaves out the hours it waited. The work runs around the clock, so 24 of those hours are one calendar day, which is the 0.2 calendar days above.
- **The lines: 202.** The lines this delivery is billed for at commit ba69e73efe728c86b5966547f4576e4d2d927465. The bill also charges the current Project Guide and the current Value Report once each, and those lines are not in this report's figures.
- **The categories.** Code, comment and removed lines are billed and blank lines are not, and the counts beside each category are the measured counts of the files this delivery is billed for.
