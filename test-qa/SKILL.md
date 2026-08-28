---
name: test-qa-with-evidnace
description: Run a deep product QA session on flows and edge cases with the user, then publish an interactive HTML checklist of togglable test scenarios. Use when the user asks to QA a feature, walk through a flow, build a test plan, or create a manual QA page before or after a PR.
---

# Product QA Canvas

Deep QA with the user first. HTML checklist second.

Do not skip straight to the page. The interview is the product work. The HTML is the durable artifact.

## Phase 1 — Scope the QA

Ask until clear:

- What are we testing? (feature, page, API, PR, release)
- Who is the user and what job are they trying to finish?
- In scope vs out of scope
- Environment (local, staging, prod-like)
- Preconditions (auth, seed data, flags, feature toggles)
- Source material already available (PR URL, spec, loom, screenshots)

If the user gives a GitHub PR URL, fetch context in parallel:

```bash
gh api repos/{owner}/{repo}/pulls/{number} --jq '{title, body, user: .user.login, base: .base.ref, head: .head.ref}'
gh api repos/{owner}/{repo}/pulls/{number}/files --paginate --jq '.[] | {filename, status, additions, deletions}'
```

Use that to propose scenarios. Still confirm with the user before writing HTML.

## Phase 2 — Deep flow QA (required)

Walk the primary flow step by step with the user. One step at a time.

For each step capture:

- step number and action
- expected UI/state/API response
- data entered or selected
- what "done" looks like before moving on

Ask probing questions:

- What happens if the user stops halfway and comes back?
- What happens on refresh, back button, duplicate submit, slow network?
- What permissions or roles change behavior?
- What empty, max, invalid, or stale data breaks the flow?
- What notifications, emails, or downstream jobs should fire?

Do not batch ten questions. Ask the next most important gap.

## Phase 3 — Edge cases and regressions

Turn gaps into scenarios grouped by:

- **happy path**
- **alternate path**
- **validation / errors**
- **permissions / roles**
- **state / persistence**
- **integration / downstream**
- **regression** (what used to work and must still work)

Each scenario must be independently runnable and verifiable.

## Phase 4 — Confirm before HTML

Present the full scenario list as a numbered table:

| # | Group | Scenario | Preconditions | Pass criteria |
| --- | --- | --- | --- | --- |

Stop for explicit user approval or edits. Only then generate the HTML page.

## Phase 5 — Build the HTML page

Reuse the assembly pattern from `coder-pr-review-canvas`. Read [template.html](template.html), [styles.css](styles.css), and [renderer.js](renderer.js) from this skill directory.

### Body HTML structure

Write body content to `/tmp/qa-{slug}-body.html`. Typical layout:

- Header: feature name, scope, environment, date, tester
- Summary box: what changed and what risk areas matter most
- Progress strip (`<div id="qa-progress" class="progress-strip"></div>`) — counts filled by JS
- Filter bar with `onclick="applyFilter('all')"` etc. on `.filter-btn` elements
- Expand/collapse controls optional: `onclick="expandAll()"` / `onclick="collapseAll()"`
- Scenario cards — one per scenario, collapsible

**Filter bar pattern:**

```html
<div class="filter-bar">
  <button type="button" class="filter-btn active" data-filter="all" onclick="applyFilter('all')">All</button>
  <button type="button" class="filter-btn" data-filter="not-tested" onclick="applyFilter('not-tested')">Not tested</button>
  <button type="button" class="filter-btn" data-filter="pass" onclick="applyFilter('pass')">Pass</button>
  <button type="button" class="filter-btn" data-filter="fail" onclick="applyFilter('fail')">Fail</button>
  <button type="button" class="filter-btn" data-filter="blocked" onclick="applyFilter('blocked')">Blocked</button>
</div>
<div id="qa-progress" class="progress-strip"></div>
```

**Scenario card pattern:**

