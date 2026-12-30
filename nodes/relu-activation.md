---
id: relu-activation
title: "Rectified Linear Unit (ReLU)"
summary: "ReLU maps a scalar to its nonnegative part and introduces input-dependent affine regions, so stacked affine layers need not collapse to one affine map."
type: concept
tags: [ml/deep-learning]
prereqs: [linear-transformation, derivative]
sources: [https://docs.pytorch.org/docs/stable/generated/torch.nn.ReLU.html]
status: explained
created: 2026-12-31
updated: 2026-12-31
---

# Rectified Linear Unit (ReLU)

## Meaning

The rectified linear unit is the elementwise function r(x)=max(0,x). The positive half has slope one and the negative half has slope zero. The function is continuous but not differentiable at zero; implementations define a convention for backpropagation at that isolated boundary.

## Mechanism

A matrix [[linear-transformation]] plus translation is affine. Two such maps compose to another affine map: W2(W1x+b1)+b2 = (W2W1)x + (W2b1+b2), regardless of intermediate width. Without an input-dependent operation, adding more affine layers does not create a globally nonlinear map.

ReLU changes this identity by gating each component of an intermediate vector according to its sign. Within one fixed sign pattern, the gate is a diagonal matrix of zeros and ones and the network is still affine. The sign pattern changes with the input, however, so the overall map can have different slopes across regions. Deep ReLU networks can compose many such regions while remaining piecewise affine. This is a form of nonlinearity, not a contradiction.

The [[derivative]] of r is 0 for x<0 and 1 for x>0. A unit whose preactivation is negative for all training inputs receives no local activation gradient on those inputs; the complete network's gradient also depends on later layers, loss and parameters. Do not infer guaranteed training stability merely from ReLU's slope on the positive side.

## Example

The pair r(x), r(-x) yields f(x)=r(x)+r(-x)=|x|. Evaluate f(-1)=1, f(0)=0 and f(1)=1. Any affine scalar f(x)=ax+b matching the last two would return -1 at x=-1, contradicting the first. Two gated linear pieces have constructed a function no single affine layer can express.

## Validation

Check positive, negative and exactly zero inputs, including the chosen derivative convention. Test composed layers against analytic outputs, then measure activation sparsity and gradient distributions over real data. ReLU does not automatically outperform smooth or gated nonlinearities; model quality and kernel cost depend on the task and architecture.

## Prerequisites

- [[linear-transformation]]
- [[derivative]]

## Sources

- <https://docs.pytorch.org/docs/stable/generated/torch.nn.ReLU.html>
