---
id: straight-through-estimator
title: "Straight-Through Estimator"
summary: "A straight-through estimator substitutes a chosen backward derivative for a discrete forward operation so upstream parameters can receive a learning signal."
type: concept
tags: [ml/training]
prereqs: [gradient-descent, derivative]
sources: [https://arxiv.org/abs/1308.3432]
status: explained
created: 2026-11-29
updated: 2026-11-29
---

# Straight-Through Estimator

## Meaning

A straight-through estimator (STE) deliberately uses different rules for the forward value and the backward learning signal. A hard decision can remain hard when the model runs, while training passes a useful approximate derivative through that decision. It is a heuristic, not the exact derivative of rounding and not generally an unbiased gradient estimator.

## Mechanism

Let w be a trainable scalar, q(w) its rounded forward value, and L the loss computed from that value. Between thresholds, rounding is constant, so its ordinary [[derivative]] is zero; at thresholds it is discontinuous. Using that exact derivative provides no local direction for moving w between bins.

An identity STE instead chooses a backward factor of one: the gradient arriving at q is copied to w. For a scalar, this replaces the chain-rule factor dq/dw by 1. A clipped variant passes that factor only inside a declared range and uses zero outside it. These choices are part of the training algorithm, not conclusions about the discrete function. [[gradient-descent]] then updates the original trainable value using the substituted signal.

## Worked example

Use q(w)=round(w), target 2, and loss L=(q(w)-2)^2/2. Start at w=1.2, so q=1 and L=0.5. The loss derivative with respect to q is q-2=-1. An identity STE copies -1 to w. With learning rate 0.4, the update gives w=1.2-0.4*(-1)=1.6. The next forward pass rounds to 2 and the loss becomes zero. The exact local derivative at 1.2 was zero; the approximate update crossed a threshold that a local zero update would never reach.

This invented example demonstrates the mechanism, not convergence. With a different step size or coupled parameters, the same heuristic can overshoot, oscillate or move away from a good discrete solution.

## Validation and boundary

Record the forward discretizer, clipping range, backward substitute and optimizer separately. Check that forward outputs obey the intended discrete rule and that backward signals match the chosen surrogate. Finite differences of the hard forward operation will generally disagree with the STE; that disagreement alone is not an implementation defect. Evaluate the final discrete model on held-out tasks and compare alternative gradient rules and a non-discrete baseline. A convenient backward path does not establish an accurate deployed model.

## Check

Does the identity STE assert that rounding has derivative one? No. It replaces that derivative for training while keeping rounding in the forward pass.

## Sources

- <https://arxiv.org/abs/1308.3432>: introduces straight-through gradient copying as a heuristic among distinct estimator families.
