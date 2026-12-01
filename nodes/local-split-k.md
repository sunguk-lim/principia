---
id: local-split-k
title: "Intra-Workgroup Split-K Reduction"
summary: "Intra-workgroup split-K divides one output tile reduction among waves and combines their local partial accumulators."
type: concept
tags: [gpu/programming-models]
prereqs: [deterministic-split-k, shared-memory]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Intra-Workgroup Split-K Reduction

## Meaning

Intra-workgroup split-K divides one output tile reduction among waves and combines their local partial accumulators.

## Mechanism

Global split-K creates multiple workgroups and normally uses a global partial-result workspace. Intra-workgroup split-K, also called LocalSplitU in some implementations, instead shares one tile's reduction among waves already belonging to one workgroup. It can use local parallelism when a skinny output provides too few useful independent tile computations.

Each wave computes a disjoint K interval and writes its partial accumulator into a separate region of [[shared-memory]]. A workgroup barrier makes those partials visible before a local reduction combines them. The common decomposition is grounded in [[deterministic-split-k]], but the storage and synchronization boundary are different. This method does not increase the number of grid workgroups or distribute one workgroup over unrelated compute units.

## One example

An eight-term dot product has contributions [1,2,3,4,5,6,7,8]. Four waves can sum consecutive pairs into local partials 3, 7, 11 and 15. After the barrier, one declared reduction combines them to 36. The local workspace holds four partials per output element, and every wave must reach the required synchronization point.

## Validation and check

Why might this lose? Local stores, barriers and a final reduction can exceed the saved inner-loop time, and larger partial arrays reduce residency. Test uneven K partitions, masks and divergent paths. Compare fixed-environment repeatability separately from agreement with an unsplit reference, and measure complete workgroup execution rather than counting more waves as more device utilization.

## Prerequisites

- [[deterministic-split-k]]
- [[shared-memory]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
