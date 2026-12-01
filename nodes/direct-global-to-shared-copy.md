---
id: direct-global-to-shared-copy
title: "Direct Global-to-Shared Operand Staging"
summary: "Direct global-to-shared operand staging transfers a tile into local shared storage without first holding the payload in thread registers."
type: concept
tags: [gpu/programming-models]
prereqs: [shared-memory, thread-synchronization]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Direct Global-to-Shared Operand Staging

## Meaning

Direct global-to-shared operand staging transfers a tile into local shared storage without first holding the payload in thread registers.

## Mechanism

Ordinary staging loads a payload into registers and then stores it into shared local memory. A supported asynchronous copy path can deliver the payload directly to that [[shared-memory|shared storage]], reducing register traffic and leaving arithmetic instructions available for other work. AMD calls this storage LDS; NVIDIA uses shared memory. The transferable widths, alignment constraints and completion operations depend on the device and instruction.

A ring of storage slots permits overlap only if ownership is explicit. A producer may fill an empty slot, a completion event makes its bytes readable, and readers must finish before the slot is overwritten. Copy completion and reader completion are different events. An instruction that bypasses registers does not bypass this lifetime contract.

## One example

Suppose two 8 KiB slots stage three operand tiles. Copy tile 0 into slot A, wait for its transfer, then compute from A while copying tile 1 into B. Tile 2 may enter A only after all tile-0 readers release it. The ring uses 16 KiB of shared storage regardless of whether the global transfers overlap arithmetic.

## Validation and check

Can the producer reuse A as soon as its copy completes? No: completion permits consumption, not overwrite. Test alignment, tail masks and slot reuse with reference outputs, race checking and profiler traces; extra buffering can reduce resident work enough to lose performance.

## Prerequisites

- [[shared-memory]]
- [[thread-synchronization]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
