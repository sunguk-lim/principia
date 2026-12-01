---
id: occupancy-aware-gemm-planning
title: "Occupancy-Aware GEMM Execution Planning"
summary: "Occupancy-aware GEMM planning compares execution families with a cost model that includes discrete scheduling rounds and reduction overhead."
type: concept
tags: [gpu/programming-models]
prereqs: [tile-wave-quantization, deterministic-split-k, stream-k, kernel-autotuning]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Occupancy-Aware GEMM Execution Planning

## Meaning

Occupancy-aware GEMM planning compares execution families with a cost model that includes discrete scheduling rounds and reduction overhead.

## Mechanism

A planner chooses an implementation before launching it. It combines measured per-tile rates with resource-constrained parallel capacity and launch or workspace costs. [[tile-wave-quantization]] supplies the discrete-round effect: a half-full final round can cost almost a full round. A model that uses only total arithmetic misses that discontinuity.

Compare direct tiles, [[deterministic-split-k]] and [[stream-k]] under the same operation contract. More work items may fill the device while adding partial-result stores, a reduction and launch delay. A heuristic planner predicts these costs; [[kernel-autotuning]] measures candidate configurations at search time. The two can complement each other, but a heuristic choice is not a measured optimum.

## One example

Assume eight available slots and four direct tiles taking 20 time units each, so the direct estimate is 20. Two K partitions create eight partial tiles taking an estimated 11 units, plus 4 units for workspace/reduction, giving 15. If reduction instead costs 12, the estimate is 23 and direct wins. All numbers are illustrative model inputs, not hardware claims.

## Validation and check

What validates the planner? Hold out shapes and compare predicted rankings with complete measured latency, including boundary cases where the winning family changes. Track compile/search cost separately. Reject configurations that violate eligibility or accuracy, and retain a generic baseline when the model is uncertain rather than assuming more parallelism is always faster.

## Prerequisites

- [[tile-wave-quantization]]
- [[deterministic-split-k]]
- [[stream-k]]
- [[kernel-autotuning]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
