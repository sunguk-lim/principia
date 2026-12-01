---
id: deterministic-split-k
title: "Deterministic Split-K Matrix Multiplication"
summary: "Deterministic split-K partitions a matrix reduction across work items and combines disjoint stored partials in a fixed order."
type: concept
tags: [gpu/programming-models]
prereqs: [matrix-multiplication, cuda-thread-hierarchy, floating-point-reduction-order]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Deterministic Split-K Matrix Multiplication

## Meaning

Deterministic split-K partitions a matrix reduction across work items and combines disjoint stored partials in a fixed order.

## Mechanism

For A with M rows and K columns and B with K rows and N columns, C=AB contains M by N outputs. A normal tiled [[matrix-multiplication]] assigns a complete inner-dimension sum to each output tile. When there are too few output tiles to occupy the device, split-K divides the K range among several work items instead.

Each work item writes its partial output to a separate workspace region. A later reduction kernel visits those regions in a fixed order and converts the final value to the output format. Disjoint partial stores avoid floating-point atomic races; the declared order provides run-to-run repeatability for a fixed executable and environment. [[floating-point-reduction-order]] explains why this need not match an unsplit result bit for bit.

## One example

Let one output be the dot product [1,2,3,4] with [5,6,7,8]. Two partitions write 1·5+2·6=17 and 3·7+4·8=53 to different slots. The reduction adds slot 0 then slot 1 to produce 70. For a 2 by 3 output, two FP32 partial planes occupy 2·2·3·4=48 bytes before other overhead.

## Validation and check

Why not split every problem aggressively? Workspace traffic, an extra launch and shorter inner loops can exceed utilization savings. Test tails, split boundaries, repeated-run identity and reference tolerance separately. State accumulation formats and reduction order; fixed-order repeatability is not universal cross-device determinism.

## Prerequisites

- [[matrix-multiplication]]
- [[cuda-thread-hierarchy]]
- [[floating-point-reduction-order]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
