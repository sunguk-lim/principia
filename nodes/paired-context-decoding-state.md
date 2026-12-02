---
id: paired-context-decoding-state
title: "Paired-Context Decoding State"
summary: "Paired-context decoding maintains separate conditional attention states while feeding the same selected output prefix to both scoring streams."
type: concept
tags: [ml/llm/inference]
prereqs: [context-aware-decoding, kv-cache, prefill-vs-decode]
sources: [https://arxiv.org/html/2305.14739v1, https://huggingface.co/docs/transformers/cache_explanation]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Paired-Context Decoding State

## Meaning

Paired-context decoding is a state-management pattern for comparing the same model under two input contexts. Both streams score one shared continuation, but each stream retains the attention state induced by its own prompt. The invariant is equal generated history, not equal cached representations.

## Mechanism

In [[context-aware-decoding]], one prompt contains evidence and the other omits it. [[prefill-vs-decode]] distinguishes initially constructing each prompt's state from incrementally extending it. A [[kv-cache]] retains per-layer keys and values computed under a compatible causal prefix. Different preceding context can change later hidden states even when the later token IDs are identical.

Prefill the two prompts separately unless the runtime proves an identical reusable prefix. At each step, obtain both next-token score vectors, combine them by the declared CAD rule, select one token and feed that selected token into both streams. Each stream appends its own keys and values. Letting each stream generate its own token independently would make their next scores conditional on different output histories and would no longer implement the specified paired comparison.

Reusing the context-free cache for the contextual stream is also invalid merely because the weights match. Cache compatibility includes token prefix, positional treatment, masks and model/runtime configuration. Any shared prefix must be valid in both computations; common text later in two different prompts is not enough.

## One example

An invented evidence prompt has 100 tokens and its question-only counterpart has 20. After selecting ten common output tokens, the streams retain 110 and 30 tokens respectively. If each retained token's complete per-layer cache payload is 2 KiB, their combined payload is (110+30)×2=280 KiB, before padding and workspace. One ordinary contextual stream would retain 220 KiB. The added state is 60 KiB in this toy case, not exactly a doubling. If both independently choose different eleventh tokens, the pairing invariant is broken.

## Check your understanding

Can one batch the two streams? Potentially, but batching changes device utilization, not the conditioning contract. Measure both prefills, per-step work, score transfers, peak cache/workspace and end-to-end latency. Compare cached execution with recomputation on a small deterministic fixture. Test early termination, different prompt lengths, padding and synchronized selected tokens. A two-stream algorithm adds work without proving a universal wall-clock multiplier or requiring two copies of the model weights.

## Sources

- <https://arxiv.org/html/2305.14739v1>
- <https://huggingface.co/docs/transformers/cache_explanation>
