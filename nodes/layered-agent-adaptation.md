---
id: layered-agent-adaptation
title: "Layered Agent Adaptation"
summary: "Layered agent adaptation places a correction in context, scoped records, application policy or model parameters according to its evidence, audience, lifetime and reversibility."
type: concept
tags: [ml/agents]
prereqs: [agent-memory, agent-execution-harness, reviewed-knowledge-promotion]
sources: [https://docs.langchain.com/oss/python/concepts/memory, https://arxiv.org/abs/2309.02427]
status: explained
created: 2026-12-08
updated: 2026-12-08
---

# Layered Agent Adaptation

## Meaning

A correction can change the next answer without becoming a permanent rule for every user. **Layered adaptation** chooses the mechanism whose persistence and audience fit the evidence. It is a placement and promotion policy across an application, not merely a distinction between two memory stores.

## Mechanism

[[agent-memory]] distinguishes live context from retained facts and procedures. Keep a task-local correction in the current request or thread when its scope ends there. Retain an explicit durable preference as a user-scoped record with provenance, validity and a correction path. Apply namespace permissions outside the proposing model; a repeated utterance does not expand its audience.

An [[agent-execution-harness]] can change product behavior through versioned code, controlled instructions or workflow rules. This wider change needs representative tests and a release/rollback boundary. A parameter update changes a learned response function rather than one independently editable record. It can be appropriate for a stable demonstrated behavior, but training data, evaluation and deployment scope must justify it. Checkpoints and isolated adapters can be reversed; weights are not inherently impossible to undo.

[[reviewed-knowledge-promotion]] supplies the evidence gate: verify support, intended audience, conflicts and later applicability before increasing reuse. A useful default is the narrowest mechanism that meets the requirement, not a compulsory ladder. An explicit persistent preference need not wait for repeated corrections; a legal or security rule should be enforced at its authoritative boundary rather than learned from user frequency.

## One example

A fictional user asks for decimal commas in one report. Apply that instruction to the report. A later explicit request to use decimal commas in all their reports can justify a reversible preference for that user. If many authorized users need locale-aware output, implement locale handling and release tests rather than teaching a shared model that every decimal point is wrong. Parameter adaptation is a separate hypothesis only if behavior remains inadequate under that implementation.

## Validation and check

Compare task-local, scoped-memory, policy and trained alternatives on held-out tasks, corrections and permission boundaries. Measure correction latency, wrong-scope reuse, deletion propagation, task quality and total cost. Context tokens and retrieval also consume resources. Promotion should preserve a way to identify and retract the original decision.

**Check:** Does recurrence alone justify a global update? No. Recurrence is evidence to inspect, not authority or proof of generality. The cited memory architectures ground the mechanisms; this placement rule is an independently stated design policy.

## Sources

- <https://docs.langchain.com/oss/python/concepts/memory>
- <https://arxiv.org/abs/2309.02427>
