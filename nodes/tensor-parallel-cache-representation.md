---
id: tensor-parallel-cache-representation
title: "Tensor-Parallel Cache Representation"
summary: "Tensor-parallel cache representation distinguishes rank-local KV pages from a versioned canonical format so cache reuse preserves the complete logical state across worker layouts."
type: concept
tags: [ml/llm/inference]
prereqs: [tensor-parallelism, shared-kv-cache-service, tensor]
sources: [https://raw.githubusercontent.com/vllm-project/vllm/5446e33049e9457a1d86808b4fb69b494654e6d0/docs/features/kv_offloading_usage.md]
status: explained
created: 2026-12-08
updated: 2026-12-08
---

# Tensor-Parallel Cache Representation

## Meaning

A matching prompt can identify the same logical attention state while its stored bytes differ across worker configurations. **Cache representation** specifies how the whole logical state maps to rank-local pages or a portable storage format. A collection of files is useful only if the reader can reconstruct the state its computation expects.

## Mechanism

[[tensor-parallelism]] partitions a layer's work among workers. Depending on attention structure, KV heads can be partitioned or replicated. A [[tensor]]'s shape, element type and coordinate meaning therefore belong to the cache format, not just its byte length. [[shared-kv-cache-service]] already requires compatible model, prefix, scope and representation; parallel layouts add a concrete representation boundary.

One design stores each worker's native pages. Its namespace must prevent a reader from interpreting the wrong rank or topology as compatible bytes. Another design gathers a versioned canonical page containing the logical KV state in fixed coordinates. Readers scatter the required slices into their local layout. A canonical format can support different parallel sizes only for the model/layout families and conversion paths actually implemented; naming a file canonical is not that proof.

## One example

In a simplified four-head cache, a two-worker writer assigns heads 0–1 to rank 0 and heads 2–3 to rank 1. A four-worker reader needs one head per rank. Handing writer rank 0's native page to reader rank 0 does not supply the other reader ranks or establish their expected strides. A canonical record ordered [head 0, head 1, head 2, head 3], with an agreed type and version, can instead be sliced into four correct pages. Missing head 2 remains a miss or incomplete restore, not a fully reusable prefix.

## Validation and check

Check model/adapter identity, cache format, layer/group coverage, head ownership, token range, permissions and complete transfer before exposing a hit. Test missing shards, wrong dtype, changed parallel size, duplicate replicated state and restart. Compare restored output with recomputation under the declared numerical tolerance and measure conversion cost as well as I/O.

The pinned vLLM guide documents native worker pages and an optional canonical layout, including supported-model and parallelism limits. It also distinguishes direct filesystem loading from CPU-staged secondary tiers. This is a concrete implementation anchor, not a claim that every cache supports topology conversion or that one flag works for every release.

**Check:** Do equal prompt hashes and equal file sizes prove a reusable cache? No. Logical identity, representation and complete compatible state must all agree.

## Sources

- <https://raw.githubusercontent.com/vllm-project/vllm/5446e33049e9457a1d86808b4fb69b494654e6d0/docs/features/kv_offloading_usage.md>
