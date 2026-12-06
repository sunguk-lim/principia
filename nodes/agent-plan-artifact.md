---
id: agent-plan-artifact
title: Agent Plan Artifact
summary: An agent plan artifact records proposed steps, dependencies, and checks for review before a coding agent changes files.
type: concept
tags: [ml/agents]
prereqs: [agent-session-state]
sources: [https://code.claude.com/docs/en/common-workflows, https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents]
status: explained
created: 2026-09-30
updated: 2026-12-07
---

# Agent Plan Artifact

## Summary

An **agent plan artifact** is a reviewable representation of intended work: objective, files or components likely to change, sequence, assumptions, and verification. It externalizes part of [[agent-session-state]] before implementation.

## Grounded explanation

The plan is useful when a change has dependencies or a costly wrong turn. In Claude Code plan mode, the agent can inspect and propose changes without editing until approval. The plan makes scope disagreements visible early; it is not evidence that the proposed implementation is correct. A short fix may not justify the planning overhead.

Keep the plan current as evidence changes, and distinguish proposed checks from checks actually run. After execution, compare the resulting diff and test results with the plan instead of treating approval of the plan as approval of the result.


## Acceptance criteria mapped to evidence

Turn an intended outcome into observable acceptance criteria before building. For each criterion, name the test or review artifact and the revision to which it applies. Separate required behavior from a suggested implementation: a prescribed function name may be part of an API contract, while an arbitrary internal helper usually is not. Preserve failure cases and existing behavior alongside the new feature.

In an invented export task, the work order requires a new optional field, unchanged old-format output when disabled, and rejection of malformed configuration. Map those criteria to an enabled fixture, a byte comparison of the disabled output and an invalid-input check. A passing enabled fixture alone cannot settle the work order. If a visual or operational criterion requires a different kind of evidence, state it explicitly rather than calling unit tests complete validation.

After implementation, correlate actual evidence with the accepted criteria and exact candidate revision. A missing check remains missing; planned checks are not completed checks. Do not weaken the expected result merely to make a candidate pass. Criteria can change when the user's goal changes, but that is an explicit specification revision requiring a new comparison, not retroactive proof of the earlier result.

## Prerequisites

- [[agent-session-state]]

## Sources

- [Claude Code common workflows: plan before editing](https://code.claude.com/docs/en/common-workflows#plan-before-editing).

- <https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents>
