---
id: grammar-mask-overlap
title: "Grammar-Mask and Model-Forward Overlap"
summary: "Grammar-mask overlap computes next-token legality on the CPU alongside the model forward pass, joining both results before sampling."
type: concept
tags: [ml/llm/inference]
prereqs: [compiled-grammar-lifecycle, cuda-stream, pipeline-bottleneck-localization]
sources: [https://raw.githubusercontent.com/mlc-ai/xgrammar/main/docs/using_xgrammar/engine_integration.md]
status: explained
created: 2026-12-08
updated: 2026-12-08
---

# Grammar-Mask and Model-Forward Overlap

## Meaning

A constrained decoder needs both model scores and a legal-token mask before sampling. Once the previous token is accepted, those two computations can often proceed independently. **Mask overlap** schedules them concurrently rather than serially adding their costs.

## Mechanism

The matcher from [[compiled-grammar-lifecycle]] already knows the accepted prefix. It can prepare the next mask on the CPU while the device computes that prefix's next-token scores. Transfer and apply the correct mask only after it and the scores are ready, then sample and advance the matcher with the accepted token. Neither path may race ahead using a token that has not yet been accepted.

A [[cuda-stream]] expresses ordering for device operations; it does not by itself establish that a host-produced mask is ready. Preserve ownership of the CPU mask and transferred buffer until the consuming device operation completes. Batching additionally binds each mask row to the same request as its scores. Cancellation and request reordering must not reuse a row prematurely.

## One example

Take illustrative times: GPU forward 8 ms, CPU mask generation 3 ms, mask transfer/application and sampling together 1 ms. Serial scheduling costs 8+3+1=12 ms. If both start from the same accepted prefix and overlap completely, the join waits max(8,3)=8 ms, so total becomes 9 ms. If a complex grammar needs 11 ms, that path becomes max(8,11)+1=12 ms. The CPU cost has moved off part of the critical path, not disappeared.

These figures ignore contention and are not a benchmark. Separate compilation from per-token masks: an initial grammar compile can overlap prompt processing, but caching it does not eliminate runtime matching.

## Validation and check

Use [[pipeline-bottleneck-localization]] to inspect aligned host/device activity, dependencies and synchronization. Measure cold/warm request latency, per-token tails, concurrency and CPU demand with complex as well as repeated schemas. Compare a known-correct serial implementation and validate complete outputs under cancellation and batch changes. If CPU and GPU work contend or the mask is slower, overlap can offer little gain.

**Check:** May sampling begin after the GPU forward finishes but before the mask arrives? No. Both results are prerequisites to a constrained sample. XGrammar's engine integration documents this scheduling opportunity, not a universal zero-overhead guarantee.

## Sources

- <https://raw.githubusercontent.com/mlc-ai/xgrammar/main/docs/using_xgrammar/engine_integration.md>
