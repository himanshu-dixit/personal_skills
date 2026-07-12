# Thermos review baseline

Adapted from Cursor's [Thermos skills](https://github.com/cursor/plugins/tree/main/thermos/skills). Apply these criteria across personas; personas determine emphasis, not whether the baseline matters.

## Correctness and security

- Scope findings to behavior added, modified, or newly exposed by the change. Trace unchanged code when needed to prove the changed code's impact.
- Trace transitive breakage across packages, modules, callers, clients, jobs, schemas, configuration, and deployment boundaries.
- Hunt developer-workflow regressions: changed secrets or environment variables, ports, networking, required tools, new manual steps, broken setup, build, test, or local-run paths.
- Verify feature gates and internal-only checks cannot leak guarded behavior through alternate entry points, background work, APIs, or client state.
- Distinguish intended behavior changes from accidental collateral damage. Report intended breakage only when its scope or consequences appear misunderstood, unsafe, or malicious.
- Research end to end before reporting. Resolve checkable caveats from the repository instead of publishing unfinished “unless another layer handles this” findings.
- Calibrate severity to demonstrated impact. Overstated findings destroy reviewer trust.
- Review PR discussion only after independent analysis, so earlier comments do not anchor the reviewers. Evaluate rather than repeat those comments.

## Structural quality

- Search for a code-judo reframing that removes concepts, modes, branches, helpers, or layers instead of rearranging them.
- Flag a change that pushes a file across roughly 1,000 lines unless the structure remains cohesive and the size is justified.
- Treat scattered conditionals, one-off booleans, nullable modes, and special cases in unrelated flows as evidence of a missing model, policy, state machine, or boundary.
- Prefer direct, boring code over magic, thin wrappers, identity abstractions, and generic mechanisms that hide simple invariants.
- Make type and data-shape boundaries explicit when casts, `any`, `unknown`, optionality, or silent fallback obscure the real contract.
- Keep behavior in the canonical owning layer and reuse established helpers; reject feature leakage into shared paths and near-duplicate utilities.
- Question sequential independent work and partial multi-step updates when a simpler parallel or atomic structure is available.
- A structural finding must name the concrete comprehension, modification, correctness, or rollout cost and a credible simpler design. Do not report aesthetic preferences.

## Approval bar

Do not treat passing tests as sufficient when the change introduces a proven regression, gate leak, developer-workflow break, architectural boundary violation, or substantial avoidable complexity. Prefer a small number of high-conviction findings over cosmetic volume.
