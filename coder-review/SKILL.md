---
name: coder-review
description: Conduct a read-only, evidence-driven code review using one or two skeptical subagent personalities and, when supported, different models/providers, then cross-examining and synthesizing their findings. Use when the user asks for a code review, multi-agent review, bug hunt, deep PR review, or wants reviewers to assume the code is wrong until proven otherwise.
disable-model-invocation: true
---

# Review

Assume the change contains at least one consequential bug. Try to prove where and how it fails. Treat that as an investigation posture, never as permission to invent a finding.

This workflow adapts the independent-review, cross-review, rebuttal, and synthesis loop from [alecnielsen/adversarial-review](https://github.com/alecnielsen/adversarial-review) into native subagent collaboration.

## Establish the target

1. Read repository instructions and applicable review skills.
2. Read [references/thermos-criteria.md](references/thermos-criteria.md) and treat it as the shared review baseline.
3. Determine the base branch and review the complete diff, commits, changed files, nearby code, tests, and relevant call sites.
4. Define the review boundary. Report defects introduced or exposed by the change, while tracing through unchanged callers and dependencies to prove impact. Include generated or mechanical files when they can hide semantic drift.
5. Keep the operation read-only. Do not fix findings unless the user separately requests fixes.

Completion criterion: the exact review diff and repository rules are available to every reviewer.

## Dispatch independent reviewers

Read [references/personas.md](references/personas.md). Use one reviewer for a small, focused diff and two concurrent reviewers when the change has two materially different risk surfaces. Keep the coordinator outside those personalities. Give each reviewer:

- the review target and base;
- repository path and relevant instructions;
- its persona only;
- the shared Thermos baseline from [references/thermos-criteria.md](references/thermos-criteria.md);
- a requested reasoning-effort level: `high` by default and `xhigh` for high-risk or long-horizon reviews when the selected model supports it;
- the evidence contract below;
- no conclusions, suspected bugs, or other reviewers' output.

With two reviewers, prefer different models or providers when the runtime exposes that choice. Record the actual diversity used. When model selection is unavailable, use distinct personas and state that all reviewers used the available model family; never claim multi-model coverage that did not occur.

Require each reviewer to begin its return with:

```text
Reviewer: <persona>
Provider/model: <actual provider and model, or unknown>
Effort: <requested effort>; actual=<runtime-reported effort or unknown>
Elapsed: <runtime-reported duration or unknown>
```

Use runtime metadata when available. Never infer a model name, effort setting, or elapsed time from writing style or response length.

Escalate beyond two personalities only when the user explicitly requests exhaustive coverage or an unresolved P0/P1 candidate needs a specialist to decide it. Add at most one specialist; do not run a broad second wave by default.

### Evidence contract

Require every finding to include:

1. exact file and tight line range;
2. the violated invariant or contract;
3. a concrete failing input, state, interleaving, request, or execution path;
4. the resulting user, data, security, or operational impact;
5. why existing guards or tests do not prevent it;
6. the smallest credible correction;
7. confidence: high, medium, or low.

Require reviewers to finish the available research before reporting. They must trace relevant backend/frontend boundaries, callers, feature gates, configuration, and tests instead of leaving conditional caveats that can be checked from the repository.

Tell reviewers to inspect beyond the diff when needed and to run safe, focused checks that can confirm or falsify a theory. They must return findings, not edit files.

Completion criterion: every selected persona returns either evidence-backed findings or a concise account of the failure modes it tried and could not substantiate.

## Cross-examine

Build a deduplicated candidate list. With two reviewers, send each material finding to the other persona for challenge. With one reviewer, the coordinator performs the independent challenge. Use a third specialist only for an unresolved P0/P1 candidate. Do not reveal whether the coordinator agrees.

The challenger must attempt to falsify the finding by tracing the actual path, checking callers and tests, and constructing a counterexample. It returns one verdict:

- `CONFIRMED` — failure path is supported;
- `REFINED` — real issue, but scope, severity, or cause changes;
- `REJECTED` — contradicted by code or repository behavior;
- `UNPROVEN` — plausible but missing decisive evidence.

Allow one short rebuttal from the original reviewer only for `REJECTED` or `UNPROVEN` high-impact findings. Stop after that rebuttal; do not create an open-ended debate.

Completion criterion: every candidate has an independent verdict and the evidence for disagreement is preserved.

## Synthesize

Re-read the cited code yourself. Include a finding only when the failure is reproducible from code reasoning or observed by a focused check. Consensus raises confidence but never substitutes for evidence.

Return findings first, ordered by severity. Use this format:

```markdown
### [P1] Short imperative title

`path/to/file:line`

Explain the violated contract, concrete failure path, and impact in one paragraph.

- Evidence: <trace, focused check, or counterexample>
- Suggested fix: <smallest credible correction>
- Confidence: high | medium | low
- Reviewers: <who found and who challenged it>
```

Use priorities:

- `P0`: immediate security, data-loss, or widespread outage risk;
- `P1`: likely production bug or major regression;
- `P2`: real defect with narrower impact;
- `P3`: minor correctness issue worth fixing.

Exclude style preferences, speculative hardening, and rejected findings. Include structural findings only when they demonstrate concrete complexity growth, architectural drift, or future change cost. After the independent audit, if medium-or-higher candidates exist and a PR is available, inspect its discussion and evaluate existing automated or human findings; label any adopted finding by source. Then include a compact reviewer table with persona, actual provider/model, requested and actual effort, elapsed time, and role (`finder`, `challenger`, or both). State review coverage, checks run, and residual unverified risks. If nothing survives cross-examination, say `No confirmed findings` and summarize the strongest falsified hypotheses.

Completion criterion: each reported issue is actionable, independently challenged, and tied to a concrete failure; no unsupported accusation survives synthesis.

## Circuit breaker

Use one primary reviewer wave, at most one specialist escalation, and one rebuttal per disputed high-impact finding. Stop when every candidate has a decisive verdict.
