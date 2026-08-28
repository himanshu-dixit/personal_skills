---
name: writer-draft-pr-description
description: Draft or revise engineer-written pull request titles and reviewer-ready descriptions from the actual branch diff, selecting formats for routine changes, bug fixes, large changes, stacked PRs, and test work. Use when the user asks to write, improve, generate, or update a PR description, PR body, pull request summary, or reviewer notes.
---

# Draft PR Description

Write for the reviewer, not as a changelog generator.

## Build the evidence

1. Read the repository's instructions and PR template, if present.
2. Inspect the base branch, commit list, diff stat, and full diff. Read changed code when the diff alone lacks context.
3. Identify the change's purpose, behavior before and after, important design choices, risks, migrations, rollout concerns, and checks actually run.
4. Separate verified facts from inference. Ask only when a missing fact would make the description materially misleading; otherwise omit it.

Completion criterion: every claim in the draft is supported by the diff, repository context, command output, or user-provided context.

## Select the shape

Choose one primary template. Read only that template, then add relevant verification blocks from [assets/verification.md](assets/verification.md).

- Small or routine change: [assets/default.md](assets/default.md)
- Defect or regression fix: [assets/bug-fix.md](assets/bug-fix.md)
- Broad, risky, architectural, or migration-heavy change: [assets/large-change.md](assets/large-change.md)
- One PR in a dependent series: [assets/stacked-change.md](assets/stacked-change.md)
- Test-only change or coverage improvement: [assets/test-change.md](assets/test-change.md)

Prefer the repository's required template when one exists. Preserve its required fields while applying the selected shape within them. Combine shapes only when the change genuinely spans multiple categories; keep one narrative and remove duplicate sections.

Use this canonical backbone unless the repository mandates another structure:

1. `What?` — outcome and material scope
2. `Why?` — problem, motivation, and relevant context
3. `How?` — implementation approach and important design decisions
4. `Testing?` — exact automated and manual verification with results
5. `Screenshots (optional)` — visual evidence only when useful
6. `Anything Else?` — review order, risks, tradeoffs, rollout, dependencies, follow-ups, or issue links

Completion criterion: the selected shape matches the review problem, not merely the number of changed files.

## Write the draft

- Lead with a specific imperative title when a title is requested.
- Give each core section enough context to answer the heading directly. Default to one short paragraph or two to four bullets per populated section; expand large or risky changes when it materially helps review.
- Add `Before / After` only for a meaningful behavior, UI, API, data, or operational change. Use screenshots for visual changes when available.
- Put review guidance in `Anything Else?` only when there is risk, non-obvious design, migration or rollout order, a deliberate tradeoff, or a useful review path.
- Report checks as exact commands or concrete manual scenarios. Mark results truthfully. Never claim a check ran without evidence.
- Include issue links only when known. Use closing keywords only when the PR should close the issue.
- Remove empty, redundant, and inapplicable sections. Never emit template instructions or placeholders. A small PR may omit `Screenshots (optional)` and `Anything Else?`.
- Prefer plain engineering language: short sentences, concrete nouns and verbs, no hype, emojis, throat-clearing, or generic claims such as “improves robustness.”
- Keep the body scan-friendly rather than artificially short. Prefer useful context over minimal word count, while removing repetition and diff narration.

Completion criterion: a reviewer can understand what changed, why it changed, how it was verified, and where to focus without first reconstructing the diff.

## Deliver or apply

- Return copy-ready Markdown when asked to draft.
- When asked to update an existing PR, show the proposed body unless the user already authorized the edit; then use the repository's normal GitHub workflow and preserve required template content.
- Re-read the final branch diff before applying a description if the branch changed during the task.
