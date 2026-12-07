---
id: tiny-subset-overfit-test
title: Tiny-Subset Overfit Test
summary: A tiny-subset overfit test checks small-sample memorization and identifiable data alignment before full training obscures optimization or input-path defects.
type: concept
tags: [ml/evaluation]
prereqs: [loss-function, gradient-descent, regularization, tensor]
sources: [https://cs231n.github.io/neural-networks-3/#sanitycheck]
status: explained
created: 2026-09-09
updated: 2026-12-08
---

# Tiny-Subset Overfit Test

## Summary

A **tiny-subset overfit test** trains a model repeatedly on a handful of examples and checks whether it can drive their data [[loss-function]] very low. It is a plumbing and optimization diagnostic, not evidence that the model will generalize.

## Grounded explanation

Full training entangles data loading, augmentation, distributed communication, numerical precision, [[gradient-descent]], and evaluation. Restricting the run to perhaps one batch makes failures cheaper and easier to localize. Use deterministic inputs, turn off stochastic augmentation and dropout, and set [[regularization]] to zero when it would prevent memorization.

Suppose a classifier repeatedly sees 20 correctly labeled images. Training loss remains near its chance value and predictions never change. Before adding hardware, inspect whether labels align with examples, parameters receive nonzero gradients, the optimizer updates those parameters, masks preserve the target signal, and the decoded predictions match the intended classes. If the loss falls near zero, these basic paths are plausible.

Passing is weak evidence by design. A sufficiently flexible model can memorize random features or wrong labels, so the test cannot prove data quality, validation correctness, robustness, or deployment parity. Failure is also not automatically a bug: label noise, an under-capacity model, hard constraints, or an irreducible probabilistic objective may impose a nonzero floor.

Record the exact sample, seed, disabled components, expected loss scale, and stopping criterion. Then restore components incrementally—augmentation, mixed precision, batching, partitioned execution, and distributed execution—while comparing loss and parameter updates. This turns a single sanity check into a controlled fault-localization sequence.

## Shape correctness versus semantic alignment

A shape check proves dimensions, not that an element still belongs to the intended example, token or spatial location. Trace a tiny identifiable input through transforms and compare it with the expected target alignment. A reshape that preserves the number of elements can still reinterpret the wrong logical axes.

For an invented batch with two examples and two positions, let the intended values be `A=[10,11]` and `B=[20,21]`. Both [[tensor]] layouts `[[10,11],[20,21]]` and `[[10,20],[11,21]]` have shape 2×2. In the second, treating rows as examples mixes A and B. Check identities and expected coordinates, not only successful allocation. Passing memorization can still hide consistent wrong labels or a transform applied identically to features and targets, so pair loss reduction with direct decoded examples and controlled transform tests.

## Prerequisites

- [[loss-function]]
- [[gradient-descent]]
- [[regularization]]
- [[tensor]]

## Sources

- [Stanford CS231n, “Sanity checks”](https://cs231n.github.io/neural-networks-3/#sanitycheck): check initial loss, disable regularization, overfit a tiny subset before full training, and recognize that passing can coexist with implementation defects.
