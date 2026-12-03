---
id: semiring-matrix-product
title: "Semiring Matrix Product"
summary: "A semiring matrix product replaces scalar addition and multiplication with compatible combine and extend operations, allowing one matrix pattern to express counts, reachability or path costs."
type: concept
tags: [math/linear-algebra]
prereqs: [graph, matrix-multiplication]
sources: [https://github.com/GraphBLAS/GraphBLAS-api-c, https://python-graphblas.readthedocs.io/en/stable/user_guide/fundamentals.html]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Semiring Matrix Product

## Meaning

A semiring matrix product keeps the row–column composition pattern of [[matrix-multiplication]] but declares what it means to combine alternatives and extend one candidate. The operators determine the result's semantics. Merely calling an operation “matrix multiplication” does not specify whether it counts routes, finds existence or optimizes cost.

## Symbols and rule

| Symbol | Meaning |
| --- | --- |
| A, B | Compatible input matrices |
| C | Output matrix |
| i, j, k | Output row, output column and shared intermediate index |
| ⊕ | Combine alternative intermediate choices |
| ⊗ | Extend a candidate through one intermediate choice |
| 0, 1 | Identities for combine and extend, not necessarily numeric zero and one |

The entry rule is C[i,j] = ⊕ over k of A[i,k] ⊗ B[k,j]. For a mathematical semiring, combine is associative and commutative with an identity, extend is associative with an identity, extend distributes over combine, and the combine identity annihilates extension. These rules let implementations regroup work while preserving the specified algebra. Floating-point roundoff and nonstandard implementation operators still need practical care.

## One example

There are two candidate two-edge routes. Their edge costs are (2,5) and (4,1). Under min-plus, extension adds edge costs, giving 7 and 5; combination takes the minimum, giving 5. The combine identity is infinity and extend identity is zero. Treating a missing edge as ordinary cost zero would invent a free route.

For Boolean adjacency, extension is AND and combination is OR. Two existing routes still give true, not the integer two. Under ordinary plus-times, zero/one adjacency instead counts matching intermediate routes. The same nonzero pattern can therefore answer different questions depending on operators and data values.

## Validation and check

Declare operator identities, missing-entry meaning, numeric type and overflow behavior. Test missing edges, multiple intermediates, self-loops and empty rows on a hand-computable graph. GraphBLAS exposes generalized products and operator choices; that is an interface capability, not a guarantee that every query reduces to one fast product. Does Boolean squaring distinguish one route from two? No: OR retains existence, not multiplicity.

## Prerequisites

- [[graph]]
- [[matrix-multiplication]]

## Sources

- <https://github.com/GraphBLAS/GraphBLAS-api-c>
- <https://python-graphblas.readthedocs.io/en/stable/user_guide/fundamentals.html>