```html
<section class="scenario-card" data-scenario-id="s01" data-group="happy-path">
  <div class="scenario-hdr" onclick="toggleScenario(this)">
    <div class="scenario-title-wrap">
      <span class="scenario-id">S01</span>
      <span class="scenario-title">Create invoice from approved quote</span>
      <span class="pill group">happy path</span>
    </div>
    <div class="scenario-actions">
      <label class="status-pill" onclick="event.stopPropagation()">
        <input type="radio" name="status-s01" value="pass" onchange="setScenarioStatus('s01', this.value)"> Pass
      </label>
      <label class="status-pill" onclick="event.stopPropagation()">
        <input type="radio" name="status-s01" value="fail" onchange="setScenarioStatus('s01', this.value)"> Fail
      </label>
      <label class="status-pill" onclick="event.stopPropagation()">
        <input type="radio" name="status-s01" value="blocked" onchange="setScenarioStatus('s01', this.value)"> Blocked
      </label>
      <span class="chev">&#9654;</span>
    </div>
  </div>
  <div class="scenario-body">
    <div class="scenario-block"><strong>Preconditions</strong><ul><li>Signed in as billing admin</li></ul></div>
    <div class="scenario-block"><strong>Steps</strong><ol><li>Open quote #1234</li><li>Click Create invoice</li></ol></div>
    <div class="scenario-block"><strong>Expected</strong><p>Invoice draft opens with line items copied.</p></div>
    <div class="scenario-block"><strong>Notes</strong><textarea data-notes-for="s01" placeholder="Actual result, bug link, screenshot path..."></textarea></div>
  </div>
</section>
```

Every scenario gets a unique `data-scenario-id`. Default state: collapsed body, status `not-tested`.

### Scenario JSON payload

Save metadata to `/tmp/qa-{slug}-scenarios.json` using Python (never hand-embed JSON in HTML):

```bash
python3 <<'PY'
import json
from pathlib import Path

scenarios = [
  {
    "id": "s01",
    "group": "happy-path",
    "title": "Create invoice from approved quote",
    "preconditions": ["Signed in as billing admin"],
    "steps": ["Open quote #1234", "Click Create invoice"],
    "expected": "Invoice draft opens with line items copied.",
    "risk": "high",
  },
]
Path("/tmp/qa-{slug}-scenarios.json").write_text(json.dumps(scenarios, indent=2))
PY
```

The agent may generate body HTML directly instead of templating from JSON. JSON is optional metadata for re-generation; the toggles live in the HTML.

### Safe assembly

```bash
python3 <<'PY'
import json
from pathlib import Path

slug = "{slug}"
scenarios = json.loads(Path(f"/tmp/qa-{slug}-scenarios.json").read_text())
html = Path(f"/tmp/qa-{slug}-body.html").read_text()
css = Path("styles.css").read_text()
js = Path("renderer.js").read_text()
tmpl = Path("template.html").read_text()

safe_json = json.dumps({"scenarios": scenarios, "slug": slug})
safe_json = safe_json.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")

out = (
  tmpl.replace("/* INJECT_CSS */", css)
      .replace("/* INJECT_JS */", js)
      .replace("<!-- INJECT_BODY -->", html)
      .replace('{"__QA_SCENARIOS_PLACEHOLDER__":true}', safe_json)
)

Path(f"/tmp/qa-{slug}.html").write_text(out)
PY
```

Run from this skill directory so relative paths resolve.

### Serve

```bash
cd /tmp && python3 -m http.server 8432 --bind 127.0.0.1
```

Open `http://127.0.0.1:8432/qa-{slug}.html` in the in-app browser. If 8432 is taken, try 8433, 8434.

Tell the user:

- each scenario expands/collapses on click
- pass/fail/blocked radios persist in `localStorage` for that page
- filter bar hides scenarios by status
- notes fields persist locally

## CSS and JS utilities

| Class / function | Purpose |
| --- | --- |
| `.scenario-card`, `.scenario-hdr`, `.scenario-body` | Collapsible scenario (use `onclick="toggleScenario(this)"`) |
| `.scenario-block` | Preconditions, steps, expected, notes sections |
| `.pill.group` | Group badge (happy-path, regression, etc.) |
| `.status-pill` | Pass / fail / blocked radio styling |
| `.filter-bar`, `.filter-btn` | Status filters |
| `.progress-strip` | Live counts |
| `toggleScenario(hdr)` | Expand/collapse one scenario |
| `setScenarioStatus(id, status)` | Set pass/fail/blocked/not-tested |
| `applyFilter(status)` | Show matching scenarios |
| `saveNotes()` | Persist textarea notes to localStorage |

You may add inline styles or scripts when the PR-review canvas toolkit is not enough.

## Output rules

- Scenarios must be concrete: real roles, real data shapes, observable outcomes
- Prefer 8–25 scenarios for a focused feature; split into multiple pages if larger
- Mark high-risk scenarios in the title or with a `.pill` risk badge
- Link PRs, tickets, or screenshots in the summary when available
- After delivery, offer to add scenarios from failed manual runs

## Out of scope

- Automating browser tests (use `coder-playwright` separately)
- Approving merges or signing off releases without user confirmation
- Inventing flows the user has not validated in Phase 2–4
