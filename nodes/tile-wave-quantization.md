---
id: tile-wave-quantization
title: "Tile Shape and Wave Quantization"
summary: "Tile-wave quantization is the discrete scheduling cost created when a tiled workload does not fill an integer number of device execution rounds."
type: concept
tags: [gpu/programming-models]
prereqs: [gpu-tile-programming, occupancy]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Tile Shape and Wave Quantization

## Meaning

Tile-wave quantization is the discrete scheduling cost created when a tiled workload does not fill an integer number of device execution rounds.

## Mechanism

[[gpu-tile-programming]] partitions an output into logical work tiles. Hardware admits only a finite number of workgroups at a time. If there are T similar workgroups and S concurrently usable slots, the idealized number of rounds is ceiling(T/S), not T/S. A nearly empty final round can therefore consume appreciable time.

This grid-level wave effect differs from warp occupancy. [[occupancy]] constrains resident groups through registers, shared storage and slot limits; tile count determines how much work is available to fill them. Smaller tiles can create more groups or permit more resident groups, but each group may reuse operands less effectively. A higher resident count is not itself a throughput measurement.

## One example

Assume eight equal-speed slots and nine equal-cost tiles. Nine tiles require two rounds, with only one slot busy in the second. If a different tile shape creates sixteen tiles whose per-tile time is 0.6 of the original, two full rounds take 1.2 original tile-time units instead of 2. This invented model ignores launch and cache effects, which must be measured.

## Validation and check

Can the model rank every tile shape? No: tile rates, resource allocation and tails change with shape. Record padding, registers, shared storage, actual resident groups and complete runtime. Separate underfilled grids from low resident occupancy and avoid treating the number of logical tiles as the number of physical arithmetic units.

## Prerequisites

- [[gpu-tile-programming]]
- [[occupancy]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
