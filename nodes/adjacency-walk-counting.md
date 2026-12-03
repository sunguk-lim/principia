---
id: adjacency-walk-counting
title: "Adjacency Powers and Walk Counting"
summary: "Powers of a zero-one adjacency matrix count fixed-length walks under ordinary arithmetic, including repeated vertices unless the graph itself excludes them."
type: concept
tags: [math/graphs]
prereqs: [graph, matrix-multiplication]
sources: [https://github.com/GraphBLAS/GraphBLAS-api-c]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Adjacency Powers and Walk Counting

## Meaning

An adjacency matrix encodes the edges of a [[graph]] in a square table. Under ordinary arithmetic, its kth power counts length-k walks between vertices. A walk is a sequence of connected edges and may repeat vertices or edges. This differs from counting simple paths, which forbid repeated vertices, and from asking only whether an endpoint is reachable.

## Symbols and mechanism

Let A be an n-by-n matrix for n vertices, with A[i,j]=1 when an edge goes from i to j and zero otherwise. Let B=A squared. By [[matrix-multiplication]], B[i,j] is the sum over intermediate vertices u of A[i,u]×A[u,j]. Each nonzero product witnesses an i→u→j walk. Summing counts those intermediate choices. Repeating this composition proves the fixed-length walk interpretation for higher powers.

## One example

Use vertices P, Q, R and S, with directed edges P→Q, P→R, Q→S, R→S and Q→P. The entry A squared[P,S] equals A[P,Q]A[Q,S] + A[P,R]A[R,S] = 1+1=2; all other intermediate products are zero. Those two length-two walks go through Q and R.

But A squared[P,P]=1 because P→Q→P is a walk. It is not a simple path under the no-repeated-vertex convention. A positive diagonal entry therefore does not necessarily mean an original self-loop. The power's exponent counts edges traversed, not distinct vertices visited.

## Boundaries and check

Direction matters: transposing the matrix reverses orientation. Multiple parallel edges require multiplicities or another representation; binary entries lose them. Boolean OR/AND composition records existence rather than integer counts. Weighted products can aggregate weights rather than count walks. Always specify the algebra before interpreting a value.

Compute a row or a selected frontier when only a few starting vertices matter; forming every entry of a full power can do unnecessary work and create dense intermediates. For large counts, choose a numeric type that does not silently overflow. Does A squared[P,S]=2 establish exactly two simple paths of arbitrary length? No. It establishes two length-two walks under the declared adjacency and arithmetic.

## Prerequisites

- [[graph]]
- [[matrix-multiplication]]

## Sources

- <https://github.com/GraphBLAS/GraphBLAS-api-c>
