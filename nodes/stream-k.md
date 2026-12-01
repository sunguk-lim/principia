---
id: stream-k
title: "Stream-K Work-Centric GEMM Scheduling"
summary: "Stream-K balances matrix multiplication by partitioning tile-and-reduction work rather than assigning only whole output tiles."
type: concept
tags: [gpu/programming-models]
prereqs: [deterministic-split-k]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Stream-K Work-Centric GEMM Scheduling

## Meaning

Stream-K balances matrix multiplication by partitioning tile-and-reduction work rather than assigning only whole output tiles.

## Mechanism

Whole-tile scheduling can leave processors idle when there are too few output tiles or an uneven final scheduling round. Conventional [[deterministic-split-k]] creates several fixed reduction partitions for each output tile. Stream-K instead views the complete collection of output-tile and inner-loop steps as a work space that can be divided across workers more evenly.

A worker's assigned interval may end inside an output tile. Such boundary partials need explicit ownership, storage and combination, while a worker that completes an entire tile can use a simpler output path. Implementations differ in scheduling and reduction policy; work balancing alone does not imply deterministic floating-point results. A fixed-order partial accumulation is an additional contract to establish.

## One example

Four output tiles each require six reduction steps, giving 24 tile-step units. Six workers can receive four units each. Worker 0 processes tile 0 steps 0–3; worker 1 processes tile 0 steps 4–5 and tile 1 steps 0–1. The split tile now needs partial-result coordination. Whole-tile assignment would activate only four workers for those four tiles.

## Validation and check

Is equal unit count equal runtime? Not necessarily: edge tiles, memory effects and coordination vary. Validate every unit is covered once and every partial reaches the right output, including interval boundaries. Compare whole-tile, fixed split-K and Stream-K by runtime, workspace, synchronization overhead and required numerical repeatability on held-out shapes.

## Prerequisites

- [[deterministic-split-k]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
