---
id: dual-orientation-block-scales
title: "Dual-Orientation Block-Scale Outputs"
summary: "Dual-orientation block scales encode one compatible square scale grid in the row- and column-oriented layouts needed by different matrix consumers."
type: concept
tags: [gpu/programming-models]
prereqs: [fused-normalization-quantization, scale-layout-packing]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Dual-Orientation Block-Scale Outputs

## Meaning

Dual-orientation block scales encode one compatible square scale grid in the row- and column-oriented layouts needed by different matrix consumers.

## Mechanism

A quantized matrix can be consumed in different orientations. Row-oriented and column-oriented consumers can require different layouts for their scale metadata. If the same square value block supplies the scale for both orientations, an implementation can emit both metadata representations alongside one quantized payload. This is a grouping compatibility property, not a claim that arbitrary directional quantization is equivalent.

[[fused-normalization-quantization]] computes the values and block scale; [[scale-layout-packing]] puts the metadata into each consumer's expected order. Repeating a block scale across the necessary rows or columns changes its representation without changing the value-to-scale mapping. If the consumers require genuinely different groups, one shared scale grid no longer satisfies both contracts.

## One example

Take a 4 by 4 value region with one scale s for the whole square. A row-group consumer can receive [s,s,s,s], while a column-group consumer receives another [s,s,s,s] in its required packed layout. The payload codes are computed once. If instead each row had independently chosen a different scale, simply transposing that scale vector would not create independently quantized columns.

## Validation and check

Does two scale buffers imply two independent quantizations? No: in this scheme they represent one compatible grouping. Verify reconstructed values for both consumers, block boundaries, packing and transpose use. Account for extra metadata writes and downstream access, and do not infer compatibility from identical payload dtypes or similar API names.

## Prerequisites

- [[fused-normalization-quantization]]
- [[scale-layout-packing]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
