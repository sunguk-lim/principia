---
id: agent-skill-package
title: Agent Skill Package
summary: An agent skill package bundles task-scoped instructions and optional resources for discoverable, reusable agent behavior without granting authority beyond the host runtime.
type: concept
tags: [ml/agents]
prereqs: [agent-execution-harness, repository-agent-instructions]
sources: ["https://agentskills.io/specification", "https://playwright.dev/docs/codegen", https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills]
status: explained
created: 2026-10-17
updated: 2026-12-24
---

# Agent Skill Package

## Summary

An **agent skill package** gives an [[agent-execution-harness]] a discoverable recipe for a bounded class of tasks. It may include instructions, scripts, references, and assets. It differs from a model's weights, a one-off user prompt, and a lifecycle hook: the skill tells the agent *how to approach a task*; the host still decides when it is available and what tools or permissions may be used.

## Grounded explanation

The Agent Skills specification defines a directory with `SKILL.md`, metadata such as name and description, Markdown instructions, and optional resources. Metadata supports discovery without loading every full procedure into the live context. When a task matches, the agent loads the relevant instructions and follows them subject to higher-priority policy. Scripts can make a procedure reproducible, while reference files keep detailed knowledge out of the initial prompt.

A skill is an execution aid, not an authority boundary. A repository's [[repository-agent-instructions]] may describe local conventions, but neither those files nor a skill can authorize a network request, secret access, or public write that the host forbids. Version the package with its dependencies and verify actual behavior: an instruction that mentions a tool not present in the current runtime is incomplete. Beware of stale paths, implicit platform assumptions, untrusted bundled text, and overbroad trigger descriptions that load the wrong recipe.

## Validation

Test discovery on tasks that should and should not activate the skill. Run a representative task end-to-end in the supported environment, check resource paths and tool availability, and compare output quality with the base workflow. Review bundled scripts and updates as code, not as harmless prose.

## Lifecycle utility is not invocation frequency

A growing skill library needs a utility decision as well as a package format. Track owner, version, source evidence, supported environment, activation cases, measured outcomes and replacement history. Candidate states can distinguish proposed, validated, active, superseded and retired. An obsolete command should be replaced or scoped rather than left beside a contradictory active instruction.

Suppose a routine formatting skill activates on 100 tasks and saves one minute each, while a recovery skill activates twice and prevents two hours of manual repair each time. Invocation count alone ranks the formatter higher; observed time benefit is 100 minutes versus 240 minutes. These illustrative numbers also omit mistakes and maintenance costs. Rare but important recovery procedures should not be deleted solely for low usage, while an automatically injected skill can have high activation without benefit. Compare appropriate activation, held-out task success, harmful regressions, false triggers, cost and maintenance burden; review merging or retirement with versioned rollback.

## From a demonstration to a validated procedure

A recorded demonstration is evidence of one interaction trace, not automatically a reusable procedure. Extract its objective, preconditions, named inputs, observable completion checks and failure branches before packaging it as a skill. Replace incidental coordinates, timestamps and example-specific paths with semantic locators or explicit parameters. Keep secrets and private example data out of the package. The host's permission boundary still governs replay.

Playwright's generator illustrates the distinction: it records interactions and selected assertions and produces code the author can inspect and edit. Recording an action does not infer every assertion needed to establish task completion. A recording that clicks “Save” should be checked against a persisted value, not only the presence of a button.

For an invented form-filling procedure, demonstrate one customer name but replay with a second name, an empty optional field and a rejected write. Verify that the procedure supplies the new input, preserves unrelated fields and reports failure without retrying an uncertain write blindly. Compare replay success, false completion, recovery cost and maintenance against a simpler explicit procedure. Demonstration-derived skills are useful only when the generalized contract survives those changes.

## Evaluating a library change rather than counting activations

A library revision should earn promotion through held-out task outcomes. Compare the previous library, the candidate library and a no-skill control with the same model, tools, permissions and resource budget. Record which skill was discovered, loaded and actually followed; these are different events. To test a proposed retirement, remove that skill or a compatible cluster while leaving unrelated procedures unchanged. Prefer paired tasks and repeated trials to a comparison of unrelated production sessions.

For an invented 30-task suite, the old library succeeds on 23 and the candidate on 24. That total can conceal three newly solved cases and two regressions, including a rare recovery failure. Report the paired transitions, failure severity, latency and context cost, not only the net gain of one. A frequent skill may merely activate on easy tasks; observed success conditional on use does not establish its causal benefit. Keep rarely used safety and recovery checks even when frequency-based pruning would remove them.

Separate tasks used to design a skill from acceptance tasks, and retain the old version for rollback. Test false activation, changed tools, missing resources and absent permissions. Anthropic's primary skill-authoring guidance emphasizes representative-task evaluation and observing actual activation; its agent-evaluation guidance distinguishes capability improvement from regression protection. The ablation protocol here is an independent way to apply those principles, not evidence that every skill needs the same experiment.

## Diagnosing skill discovery separately from execution

When the runtime initially exposes only names and descriptions, loading a skill is a retrieval or routing decision; editing the unseen instructions may not improve that decision. First verify actual eligibility and the metadata exposed at selection time. For each skill, label representative matching tasks and near-miss tasks, then record selection, successful loading, execution and verified outcome separately.

In an invented 40-case suite, 10 cases require a skill. If it loads for 8 of those and for 4 of the remaining 30, discovery recall is 8/10 = 80% and precision is 8/12 = 67%. If five of the eight correct loads complete their task, fixing the three execution failures is a different intervention from fixing the two missed loads. Repeat with controlled unrelated or overlapping descriptions while holding model, permissions and task set fixed. Test scoped catalogs or clearer boundaries against the original library and compare task outcomes as well as selection. Catalog size alone is not evidence of routing interference; even a correct activation can lead to an incorrect action.

## Prerequisites

- [[agent-execution-harness]]
- [[repository-agent-instructions]]

## Sources

- [Agent Skills specification](https://agentskills.io/specification): package layout, metadata, and optional resources.

- <https://playwright.dev/docs/codegen>

- <https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills>
