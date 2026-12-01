---
id: non-power-of-two-tiles
title: "Non-Power-of-Two Tile Decomposition"
summary: "Non-power-of-two tile decomposition composes supported subtiles to cover an awkward logical extent with less padded work."
type: concept
tags: [gpu/programming-models]
prereqs: [gpu-tile-programming, tensor-core]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Non-Power-of-Two Tile Decomposition

## Meaning

Non-power-of-two tile decomposition composes supported subtiles to cover an awkward logical extent with less padded work.

## Mechanism

A [[tensor-core]] operation supports particular tile dimensions. An implementation that rounds every awkward extent up to one large supported tile can waste arithmetic and storage on padding. Decomposition represents the desired logical tile as several supported pieces instead, each with its own output region and accumulation state.

The contribution is exact coverage, not approximate multiplication. Pieces must partition the logical output, respect instruction alignment and handle any residual boundary. In [[gpu-tile-programming]], different output pieces may reuse the same operand panel, but each piece still needs its own live accumulator and instruction sequence. Less padding can therefore mean more control, more instructions or more pressure on accumulator storage.

## One example

A desired width of 208 can be split into widths 128, 64 and 16. Compared with padding to 256, the logical arithmetic width drops by 48 columns, or 48/256=18.75% of that padded width. Three pieces still need their own operations and offsets, so that percentage is not a latency prediction.

## Validation and check

Could overlapping pieces silently pass a coarse numerical check? Yes, especially if repeated stores agree on simple inputs. Test distinct values, piece boundaries and final row/column masks against a reference. Benchmark complete tile processing and resource use; retain a padded implementation when the extra decomposition cost outweighs saved work.

## Prerequisites

- [[gpu-tile-programming]]
- [[tensor-core]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
