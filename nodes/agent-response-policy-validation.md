---
id: agent-response-policy-validation
title: "Agent Response Policy Validation"
summary: "Agent response policy validation holds a draft before disclosure, checks it against applicable rules and observed action outcomes, and releases, repairs or rejects it under a bounded application-owned decision."
type: concept
tags: [ml/agents]
prereqs: [retrieved-policy-authority, decision-score-action-gate, tool-call-execution-contract]
sources: [https://www.parlant.io/docs/ensuring-reliability/message-reviews/]
status: explained
created: 2026-12-07
updated: 2026-12-07
---

# Agent Response Policy Validation

## Meaning

A response can sound helpful while promising an unsupported action or violating a business rule. **Response policy validation** checks a candidate message before it reaches the user. Its object is the message's permitted meaning in context, not only its grammar or the presence of a sensitive string. It does not grant permission to execute the action being described.

## Mechanism

Resolve the applicable approved rules through [[retrieved-policy-authority]]. Bind the draft to the current request, policy revision and relevant observed tool results. Check independently testable facts in trusted code where possible; a model-based reviewer can judge contextual meaning but remains fallible. A [[decision-score-action-gate]] turns evidence into release, bounded revision, escalation or rejection rather than allowing the reviewer to invent policy.

The [[tool-call-execution-contract]] supplies observed action outcomes. A proposed action, an accepted request and a confirmed committed effect are different evidence. A fluent statement that something completed cannot fill a missing receipt. Conversely, a reviewer rejecting a message cannot undo a tool effect that already happened; action authorization and recovery belong at their own execution boundary.

Choose the disclosure boundary before generation. Whole-message review requires buffering the complete draft: rejecting it after streaming its first sentence cannot retract that sentence. Scope any preview channel separately. Preserve only authorized diagnostics and avoid exposing rejected private text through logs. Bound the number of repairs, and keep the same policy and evidence checks on each revised draft.

Parlant's primary documentation describes optional whole-message model review, unsupported-action checks, regeneration and bounded retries. It explicitly notes model fallibility and the loss of token streaming on reviewed turns. These are documented implementation mechanisms, not a proof of universal rule compliance or a recommendation that every reply needs a second model call.

## One example

In an invented reservation system, the tool returns `pending_confirmation` with no booking receipt. The draft says “Your room is booked.” The review rejects that unsupported completion claim. A corrected draft says the reservation is awaiting confirmation and explains the permitted next step. If the tool later supplies a verified receipt, a new draft can describe that observed result. Repeating the first claim more confidently does not change the evidence.

## Boundaries and check

Test allowed and disallowed statements, contradictory tool results, missing evidence, misleading implications and multilingual paraphrases. Measure false releases, false blocks, additional latency, repair cost and already-disclosed content. A reviewer that refuses every response is not useful correctness. External code must still enforce data access, permitted actions and required approval; a message check is an additional defense and communication contract.

## Prerequisites

- [[retrieved-policy-authority]]
- [[decision-score-action-gate]]
- [[tool-call-execution-contract]]

## Sources

- <https://www.parlant.io/docs/ensuring-reliability/message-reviews/>
