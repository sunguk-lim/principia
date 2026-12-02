---
id: jensen-shannon-divergence
title: "Jensen–Shannon Divergence"
summary: "Jensen–Shannon divergence symmetrically compares two distributions through their average, with a log-base-dependent bound distinct from the square-root distance."
type: concept
tags: [math/information-theory]
prereqs: [kl-divergence, logarithm]
sources: [https://arxiv.org/html/2409.07394v2, https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.jensenshannon.html]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Jensen–Shannon Divergence

## Meaning

Jensen–Shannon divergence (JSD) measures how different two probability distributions are by comparing both with their shared midpoint. Unlike a directional relative-entropy comparison, swapping the inputs does not change the result. It is a discrepancy measure, not a probability that either source is correct.

## Mechanism

Let p and q be normalized probability vectors over the same finite categories. Let m=(p+q)/2 be their elementwise average. Using [[kl-divergence]], define

$$\operatorname{JSD}(p,q)=\tfrac12 D_{KL}(p\Vert m)+\tfrac12 D_{KL}(q\Vert m).$$

Every symbol denotes a scalar result or a vector just defined; the KL terms use the same [[logarithm]] base. A zero-probability category contributes zero. If either input assigns positive mass to a category, m does too, so comparing with m avoids an infinite term caused solely by disjoint support. This does not justify feeding negative scores or unnormalized logits as probabilities.

With base-two logarithms, the divergence lies between zero and one. With natural logarithms, the upper bound is ln(2), about 0.6931. Equal distributions have zero divergence. Its square root is Jensen–Shannon distance, a different quantity used by SciPy's jensenshannon routine. Passing that distance directly as a weight intended for the divergence changes the algorithm. Squaring a returned distance recovers the divergence only under the same input normalization and logarithm base.

## One example

Take p=(0.8,0.2) and q=(0.2,0.8). Their midpoint is (0.5,0.5). In bits, each directional term to that midpoint is 0.8 log2(1.6)+0.2 log2(0.4), about 0.8×0.6781−0.2×1.3219=0.2781. Their average remains 0.2781 bits. The square-root distance is about 0.5273, not 0.2781. This symmetric nonzero case exposes the distinction without relying on disjoint one-hot vectors.

## Check your understanding

Does high JSD identify which distribution is trustworthy? No. It measures disagreement over aligned categories. Check vocabulary alignment, normalization, numerical handling of zero mass, axis, base and whether an interface returns divergence or distance. Distribution shifts, different prompts and formatting can all create disagreement without proving a factual conflict. The AdaCAD paper uses JSD as a decoding signal; SciPy's documentation specifies its square-root implementation contract.

## Sources

- <https://arxiv.org/html/2409.07394v2>
- <https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.jensenshannon.html>
