---
name: him_plan-implement-review-pr
description: Turn a rough software goal into an approved plan, grill the design, split significant work into small PR tasks, delegate all implementation, simplify the result, run short-term and long-term adversarial reviews, and publish only after user approval. Use when the user wants a change driven from initial idea through implementation and pull request with explicit planning and review gates.
---

# Himanshu: Plan, implement, review, and publish

Coordinate the work. Do not write implementation code in the main agent. Delegate every implementation and simplification edit to a child agent. The main agent may inspect, plan, update status documents, integrate non-overlapping work, run verification, and report results.

Use only globally installed skills. Do not invoke repository-local skills.

## Maintain durable status

Create `drafts/<goal-slug>-status.md` at the start. Keep it current after every phase, user gate, delegation, verification run, review, and PR action. Record:

- goal and approved acceptance criteria;
- current phase and next action;
- overview plan and task dependency order;
- task owner and status;
- changed files;
- commands run and results;
- open decisions, blockers, and review findings;
- commit, branch, and PR links when available.

Never record credentials, tokens, cookies, or private user data. Treat the file as the resumable handoff for another agent.

## 1. Turn the goal into a plan

Accept a rough goal. Inspect repository instructions, current Git state, relevant code, tests, history, and documentation. Discover facts from the repository instead of asking the user.

Draft a plan containing:

- problem and desired user-visible outcome;
- in-scope and out-of-scope behavior;
- acceptance criteria;
- affected boundaries and likely files;
- verification strategy;
- deployment, migration, cleanup, or rollback concerns;
- assumptions and decisions that require the user.

Present the draft and stop for explicit user approval. Do not grill, split, delegate, or edit product code before approval.

## 2. Grill the approved plan

Choose the global planning skill:

- Use `him_grill-me` for a contained change with no durable architectural or domain decision.
- Use `him_grill-with-docs` when the change affects architecture, domain language, ownership boundaries, data models, or public APIs.

Let the selected skill ask one decision at a time. After grilling, produce the refined plan and stop for explicit user approval again. Do not implement until the user confirms shared understanding.

## 3. Split significant work

Judge significance by business complexity, risk, affected boundaries, migration needs, and review burden. Treat roughly 250 lines of hand-written production logic as a warning signal, not a mechanical limit.

For significant work, create an overview plan and split it into independently useful, independently verifiable tasks. Default to one PR per task. Combine tasks only when they cannot provide value or pass verification independently.

For every task, define:

- one business outcome;
- exact scope and explicit exclusions;
- allowed or expected files;
- dependencies on earlier tasks;
- acceptance criteria;
- focused verification commands;
- rollback or compatibility constraints.

Order tasks as a dependency graph. Do not preserve temporary compatibility code merely to make an intermediate task look complete. Each task must leave the repository in a valid state.

Show the split to the user and obtain approval if it materially changes the already approved plan.

## 4. Delegate implementation

Delegate all implementation to child agents. Give each agent one small task with its scope, acceptance criteria, allowed files, repository instructions, and required verification. Tell it to preserve unrelated changes and return changed files, decisions, and command results.

Run independent tasks concurrently only when they cannot edit the same files or shared state. Run overlapping tasks sequentially. Keep the main agent responsible for detecting conflicts, checking the combined diff, and verifying the integrated result.

If child agents are unavailable, stop and report the blocker. Do not silently implement in the main agent.

After each task, inspect the diff and run its focused checks. Reject incomplete work, unexplained scope expansion, missing tests, or unverifiable claims. Delegate corrections to an implementation agent.

## 5. Run the simplification loop

After implementation checks pass, delegate a fresh simplification agent. Require it to load `principle-laziness-protocol` and review the complete task diff for deletion opportunities, smaller changes, unnecessary abstractions, repeated decisions, and avoidable signal threading.

Also require `principle-minimize-reader-load` when the diff adds indirection, wrappers, shared or mutable state, or control flow that is hard to trace. Use `principle-subtract-before-you-add` when simplifying the existing base can remove code before the feature addition.

The simplification agent may apply behavior-preserving reductions within the approved scope. It must not perform unrelated cleanup or change product behavior. It must ask the user before a structural change alters the approved design or scope.

After each simplification edit:

1. inspect the diff;
2. rerun focused verification;
3. delegate one more fresh simplification pass only if the prior pass found a meaningful reduction.

Stop when the next pass would only rename, rearrange, or express style preference. Offer the user an optional deeper code-quality review when substantial complexity remains.

## 6. Prove the task works

Run verification in widening circles:

1. focused tests for changed behavior;
2. static analysis, lint, and type checks that cover changed files;
3. relevant integration or end-to-end checks;
4. the actual user-visible flow when feasible;
5. repository-wide checks only when risk justifies their cost.

Verify migrations, cleanup, rollback, idempotency, and mixed-version behavior when relevant. Record exact commands and results. Do not call a task complete based only on compilation, mocked tests, or an agent report.

## 7. Run two-horizon adversarial review

Invoke the global `him_adversarial-review` skill in read-only mode with exactly two independent reviewers:

- **Short-term reviewer.** Focus on correctness today: regressions, edge cases, invalid states, security, data loss, races, test gaps, rollout failure, and operational symptoms. Select the closest concrete persona from the him_adversarial-review catalog, such as Breaker, Attacker, Race Detective, Contract Lawyer, Test Skeptic, or Operator.
- **Long-term reviewer.** Use the Long-Horizon Maintainer posture. Focus on architectural drift, ownership boundaries, coupling, irreversible data or API choices, migration cost, operational burden, and a credible next change made harder by this design. Reject aesthetic or speculative architecture criticism.

Give both reviewers the same approved plan, task boundary, full diff, repository rules, and verification evidence. Do not give either reviewer the other's conclusions. Require evidence-backed findings and cross-examination as defined by `him_adversarial-review`.

For a multi-PR plan, review each PR separately. The long-term reviewer must also evaluate the PR against the approved overview and later tasks.

Present the synthesized findings and stop. Do not apply him_adversarial-review fixes automatically. Wait for the user to inspect the review and explicitly request fixes or accept the remaining findings.

When the user requests fixes, delegate each accepted finding to an implementation agent, rerun simplification and verification, then repeat the two-horizon adversarial review. Stop for the user again.

## 8. Publish only after approval

Ask for explicit permission to create the PR after the user accepts the him_adversarial-review state. Ask whether the PR should be draft or ready if the user has not specified it. Do not infer approval from the original request to implement.

After approval, use the globally installed `github:yeet` skill when available. Otherwise use the repository's approved Git and GitHub workflow. Confirm scope, create or use a branch that follows repository naming rules, commit intentionally, push, and create the PR.

Write the PR title and description from the actual diff. Include the problem, approach, verification evidence, risk and rollback notes, task position in the overview plan, and any accepted non-blocking review findings.

Record the PR URL and final state in the status document. Do not merge unless the user separately asks.

## Stop conditions

Stop and wait for the user at these gates:

1. approval of the initial drafted plan;
2. approval of the grilled plan;
3. approval of a materially changed task split;
4. any simplification that changes scope or design;
5. synthesized him_adversarial-review findings;
6. permission and draft/ready choice for PR creation.

Mark work blocked only for missing user authority, unavailable implementation agents, unavailable infrastructure, or an external dependency that prevents meaningful progress. Otherwise keep working toward the next gate.
