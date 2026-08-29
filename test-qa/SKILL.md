---
name: test-qa-with-evidence
description: Validate a product flow in the real UI and publish an evidence-backed QA report.
---

# Focused QA

Test the smallest useful real flow: one primary scenario and up to two necessary related checks. Expand only when the user asks for deep, regression, release, plan, or checklist QA.

## Run

1. Use the **in-app Browser** for real UI navigation, assertions, and report review. It may already have the required session.
2. Use terminal Playwright when video recording is needed. Try the project-provided runner first; do not install a browser runtime solely to obtain video. If recording cannot run, capture native-resolution screenshots and state the concrete blocker.
3. Record each executed scenario before its first action when the recorder is available. Capture a native-resolution poster screenshot at the assertion; do not upscale or substitute generated imagery.
4. Set `Pass`, `Fail`, or `Blocked` only from observed behavior. Leave unrun scenarios `Untested`.

For each scenario, capture: entry URL, role/account, actions, observed result, assertion, timestamp, and media filenames.

## OAuth and other external blockers

Drive the real flow up to the blocker and record it. Mark it `Blocked`. Then verify the closest independent real local state if one is reachable.

Emulate a state through the app's real code path: prefer an existing seed, fixture, story, or test helper; otherwise make a reversible local state change only with authorization, capture the rendered route, then clean it up. Never build a static mock page or inject fake DOM. Emulation is reference material only: label its source condition, keep it out of Results, and never use it as substitute evidence or a test status.

If real QA cannot run, list the relevant states (for example, connected, not connected, pending, or error) as `Untested` with the concrete blocker. Then emulate only the states that help explain the UI, placing them in **Reference / emulation** with their source condition. Do not publish a report containing only emulations.

## Report

Always publish `/tmp/qa-{slug}.html`, using this skill's `template.html`, `styles.css`, and `renderer.js`. Serve `/tmp` on `http://127.0.0.1:8432` and inspect that HTTP URL in the in-app Browser before delivery. Deliver the HTTP report URL, not a `file://` path.

All report media must be served from that same HTTP server. Use URLs such as `http://127.0.0.1:8432/{filename}` for embedded screenshots and videos; never use web-root-relative media paths that break when the HTML is opened locally.

Use the supplied styling; add only minimal inline CSS for a missing report element. Do not replace the report with a custom mock page.

The report starts with a **Results** table. Each scenario row has: ID, status, observed result, test surface, and evidence filenames/status. Expected outcomes are not results. Make the scenario ID an anchor to its scenario card: give the card a stable `id="scenario-{id}"` and render the Results ID as `<a href="#scenario-{id}">{id}</a>`. Keep the link in normal browser navigation; do not rely on JavaScript to locate the card.

Each executed or blocked scenario card stays open and includes:

- Preconditions, steps, expected outcome
- Embedded `<video controls>` and poster `<img>` when captured
- **How tested** with the concrete audit trail

Untested scenarios name the specific blocker and have no substitute media. Put any emulation in a separate **Reference / emulation** section after Results.

Before delivery, verify that each Results row agrees with its card and that every executed/blocked card's embedded media loads.

## JSON payload

Save `/tmp/qa-{slug}-scenarios.json` and inject it into `template.html`'s `qa-scenarios-json` placeholder. Each scenario includes `id`, `title`, `group`, `status`, `observedResult`, `howTested`, and `evidence` (media paths). Serialize with `json.dumps`, escaping `<`, `>`, and `&` before embedding. The Results table and cards must be generated from the same observed payload.

## Build HTML

Write `/tmp/qa-{slug}-body.html` with the header, Results table, progress strip (`id="qa-progress"`), filters, scenario cards, and optional Reference / emulation section. Use the existing classes and renderer hooks: `.scenario-card`, `.scenario-hdr`, `.scenario-body`, `.scenario-block`, `data-scenario-id`, `data-status`, and `toggleScenario(this)`.

Generate the payload with Python; do not hand-embed JSON in the page:

```python
import json
from pathlib import Path

Path(f"/tmp/qa-{slug}-scenarios.json").write_text(json.dumps(scenarios, indent=2))
```

Then assemble the page from the supplied assets. Keep evidence filenames in JSON, and derive each embedded media URL from the local server origin:

```python
import json
from pathlib import Path

root = Path("/Users/himanshu/.codex/skills/test-qa")
slug = "{slug}"
meta = json.loads(Path(f"/tmp/qa-{slug}-scenarios.json").read_text())
payload = json.dumps({"slug": slug, "scenarios": meta}).replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
html = (root / "template.html").read_text()
html = html.replace("/* INJECT_CSS */", (root / "styles.css").read_text())
html = html.replace("/* INJECT_JS */", (root / "renderer.js").read_text())
html = html.replace("<!-- INJECT_BODY -->", Path(f"/tmp/qa-{slug}-body.html").read_text())
Path(f"/tmp/qa-{slug}.html").write_text(html.replace('{"__QA_SCENARIOS_PLACEHOLDER__":true}', payload))
```

Serve `/tmp` with `python3 -m http.server 8432 --bind 127.0.0.1`, then open `http://127.0.0.1:8432/qa-{slug}.html` in the in-app Browser.

## Deep QA

For deep QA, agree on the scenarios before building the report. Keep them independently runnable and group them by happy path, errors, permissions, persistence, integration, and regression.

## Boundaries

Do not claim provider success without a normal completion. Do not approve a merge or release without user confirmation.
