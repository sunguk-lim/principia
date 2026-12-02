---
id: context-aware-decoding
title: "Context-Aware Decoding"
summary: "Context-aware decoding amplifies the same language model's context-conditioned token probabilities relative to its question-only probabilities without verifying that the context is true."
type: concept
tags: [ml/llm/inference]
prereqs: [retrieval-augmented-generation, probability-distribution, logarithm, softmax]
sources: [https://arxiv.org/html/2305.14739v1]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Context-Aware Decoding

## Meaning

Context-aware decoding (CAD) changes inference so a model relies more strongly on supplied evidence. Unlike an expert-versus-amateur contrast, the original CAD method runs the same model with two different inputs: query plus context, and query alone. It needs no weight update. It changes which answers are favored, not whether the evidence is trustworthy.

## Mechanism

In [[retrieval-augmented-generation]], retrieved text can conflict with learned behavior. Let x be the query, c the supplied context, h the already generated token prefix and v a candidate next token. Let p_c(v)=p(v|c,x,h) and p_0(v)=p(v|x,h) be strictly positive [[probability-distribution]]s from the same model. For adjustment strength alpha at least zero, score each token by

$$s(v)=(1+\alpha)\log p_c(v)-\alpha\log p_0(v).$$

Here log is the natural [[logarithm]]. Apply [[softmax]] to all scores to normalize them. Equivalently, the unnormalized mass is p_c(v) times [p_c(v)/p_0(v)] raised to alpha. A token gains relative weight when including context makes it more likely. Raw model logits give the same final distribution because their normalization constants cancel across tokens.

At alpha=0 the result is ordinary context-conditioned generation. If the two complete distributions are exactly identical, the result also equals p_c for every alpha. Semantic agreement on an answer is weaker than identical distributions; small differences can still be amplified. Subtracting the question-only stream is not erasing stored knowledge from model weights.

## One example

For two invented tokens A and B, let p_c=(0.6,0.4), p_0=(0.8,0.2) and alpha=1. The unnormalized masses are 0.6 squared divided by 0.8=0.45 and 0.4 squared divided by 0.2=0.8. Their sum is 1.25, so CAD produces (0.36,0.64): B becomes preferred although the contextual stream originally preferred A. This is a deliberate distribution change, not target-preserving acceleration.

## Check your understanding

Does stronger context reliance establish correctness? No. A false document can gain influence too. Evaluate source support and independent truth separately, with accurate, outdated, irrelevant and corrupted contexts. Compare ordinary contextual generation at matched workloads; tune alpha on development data, not the acceptance set. Another score stream adds computation and state, but does not imply a universal twofold wall-clock cost. The original paper grounds the mechanism and task-specific experiments, not all later gating or masking variants.

## Sources

- <https://arxiv.org/html/2305.14739v1>
