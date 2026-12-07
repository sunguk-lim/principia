---
id: tiered-kv-cache
title: Tiered KV Cache
summary: A tiered KV cache moves reusable attention state from scarce GPU memory to slower CPU or storage tiers, trading recomputation against transfer latency and working-set size.
type: concept
tags: [ml/llm/inference]
prereqs: [kv-cache, prefix-caching, memory-hierarchy]
sources: [https://docs.lmcache.ai/mp/index.html, https://llm-d.ai/docs/well-lit-paths/foundations/tiered-prefix-cache, https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md, https://raw.githubusercontent.com/vllm-project/vllm/5446e33049e9457a1d86808b4fb69b494654e6d0/docs/features/kv_offloading_usage.md]
status: explained
created: 2026-10-06
updated: 2026-12-08
---

# Tiered KV Cache

## Summary

A **tiered KV cache** keeps frequently reused attention blocks near the GPU and evicts colder blocks to larger, slower memory instead of discarding them immediately. It expands the possible reuse window for repeated prompts, but a cache hit is valuable only when fetching the block is cheaper than recomputing it.

## Grounded explanation

[[kv-cache]] blocks occupy accelerator memory alongside weights and active requests. [[prefix-caching]] can reuse blocks across requests, yet a busy server eventually evicts them. A tiered design follows the [[memory-hierarchy]]: GPU memory for active blocks, CPU RAM for recently evicted blocks, and possibly local or network storage for colder ones. On a later matching prompt, the system checks whether a block still exists and fetches it back before continuing prefill.

Consider a long multi-turn conversation revisited after other users fill GPU memory. Without offload, its prior prefix must be recomputed. With CPU offload, a transfer may restore it faster. A short prefix may be cheaper to recompute; network storage might lose to recomputation even for a longer one under congestion. Eviction policy, block granularity, and request arrival patterns determine the trade-off. A cache index can be stale, and transfer bandwidth shared with other work may increase tail latency.

Do not confuse tiering with adding GPU capacity: offloaded blocks are not ready for immediate decode until restored. Nor is tiering a universal performance gain. Evaluate GPU and host memory occupancy, cache-hit and restore rates, bytes moved, restore latency, time to first token, throughput, and p95 latency across repeated-prefix and unique-prefix mixes. Compare no offload, CPU tier, and storage tier under identical hardware, model, and load. Verify the benchmark's total memory and storage costs.

## Retention, restoration and recomputation

A retention policy chooses not only where a block goes, but how long keeping it is worth the opportunity cost. For one returning request, compare measured recomputation time with restore time: bytes divided by effective transfer bandwidth, plus lookup, setup, queueing and contention. Transfer overlap helps only when it actually shortens the critical path. Retaining a cold prefix in GPU memory can displace several active requests; a high hit rate can therefore coexist with worse useful throughput.

For a hypothetical 2 GiB prefix, a path sustaining 8 GiB/s needs at least 250 ms to move the state. Add 30 ms of setup and waiting to obtain 280 ms. If recomputation takes 180 ms under the same load, discard-and-recompute is faster for this request. At 32 GiB/s the transfer floor becomes 62.5 ms; with the same 30 ms overhead, 92.5 ms restoration can win. These are illustrative measured-path assumptions, not device peak predictions. Long queues can reverse either choice. Choose retention duration using reuse likelihood, capacity pressure and restore/recompute cost; test stale indexes, eviction, cold starts and incompatible model versions. Keeping bytes is not sufficient if the corresponding request state cannot safely be resumed.

## Parallel storage and dependency-correct prefetch

A storage tier can spread compatible cache blocks across devices and fetch several blocks concurrently. Parallelism raises useful bandwidth only until storage, network, host staging or device transfer becomes limiting; a slow shard can still determine when a dependent layer can run. Shared storage also reduces dependence on the original compute worker without eliminating locality costs.

Consider four equal 128 MiB blocks fetched on independent 2 GiB/s paths. Ignoring all overhead, each transfer takes 62.5 ms and concurrent completion also takes 62.5 ms. If their common network path sustains only 4 GiB/s in total, 512 MiB needs at least 125 ms instead. A slow device or queue adds further delay. Aggregate device peak rates are therefore not the end-to-end restore rate.

Layerwise prefetch can overlap the next layer's transfer with current work, but the layer must wait for all state it reads and staging buffers must remain valid until consumption completes. Measure cold and warm restoration under contention, stragglers, worker loss and fallback recomputation. DeepInfer describes shared persistent cache and staged transfer as a system design; its deployment numbers are not general performance guarantees.

## Inactive-prefix eviction versus active history

Evicting an unreferenced reusable prefix entry changes future hit rate; a later request can recompute it. Discarding attention history still required by a running request is different: exact full-history decoding must restore or recompute that state before its next read. Replacing full attention with a window or selective history is a model/approximation contract, not merely cache housekeeping.

For an original block example, cached prefix P has no active users, while block Q is referenced by two live requests. Reclaiming P loses a reuse opportunity. Reclaiming Q without a valid handoff or recomputation path corrupts both requests' expected state. Reference ownership and an atomic pin/release protocol must agree with the scheduler; a stale zero-reference observation is not permission to free a block acquired concurrently. Offloading Q can be valid only when reads wait for restoration and buffers remain valid through consumption.

Test memory pressure, concurrent lookup and eviction, cancellation, worker loss and restored-versus-recomputed outputs under the numerical contract. Measure misses, recomputation, transfer cost and quality separately. A runtime's supported eviction option must be interpreted against that runtime's active-state ownership rules, not assumed to safely discard arbitrary old tokens.

## Concurrent tier lookup is a policy, not the definition of tiering

Looking for the same compatible key in several backends at once differs from striping different blocks across devices. Concurrent lookup can avoid waiting for a slow miss, but duplicate hits need one authoritative selection and redundant transfers should be cancelled or suppressed. The key's model, representation, scope and validity must agree regardless of which backend wins. Bound outstanding requests and preserve object lifetime while transfers finish.

For a hypothetical sequential policy, a first backend reports a miss after 12 ms and a second returns a usable hit after another 20 ms, totaling 32 ms before other work. Starting both at once can reveal that second hit in 20 ms if the paths do not interfere. It also starts extra work on every request. Shared storage bandwidth, staging pressure or cancellation overhead can erase the gain. Compare useful restore latency and tail cost with the staged policy under realistic load.

Do not attribute this general design option to every release of a named cache service. LMCache's documented multiprocess lookup first reserves available L1 objects and sends remaining keys into its L2 prefetch path; inspect the deployed implementation before claiming that all tiers are queried simultaneously.

## Read/write path asymmetry and recoverable misses

A cache may store through one path and restore through another. A CPU-staged write can create a persistent file that a compatible direct-GPU reader later consumes. Define store completion, format identity, ownership and eviction separately from lookup and restoration. A write acknowledgement should say whether durable bytes are available, merely queued, or resident only in a volatile tier.

For an invented cache block B, a lookup finds an index entry but the backing file was removed. A safe optional-cache contract invalidates that entry, releases incomplete destination state and falls back to recomputation when supported. It must not label the request a hit merely because metadata existed. Bound retries and distinguish a transient I/O failure from an incompatible format. If the same key is requested again, stale metadata must not keep poisoning every attempt.

Inject deletion between lookup and read, partial writes, worker cancellation and rank-specific failure. Preserve active-buffer lifetime until reads complete; recovery must not free another request's live state. Compare useful time saved, failed restores and fallback cost rather than counting all index matches as useful hits. The pinned vLLM guide supplies a concrete distinction between CPU-staged secondary tiers and direct-filesystem access modes. Its supported configurations are versioned implementation facts, not a universal cache contract.

## Prerequisites

- [[kv-cache]]
- [[prefix-caching]]
- [[memory-hierarchy]]

## Sources

- [llm-d tiered prefix cache](https://llm-d.ai/docs/well-lit-paths/foundations/tiered-prefix-cache): GPU, CPU, and storage tiers.

- <https://llm-d.ai/docs/well-lit-paths/foundations/tiered-prefix-cache>

- <https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md>

- <https://docs.lmcache.ai/mp/index.html>

- <https://raw.githubusercontent.com/vllm-project/vllm/5446e33049e9457a1d86808b4fb69b494654e6d0/docs/features/kv_offloading_usage.md>
