---
id: adaptive-context-aware-decoding
title: "Adaptive Context-Aware Decoding"
summary: "Adaptive context-aware decoding uses token-level distribution disagreement to vary the strength of context-versus-prior contrast rather than fixing one adjustment for every step."
type: concept
tags: [ml/llm/inference]
prereqs: [context-aware-decoding, jensen-shannon-divergence]
sources: [https://arxiv.org/html/2409.07394v2, https://github.com/HanNight/AdaCAD/blob/main/group_decode_fileio_adacad.py]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Adaptive Context-Aware Decoding

## Meaning

Adaptive context-aware decoding (AdaCAD) varies how strongly a generator amplifies contextual evidence over its question-only behavior. The point is not to detect truth. It is to avoid applying the same degree of contrast to every token and every example when the amount of distribution disagreement varies.

## Mechanism

[[context-aware-decoding]] combines two next-token distributions from one model at the same generated prefix: p_c with context and p_0 without it. Ordinary CAD uses one fixed nonnegative alpha. AdaCAD sets a token-dependent alpha_t using [[jensen-shannon-divergence]] between p_c and p_0. With a declared logarithm convention,

$$\alpha_t=\operatorname{JSD}(p_c,p_0).$$

The unnormalized probability of candidate v becomes p_c(v)[p_c(v)/p_0(v)] raised to alpha_t, followed by normalization over the vocabulary. JSD is calculated on the complete aligned distributions before selecting a token. It is not a divergence between two sampled answers or a calibrated retriever score. The author reference code uses natural logarithms, so its ideal divergence bound is ln(2), not a normalized one-bit scale. Changing the log base rescales alpha; pin that choice and any batch reduction when reproducing an implementation.

When the distributions are similar, the exponent is small and the adjustment is weak. When they differ strongly, the adjustment grows. Equal distributions already leave ordinary CAD unchanged; AdaCAD addresses nonidentical low-conflict distributions, not a mathematical defect where identical inputs would be distorted. The paper also reports a lower-bound modification for long-form generation, alpha_t=max(JSD,lambda), with lambda=0.3 in its experiments. That is a declared variant, not a universal deployment constant.

## One example

Use contextual probabilities (0.6,0.4) and question-only probabilities (0.8,0.2). Their midpoint is (0.7,0.3); natural-log JSD is about 0.02416. For the first token, the mass is 0.6×(0.75)^0.02416, about 0.5958. The second mass is 0.4×2^0.02416, about 0.4068. Normalizing gives approximately (0.5943,0.4057), a modest change. Fixed alpha=1 instead gives (0.36,0.64), reversing preference. These invented probabilities illustrate the mechanism, not an experimental quality result.

## Check your understanding

Does a large weight mean the context is right? No. Disagreement cannot identify the truthful side. Test variable-conflict and no-conflict cases, corrupted contexts, vocabulary alignment and log-base handling. Compare ordinary decoding, fixed-strength CAD and the adaptive rule under matched scoring and generation budgets. Track quality, support, validity, latency and cache memory independently; the published gains apply to its evaluated datasets and models.

## Sources

- <https://arxiv.org/html/2409.07394v2>

- <https://github.com/HanNight/AdaCAD/blob/main/group_decode_fileio_adacad.py>
