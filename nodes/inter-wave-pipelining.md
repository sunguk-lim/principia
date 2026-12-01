---
id: inter-wave-pipelining
title: "Inter-Wave Memory-Compute Pipelining"
summary: "Inter-wave pipelining phase-shifts wave groups so one group delivers operands while another executes matrix arithmetic."
type: concept
tags: [gpu/programming-models]
prereqs: [direct-global-to-shared-copy, tensor-core, simt]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Inter-Wave Memory-Compute Pipelining

## Meaning

Inter-wave pipelining phase-shifts wave groups so one group delivers operands while another executes matrix arithmetic.

## Mechanism

A wave is AMD's grouping for the [[simt]] execution model; it is not a fixed cross-vendor thread count. In an inter-wave pipeline, groups of waves alternate memory and matrix stages, but the groups stay at different phases. Unlike a permanent producer/consumer split, each group can perform both kinds of work over time.

[[direct-global-to-shared-copy]] supplies operands to local storage, and matrix instructions consume them through the device's matrix engine. Conditional synchronization and scheduling priorities can help keep deliveries ahead of consumption. Correctness still comes from explicit readiness and reuse conditions; priority is a scheduling hint or instruction policy, not evidence that a transfer is finished.

## One example

Divide eight waves into groups A and B of four. During one stage A computes on tile 0 while B prepares operands for tile 1. In the next stage their responsibilities advance. If B overwrites an operand buffer still read by A, a higher memory priority does not fix the race; the buffer must wait for the matching release.

## Validation and check

Why not impose the same schedule on every GPU? Local storage, register budgets, copy widths and compiler scheduling differ. Compare explicit phase shifting with compiler-managed overlap at the same shapes and precision. Validate all stage transitions, tail paths and buffer phases, then inspect instruction overlap and total runtime rather than assuming visible concurrency improves throughput.

## Prerequisites

- [[direct-global-to-shared-copy]]
- [[tensor-core]]
- [[simt]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
