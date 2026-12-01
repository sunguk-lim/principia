---
id: contrastive-decoding
title: "Contrastive Decoding"
summary: "Contrastive decoding searches for continuations with high expert-versus-amateur log-probability contrast subject to an expert plausibility constraint."
type: concept
tags: [ml/llm/inference]
prereqs: [probability-distribution, logarithm, llm-sampling-controls]
sources: [https://arxiv.org/html/2210.15097v2]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Contrastive Decoding

## Meaning

Contrastive decoding searches for continuations with high expert-versus-amateur log-probability contrast subject to an expert plausibility constraint.

## Mechanism

Let p_E(v|h) and p_A(v|h) be expert and amateur next-token [[probability-distribution]]s for token v after history h. The amateur usually has lower capacity but must supply compatible token probabilities. The contrastive score is log p_E(v|h) minus log p_A(v|h), equivalently the [[logarithm]] of their ratio. It emphasizes tokens relatively more favored by the expert.

Contrast alone can reward a token both models consider implausible if the amateur probability is even smaller. Keep only tokens with p_E(v|h) at least alpha times the expert's maximum next-token probability, where alpha lies between zero and one. The original method searches sequence scores with beam search after applying this token-level constraint; a greedy token variant is a distinct search choice. Unlike [[llm-sampling-controls]], this combines two models' scores rather than only reshaping one distribution.

## One example

For tokens A,B,C, expert probabilities are [0.6,0.3,0.1] and amateur probabilities [0.8,0.19,0.01]. Their ratios are [0.75, about 1.58,10]. With alpha=0.2, the plausibility threshold is 0.12, so C is excluded despite its highest ratio; among A and B, B has the better contrast. Without the constraint, a very unlikely amateur token could dominate the ranking.

## Validation and check

Is this prompt optimization or target-distribution-preserving acceleration? Neither: it changes the decoding objective and needs another model's scores. Test repetition, coherence, correctness, latency and memory across prompts; validate tokenization and amateur settings. Reported paper gains are task-specific, not a guarantee that contrast improves every expert or makes an agent harness learn.

## Prerequisites

- [[probability-distribution]]
- [[logarithm]]
- [[llm-sampling-controls]]

## Sources

- <https://arxiv.org/html/2210.15097v2>
