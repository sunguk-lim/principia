---
id: ai-software-factory
title: "AI Software Factory Architecture"
summary: "An AI software factory coordinates task intake, evidence-bound construction, independent acceptance and controlled integration as one repeatable production process rather than equating parallel agents with delivered software."
type: concept
tags: [ml/agents]
prereqs: [coding-agent-workflow-composition, durable-agent-task-board, evaluation-harness-isolation, merge-queue-validation]
sources: [https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents, https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue]
status: explained
created: 2026-12-07
updated: 2026-12-07
---

# AI Software Factory Architecture

## Meaning

An **AI software factory** is an architectural pattern for repeatedly turning bounded work requests into accepted software changes. The defining object is the production protocol across intake, building, verification and integration, not a particular number of coding models or a product package. A fast builder does not establish a fast or correct production process.

## Mechanism

Start with a stable task identity, intended behavior, constraints and acceptance evidence. A [[durable-agent-task-board]] records ownership and legal transitions. [[coding-agent-workflow-composition]] supplies planning, repository knowledge, executable checks and isolated working directories when useful. Builders produce a proposed revision plus its evidence; their statements of completion are not acceptance.

Keep verification authority separate from editable candidate work using [[evaluation-harness-isolation]]. The accepted artifact, base revision, checks and results must be correlated. Failures return to a bounded repair stage or an explicit blocked state, not a silent success path. [[merge-queue-validation]] then checks the combination that would land. Deployment and observed operation remain later evidence stages: a branch is prepared work, a merge establishes integration, and a deployment receipt establishes a particular publication event.

The process needs a stop rule at each gate and a recovery owner for interrupted work. Preserve task and attempt identities so retries cannot silently count the same result twice. Feed recurring defects back into reviewed specifications, checks or working procedures, while keeping future validation independent of the examples used to improve the process. The cited long-running-agent report grounds incremental work, progress records and end-to-end testing; merge-queue documentation grounds integration checks. The composition here is an architectural synthesis, not a reproduced productivity claim.

## One example

An invented task T asks for an optional report column. Builder A produces revision r4 and a passing parser test. The acceptance contract also requires a rendered report and unchanged exports. A separate check finds that r4 hides an existing column, so T remains unaccepted. Revision r5 fixes it and produces evidence for all three requirements. Integration then checks r5 against the latest accepted base. If the base changes the export format, the old export evidence may need refreshing before landing.

Another builder can work on an independent task in parallel, but that does not shorten the time required to verify T. If review is the bottleneck, more builders increase unaccepted work. Measure useful accepted changes, escaped defects, waiting time, recovery effort and total resources rather than counting proposed commits.

## Check your understanding

Is this just a task board or a merge queue? No. Each is one station. The architecture specifies how identity, authority and evidence survive the handoffs between all stations, including failure and rework. Conversely, a small sequential task may need only a lightweight form of the protocol; adding stations without a failure mode to address creates overhead, not guaranteed quality.

## Prerequisites

- [[coding-agent-workflow-composition]]
- [[durable-agent-task-board]]
- [[evaluation-harness-isolation]]
- [[merge-queue-validation]]

## Sources

- <https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents>
- <https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue>
