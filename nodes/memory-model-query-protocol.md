---
id: memory-model-query-protocol
title: "Memory-Model Query Protocol"
summary: "A memory-model query protocol decomposes a question into bounded knowledge queries and combines the generated responses without treating them as authoritative source evidence."
type: concept
tags: [ml/agents]
prereqs: [parametric-memory-model, agent-verification-loop]
sources: [https://arxiv.org/html/2605.15156v2#S4.SS4]
status: explained
created: 2026-11-30
updated: 2026-11-30
---

# Memory-Model Query Protocol

## Meaning

A memory-model query protocol organizes how a fixed executive model consults a separately trained [[parametric-memory-model]]. It is an inference-time control procedure, not the procedure that trained the memory. Its objective is to turn a complex question into useful smaller knowledge requests while preserving the original constraints.

## Mechanism

MeMo describes three stages. First probe individual clues with separate questions. Then use the returned clues to narrow candidate entities through follow-up questions. Finally ask for supporting facts about the candidate and synthesize an answer. Each stage has an interaction budget; if identification finds no candidate, its described protocol can skip the final fact-seeking stage. This structure is one design, not a requirement for every learned-memory system.

Expose each memory request through a [[tool-call-execution-contract]] with a correlated result, version and explicit failure. A short answer is generated evidence of what the memory predicts, not a citation proving that a source says it. Keep confidence, uncertainty and contradiction visible. Where a task requires auditable evidence, obtain authorized source support separately rather than converting a memory response into a quotation.

The [[agent-verification-loop]] checks whether clues have been answered and whether additional queries could resolve a gap. A failed lookup should not quietly become a negative fact. Bound stages independently so one ambiguous entity does not consume an unlimited loop; exhausting a budget can require an incomplete answer or abstention.

## One example

For fictional “Which adapter works with the unit designed by team T?”, ask which unit T designed, which connector that unit uses, and which adapter fits that connector. If two units remain possible, answering about only the first silently drops a constraint. Ask a discriminating question or preserve both possibilities. If the connector answers conflict across memory versions, resolve the version boundary before synthesis.

## Check your understanding

Do several short answers guarantee a cheaper or more accurate result than one long query? No. Compare single-turn and staged protocols on complete task success, query count, tokens, contradictory responses, entity mistakes, latency and supported final claims. Hold memory version and total budget fixed. Compatibility through text avoids coupling internal model representations; it does not guarantee that every executive follows the protocol or that repeated model answers become independent evidence.

## Prerequisites

- [[parametric-memory-model]]
- [[agent-verification-loop]]

## Sources

- <https://arxiv.org/html/2605.15156v2#S4.SS4>
