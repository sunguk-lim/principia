---
id: parametric-memory-model
title: "Parametric Memory Model"
summary: "A parametric memory model encodes a corpus in a separately trained model that answers knowledge queries while the main generator remains unchanged."
type: concept
tags: [ml/agents]
prereqs: [synthetic-training-data, retrieval-augmented-generation]
sources: [https://arxiv.org/html/2605.15156v2#S4]
status: explained
created: 2026-11-30
updated: 2026-11-30
---

# Parametric Memory Model

## Meaning

A parametric memory model is a dedicated learned knowledge component queried by a separate generator. The memory stores information in its parameters; the generator consumes its answers without changing its own weights. This differs from retrieving source passages at query time and from tuning the main generator directly. The central choice is a separately replaceable learned memory, not merely calling two models.

## Mechanism

Prepare a versioned corpus and derive validated question–answer examples using [[synthetic-training-data]]. Apply [[fine-tuning]] to a chosen memory base so its question-conditioned outputs reproduce the desired knowledge. At serving time, the main model sends targeted questions to the memory endpoint and receives generated text. With a text interface it need not access the memory's weights, and the memory need not access the main model's internal states.

MeMo is a primary example: it synthesizes corpus-derived QA, trains a memory model on answer tokens, and leaves the executive model frozen. That keeps the executive's parameters unchanged, but does not prove the memory retained every fact or that the complete system cannot become less reliable. Errors in training examples or memory answers remain errors available to the executive.

By contrast, [[retrieval-augmented-generation]] selects indexed evidence for the current question. A learned answer need not expose a retrievable source record. Preserve training provenance externally, and do not promise exact citation, deletion or access control merely because a model has a version number. Mixing differently authorized knowledge in one memory can make per-fact disclosure control difficult.

## One example

A fictional equipment archive says unit R uses connector C, and another document says C requires adapter A. QA training can expose both single facts and their composition. The executive asks the memory about R and receives an answer naming A. After a connector change, replacing an indexed record and updating a trained memory have different costs and validation obligations; the old answer can persist in weights.

## Check your understanding

Does fixed memory-model size imply constant end-to-end latency? No. For fixed model and sequence budgets, inference does not scan each corpus record, but query count, answer length, serving load and required capacity still matter. Compare held-out queries, updates, contradictory facts, abstention, total build cost and serving cost against retrieval-only and direct-tuning baselines. Report paper benchmarks as measured experiments, not guarantees for a new corpus.

## Prerequisites

- [[synthetic-training-data]]
- [[retrieval-augmented-generation]]

## Sources

- <https://arxiv.org/html/2605.15156v2#S4>
