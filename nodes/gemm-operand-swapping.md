---
id: gemm-operand-swapping
title: "Transpose-Based GEMM Operand Swapping"
summary: "Transpose-based GEMM operand swapping evaluates the transposed product with exchanged operands to map an awkward shape onto a more efficient execution geometry."
type: concept
tags: [gpu/programming-models]
prereqs: [matrix-multiplication, tensor]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Transpose-Based GEMM Operand Swapping

## Meaning

Transpose-based GEMM operand swapping evaluates the transposed product with exchanged operands to map an awkward shape onto a more efficient execution geometry.

## Mechanism

Let A have shape M by K and B have shape K by N. The desired product is C=AB. A transpose exchanges row and column indices: C-transpose has shape N by M. The identity C-transpose=B-transpose times A-transpose follows element by element, because both compute the sum of A[i,k] times B[k,j] over k.

The [[matrix-multiplication]] is unchanged mathematically, but its execution geometry changes. A very small M may waste rows in a supported instruction tile. Swapping the roles of M and N can map that small extent onto a more suitable instruction dimension. The [[tensor]] shape alone does not establish the physical strides; input and output layouts must permit the transformed computation without an expensive materialized transpose.

## One example

For A of shape 2 by 4 and B of shape 4 by 6, C has shape 2 by 6. The swapped product uses a 6 by 4 B-transpose and a 4 by 2 A-transpose to produce a 6 by 2 view. Element [j,i] in that view is exactly C[i,j]. A compatible output-stride mapping can store the same six-column rows without a separate transpose kernel.

## Validation and check

Is this a free optimization? Only when supported operand orientations and storage strides cooperate. Include layout conversion, output handling and edge masks in timing. Check correctness for noncontiguous inputs and asymmetric dimensions; one skinny shape does not establish a universally better operand order.

## Prerequisites

- [[matrix-multiplication]]
- [[tensor]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
