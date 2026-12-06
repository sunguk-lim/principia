---
id: merge-queue-validation
title: "Merge-Queue Integration Validation"
summary: "Merge-queue validation checks a proposed combination against the current target branch and earlier accepted changes, binding integration evidence to that combined revision before publication."
type: concept
tags: [software/testing]
prereqs: [continuous-integration, queue]
sources: [https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue]
status: explained
created: 2026-12-07
updated: 2026-12-07
---

# Merge-Queue Integration Validation

## Meaning

Two changes can each pass tests against yesterday's base and fail when combined. **Merge-queue validation** tests the prospective integrated revision, not merely each contributor's isolated branch. It coordinates what is accepted next while [[continuous-integration]] supplies automated checks.

## Mechanism

When a proposal becomes eligible, construct a temporary revision containing the current target and the changes that would precede it. Run the required checks on that exact combination. Only integrate a combination whose evidence still matches the accepted order and base. If an earlier proposal fails or is removed, reconstruct the affected combinations and obtain fresh evidence. A green result for different bytes is stale evidence even when the proposal title is unchanged.

A queue can validate several prospective groups concurrently or merge batches; the logical requirement is ordered integration with relevant checks, not necessarily one physical worker or one test process. GitHub documents temporary merge groups and a separate event that triggers their checks. A workflow that runs only on the individual pull request may leave group checks absent. This illustrates a required evidence path, not a request to alter any repository's settings.

## One example

An invented base exposes `lookup(id)` returning a record. Change A renames the argument to `key` and updates current callers. Change B independently adds a caller using `lookup(id=7)`. A's branch passes because it lacks B; B's branch passes against the old signature. The combination fails even if Git merges the text without conflict. A group containing base+A+B reveals the incompatible interface. Repair B against A or remove A and retest B against the new intended base.

If B's group was tested after A but A leaves the queue, B's previous success does not prove the replacement combination. An assumption introduced by A may have been necessary for B. Rebuild rather than infer.

## Limits and check

Required tests must actually exercise the relevant behavior. A queue preserves integration evidence, not complete semantic correctness, security or production reliability. Flaky tests, external service changes and unpinned dependencies can still invalidate confidence. Track queue waiting time, failed combinations, rebuild work and escaped defects. Prevent checks from approving a different revision or being skipped because an event was not configured. Keep rollback and controlled rollout as separate release mechanisms.

## Prerequisites

- [[continuous-integration]]

- [[queue]]

## Sources

- <https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue>
