---
id: chiplet-aware-tile-scheduling
title: "Chiplet-Aware Tile Scheduling"
summary: "Chiplet-aware tile scheduling maps logical work so operand-sharing tiles are more likely to use the same chiplet-local cache domain."
type: concept
tags: [gpu/programming-models]
prereqs: [cache-aware-tile-ordering, memory-hierarchy]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Chiplet-Aware Tile Scheduling

## Meaning

Chiplet-aware tile scheduling maps logical work so operand-sharing tiles are more likely to use the same chiplet-local cache domain.

## Mechanism

A GPU can contain multiple compute chiplets, each associated with part of its cache hierarchy. A flat logical workgroup ordering can spread consumers of the same operand panel across those domains, reducing local reuse. Chiplet-aware scheduling remaps workgroup indices to place nearby logical tiles in a domain-favorable pattern.

This extends [[cache-aware-tile-ordering]] with a physical locality hypothesis from the [[memory-hierarchy]]. The mapping must be a bijection: every logical tile is executed once. It can exploit documented or measured dispatch behavior without assuming a fully programmable assignment of every block to a specific chiplet. Incomplete final groups need a safe mapping too.

## One example

Suppose a complete group has eight workgroups and two cache domains. A remapping can favor four adjacent logical tiles per domain rather than alternating every logical neighbor across domains. For a final group of only three workgroups, a formula designed for eight must not generate missing or repeated tile IDs; keeping the original order is one safe tail policy.

## Validation and check

Does logical adjacency prove physical locality? No: hardware dispatch and concurrent workloads can alter placement. Check the mapping invariant exhaustively on small grids, then profile cache reuse and runtime on the target topology. Compare with an ordinary locality order and include load balance; fewer remote cache accesses need not mean faster complete execution.

## Prerequisites

- [[cache-aware-tile-ordering]]
- [[memory-hierarchy]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
